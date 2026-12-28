"""raw.jsonl -> app/data: classifica por seccao, detecta PT/BR, ordena e gera o catalogo e o atlas de capas."""
import json,re,os,sys,math,unicodedata,html,collections as C,site
sys.stdout.reconfigure(encoding='utf8'); sys.path.append(site.getusersitepackages())
HERE=os.path.dirname(os.path.abspath(__file__)); APP=os.path.dirname(HERE); D=os.path.join(APP,'app','data')
R=[json.loads(l) for l in open(os.path.join(APP,'build','raw.jsonl'),encoding='utf8') if l.endswith('}\n')]
R=list({r['id']:r for r in R if r.get('id')}.values())
ACC=re.compile('[\u0300-\u036f]')
na=lambda s:ACC.sub('',unicodedata.normalize('NFD',s)).lower()
nk=lambda s:re.sub(r'[^a-z0-9]+',' ',na(s)).strip()
SEC=['Literatura Portuguesa e Lusófona','Clássicos Universais','Literatura Estrangeira Contemporânea','Policial e Thriller','Terror e Gótico','Ficção Científica e Distopia','Fantasia','Romance','Romance Histórico','Jovem Adulto','Infantil e Juvenil','Poesia e Teatro','Filosofia e Ideias','História e Guerra','Política e Sociedade','Economia e Gestão','Ciência e Natureza','Psicologia e Relações','Desenvolvimento Pessoal','Saúde, Corpo e Cozinha','Espiritualidade e Religião','Memórias e Biografias','Artes, Viagens e Humor']
LUS,CLA,EST,POL,TER,SFI,FAN,ROM,HIS,YA,INF,POE,FIL,HST,SOC,ECO,CIE,PSI,DEV,SAU,ESP,MEM,ART=range(len(SEC))
FIC={LUS,CLA,EST,POL,TER,SFI,FAN,ROM,HIS,YA}
TAGR=[(POL,3,r'policial|thriller|mystery|crime\b|suspense|detective|espionage|misterio|sleuth|spy'),
(TER,3.4,r'\bhorror|\bterror(?!is)|gothic|gotic'),(SFI,4,r'science fiction|ficcao cientifica(?! (e|&) fantasia)|dystopi|distopi|sci fi|cyberpunk'),
(FAN,2.8,r'fantas(?!tica)|magic|dragons|sobrenatural|vampir|high fantasy|fae\b|literatura fantastica'),(ROM,2.2,r'^romance$|love|erotic|chick lit|dark romance|romantic|romances contemporaneos|new adult|enemies to lovers|sports romance'),
(HIS,3,r'historical fiction|romance historico|historical romance|regency|ficcao historica'),(HIS,1.2,r'^historical$|^historico$'),
(YA,3,r'young adult|jovem adulto|\bya\b|adolescen|teen'),(INF,4,r'children|infantil|juvenile|juvenil|middle grade|kids|picture book|infancia'),
(POE,4.5,r'poetry|poesia|teatro|\bplays\b|poemas|theatre|theater|drama$'),(FIL,3.2,r'philosoph|filosofi|essays|ensaio'),
(HST,2.6,r'^history|^historia$|world war|guerra|military|\bwar\b|holocaust|militar|historia de|european history'),
(SOC,3,r'politic|sociolog|social science|ciencias sociais|feminis|estudos sociais|journalism|current affairs|true crime|law\b|direito|jornalismo|sociedade'),
(ECO,4,r'business|econom|gestao|finan|leadership|management|marketing|entrepreneur|careers|carreira|investing|lideranca'),
(CIE,3.6,r'^science$|ciencia$|ciencias e natureza|nature|physics|biology|mathemat|astronom|technology|popular science|evolution|matematica|animals|computers'),
(PSI,3.2,r'psycholog|psicolog|parenting|relationships|pais e filhos|ser pais|family relationships|saude mental|psychiatr|neuroscience|education|educacao|marriage'),
(DEV,4,r'self help|auto ?ajuda|personal growth|desenvolvimento pessoal|motivat|personal development|productivity|success'),
(SAU,3.6,r'^health|saude|diet|cook|culinar|cozinha|food|nutrition|fitness|exercise|running|comida|medic(al|ina)|receitas'),
(ESP,4,r'spiritual|religi|espiritual|body mind|angels|christian|bible|new age|nova era|occult|theology|espirit|astrolog|buddhis|tarot|afterlife|igreja'),
(MEM,3.8,r'biograph|biografi|memoir|memorias|autobiogr|personal memoirs|cronicas|diarios'),
(ART,3.4,r'^art$|^arte$|arts?\b|music|musica|travel|viage|photograph|architect|humou?r|humoristic|comics|graphic novel|sports|desporto|futebol|cinema|crafts|design|hobbies|games|banda desenhada|reference|referencias|language arts|linguas'),
(CLA,3.2,r'^classic|classico'),(EST,1.2,r'literary|literary fiction|autores estrangeiros|literatura estrangeira|contemporary fiction|^contemporary$|short stories|contos')]
TAGR=[(s,w,re.compile(x)) for s,w,x in TAGR]
TXT=[(POL,1.3,r'inspe[ct]+or|detective|assassin|homicidio|investigacao policial|serial killer|assassino em serie|\bcrime|suspense|\bcia\b|\bfbi\b|thriller|policial|cadaver|desaparec'),
(TER,1.6,r'\bterror\b|assombrad|horror|aterrador|gotico'),(SFI,1.6,r'distop|ficcao cientifica|planeta|galax|inteligencia artificial|nave espacial|futuro proximo|pos-apocal'),
(FAN,1.5,r'\bmagia|dragoes|dragao|feiticeir|vampir|reino\b|bruxa|elfos|\bfae\b|magic[oa]s?\b|profecia|lobisom'),
(ROM,1.4,r'atracao|paixao|apaixon|sedutor|sexy|bilionari|milionari|quimica entre|noiva|irresistivel|namorad|coracao partido|desejo'),
(HIS,1.4,r'\bduque|\bconde\b|visconde|lady |lord |lorde|seculo x|romance historico|\bcorte\b|regencia|1[4-8]\d\d'),
(INF,1.7,r'criancas|pequenos leitores|anos de idade|para os mais novos|plano nacional de leitura.{0,60}(ano|1|2)|a partir dos \d'),
(YA,1.2,r'adolescente|liceu|escola secundaria|secundario|jovens leitores'),(POE,2.4,r'poemas|poesia|\bpoeta|peca de teatro|sonetos|versos'),
(FIL,1.7,r'filosof|ensaio'),(HST,1.5,r'historiador|segunda guerra|guerra mundial|imperio|estado novo|descobrimentos|batalha|monarquia|salazar|ditadura'),
(SOC,1.4,r'politic|democraci|sociedade|capitalis|racis|feminis|geopolit|jornalist'),(ECO,1.9,r'empresa|negocio|economi|dinheiro|lideranca|gestor|investi(r|mento)|vendas'),
(CIE,1.7,r'cientista|universo|biolog|evolucao|cerebro|fisica|matematica|natureza'),(PSI,1.6,r'psicolog|psiquiat|\bpais\b.{0,40}filhos|emocoes|ansiedade|depressao|terapeut'),
(DEV,1.7,r'habitos|autoestima|objetivos|motivac|sucesso|melhor versao|produtividade|dicas'),(SAU,1.9,r'receitas|alimenta[cr]|dieta|nutric|saudavel|emagrec|medic[oa] '),
(ESP,1.7,r'espiritual|\bdeus\b|\balma\b|anjos|jesus|papa |oracao|meditac|biblia|energia'),(MEM,1.8,r'biografia|autobiograf|memorias|testemunho|historia real|historia veridica|diario|cronicas'),
(ART,1.6,r'humor|viagem|fotograf|musica|cinema|futebol|pintura|guia ')]
TXT=[(s,w,re.compile(x)) for s,w,x in TXT]
AUT={CLA:'dostoi|dostoy|tolst|tchekhov|chekhov|gogol|turgu|pushkin|bulgak|kafka|camus|sartre|flaubert|balzac|stendhal|zola|victor hugo|dumas|proust|maupassant|voltaire|dickens|jane austen|bronte|thomas hardy|oscar wilde|virginia woolf|joyce|d h lawrence|conrad|herman melville|mark twain|hemingway|steinbeck|faulkner|fitzgerald|salinger|henry james|edgar allan poe|goethe|thomas mann|hermann hesse|stefan zweig|cervantes|dante|homero|homer|shakespeare|george orwell|huxley|dino buzzati|hamsun|golding|marguerite yourcenar|andre gide|boccaccio|robert louis stevenson|jules verne|julio verne|lewis carroll|rudyard|e m forster|somerset maugham|nathaniel hawth|bram stoker|mary shelley|jack london|scott fitzgerald|pasternak|soljen|nabokov|robert musil|joseph roth|kipling|daniel defoe|jonathan swift|ovidio|sofocles|euripides|ésquilo|virgilio',
LUS:'saramago|agualusa|lobo antunes|valter hugo|joao tordo|afonso cruz|mia couto|lidia jorge|agustina bessa|goncalo m tavares|jose luis peixoto|miguel torga|eca de queir|castelo branco|almeida garrett|alexandre herculano|julio dinis|fernando namora|vergilio ferreira|germano almeida|pepetela|luandino|clarice lispector|machado de assis|jorge amado|ines pedrosa|dulce maria cardoso|joao de melo|mario claudio|teolinda|maria judite|rodrigues migueis|cardoso pires|aquilino|manuel da fonseca|alves redol|soeiro|jose de alencar|graciliano|guimaraes rosa|rubem fonseca|chico buarque|ondjaki|abel botelho|raul brandao|branquinho|urbano tavares|rentes de carvalho|miguel real|isabel rio novo|hugo goncalves|david machado|bruno vieira amaral|nuno camarneiro|patricia reis|ana margarida de carvalho|itamar|jeferson tenorio|maria velho|nelida|hilda hilst|raduan|joao ubaldo|carla pais|susana amaro velho|filomena marona|maria teresa horta|abelaira|baptista bastos|mario zambujal',
INF:'enid blyton|ana maria magalhaes|alice vieira|alvaro magalhaes|antonio mota|david walliams|roald dahl|geronimo stilton|jeff kinney|luisa ducla|dav pilkey|astrid lindgren|condessa de segur|erin hunter|rick riordan|maria alberta meneres|matilde rosa araujo|manuel antonio pina|saint exupery|chris riddell|liz pichon|terry deary|a f steadman|isabel alcada',
POE:'florbela espanca|cesario verde|herberto helder|sophia de mello|eugenio de andrade|adilia lopes|camoes|bocage|antero de quental|ruy belo|al berto|gil vicente|nuno judice|rupi kaur|sa carneiro|camilo pessanha|antonio nobre|jose regio|ary dos santos|matilde campilho|moliere|brecht|ibsen|beckett|pessoa$',
POL:'agatha christie|nesb|lackberg|karin slaughter|freida|camilla|harlan coben|horst|arlidge|lars kepler|cara hunter|ellis peters|mary higgins|leslie wolfe|blake pierce|joel dicker|forsyth|daniel silva|le carre|grisham|rollins|dan brown|cussler|demille|patterson|robert galbraith|osman|flynn|paula hawkins|angela marsons|kallentoft|maurice leblanc|simenon|raymond chandler|arthur conan|stieg larsson|val mcdermid|gerritsen|brad thor|lee child|connelly|a a fair|erle stanley|follett|baldacci|ludlum|ruth ware|b a paris|shari lapena|jeff abbott|c l taylor|robert bryndza',
TER:'stephen king|lovecraft|clive barker|shirley jackson|anne rice|dean koontz|grady hendrix|josh malerman|peter straub|adam cesare',
SFI:'asimov|arthur c clarke|philip k|frank herbert|andy weir|blake crouch|ray bradbury|h g wells|ursula k|dan simmons|cixin|william gibson|stanislaw lem|robert a heinlein|suzanne collins|margaret atwood|douglas adams|orson scott|veronica roth|hugh howey',
FAN:'tolkien|george r r martin|j r ward|anne bishop|marillier|zimmer bradley|sapkowski|sanderson|cassandra clare|sarah j maas|holly black|paolini|filipe faria|neil gaiman|terry pratchett|robin hobb|joe abercrombie|patrick rothfuss|rebecca yarros|lara adrian|karen marie moning|trudi canavan|terry brooks|jennifer l armentrout|charlaine harris|sherrilyn|c s lewis|morgan rice|rachel gillig',
ROM:'colleen hoover|nicholas sparks|megan maxwell|jude deveraux|dorothy koomson|elle kennedy|danielle steel|lesley pearse|ana huang|ali hazelwood|jojo moyes|catharina maura|lauren asher|mona kasten|alice kellen|anna todd|elizabeth adler|christina lauren|nora roberts|abby jimenez|emily henry|beth oleary|maya banks|jodi ellen|sylvia day|e l james|lucinda riley|elsie silver|mercedes ron|sophie kinsella|marian keyes|cecelia ahern|diana palmer|beth kery|dakota willink|penelope|h d carlton|lynn painter|catherine bybee|diana a hicks|chloe walsh|tessa bailey|jill mansell|nicole williams|kristen ashley|sveva casati',
HIS:'julia quinn|madeline hunter|cheryl holt|nicole jordan|judith mcnaught|mary balogh|lisa kleypas|bernard cornwell|philippa gregory|falcones|isabel stilwell|diana gabaldon|conn iggulden|sarah maclean|loretta chase|eloisa james|tessa dare|sabrina jeffries|anne jacobs|simon scarrow|santiago posteguillo|noah gordon|jean m auel|lorraine heath|amanda quick|johanna lindsey|domingos amaral|alberto s santos|maria joao lopo',
YA:'john green|jenny han|alice oseman|karen m mcmanus|holly jackson|kiera cass|jennifer lynn barnes|adam silvera|alyson noel|rainbow rowell|becky albertalli|meg cabot|gayle forman|nicola yoon',
EST:'murakami|isabel allende|garcia marquez|vargas llosa|javier marias|perez reverte|jodi picoult|joanne harris|jeffrey archer|sepulveda|zafon|tabucchi|calvino|ishiguro|mcewan|elena ferrante|houellebecq|leila slimani|jon fosse|strout|backman|kundera|umberto eco|graham greene|adichie|hanya yanagihara|paul auster|philip roth|mccarthy|julian barnes|rushdie|coetzee|annie ernaux|han kang|modiano|kristin hannah|navarro|matt haig|mitch albom|roberto bolano|borges|cortazar|gurnah|sally rooney|zadie smith|orhan pamuk|doris lessing|toni morrison|don delillo|alessandro baricco|amos oz|richard zimler|valerie perrin',
FIL:'nietzsche|platao|aristoteles|schopenhauer|byung chul|zizek|kierkegaard|wittgenstein|spinoza|hannah arendt|foucault|agostinho da silva|seneca|marco aurelio|epicteto|bertrand russell|alain de botton|rousseau|descartes|kant\\b|walter benjamin|eduardo lourenco|jose gil',
PSI:'eduardo sa|daniel sampaio|damasio|freud|jung|yalom|augusto cury|quintino aires',DEV:'james allen|dale carnegie|napoleon hill|robin sharma|louise hay|tony robbins|brian tracy|mark manson',
ESP:'candido xavier|paulo coelho|osho|deepak chopra|brian weiss|eckhart|dalai|doreen virtue|manuel clemente|bento xvi|papa francisco|allan kardec|lee carroll|tolentino',
SOC:'noam chomsky|nogueira pinto|naomi klein|milhazes|timothy snyder|raquel varela',HST:'macintyre|beevor|rui ramos|irene flunser|jose mattoso|max hastings|jose hermano|rui tavares|harari',
ART:'esteves cardoso|araujo pereira|bill bryson|bruno aleixo|hugo van der'}
MAIS={LUS:'paulina chiziane|possidonio cachapa|jorge de sena|erico verissimo|paulo m morais|luisa costa gomes|tania ganho|ricardo adolfo|afonso reis cabral|patricia portela|djaimilia|joana bertholo|carlos campanico|celia correia loureiro|helena marques|manuel arouca|mario de carvalho|rosa lobato|carlos vale ferraz|paulo moreiras|rita ferro|francisco jose viegas|margarida rebelo pinto|antonio tavares|jose carlos barros|susana piedade|helena magalhaes|rodrigo guedes de carvalho|pedro chagas freitas|jose gardeazabal|miguel sousa tavares|manuel alegre|joao pinto coelho|rosario alcada|luis corredoura|pedro rodrigues|bruno leao|iris bravo|lima barreto|nelson rodrigues',
EST:'elif shafak|charles bukowski|rosa montero|amin maalouf|james baldwin|joan didion|jonathan franzen|henry miller|arundhati|susanna tamaro|maria duenas|pearl s buck|bernhard schlink|kawaguchi|sandor marai|javier cercas|john williams|edouard louis|carmen posadas|paul theroux|kate morton|kawabata|magda szabo|markus zusak|anna burns|sandro veronesi|irene vallejo|rijneveld|peter carey|mario puzo|philip meyer|anna quindlen|lisa wingate|liane moriarty|elizabeth gilbert|evita greco|carlos castan|amor towles|juan gabriel vasquez|dolly alderton|cristina norton',
YA:'robert muchamore|holly bourne|jennifer niven|estelle maskame|michelle hodkin|francisco salgueiro|margarida fonseca santos|philip reeve|connie glynn|jonathan stroud',INF:'rachel renee|disney|sara rodi|robert beatty|rosario alcada|onjali',
HIS:'colleen mccullough|elizabeth hoyt|laura kinsale|julie garwood|maria joao fialho|sanchez adalid|anthony riches|ellie midwood|deana barroqueiro|heather morris|mario escobar|luis zueco|madeline martin|robert harris|maria helena ventura',
CLA:'george eliot|rider haggard|homero|selma lagerlof|cesare pavese|flannery',SFI:'pierce brown|michael crichton|kurt vonnegut|marie lu|shusterman|tahereh mafi',FAN:'v e schwab|marissa meyer|kerri maniscalco|melissa marr|chloe gong|tracy deonn|stephenie meyer|rowling|katee robert|kristen painter|elizabeth acevedo',
MEM:'primo levi|walter isaacson|jean sasson|maria filomena monica|luis osorio',ART:'alexandra lucas coelho|bruno nogueira|tiago salazar',PSI:'montessori|gabor mate|joao carlos melo',HST:'alexievich|montefiore|teofilo braga',ROM:'erin doom|gilmore|afonso noite',POE:'graca moura|bukowski poe'}
for k,v in MAIS.items(): AUT[k]=(AUT[k]+'|' if k in AUT else '')+v
AUT=[(s,re.compile('|'.join(r'(?:^|\b)'+x for x in na(v).split('|')))) for s,v in AUT.items()]
PTNAMES=set('silva santos ferreira pereira oliveira costa rodrigues martins jesus sousa fernandes goncalves gomes lopes marques alves almeida ribeiro pinto carvalho teixeira moreira correia mendes nunes soares vieira monteiro cardoso rocha raposo neves coelho cruz cunha pires ramos reis simoes antunes matos fonseca machado araujo barbosa tavares lourenco castro figueiredo azevedo freitas magalhaes henriques lobo guerreiro baptista batista pinheiro faria miranda barros morais nogueira esteves anjos campos mota andrade brito sa nascimento leite abreu borges melo vaz pinho vicente amaral assuncao leal dias branco moura guimaraes couto queiros queiroz torres peixoto viegas letria farinha bastos saraiva sampaio salgueiro stilwell amado souza vasconcelos pacheco cabral valente seixas macedo caetano severino paiva teles serra rosa garcia duarte aguiar resende rebelo quintela sequeira quadros'.split())
PTFIRST=set('joao jose antonio manuel maria ana luis pedro paulo miguel francisco ines rita catarina joana margarida teresa isabel filipa filipe ricardo rui nuno tiago diogo goncalo carlos fernando jorge helena susana sofia marta sara raquel patricia sandra paula cristina claudia monica vera andre bruno hugo vasco afonso duarte lourenco martim tomas henrique alexandra alexandre luisa mario eduardo sergio vitor victor domingos bernardo rodrigo daniel david raul alvaro armando augusto alberto adelino rosa fatima beatriz carolina leonor mariana matilde madalena frederico guilherme gustavo jaime joaquim julio marcos nelson orlando rogerio salvador simao valter'.split())
def clean(d):
    d=html.unescape(d or ''); d=re.sub(r'<\s*(br|/p|/div|/li|/h\d)[^>]*>','\n',d,flags=re.I); d=html.unescape(re.sub(r'<[^>]+>','',d))
    d=re.sub(r'[ \t\xa0]+',' ',d); d=re.sub(r' {0,2}\n\s*','\n',d).strip(); return d
