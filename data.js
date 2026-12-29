const LEAGUES=[
{id:'br',name:'Brasileirão Série A',country:'Brasil',short:'BRA',season:'2026',path:'2026/br.1.json'},
{id:'eng',name:'Premier League',country:'Inglaterra',short:'PL',season:'2026/27',path:'2026-27/en.1.json'},
{id:'esp',name:'La Liga',country:'Espanha',short:'LL',season:'2026/27',path:'2026-27/es.1.json'},
{id:'ita',name:'Serie A',country:'Itália',short:'SA',season:'2026/27',path:'2026-27/it.1.json'},
{id:'ger',name:'Bundesliga',country:'Alemanha',short:'BL',season:'2026/27',path:'2026-27/de.1.json'},
{id:'fra',name:'Ligue 1',country:'França',short:'L1',season:'2026/27',path:'2026-27/fr.1.json'}];
const CLUBS={
  "Coritiba FBC": [
    "Coritiba",
    "CFC",
    "#08764a",
    "coritiba-now.png",
    "Coritiba Foot Ball Club / Wikimedia Commons"
  ],
  "CA Paranaense": [
    "Athletico-PR",
    "CAP",
    "#c62b34",
    "athletico-now.png",
    "Club Athletico Paranaense / Wikimedia Commons"
  ],
  "SE Palmeiras": [
    "Palmeiras",
    "PAL",
    "#18774c",
    "palmeiras-now.png",
    "Acervo oficial da Sociedade Esportiva Palmeiras"
  ],
  "SC Corinthians Paulista": [
    "Corinthians",
    "COR",
    "#576169",
    "corinthians-now.png",
    "Wikimedia Commons; escudo atual: Fratino.koko, CC BY-SA 4.0"
  ],
  "Fluminense FC": [
    "Fluminense",
    "FLU",
    "#7d2b4e",
    "fluminense-now.png",
    "Millerjmatos / Wikimedia Commons, CC BY-SA 4.0"
  ],
  "Santos FC": [
    "Santos",
    "SAN",
    "#59616a",
    "santos-now.png",
    "Santos FC / Wikimedia Commons"
  ],
  "Cruzeiro EC": [
    "Cruzeiro",
    "CRU",
    "#2866d6",
    "cruzeiro-now.png",
    "Cruzeiro EC / Wikimedia Commons"
  ],
  "Botafogo FR": [
    "Botafogo",
    "BOT",
    "#444f53",
    "botafogo-now.png",
    "Basílio Vianna Jr. / Wikimedia Commons"
  ],
  "CA Mineiro": [
    "Atlético-MG",
    "CAM",
    "#596067",
    "atletico-mg-now.png",
    null
  ],
  "CR Flamengo": [
    "Flamengo",
    "FLA",
    "#bc3039",
    "flamengo-now.png",
    null
  ],
  "CR Vasco da Gama": [
    "Vasco",
    "VAS",
    "#505963",
    "vasco-now.png",
    "SantaCruz Vasco / Wikimedia Commons · CC BY-SA 4.0"
  ],
  "Chapecoense AF": [
    "Chapecoense",
    "CHA",
    "#168640",
    "chapecoense-now.png",
    null
  ],
  "Clube do Remo": [
    "Remo",
    "REM",
    "#3b568f",
    "remo-now.png",
    null
  ],
  "EC Bahia": [
    "Bahia",
    "BAH",
    "#2a70c5",
    "bahia-now.png",
    null
  ],
  "EC Vitória": [
    "Vitória",
    "VIT",
    "#af242d",
    "vitoria-now.png",
    null
  ],
  "Grêmio FBPA": [
    "Grêmio",
    "GRE",
    "#208acf",
    "gremio-now.png",
    null
  ],
  "Mirassol FC": [
    "Mirassol",
    "MIR",
    "#ac9d28",
    "mirassol-now.png",
    null
  ],
  "RB Bragantino": [
    "RB Bragantino",
    "RBB",
    "#be3b55",
    null,
    null
  ],
  "SC Internacional": [
    "Internacional",
    "INT",
    "#c62f3a",
    "internacional-now.png",
    null
  ],
  "São Paulo FC": [
    "São Paulo",
    "SPFC",
    "#b8323c",
    "sao-paulo-now.png",
    null
  ],
  "Barcelona SC": ["Barcelona SC","BSC","#e4bc00",null,null],
  "FC Barcelona": [
    "Barcelona",
    "BAR",
    "#35499f",
    "barcelona-now.png",
    null
  ],
  "Real Madrid CF": [
    "Real Madrid",
    "RMA",
    "#8f7b3a",
    null,
    null
  ],
  "Manchester United FC": [
    "Manchester United",
    "MUN",
    "#b93236",
    "quiz-manchester-united.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Manchester City FC": [
    "Manchester City",
    "MCI",
    "#62abc9",
    null,
    null
  ],
  "Liverpool FC": [
    "Liverpool",
    "LIV",
    "#a93434",
    "quiz-liverpool-fc.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Arsenal FC": [
    "Arsenal",
    "ARS",
    "#bb3844",
    null,
    null
  ],
  "Chelsea FC": [
    "Chelsea",
    "CHE",
    "#3554a7",
    "quiz-chelsea.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Paris Saint-Germain FC": [
    "PSG",
    "PSG",
    "#2b4076",
    null,
    null
  ],
  "FC Bayern München": [
    "Bayern München",
    "BAY",
    "#b53a42",
    "quiz-bayern-munich.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Juventus FC": [
    "Juventus",
    "JUV",
    "#41484f",
    null,
    null
  ],
  "Brasil": [
    "Brasil",
    "BRA",
    "#1a8750",
    "quiz-brazil.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Itália": [
    "Itália",
    "ITA",
    "#2c6aa9",
    "quiz-italy.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Argentina": [
    "Argentina",
    "ARG",
    "#529eb7",
    "quiz-argentina.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "França": [
    "França",
    "FRA",
    "#345b9d",
    "quiz-france.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Bangu": [
    "Bangu",
    "BAN",
    "#b92b36",
    null,
    null
  ],
  "Alemanha": [
    "Alemanha",
    "GER",
    "#46484a",
    "quiz-germany.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Inglaterra": [
    "Inglaterra",
    "ENG",
    "#929292",
    "quiz-england.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Uruguai": [
    "Uruguai",
    "URU",
    "#6598c2",
    "quiz-uruguay.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "AC Milan": [
    "Milan",
    "MIL",
    "#ae3335",
    "quiz-ac-milan.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "CA River Plate": [
    "River Plate",
    "RIV",
    "#c63444",
    "quiz-river.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "CA Boca Juniors": [
    "Boca Juniors",
    "BOC",
    "#2f4d8c",
    "quiz-boca.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Japão": [
    "Japão",
    "JPN",
    "#cb4450",
    "quiz-japan.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Estados Unidos": [
    "Estados Unidos",
    "USA",
    "#3b6091",
    "quiz-usa.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Catar": [
    "Catar",
    "QAT",
    "#893e5d",
    "quiz-qatar.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Jordânia": [
    "Jordânia",
    "JOR",
    "#c54a48",
    "quiz-jordan.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Costa do Marfim": [
    "Costa do Marfim",
    "CIV",
    "#e4a14f",
    "quiz-cote-divoire.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ],
  "Nigéria": [
    "Nigéria",
    "NGA",
    "#379965",
    "quiz-nigeria.png",
    "Acervo de escudos de futebol / respectivos clubes e federações"
  ]
};
const ARTICLES=[
['Coritiba FBC','História','09 out 2024','A origem do escudo do Coritiba','A evolução dos distintivos do Coxa.',"https://ge.globo.com/pr/futebol/times/coritiba/especial/2024/10/09/c-escudo-do-coritiba-como-surgiu-e-a-historia-do-simbolo.ghtml",'ge'],
['CA Paranaense','História','05 mar 2024','Os símbolos do Athletico','As mudanças dos escudos rubro-negros.',"https://ge.globo.com/pr/futebol/times/athletico-pr/especial/2024/03/05/c-escudo-do-athletico-como-surgiu-e-a-historia-do-simbolo.ghtml",'ge'],
['SE Palmeiras','Acervo','','De Palestra Italia a Palmeiras','Os distintivos institucionais e de camisa.',"https://www.palmeiras.com.br/escudos/",'Palmeiras'],
['Argentina','Memória','18 dez 2022','A final da Argentina no Qatar','A FIFA relembra a decisão contra a França.','https://www.fifa.com/pt/tournaments/mens/worldcup/qatar2022/articles/relato-final-argentina-franca-copa-do-mundo-2022','FIFA'],
['Coritiba FBC','Memória','31 jul 2023','O título brasileiro do Coxa em 1985','A conquista nacional no Maracanã.','https://ge.globo.com/pr/futebol/times/coritiba/noticia/2023/07/31/coritiba-comemora-38-anos-do-titulo-do-brasileiro-de-1985-faca-o-quiz.ghtml','ge']];
const HISTORIC=[
{id:'1985',home:'Bangu',away:'Coritiba FBC',score:'1 × 1',extra:'Pênaltis: 5–6',date:'31 jul 1985',comp:'Brasileirão · Final',title:'O dia em que o Coxa conquistou o Brasil',desc:'O Coritiba levou a decisão no Maracanã após uma partida empatada e a disputa de pênaltis.',url:'https://ge.globo.com/pr/futebol/brasileirao-serie-a/jogo/31-07-1985/bangu-coritiba.ghtml',source:'ge',q:'Qual foi o placar da disputa por pênaltis a favor do Coritiba?',opts:['4 a 3','6 a 5','5 a 4','7 a 6'],correct:1},
{id:'1970',home:'Brasil',away:'Itália',score:'4 × 1',extra:'Fim de jogo',date:'21 jun 1970',comp:'Copa do Mundo · Final',title:'O tricampeonato no México',desc:'O Brasil venceu a Itália no Azteca e conquistou o terceiro título mundial.',url:'https://www.fifa.com/pt/tournaments/mens/worldcup/articles/brasil-italia-final-copa-mundo-1970',source:'FIFA',q:'Em qual país foi disputada a final de 1970?',opts:['Itália','Brasil','México','Uruguai'],correct:2},
{id:'2022',home:'Argentina',away:'França',score:'3 × 3',extra:'Pênaltis: 4–2',date:'18 dez 2022',comp:'Copa do Mundo · Final',title:'Uma decisão inesquecível no Qatar',desc:'Depois de seis gols, a Argentina venceu a França nos pênaltis e conquistou seu terceiro Mundial.',url:'https://www.fifa.com/pt/articles/grandes-jogos-copa-argentina-franca-final-2022',source:'FIFA',q:'Quem marcou três gols pela França nessa final?',opts:['Griezmann','Giroud','Mbappé','Dembélé'],correct:2},
{id:'2014',home:'Brasil',away:'Alemanha',score:'1 × 7',extra:'Fim de jogo',date:'08 jul 2014',comp:'Copa do Mundo · Semifinal',title:'Uma noite difícil de esquecer',desc:'Brasil e Alemanha protagonizaram uma semifinal de placar marcante no Mineirão.',url:'https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026/articles/copa-mundo-2014-alemanha-brasil-7-1-toni-kroos-gols',source:'FIFA',q:'Qual estádio recebeu a partida?',opts:['Maracanã','Mané Garrincha','Mineirão','Arena Corinthians'],correct:2}
];
Object.assign(CLUBS,{
'Inglaterra':['Inglaterra','ENG','#929292'],'Uruguai':['Uruguai','URU','#6598c2'],'Manchester United FC':['Manchester United','MUN','#b93236'],'Liverpool FC':['Liverpool','LIV','#a93434'],'AC Milan':['Milan','MIL','#ae3335'],'FC Bayern München':['Bayern München','BAY','#b53a42'],'CA River Plate':['River Plate','RIV','#c63444'],'CA Boca Juniors':['Boca Juniors','BOC','#2f4d8c'],'Japão':['Japão','JPN','#cb4450'],'Estados Unidos':['Estados Unidos','USA','#3b6091'],'Catar':['Catar','QAT','#893e5d'],'Jordânia':['Jordânia','JOR','#c54a48'],'Costa do Marfim':['Costa do Marfim','CIV','#e4a14f'],'Nigéria':['Nigéria','NGA','#379965']
});
HISTORIC.push(
{id:'1986',home:'Argentina',away:'Inglaterra',score:'2 × 1',extra:'Fim de jogo',date:'22 jun 1986',comp:'Copa do Mundo · Quartas',title:'O gol do século',desc:'Uma atuação marcante da Argentina nas quartas de final do México.',url:'https://www.fifa.com/pt/articles/argentina-inglaterra-copa-mundo-1986-maradona',source:'FIFA',q:'Qual jogador marcou os dois gols argentinos?',opts:['Jorge Valdano','Diego Maradona','Daniel Passarella','Claudio Caniggia'],correct:1},
{id:'1999',home:'Manchester United FC',away:'FC Bayern München',score:'2 × 1',extra:'Fim de jogo',date:'26 mai 1999',comp:'Champions League · Final',title:'A reviravolta de Barcelona',desc:'O United conquistou a Europa com dois gols nos acréscimos.',url:'https://pt.uefa.com/uefachampionsleague/news/0251-0e99b742bd1a-bce9bc19ec1d-1000--final-da-champions-league-de-1999-a-mais-emocionante-de-sempre/',source:'UEFA',q:'Quem marcou o segundo gol do Manchester United na final?',opts:['Ryan Giggs','David Beckham','Ole Gunnar Solskjær','Andy Cole'],correct:2},
{id:'2005',home:'AC Milan',away:'Liverpool FC',score:'3 × 3',extra:'Pênaltis: 2–3',date:'25 mai 2005',comp:'Champions League · Final',title:'O milagre de Istambul',desc:'O Liverpool recuperou três gols de desvantagem e venceu nos pênaltis.',url:'https://www.uefa.com/news/027d-170bbd0694d7-c536aaa6e387-1000/',source:'UEFA',q:'Quem era o goleiro do Liverpool na decisão?',opts:['Pepe Reina','Víctor Valdés','Oliver Kahn','Jerzy Dudek'],correct:3},
{id:'2018',home:'CA River Plate',away:'CA Boca Juniors',score:'3 × 1',extra:'Após prorrogação',date:'09 dez 2018',comp:'Libertadores · Final (volta)',title:'O Superclásico continental',desc:'A rivalidade argentina definiu o campeão continental em uma decisão na Europa.',url:'https://www.afa.com.ar/5803/posts/river-plate-campeon-de-la-copa-libertadores',source:'AFA',q:'Quem marcou o gol da virada do River na prorrogação?',opts:['Juan Fernando Quintero','Lucas Pratto','Gonzalo Martínez','Darío Benedetto'],correct:0},
{id:'2012',home:'SC Corinthians Paulista',away:'Chelsea FC',score:'1 × 0',extra:'Fim de jogo',date:'16 dez 2012',comp:'Mundial de Clubes · Final',title:'O Mundial no Japão',desc:'O campeão da Libertadores venceu o campeão europeu em Yokohama.',url:'https://www.fifa.com/pt/articles/mundial-clubes-paolo-guerrero-gol-titulo-corinthians-2012',source:'FIFA',q:'Quem marcou o gol decisivo do Mundial de Clubes de 2012?',opts:['Danilo','Paulinho','Paolo Guerrero','Emerson Sheik'],correct:2},
{id:'2002',home:'Brasil',away:'Alemanha',score:'2 × 0',extra:'Fim de jogo',date:'30 jun 2002',comp:'Copa do Mundo · Artilharia',title:'O pentacampeonato',desc:'A seleção brasileira venceu a Alemanha em Yokohama.',url:'https://www.fifa.com/pt/tournaments/mens/worldcup/articles/video-todos-gols-ronaldo-brasil-copa-do-mundo-1998-2002-2006',source:'FIFA',q:'Quantos gols Ronaldo marcou ao terminar como artilheiro da Copa de 2002?',opts:['5','6','8','10'],correct:2},
{id:'2011f',home:'Japão',away:'Estados Unidos',score:'2 × 2',extra:'Pênaltis: 3–1',date:'17 jul 2011',comp:'Copa do Mundo Feminina · Final',title:'O primeiro Mundial japonês',desc:'O Japão conquistou seu primeiro título mundial feminino em Frankfurt.',url:'https://ipt.fifa.com/tournaments/mens/worldcup/qatar2022/news/ten-standout-world-cup-matches-from-the-past-decade',source:'FIFA',q:'Qual jogadora empatou a final para o Japão perto do fim da prorrogação?',opts:['Homare Sawa','Marta','Abby Wambach','Aya Miyama'],correct:0},
{id:'2023afc',home:'Catar',away:'Jordânia',score:'3 × 1',extra:'Fim de jogo',date:'10 fev 2024',comp:'Copa da Ásia 2023 · Final',title:'O bicampeonato asiático',desc:'O Catar conquistou seu segundo título continental consecutivo na decisão em Lusail.',url:'https://www.the-afc.com/en/national/afc_asian_cup/news/afif_stars_as_qatar_defeat_jordan_to_retain_title.html',source:'AFC',q:'Quem marcou três gols de pênalti na final da Copa da Ásia?',opts:['Almoez Ali','Son Heung-min','Akram Afif','Yazan Al Naimat'],correct:2},
{id:'2023caf',home:'Costa do Marfim',away:'Nigéria',score:'2 × 1',extra:'Fim de jogo',date:'11 fev 2024',comp:'Copa Africana 2023 · Final',title:'A festa dos Elefantes',desc:'A Costa do Marfim virou a decisão diante de sua torcida em Abidjan.',url:'https://www.cafonline.com/en/caf-africa-cup-of-nations/news/sebastian-haller-inspires-elephants-to-glorious-afcon-triumph/',source:'CAF',q:'Qual atacante fez o gol da vitória marfinense?',opts:['Victor Osimhen','Sébastien Haller','Franck Kessié','Didier Drogba'],correct:1}
);
const WORLD_QUIZ=HISTORIC.filter(h=>h.id!=='1985');

// Escudos atuais de seleções e clubes dos desafios; arquivos PNG transparentes locais.
const QUIZ_CRESTS={"Itália":"quiz-italy.png","Brasil":"quiz-brazil.png","França":"quiz-france.png","Argentina":"quiz-argentina.png","Estados Unidos":"quiz-usa.png","Japão":"quiz-japan.png","Inglaterra":"quiz-england.png","Alemanha":"quiz-germany.png","Jordânia":"quiz-jordan.png","Nigéria":"quiz-nigeria.png","Catar":"quiz-qatar.png","Costa do Marfim":"quiz-cote-divoire.png","Manchester United FC":"quiz-manchester-united.png","FC Bayern München":"quiz-bayern-munich.png","Uruguai":"quiz-uruguay.png","AC Milan":"quiz-ac-milan.png","Liverpool FC":"quiz-liverpool-fc.png","CA Boca Juniors":"quiz-boca.png","CA River Plate":"quiz-river.png","Chelsea FC":"quiz-chelsea.png"};
for(const [team,file] of Object.entries(QUIZ_CRESTS)){if(CLUBS[team]){CLUBS[team][3]=file;CLUBS[team][4]='Acervo de escudos de futebol / respectivos clubes e federações'}}
