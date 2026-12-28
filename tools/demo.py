"""Cria em demo/ uma biblioteca do Calibre inventada (titulos, autores e capas gerados), para experimentar e para imagens.
Uso: python -I tools/demo.py [quantos]"""
import html,os,random,site,sys,zipfile; sys.path.append(site.getusersitepackages())
from PIL import Image,ImageDraw,ImageFont
APP=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DST=os.path.join(APP,'demo'); R=random.Random(7)
NOMES='Alda Baltasar Clemente Dulce Eurico Florinda Gaspar Hermínia Ilídio Jacinta Leopoldo Mafalda Narciso Olímpia Plácido Quitéria Romeu Serafina Tristão Ursulina Valério Zulmira'.split()
APEL='Alcaforado Bensaúde Carvalhosa Dornelas Esmeriz Falcato Gavião Hortelão Infanção Juromenha Lamarosa Malafaia Navalhas Olaio Penaguião Quintanilha Rebordão Salgueiral Trigueiros Urze Vilarinho Zambujal'.split()
COISA='o Farol|a Casa|o Relógio|a Estação|o Jardim|a Ponte|o Inverno|a Carta|o Moinho|a Ilha|o Comboio|a Biblioteca|o Espelho|a Maré|o Retrato|a Noite|o Mapa|a Rua|o Bosque|a Herança'.split('|')
DE='de Sal|das Cinzas|sem Nome|do Norte|dos Ausentes|de Vidro|das Andorinhas|ao Fundo da Rua|do Último Outono|de Novembro|dos Corvos|da Montanha|que Ninguém Viu|de Papel|das Sete Portas|do Avô|em Chamas|da Meia-Noite'.split('|')
SEC=[('Policial','Um inspetor segue as pistas de um crime que toda a cidade prefere esquecer.'),('Terror','Uma casa assombrada guarda um segredo aterrador.'),('Ficção científica','Num futuro próximo, uma nave espacial perde o rumo entre planetas.'),('Fantasia','Dragões, uma profecia e um reino à beira do fim.'),('Romance','Uma paixão improvável muda duas vidas.'),('Romance histórico','Na corte do século XVIII, um duque esconde uma traição.'),('Jovem adulto','Um adolescente descobre no liceu quem quer ser.'),('Infantil','Uma aventura para crianças e pequenos leitores.'),('Poesia','Poemas e sonetos sobre o mar e a memória.'),('Filosofia','Um ensaio de filosofia sobre o tempo.'),('História','Um historiador relata a batalha que mudou o império.'),('Psicologia','Um psicólogo escreve sobre ansiedade e emoções.'),('Culinária','Receitas simples para comer bem.'),('Memórias','Memórias e testemunho de uma vida longa.'),('Arte','Pintura, fotografia e cinema explicados com humor.')]
CORES=[(110,32,30),(28,62,50),(30,46,84),(150,96,36),(70,36,74),(38,38,42),(196,178,142),(132,58,34),(60,84,92),(168,140,60),(92,24,48),(222,210,184)]
F=lambda n,z:ImageFont.truetype(os.path.join(APP,'app','fonts',n),z)
try: FT,FA=F('eb-garamond-latin-600-normal.woff2',54),F('cinzel-latin-400-normal.woff2',24)
except OSError: FT,FA=ImageFont.load_default(54),ImageFont.load_default(24)
def capa(t,a,p):
    c=R.choice(CORES); claro=sum(c)>420; o=(48,30,20) if claro else (228,200,138); im=Image.new('RGB',(480,720),c); d=ImageDraw.Draw(im); k=R.randrange(5); m=tuple(int(x*.8) if claro else min(255,int(x*1.35)+8) for x in c)
    cx,cy=240,470
    if k==0: [d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=m,width=5) for r in range(20,175,18)]
    elif k==1: d.ellipse((130,330,350,550),fill=o); d.polygon([(0,720),(0,560),(150,470),(290,580),(400,500),(480,560),(480,720)],fill=m)
    elif k==2: [d.line((x,330,x+R.randint(-40,40),640),fill=m,width=9) for x in range(60,440,26)]
    elif k==3: [d.polygon([(cx,cy-r),(cx+r,cy),(cx,cy+r),(cx-r,cy)],outline=o if r%60 else m,width=4) for r in range(30,190,30)]
    else: [d.ellipse((x-7,y-7,x+7,y+7),fill=m) for x in range(70,430,34) for y in range(330,640,34)]
    d.rectangle((22,22,457,697),outline=o,width=3); d.rectangle((32,32,447,687),outline=o,width=1); y=80; l=''
    for w in t.split()+[None]:
        if w is None or d.textlength((l+' '+w).strip(),font=FT)>370: d.text((240,y),l,font=FT,fill=o,anchor='ma'); y+=60; l=w or ''
        else: l=(l+' '+w).strip()
    d.text((240,640),a.upper(),font=FA,fill=o,anchor='ma'); im.save(p,quality=88)
def main():
    n=int(sys.argv[1]) if len(sys.argv)>1 else 3000
    if os.path.exists(DST): sys.exit('A pasta demo ja existe; apaga-a se a quiseres refazer.')
    aut=[]
    while len(aut)<max(1,n//6):
        x=R.choice(NOMES)+' '+R.choice(APEL)
        if x not in aut: aut.append(x)
        elif len(aut)>=len(NOMES)*len(APEL): break
    por={a:R.choice(SEC) for a in aut}
    for i in range(1,n+1):
        a=R.choice(aut); g,s=por[a]; t=R.choice(COISA)+' '+R.choice(DE); t=t[0].upper()+t[1:]; y=R.randint(1890,2024); l=R.choices(['pt','en'],[9,1])[0]
        d=os.path.join(DST,a,'%s (%d)'%(t,i)); os.makedirs(d); capa(t,a,os.path.join(d,'cover.jpg')); e=html.escape
        opf='<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="2.0" unique-identifier="i"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="i">demo-%d</dc:identifier><dc:title>%s</dc:title><dc:creator>%s</dc:creator><dc:language>%s</dc:language><dc:date>%d-01-01</dc:date><dc:publisher>Livros Inventados</dc:publisher><dc:subject>%s</dc:subject><dc:description>%s</dc:description></metadata><manifest><item id="t" href="t.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="t"/></spine></package>'%(i,e(t),e(a),l,y,g,e(s+' Livro inventado para a demonstração do Alfarrabista.'))
        with zipfile.ZipFile(os.path.join(d,'%s - %s.epub'%(t,a)),'w',zipfile.ZIP_DEFLATED) as z:
            z.writestr('mimetype','application/epub+zip',zipfile.ZIP_STORED); z.writestr('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="c.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
            z.writestr('c.opf',opf); z.writestr('t.xhtml','<html xmlns="http://www.w3.org/1999/xhtml"><head><title>x</title></head><body>'+'<p>Texto de demonstração.</p>'*R.randint(3000,40000)+'</body></html>')
        if i%500==0: print(i,'livros',flush=True)
if __name__=='__main__': main()