def ca(x):
    x=re.sub(r'\(.*?\)|\[.*?\]','',x); x=re.sub(r'^\s*(pseud\.?|autor(a)?:|por|by|dr\.|dra\.)\s+','',x,flags=re.I); x=re.sub(r',?\s*(auteur|author|autor|tradutor.*|\d{4}-(\d{4})?|ph\.?d\.?|m\.d[._]?)\s*$','',x,flags=re.I); x=re.sub(r'[\s,;]+$','',x); p=[y.strip() for y in x.split(',') if y.strip()]
    return ' '.join(reversed(p)) if len(p)==2 else (p[0] if p and len(p)>2 else x).strip()
def tc(s):
    if s.isupper() and len(s)>4: s=' '.join(w.lower() if i and w.lower() in('de','da','do','dos','das','e','von','van') else w.capitalize() if len(w)>2 or '.' not in w else w for i,w in enumerate(s.split()))
    return s
ALIAS={'fyodor dostoyevsky':'Fiódor Dostoiévski','fiodor dostoievsky':'Fiódor Dostoiévski','eca de queiroz':'Eça de Queirós','leo tolstoy':'Lev Tolstói','lev tolstoi':'Lev Tolstói','anton chekhov':'Anton Tchékhov','julio verne':'Jules Verne','unknown':'Autor desconhecido','desconhecido':'Autor desconhecido','varios':'Vários Autores','various':'Vários Autores','vv aa':'Vários Autores','autores varios':'Vários Autores','a a v v':'Vários Autores','aa vv':'Vários Autores'}
COMP=re.compile(r'\b(castelo branco|lobo antunes|esteves cardoso|moita flores|rodrigues dos santos|garcia marquez|vargas llosa|le carre|du maurier|sousa tavares|cardoso pires|rodrigues migueis|bessa.luis|mello breyner andresen|zimmer bradley|conan doyle|ruiz zafon|perez.reverte|nogueira pinto|pinto correia|araujo pereira|rio novo|sa carneiro|vieira amaral|fonseca silva|espirito santo|rentes de carvalho|da empoli|luandino vieira)$')
def skey(a):
    a=re.sub(r'\s+',' ',a.replace(',',' ')).strip(); n=na(a); m=COMP.search(n)
    if m: i=m.start()
    else:
        w=n.split(' '); j=len(w)-1
        while j>0 and w[j].strip('.') in('jr','sr','filho','neto','junior','ii','iii','phd','md','m.d'): j-=1
        i=len(' '.join(w[:j]))+(1 if j else 0)
    return a[i:]+((', '+a[:i].strip()) if a[:i].strip() else '')
