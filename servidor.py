"""Servidor local do Alfarrabista (so aceita ligacoes deste computador)."""
import http.server,json,os,re,sys,threading,time,webbrowser,mimetypes
from urllib.parse import unquote,urlsplit
AQUI=os.path.dirname(os.path.abspath(__file__))
def calibre():
    # pasta do Calibre: variavel ALFARRABISTA_CALIBRE, senao config.json, senao a pasta acima desta
    f=os.path.join(AQUI,'config.json'); p=os.environ.get('ALFARRABISTA_CALIBRE') or (json.load(open(f,encoding='utf-8-sig')).get('calibre') if os.path.exists(f) else '')
    return os.path.abspath(p or os.path.dirname(AQUI))
LIB=calibre(); APP=os.path.join(AQUI,'app')
MUS=os.path.join(AQUI,'musica'); LISTAS=os.path.join(AQUI,'listas'); PORTA=int(os.environ.get('BIBLIOTECA_PORTA','8765'))
AUDIO=('.mp3','.ogg','.m4a','.wav','.flac','.opus','.webm')
if not os.path.exists(os.path.join(APP,'data','caminhos.json')): sys.exit('Ainda nao ha catalogo. Corre primeiro: python preparar.py "pasta do Calibre"   (ou: python preparar.py --demo)')
CAM={int(k):v for k,v in json.load(open(os.path.join(APP,'data','caminhos.json'),encoding='utf8')).items()}
mimetypes.add_type('image/webp','.webp'); mimetypes.add_type('font/woff2','.woff2'); mimetypes.add_type('text/javascript','.js')
lp=lambda p:'\\\\?\\'+os.path.abspath(p) if os.name=='nt' else p
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a): pass
    def ok_host(self):
        o=self.headers.get('Origin'); hs=('localhost:%d'%PORTA,'127.0.0.1:%d'%PORTA)
        return self.headers.get('Host') in hs and (not o or o in['http://'+h for h in hs])
    def corpo(self,code,b,ct='application/json; charset=utf-8',**h):
        self.send_response(code); self.send_header('Content-Type',ct); self.send_header('Content-Length',str(len(b)))
        for k,v in h.items(): self.send_header(k.replace('_','-'),v)
        self.end_headers()
        if self.command!='HEAD': self.wfile.write(b)
    def ficheiro(self,base,rel,cache):
        p=os.path.abspath(os.path.join(base,rel))
        if os.path.commonpath([p,os.path.abspath(base)])!=os.path.abspath(base) or not os.path.isfile(lp(p)): return self.corpo(404,b'{}')
        ct=mimetypes.guess_type(p)[0] or 'application/octet-stream'
        if ct.startswith('text/'): ct+='; charset=utf-8'
        n=os.path.getsize(lp(p)); m=re.match(r'bytes=(\d*)-(\d*)$',self.headers.get('Range') or '')
        with open(lp(p),'rb') as f:
            if m and (m[1] or m[2]):
                a=int(m[1]) if m[1] else max(0,n-int(m[2])); b=min(int(m[2]) if m[1] and m[2] else n-1,n-1)
                if a>b: return self.corpo(416,b'',Content_Range='bytes */%d'%n)
                f.seek(a); return self.corpo(206,f.read(b-a+1),ct,Content_Range='bytes %d-%d/%d'%(a,b,n),Accept_Ranges='bytes')
            self.corpo(200,f.read(),ct,Cache_Control=cache,Accept_Ranges='bytes')
    def do_GET(self):
        if not self.ok_host(): return self.corpo(403,b'{}')
        u=unquote(urlsplit(self.path).path)
        try:
            if u=='/api/musica': return self.corpo(200,json.dumps(sorted(f for f in (os.listdir(MUS) if os.path.isdir(MUS) else []) if f.lower().endswith(AUDIO))).encode(),Cache_Control='no-store')
            if u.startswith('/musica/'): return self.ficheiro(MUS,u[8:],'no-cache')
            m=re.match(r'/capa/(\d+)$',u)
            if m:
                d=CAM.get(int(m[1])); return self.ficheiro(LIB,d['dir']+'/cover.jpg','max-age=86400') if d else self.corpo(404,b'{}')
            self.ficheiro(APP,'index.html' if u=='/' else u.lstrip('/'),'max-age=86400' if u.startswith(('/covers/','/fonts/')) else 'no-cache')
        except (ConnectionError,TimeoutError): pass
        except ValueError: self.corpo(404,b'{}')
    do_HEAD=do_GET
    def do_POST(self):
        n=int(self.headers.get('Content-Length') or 0)
        if not self.ok_host() or n>4_000_000 or 'json' not in (self.headers.get('Content-Type') or ''): self.close_connection=True; return self.corpo(403,b'{}')
        b=self.rfile.read(n)
        if self.path!='/api/exportar': return self.corpo(404,b'{}')
        try: pedidos=json.loads(b)['livros']; assert isinstance(pedidos,list) and pedidos
        except Exception: return self.corpo(400,b'{}')
        itens=[]
        for x in pedidos:
            c=CAM.get(int(x['id']))
            if c: itens.append({k:x.get(k) for k in('id','titulo','autor','ano','lingua','seccao','no_kobo')}|{'ficheiro':c['dir']+'/'+c['f']})
        os.makedirs(LISTAS,exist_ok=True); base='lista_'+time.strftime('%Y-%m-%d_%H-%M-%S')
        json.dump({'criada':time.strftime('%Y-%m-%d %H:%M'),'biblioteca':LIB,'total':len(itens),'livros':itens},open(os.path.join(LISTAS,base+'.json'),'w',encoding='utf8'),ensure_ascii=False,indent=1)
        L=['LIVROS PARA O KOBO  -  %s  -  %d livros'%(time.strftime('%d/%m/%Y %H:%M'),len(itens)),'']
        for i,x in enumerate(itens,1): L+=['%3d. %s'%(i,x['titulo']),'     %s%s  [%s]%s'%(x['autor'],', %s'%x['ano'] if x['ano'] else '',x['lingua'],'  (ja esta no Kobo)' if x['no_kobo'] else ''),'     id %d | %s'%(x['id'],x['ficheiro']),'']
        open(os.path.join(LISTAS,base+'.txt'),'w',encoding='utf-8-sig').write('\n'.join(L))
        self.corpo(200,json.dumps({'ficheiro':base+'.txt','pasta':LISTAS,'total':len(itens)}).encode())
class S(http.server.ThreadingHTTPServer): daemon_threads=True; allow_reuse_address=False; request_queue_size=64
if __name__=='__main__':
    url='http://localhost:%d/'%PORTA
    try: s=S(('127.0.0.1',PORTA),H)
    except OSError:
        print('A biblioteca ja esta aberta em',url); webbrowser.open(url); sys.exit()
    print('Biblioteca aberta em',url,'\nFecha esta janela para encerrar.',flush=True)
    if '--sem-browser' not in sys.argv: threading.Timer(.4,webbrowser.open,(url,)).start()
    try: s.serve_forever()
    except KeyboardInterrupt: pass
