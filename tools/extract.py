"""Le (sem alterar) cada .kepub/.epub da biblioteca Calibre e extrai metadados,
capa reduzida, cores da capa e sinais de lingua. Retomavel: so processa o que falta.
uso: python extract.py [--sample N] [--workers N]"""
import os,re,sys,json,html,time,zipfile,random,posixpath,colorsys
from urllib.parse import unquote
import xml.etree.ElementTree as ET
from concurrent.futures import ProcessPoolExecutor
import site; sys.path.append(site.getusersitepackages())
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
HERE=os.path.dirname(os.path.abspath(__file__)); APP=os.path.dirname(HERE)
def calibre():
    # pasta do Calibre: variavel ALFARRABISTA_CALIBRE, senao config.json, senao a pasta acima desta
    f=os.path.join(APP,'config.json'); p=os.environ.get('ALFARRABISTA_CALIBRE') or (json.load(open(f,encoding='utf-8-sig')).get('calibre') if os.path.exists(f) else '')
    return os.path.abspath(p or os.path.dirname(APP))
LIB=calibre()
COV=os.path.join(APP,'app','covers'); OUT=os.path.join(APP,'build','raw.jsonl')
DC='{http://purl.org/dc/elements/1.1/}'; OP='{http://www.idpf.org/2007/opf}'
lp=lambda p:'\\\\?\\'+os.path.abspath(p) if os.name=='nt' else p
TAG=re.compile(r'<(script|style|head)\b.*?</\1>|<[^>]+>',re.S|re.I)
def text(b): return re.sub(r'\s+',' ',html.unescape(TAG.sub(' ',b.decode('utf8','replace')))).strip()
W=lambda s:re.compile(r'\b(?:%s)\b'%s,re.I)
SIG={
 'br_orth':re.compile(r'\w*[ôê][mn][aeiou]\w*',re.I),'pt_orth':re.compile(r'\w*[óé][mn][aeiou]\w*',re.I),
 'br_lex':W('você|vocês|a gente|ônibus|trem|banheiro|celular|conosco|registro|fato|bebê|time|garoto|garota|xícara|geladeira|café da manhã|terno|sorvete|contato|equipe|ação|ótimo|caminhão|polonês|esporte|moça'),
 'pt_lex':W('connosco|facto|factos|autocarro|comboio|telemóvel|rapariga|raparigas|pequeno-almoço|casa de banho|contacto|bebé|equipa|registo|chávena|frigorífico|gelado|camião|desporto|húmido|óptimo|acção|direcção|actor|actual|vós|vosso|sítio|miúdo|miúda|miúdos'),
 'br_ger':re.compile(r'\b(?:est[aáãou]\w*|ficou|ficava)\s+\w+[aei]ndo\b',re.I),
 'pt_inf':re.compile(r'\b(?:est[aáãou]\w*|ficou|ficava)\s+a\s+\w+[aei]r\b',re.I)}
STOP={'pt':W('não|uma|com|que|para|os|mais|ele|foi|seu'),'en':W('the|and|of|was|with|that|his|her|you|for'),
 'es':W('el|los|las|una|con|pero|del|muy|más|era|y'),'fr':W('le|les|des|une|est|dans|pas|vous|et|avec'),
 'it':W('il|che|di|una|per|sono|della|con|gli|era'),'de':W('der|die|und|das|nicht|ist|mit|ich|ein|sie')}