# ---- lista do kobo
# o que esta mesmo no aparelho (tools/kobo.py); sem isso, usa a lista em PDF
NK=os.path.join(APP,'build','no_kobo.json'); NK=set(json.load(open(NK))) if os.path.exists(NK) else None
kobo=C.defaultdict(set); ksec={}; ktit=C.defaultdict(list); cur=None; surname=''
KM={'literatura portuguesa':LUS,'classicos':CLA,'literatura estrangeira':EST,'policial':POL,'terror':TER,'ficcao cient':SFI,'fantasia':FAN,'romance':ROM,'infantil':INF,'poesia':POE,'filosofia':FIL,'ciencia':CIE,'psicologia':PSI,'memorias':MEM}
KT=os.path.join(APP,'build','kobo.txt')  # pdftotext -raw de 'Livros no Kobo.pdf'
if not os.path.exists(KT): KT=''
if KT:
    for l in open(KT,encoding='utf8').read().split('\n')[21:]:
        l=l.strip(); m=re.match(r'(.+?) \d+ títulos?$',l)
        if m:
            cur=next((v for k,v in KM.items() if na(m[1]).startswith(k)),None); continue
        if re.match(r'^[^,\d]{2,28}, [^,\d]{1,30}$',l) and cur is not None: surname=nk(l.split(',')[0]); ksec.setdefault(surname+'|'+nk(l.split(',')[1])[:3],cur); continue
        if l and cur is not None and not l.startswith('Livros no Kobo'): kobo[surname].add(nk(l)); ktit[surname].append((nk(l),cur))
