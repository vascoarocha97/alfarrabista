"""Marca na biblioteca os livros que estao no Kobo ligado por USB (so le o Kobo, nao altera nada la).
Uso: python -I tools/kobo.py [--gravar]"""
import collections,glob,json,os,re,string,sys,unicodedata
APP=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def calibre():
    # pasta do Calibre: variavel ALFARRABISTA_CALIBRE, senao config.json, senao a pasta acima desta
    f=os.path.join(APP,'config.json'); p=os.environ.get('ALFARRABISTA_CALIBRE') or (json.load(open(f,encoding='utf-8-sig')).get('calibre') if os.path.exists(f) else '')
    return os.path.abspath(p or os.path.dirname(APP))
BIB=calibre();LJ=os.path.join(APP,'app','data','livros.json')
sys.stdout.reconfigure(encoding='utf8')
nk=lambda s:re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c)).lower()).strip()
SITIOS=[l+':/' for l in string.ascii_uppercase] if os.name=='nt' else glob.glob('/Volumes/*/')+glob.glob('/media/*/*/')+glob.glob('/run/media/*/*/')
raiz=next((p for p in SITIOS if os.path.isdir(p+'.kobo')),None)
if not raiz: sys.exit('Kobo nao encontrado: liga-o por USB e toca em "Ligar" no ecra.')
D=json.load(open(LJ,encoding='utf8'));pos={v:i for i,v in enumerate(D['id'])};cam=collections.defaultdict(list)
for a in os.scandir(BIB):
    if not a.is_dir() or os.path.abspath(a.path)==APP: continue
    for l in os.scandir(a.path):
        m=re.search(r'\((\d+)\)$',l.name)
        if not m or not l.is_dir() or int(m[1]) not in pos: continue
        for f in os.scandir(l.path):
            if f.name.lower().endswith(('.kepub','.epub')): cam[a.name.lower(),os.path.splitext(re.sub(r'\.kepub\.epub$','.epub',f.name.lower()))[0]].append((int(m[1]),f.stat().st_size))
tem=set();falta=[];n=0
for r,ds,fs in os.walk(raiz):
    ds[:]=[d for d in ds if not d.startswith('.') and d!='System Volume Information']
    for f in fs:
        m=re.match(r'(.+?)(?:\.kepub)?\.(?:epub|kepub)$',f,re.I)
        if not m: continue
        n+=1;aut=os.path.relpath(r,raiz).split(os.sep)[0];st=m[1].lower();z=os.path.getsize(os.path.join(r,f));c=cam.get((aut.lower(),st),[])
        s=re.search(r' \((\d+)\)$',st)
        if s and int(s[1]) in pos: c=[(int(s[1]),z)]
        if len(c)>1: c=[x for x in c if x[1]==z] or c
        if c: tem.update(x[0] for x in c);continue
        # nome diferente: procura pelo titulo dentro do mesmo autor
        t=nk(m[1].rsplit(' - ',1)[0]);q=[D['id'][i] for i in range(D['n']) if nk(aut) in nk(D['a'][i]) and nk(D['t'][i])==t]
        if q: tem.update(q)
        else: falta.append(aut+'/'+f)
exactos=len(tem)
# outras edicoes do mesmo livro, na mesma lingua, tambem contam como "ja no Kobo"
ch=lambda i:(nk(D['t'][i]),nk(D['a'][i]),D['l'][i]);C={ch(pos[b]) for b in tem};novo=[int(ch(i) in C) for i in range(D['n'])]
print(n,'livros no Kobo em',raiz,'|',exactos,'encontrados na biblioteca |',sum(novo),'marcados, com outras edicoes | antes:',sum(D['k']))
for f in falta: print('  sem par:',f)
w=lambda i:D['t'][i]+' - '+D['a'][i]
for nome,L in(('passam a estar',[i for i in range(D['n']) if novo[i] and not D['k'][i]]),('deixam de estar',[i for i in range(D['n']) if D['k'][i] and not novo[i]])):
    print(nome+':',len(L));[print('   ',w(i)) for i in L[:200]]
if '--gravar' in sys.argv:
    json.dump(sorted(D['id'][i] for i in range(D['n']) if novo[i]),open(os.path.join(APP,'build','no_kobo.json'),'w'))
    D['k']=novo;t=LJ+'.novo';open(t,'w',encoding='utf8').write(json.dumps(D,ensure_ascii=False,separators=(',',':')));os.replace(t,LJ);print('gravado')
