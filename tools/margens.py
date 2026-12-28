"""Detecta margens lisas (brancas ou pretas) coladas as capas e recorta-as em app/covers.
Guarda os recortes em build/margens.json; build.py usa-os para a proporcao do livro. Uso: python -I tools/margens.py [--gravar]"""
import site,sys,os,json;sys.path.append(site.getusersitepackages())
from PIL import Image
from multiprocessing import Pool
AQ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CV=os.path.join(AQ,'app','covers');OUT=os.path.join(AQ,'build','margens.json')
def lado(px,n,m,q=.86):
    """px(i,j): i = distancia ao bordo, j = ao longo dele. Devolve a largura da margem, so se acabar numa aresta nitida."""
    c=px(0,m//2)
    if not(min(c)>238 or max(c)<14): return 0
    igual=lambda p:max(abs(p[k]-c[k]) for k in range(3))<14
    J=range(0,m,max(1,m//90));i=0
    while i<n*.45 and sum(igual(px(i,j)) for j in J)>=len(J)*.985: i+=1
    if i<max(3,n*.018) or i>=n*.45: return 0
    k=min(n-1,i+3)
    return i+1 if sum(not igual(px(k,j)) for j in J)>=len(J)*q else 0
def ver(f):
    try: im=Image.open(os.path.join(CV,f)).convert('RGB')
    except Exception: return None
    w,h=im.size;P=im.load()
    def quatro(l,t,r,b,q):
        H=h-t-b;W=w-l-r
        return (lado(lambda i,j:P[i,t+j],w,H,q),lado(lambda i,j:P[l+j,i],h,W,q),lado(lambda i,j:P[w-1-i,t+j],w,H,q),lado(lambda i,j:P[l+j,h-1-i],h,W,q))
    # primeiro uma estimativa larga; depois cada lado e confirmado so dentro do recorte dos outros
    k=quatro(0,0,0,0,.6)
    if w-k[0]-k[2]<w*.4 or h-k[1]-k[3]<h*.4: return None
    for _ in range(3): k=quatro(*k,.86)
    l,t,r,d=k;a,b=l,w-r
    if b-a<w*.4: return None
    if not(l or r or t or d) or h-t-d<h*.4: return None
    ar=(b-a)/(h-t-d)
    if not .5<ar<1.05: return None
    im=im.crop((a,t,b,h-d));e=im.crop((0,0,max(2,(b-a)//14),h-t-d)).resize((1,24),Image.BOX);bg=sorted((e.getpixel((0,y)) for y in range(24)),key=sum)[12] if l else None
    if '--gravar' in sys.argv: im.save(os.path.join(CV,f),'WEBP',quality=88,method=4)
    return f[:-5],[round(l/w,4),round(t/h,4),round(r/w,4),round(d/h,4),bg]
if __name__=='__main__':
    ja=json.load(open(OUT)) if os.path.exists(OUT) else {}
    fs=[f for f in os.listdir(CV) if f.endswith('.webp') and f[:-5] not in ja]
    with Pool(8) as p: novo=dict(x for x in p.imap_unordered(ver,fs,64) if x)
    print(len(fs),'capas vistas,',len(novo),'com margem')
    if '--gravar' in sys.argv: os.makedirs(os.path.dirname(OUT),exist_ok=True);json.dump(ja|novo,open(OUT,'w'))
    else: json.dump(novo,open(os.path.join(AQ,'build','margens_teste.json'),'w'))