# ---- livros
# ficheiros danificados: sem metadados internos, titulo posto a mao em build/titulos.json, {"id do Calibre": "titulo"}
FX=os.path.join(APP,'build','titulos.json'); FIX={int(k):v for k,v in json.load(open(FX,encoding='utf8')).items()} if os.path.exists(FX) else {}
def variante(r):
    """PT ou BR: ortografia (económico/econômico), gerundio vs 'a + infinitivo', vocabulario e, por fim, a editora."""
    g=r.get('sig') or {}; l=lambda a,b:math.log((g.get(a,0)+1)/(g.get(b,0)+1)); f=(r.get('ficha')or'')+' '.join(r.get('pub')or[])+' '.join(r.get('ident')or[])
    x=3*l('br_orth','pt_orth')+2*l('br_ger','pt_inf')+1.2*l('br_lex','pt_lex')
    B=bool(re.search(r'São Paulo|Rio de Janeiro|978-?(85|65)',f)); P=bool(re.search(r'Lisboa|Porto\b|978-?(972|989)|Depósito legal',f,re.I))
    i,q=g.get('pt_inf',0),g.get('br_ger',0)
    if i>=12 and i>2*q: return 'pt'  # 'estava a fazer' repetido so existe em portugues europeu
    if i+q+g.get('br_orth',0)+g.get('pt_orth',0)<6 and not B: return 'pt'
    return 'br' if x+1.5*(B-P)-(3 if re.search('caminho',' '.join(r.get('pub')or[]),re.I) else 0)>0 else 'pt'
