"""Prepara o Alfarrabista: le a biblioteca do Calibre (sem a alterar) e gera o catalogo, as capas e a luz.
Uso:  python preparar.py "C:/Users/eu/Biblioteca do Calibre"
      python preparar.py           (volta a usar a mesma pasta; so le os livros novos)
      python preparar.py --demo    (biblioteca inventada, para experimentar)"""
import json,os,re,shutil,struct,subprocess,sys
AQUI=os.path.dirname(os.path.abspath(__file__)); CFG=os.path.join(AQUI,'config.json'); DADOS=os.path.join(AQUI,'app','data')
def corre(*a):
    print('\n>',' '.join(a[1:]),flush=True)
    if subprocess.run(a,cwd=AQUI,env={**os.environ,'PYTHONIOENCODING':'utf-8','ALFARRABISTA_CALIBRE':''}).returncode: sys.exit('Parou aqui: ve o erro acima.')
def py(f,*a): corre(sys.executable,'-I','tools/'+f,*a)
def alcovas():
    d=json.load(open(os.path.join(DADOS,'livros.json'),encoding='utf8')); c={}
    for s in d['s']: c[s]=c.get(s,0)+1
    t=sum(-(-n//720) for n in c.values()); return (t+t%2)//2
def eCalibre(p):
    # Autor/Titulo (numero)
    return os.path.isdir(p) and any(re.search(r'\(\d+\)$',b.name) for a in os.scandir(p) if a.is_dir() and os.path.abspath(a.path)!=AQUI for b in os.scandir(a.path) if b.is_dir())
def main():
    if '-h' in sys.argv or '--help' in sys.argv: return print(__doc__)
    try: import PIL
    except ImportError: sys.exit('Falta o Pillow: python -m pip install -r requirements.txt')
    if not shutil.which('node'): sys.exit('Falta o Node.js (calcula a luz da sala): https://nodejs.org')
    a=[x for x in sys.argv[1:] if not x.startswith('--')]; antes=json.load(open(CFG,encoding='utf-8-sig')).get('calibre') if os.path.exists(CFG) else None
    if '--demo' in sys.argv:
        p=os.path.join(AQUI,'demo')
        if not os.path.isdir(p): py('demo.py')
    elif a: p=os.path.abspath(a[0])
    else: p=antes or os.path.dirname(AQUI)
    if not eCalibre(p): sys.exit('Nao encontrei uma biblioteca do Calibre em '+p+'\n'+__doc__)
    if antes and os.path.normcase(os.path.abspath(antes))!=os.path.normcase(p):
        # outra biblioteca: os numeros dos livros ja nao sao os mesmos
        for x in('build/raw.jsonl','build/margens.json','build/no_kobo.json','build/titulos.json'):
            if os.path.exists(os.path.join(AQUI,x)): os.replace(os.path.join(AQUI,x),os.path.join(AQUI,x+'.antes'))
        shutil.rmtree(os.path.join(AQUI,'app','covers'),ignore_errors=True)
    json.dump({'calibre':p},open(CFG,'w',encoding='utf8'),ensure_ascii=False)
    os.makedirs(DADOS,exist_ok=True)
    py('extract.py'); py('margens.py','--gravar'); py('build.py','--gravar')
    luz=os.path.join(DADOS,'luz.bin'); A=alcovas()
    if not os.path.exists(luz) or struct.unpack('<8f',open(luz,'rb').read(32))[4]!=A:
        print('\nA calcular a luz da sala (uma vez, pode demorar alguns minutos)...'); corre('node','tools/luz.mjs')
    print('\nPronto. Para abrir: python servidor.py')
if __name__=='__main__': main()