def cover(src,dst):
    im=Image.open(src); im.draft('RGB',(512,768)); im=im.convert('RGB'); ow,oh=im.size
    im.thumbnail((300,400),Image.BILINEAR,reducing_gap=2.0); im.save(dst,'WEBP',quality=78,method=2)
    w,h=im.size
    edge=im.crop((0,0,max(2,w//14),h)).resize((1,24),Image.BOX); px=sorted(edge.getdata() if not hasattr(edge,'get_flattened_data') else edge.get_flattened_data(),key=sum); bg=px[len(px)//2]
    p=im.resize((48,64),Image.BOX).quantize(8); pal=p.getpalette(); cs=[(n,tuple(pal[i*3:i*3+3])) for n,i in p.getcolors()]
    cs.sort(reverse=True); return {'ar':round(ow/oh,3),'bg':bg,'pal':[c for n,c in cs[:6]]}
def one(rel):
    r={'dir':rel}
    try:
        d=os.path.join(LIB,rel); m=re.search(r'\((\d+)\)$',rel); r['id']=int(m.group(1)); fs=os.listdir(lp(d))
        bk=[f for f in fs if f.lower().endswith(('.kepub','.epub'))]; r['files']=bk
        cj=os.path.join(d,'cover.jpg')
        if 'cover.jpg' in fs:
            try: r.update(cover(lp(cj),os.path.join(COV,'%d.webp'%r['id'])))
            except Exception as e: r['cover_err']=repr(e)[:150]
        if not bk: r['err']='sem livro'; return r
        fp=lp(os.path.join(d,bk[0])); r['size']=os.path.getsize(fp)
        with zipfile.ZipFile(fp) as z:
            names=set(z.namelist())
            try: opf=re.search(r'full-path="([^"]+)"',z.read('META-INF/container.xml').decode('utf8','replace')).group(1)
            except Exception: opf=next(n for n in names if n.lower().endswith('.opf'))
            ob=z.read(unquote(opf))
            side=os.path.join(d,'metadata.opf')
            roots=[ET.fromstring(ob)]
            if 'metadata.opf' in fs: roots.insert(0,ET.fromstring(open(lp(side),'rb').read()))
            for root in roots:
                g=lambda t:[(e.text or '').strip() for e in root.iter(DC+t) if (e.text or '').strip()]
                for k,t in (('title','title'),('authors','creator'),('lang','language'),('date','date'),('pub','publisher'),('subj','subject'),('desc','description'),('ident','identifier')):
                    if not r.get(k): r[k]=g(t)
                for e in root.iter(OP+'meta'):
                    n=e.get('name') or e.get('property') or ''; v=e.get('content') or (e.text or '').strip()
                    if n=='calibre:series' or n=='belongs-to-collection': r.setdefault('series',v)
                    elif n in('calibre:series_index','group-position'): r.setdefault('sidx',v)
                    elif n in('calibre:rating','dcterms:modified','calibre:timestamp'): r.setdefault(n,v)
            root=roots[-1]; man={e.get('id'):e.get('href') for e in root.iter(OP+'item')}; base=posixpath.dirname(opf)
            sp=[posixpath.normpath(posixpath.join(base,unquote(man[e.get('idref')]))) for e in root.iter(OP+'itemref') if man.get(e.get('idref'))]
            sp=[s for s in sp if s in names]
            r['chars']=sum(z.getinfo(s).file_size for s in sp); cache={}
            def T(s):
                if s not in cache: cache[s]=text(z.read(s)[:400000])
                return cache[s]
            # ficha tecnica
            ft=[]
            for s in sp[:8]+sp[-4:]:
                t=T(s)[:9000]
                if re.search(r'©|copyright|isbn|título original|edição|depósito legal',t,re.I): ft.append(t[:2500])
            r['ficha']=' || '.join(ft)[:4500]
            big=sorted(sp,key=lambda s:-z.getinfo(s).file_size)[:4]; smp=' '.join(T(s)[:45000] for s in big)
            r['nsmp']=len(smp); r['sig']={k:len(v.findall(smp)) for k,v in SIG.items()}; r['stop']={k:len(v.findall(smp)) for k,v in STOP.items()}
            r['open']=smp[2000:2300]
    except Exception as e: r['err']=repr(e)[:200]
    return r
def dirs():
    o=[]
    for a in os.scandir(LIB):
        if not a.is_dir() or a.name.startswith('.') or os.path.abspath(os.path.join(LIB,a.name))==APP: continue
        for b in os.scandir(lp(a.path)):
            if b.is_dir() and re.search(r'\(\d+\)$',b.name): o.append(a.name+'/'+b.name)
    return o
if __name__=='__main__':
    sys.stdout.reconfigure(encoding='utf8'); os.makedirs(COV,exist_ok=True); os.makedirs(os.path.dirname(OUT),exist_ok=True)
    A=sys.argv; opt=lambda k,d:int(A[A.index(k)+1]) if k in A else d
    done=set()
    if os.path.exists(OUT): done={json.loads(l)['dir'] for l in open(OUT,encoding='utf8')}
    t=time.time(); todo=[d for d in dirs() if d not in done]; n=opt('--sample',0)
    if n: random.seed(1); todo=random.sample(todo,min(n,len(todo)))
    print('por fazer',len(todo),'listagem %.1fs'%(time.time()-t),flush=True)
    with ProcessPoolExecutor(opt('--workers',max(2,min(9,(os.cpu_count() or 4)-1)))) as ex, open(OUT,'a',encoding='utf8') as f:
        for i,r in enumerate(ex.map(one,todo,chunksize=12),1):
            f.write(json.dumps(r,ensure_ascii=False)+'\n')
            if i%1000==0: f.flush(); print(i,'%.0fs'%(time.time()-t),flush=True)
    print('fim %.0fs'%(time.time()-t))