AU=C.defaultdict(C.Counter); B=[]
for r in R:
    f=r['dir'].split('/'); a=[re.sub(r'\s+',' ',x).strip() for x in (r.get('authors') or [f[0].replace('_','.')])]
    a=[x for x in map(ca,a) if x] or ['Autor desconhecido']
    a=[ALIAS.get(nk(x),tc(x)) for x in dict.fromkeys(a)][:3]
    t=re.sub(r'\s+',' ',html.unescape((r.get('title') or [re.sub(r' \(\d+\)$','',f[1]).replace('_',':')])[0])).strip()
    t=FIX.get(r['id'],t)
    if t.isupper() and len(t)>5: t=t.capitalize()
    b=dict(r=r,id=r['id'],a=a,t=t); AU[nk(a[0])][a[0]]+=1; b['desc']=clean((r.get('desc') or [''])[0]); B.append(b)
for b in B: b['a'][0]=AU[nk(b['a'][0])].most_common(1)[0][0]
STW=set('para com que uma dos das por mais como seu sua seus suas nao ele ela entre quando sobre mas foi ser tem este esta livro autor autora anos vida historia obra livros the and'.split())
def feats(b):
    x=re.findall(r'[a-z]{4,}',na(b['t']+' '+b['t']+' '+b['desc'][:2500]+' '+b['r'].get('open','')))
    return set(w for w in x if w not in STW)|{'A:'+nk(b['a'][0])}
native=C.defaultdict(list)
for b in B:
    r=b['r']; fi=na(r.get('ficha') or ''); w=nk(b['a'][0]).split()
    tr=bool(re.search(r'traduc|tradut|traduzid|titulo original|translat|publicado originalmente',fi)); s=(1.5 if w and w[-1] in PTNAMES else 0)+(1 if w and w[0] in PTFIRST else 0)-(2.2 if tr else -.4 if fi else 0)
    s+=2 if any(re.search(r'autores portugueses|literatura portuguesa|portuguese fiction|ficcao portuguesa|literatura brasileira',na(x)) for x in r.get('subj') or []) else 0
    native[nk(b['a'][0])].append(s)
lus=lambda b:sum(native[nk(b['a'][0])])/len(native[nk(b['a'][0])])
for b in B:
    r=b['r']; s=C.Counter()
    for tg in set(nk(x) for x in r.get('subj') or []):
        for k,w,x in TAGR:
            if x.search(tg): s[k]+=w
    for k in list(s): s[k]=min(s[k],7)
    d=na(b['t']+'. '+b['t']+'. '+b['desc'][:2500])
    for k,w,x in TXT: s[k]+=w*min(3,len(x.findall(d)))*.55
    n=nk(b['a'][0])
    for k,x in AUT:
        if x.search(n): s[k]+=7; b['seed']=k
    sk=n.split(' ')
    if sk and (v:=ksec.get(sk[-1]+'|'+sk[0][:3])) is not None: s[v]+=3
    for x,c in ktit.get(sk[-1],[]):
        if x==nk(b['t']): s[c]+=12
    b['lus']=lus(b)>1
    nonf=max([s[k] for k in range(len(SEC)) if k not in FIC]+[0]); fic=max(s[k] for k in FIC)
    b['s']=s
    top=s.most_common(2); b['conf']=bool(top and top[0][1]>=3.5 and top[0][1]-(top[1][1] if len(top)>1 else 0)>=1.5)
# Bayes ingenuo treinado nos casos claros
F=[feats(b) for b in B]; df=C.Counter(w for f in F for w in f); voc={w for w,c in df.items() if 3<=c<len(B)*.25}
tr=[(f&voc,b['s'].most_common(1)[0][0]) for f,b in zip(F,B) if b['conf']]
cn=C.Counter(k for _,k in tr); wc=[C.Counter() for _ in SEC]
for f,k in tr: wc[k].update(f)
tw=C.Counter(w for f,_ in tr for w in f); pw={w:(tw[w]+.5)/(len(tr)+1) for w in voc}
def nb(f):
    f=f&voc; L=[]
    for k in range(len(SEC)):
        L.append(.5*math.log((cn[k]+5)/max(1,len(tr)))+sum(math.log((wc[k][w]+25*pw[w])/(cn[k]+25)/pw[w]) for w in f)*min(1,45/max(1,len(f))))
    m=max(L); e=[math.exp(max(-40,(x-m)/3)) for x in L]; z=sum(e); return [x/z for x in e]
for f,b in zip(F,B):
    p=nb(f); b['tot']=[b['s'][k]+7*p[k] for k in range(len(SEC))]
A=C.defaultdict(lambda:[0]*len(SEC))
for b in B:
    m=max(b['tot'])or 1
    for k in range(len(SEC)): A[nk(b['a'][0])][k]+=(b['tot'][k]/m)
nA=C.Counter(nk(b['a'][0]) for b in B)
for b in B:
    n=nk(b['a'][0]); q=nA[n]; tot=[b['tot'][k]+ (3.2*A[n][k]/q if q>1 and n!='varios autores' else 0) for k in range(len(SEC))]
    s=max(range(len(SEC)),key=tot.__getitem__)
    y=(b['r'].get('date')or[''])[0][:4]; y=int(y) if re.match(r'(1[0-9]|20)\d\d',y) and int(y)<=2026 else 0
    if not y:
        ys=[int(v) for v in re.findall(r'(?:©|copyright|edição|publicado)[^\d]{0,60}((?:19|20)\d\d)',b['r'].get('ficha')or'',re.I) if int(v)<=2026]; y=min(ys) if ys else 0
    b['y']=y
    if b['lus'] and b.get('seed') in(None,LUS) and s in(EST,CLA,ROM,HIS,LUS) and not(s in(ROM,HIS) and tot[s]-tot[LUS]>9): s=LUS
    if s==LUS and not b['lus'] and b.get('seed')!=LUS: tot[LUS]=-9; s=max(range(len(SEC)),key=tot.__getitem__)
    if s==CLA and b.get('seed')!=CLA and (y==0 or y>1965): tot[CLA]=-9; s=max(range(len(SEC)),key=tot.__getitem__); s=EST if s==LUS else s
    if max(b['s'].values() or [0])<1 and max(tot)<5 and s in(POL,ROM,MEM): s=LUS if b['lus'] else EST
    b['sec']=s
    # lingua
    r=b['r']; sg=r.get('sig')or{}; st=r.get('stop')or{}; meta=(r.get('lang')or['pt'])[0][:2]; fi=na((r.get('ficha')or'')+' '+' '.join(r.get('pub')or[])); isb=' '.join(r.get('ident')or[]); 
    top=max(st,key=st.get) if st and sum(st.values())>60 else meta
    if top=='pt':
        top=variante(r)
    b['l']=top
    ti=nk(b['t']); sn=nk(skey(b['a'][0]).split(',')[0]); c=set().union(*[v for k,v in kobo.items() if k and (k==sn or k.split()[-1]==sn.split()[-1:][0] if sn else False)]) if kobo else ()
    b['k']=int(any(x==ti or (len(ti)>3 and x.startswith(ti+' ')) for x in c))
    if NK is not None: b['k']=int(b['id'] in NK)
if __name__=='__main__':
    print(len(B),'livros; treino',len(tr)); ct=C.Counter(b['sec'] for b in B)
    for i,n in enumerate(SEC): print('%5d %s'%(ct[i],n))
    print('lingua',C.Counter(b['l'] for b in B),'sem ano',sum(not b['y'] for b in B),'kobo',sum(b['k'] for b in B),'sem sinopse',sum(len(b['desc'])<30 for b in B))
    if '--autores' in sys.argv:
        g=C.defaultdict(lambda:C.defaultdict(list))
        for b in B: g[b['a'][0]][b['sec']].append(b['t'])
        for i,n in enumerate(SEC):
            x=sorted(((max(len(v) for v in q.values()),a) for a,q in g.items() if max(q,key=lambda k:len(q[k]))==i and sum(map(len,q.values()))>=4 and not any(rx.search(nk(a)) for _,rx in AUT)),reverse=True)
            print('\n##',i,n,':',', '.join('%s %d'%(a,c) for c,a in x))
    if '--amostra' in sys.argv:
        import random; random.seed(4)
        for i,n in enumerate(SEC):
            x=[b for b in B if b['sec']==i]; print('\n##',n); print(' ; '.join('%s — %s (%s)'%(b['t'][:44],b['a'][0],b['l']) for b in random.sample(x,min(17,len(x)))))
    if '--gravar' in sys.argv:
        from PIL import Image
        os.makedirs(D+'/sinopses',exist_ok=True)
        for b in B:
            b['sk']=skey(b['a'][0]); r=b['r']; b['se']=(r.get('series')or'').strip()
            try: b['si']=float(r.get('sidx') or 0)
            except ValueError: b['si']=0
        B.sort(key=lambda b:(b['sec'],nk(b['sk']),nk(b['se']) if b['se'] else '~' ,b['si'],nk(b['t']),b['id']))
        lum=lambda c:(.3*c[0]+.59*c[1]+.11*c[2])/255; hx=lambda c:'%02x%02x%02x'%tuple(c)
        def curto(t):
            if len(t)>40:
                m=re.split(r'\s*[:(\[]\s*|\s+[-–—]\s+',t)
                if len(m[0])>=6: t=m[0]
            return t
        cols={k:[] for k in('id','t','c','a','sk','y','s','l','ar','bg','fg','pg','k','se','p','i')}
        mf=os.path.join(APP,'build','margens.json'); MG=json.load(open(mf)) if os.path.exists(mf) else {}
        for b in B:
            m=MG.get(str(b['id'])); r=b['r']
            if m and r.get('ar'): r['ar']=round(r['ar']*(1-m[0]-m[2])/(1-m[1]-m[3]),3); r['bg']=m[4] or r.get('bg')
        G=max(104,math.ceil(len(B)**.5)); at=Image.new('RGB',(G*24,G*32),(60,40,30)); cam={}; syn=[]
        for n,b in enumerate(B):
            r=b['r']; bg=r.get('bg') or [92,40,30]; pal=r.get('pal') or [[220,190,120]]
            L=lum(bg); best=max(pal+[[232,205,140] if L<.5 else [40,26,18]],key=lambda c:abs(lum(c)-L)+.25*(max(c)-min(c))/255)
            fg=best if abs(lum(best)-L)>.38 else ([236,212,150] if L<.52 else [38,24,18])
            isb=next((m[0] for x in r.get('ident') or [] for m in [re.search(r'97[89]\d{10}',x.replace('-',''))] if m),'')
            for k,v in dict(id=b['id'],t=b['t'],c=curto(b['t']) if curto(b['t'])!=b['t'] else '',a=', '.join(b['a']),sk=b['sk'],y=b['y'],s=b['sec'],l=b['l'],ar=r.get('ar') if .4<(r.get('ar')or 0)<1.1 else .67 ,bg=hx(bg),fg=hx(fg),pg=max(16,round((r.get('chars')or 500000)/2100)),k=b['k'],se=(b['se']+(' #%g'%b['si'] if b['si'] else '')) if b['se'] else '',p=(r.get('pub')or[''])[0],i=isb).items(): cols[k].append(v)
            if r.get('files'): cam[b['id']]={'dir':r['dir'],'f':r['files'][0]}
            f=os.path.join(APP,'app','covers','%d.webp'%b['id'])
            if os.path.exists(f):
                im=Image.open(f).convert('RGB').resize((24,32),Image.BOX,reducing_gap=1.5); at.paste(im,(n%G*24,n//G*32))
            else: at.paste(tuple(bg),(n%G*24,n//G*32,n%G*24+24,n//G*32+32)); print('sem capa:',b['id'],b['t'])
            syn.append(b['desc'][:6000])
        J=lambda o,f:open(os.path.join(D,f),'w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
        J({'sec':SEC,'n':len(B),'g':G,'x':[b['id'] for b in B if b['r'].get('err')],'cr':{k:v[:4] for k,v in MG.items()},**cols},'livros.json'); J(cam,'caminhos.json')
        for q in range(0,len(syn),100): J(syn[q:q+100],'sinopses/%d.json'%(q//100))
        at.save(D+'/atlas.webp',quality=82,method=4); print('gravado',os.path.getsize(D+'/livros.json')//1024,'KB; ilegiveis:',[(b['id'],b['t']) for b in B if b['r'].get('err')])
