'use strict';

const TEXT = {
  tr: {
    footHow: "Nasıl oynanır",
    footMotifs: "İznik çini desenleri",
    footAbout: "Hakkında",
    home: "Ana sayfa",
    moreRules: "Bütün kurallar ve ipuçları",
    moreMotifs: "İznik çini desenleri ve yorumları",
    locale: "tr_TR",
    desc: "Cinimo bir çini taş eşleştirme oyunu: tabağın halkalarını çevir, çinileri al, rafta üçle. Süre yok, internet gerekmez. Tarayıcında hemen dene.",
    share: "Çini tabağının halkalarını çevir, çinileri al, rafta üçle.",
    shareAlt: "Cinimo adı ve oyundan üç ekran: tahta, hazine sandığı, Haftanın dizisi",
    suggest: "Türkçe sürüm",
    title: "Cinimo: Çini Taş Eşleştirme Oyunu, Süresiz ve İnternetsiz",
    skip: "İçeriğe geç",
    navHow: "Nasıl oynanır",
    navOwn: "Kendi tabağın",
    navPlates: "Tabaklar",
    navFaq: "Sorular",
    kind: "Çini taş eşleştirme oyunu",
    h1: "Halkayı çevir, çiniyi al, üçle.",
    lead: "Cinimo, İznik esintili tabaklarda oynanan, düşündüren bir çini taş eşleştirme oyunu. Süre yok; her hamleyi sen seçersin.",
    cta: "Burada dene",
    status: "iPhone ve Android için hazırlanıyor.",
    f1: "İnternetsiz oynanır",
    f2: "Can ve enerji yok",
    f3: "Coin satılmaz",
    hint: "Bir çiniye dokun ya da halkayı yana kaydır. Üç aynısını topla.",
    blocked: "Önündeki çini yolu kapatıyor. Önce onu al ya da dış halkayı çevir.",
    plate: "Oynanabilir tabak. Sol ve sağ ok tuşları seçili çininin halkasını çevirir.",
    brush: "Fırçadaki çiniyi al",
    again: "Yeni tabak",
    win: "Tabak tamam",
    lose: "Raf doldu",
    videoTitle: "Rafta tek yer kaldı. Hangisini alırsın?",
    videoText: "1, 2 ya da 3? Cevabını düşün, sonra videoyu izle. 17 saniye sürüyor.",
    videoPlay: "Videoyu oynat",
    videoNote: "Oynatınca video YouTube’dan yüklenir.",
    howTitle: "Kolay öğrenilir, düşündürür",
    s1t: "Halkayı çevir",
    s1: "İçteki çiniye ulaşmak için dış halkada bir boşluğu fırçanın önüne getir.",
    s2t: "Rafta üçle",
    s2: "Aynı çiniden üç tane rafta buluşunca temizlenir. Yer az, sırayı iyi seç.",
    s3t: "Az hamleyle bitir",
    s3: "Tabak boşalınca seviye biter. Ne kadar az hamle, o kadar çok yıldız.",
    rulesTitle: "İlerledikçe yeni kurallar",
    rules: "Her kural kolay bir seviyeyle tanıtılır, sonra öbürleriyle birleşir.",
    r1t: "Kolsuz halka",
    r1: "Kendisi dönmez. Bağlı olduğu halkayı çevirirsin, o da döner.",
    r2t: "Kırık çini",
    r2: "Rafta yer kaplar. Her üçlü bir kırığı siler.",
    r3t: "Buzlu çini",
    r3: "Yanındaki çiniyi alınca buzu erir.",
    r4t: "Üç halka",
    r4: "Dıştan içe, üç kat düşün.",
    r5t: "Mühür",
    r5: "Üç anahtarlı çiniyi topla, mühürlü halka açılsın.",
    r6t: "Fırın sırası",
    r6: "Üçlüleri istenen sırayla tamamla.",
    level: "{n}. seviye",
    ownTitle: "Kendi tabağını yap",
    own: "Deseni ve rengini seç, fırına ver. Seviye kazandıkça pişer; saat beklemezsin. Çıkınca Çini duvarına asılır.",
    o1t: "24 desen, 12 renk",
    o1: "Üç desenle başlarsın, bitirdiğin her bölüm bir desen daha açar.",
    o2t: "İlk tabak hediye",
    o2: "Sonrakileri oynayarak kazandığın coinlerle yaparsın.",
    weeklyTitle: "Haftanın dizisi",
    weekly: "Her hafta tek bir kural üzerine beş tahta. 20. seviyeden sonra açılır.",
    k1t: "Rahattan zora",
    k1: "İki rahat, iki orta, bir zor tahta. Sırayla boyarsın; dizi bitene kadar seni bekler.",
    k2t: "Sonunda bir tabak hakkı",
    k2: "Beş tahtayı da boyayınca desenini ve rengini seçtiğin bir tabak fırına girer.",
    k3t: "Bölüm sandığı",
    k3: "Her on seviyede bir hazine odasındaki sandık açılır: coin ve güçlendirici.",
    wallTitle: "24 desenin hepsi",
    wall: "Yakından bakmak için bir tabağa dokun.",
    chapter: "{n}. bölümün deseni",
    prev: "Önceki",
    next: "Sonraki",
    close: "Kapat",
    moreTitle: "Her güne bir tabak",
    d1t: "Günlük tabak",
    d1: "Her gün yeni bir bulmaca. Üst üste geldikçe serin büyür.",
    d2t: "Görevler ve giriş ödülü",
    d2: "Her gün üç küçük hedef ve küçük bir ödül.",
    d3t: "Takıldığında yardım",
    d3: "Geri al, İpucu ve Karıştır. Hakkın bitince coinle ya da istersen reklam izleyerek.",
    d4t: "Gözüne göre",
    d4: "Koyu tema ve renk körlüğüne uygun görünüm. Tek elle, dikey oynanır. Altı dilde.",
    faqTitle: "Merak edilenler",
    q0: "Çini taş eşleştirme oyunu nedir?",
    a0: "Aynı desenli çinilerden üçünü rafta buluşturduğun sakin bir bulmaca türü. Cinimo’da çiniler dönen bir tabağın halkalarında durur: halkayı çevirir, çiniyi alır, raf dolmadan üçlersin. Tek kişilik oynanır ve süre yoktur.",
    q1: "Nereden indirebilirim?",
    a1: "Oyun henüz mağazalarda değil. Önce iPhone, ardından Android sürümü yayınlanacak.",
    q2: "İnternet gerekir mi?",
    a2: "Hayır. Bütün seviyeler çevrimdışı oynanır. Reklam izlemek ve satın almak için bağlantı gerekir.",
    q3: "Can ya da enerji sistemi var mı?",
    a3: "Yok. Seviyeyi kaybedersen “Tekrar dene” der, hemen devam edersin.",
    q4: "Reklam ve satın alma nasıl?",
    a4: "Oyun reklam içerir. Ödüllü reklamlar isteğe bağlıdır. Tek seferlik ödemeyle “Reklamları kaldır” seviyeler arasındaki reklamları kaldırır; ödül videoları isteğe bağlı kalır. Coin satılmaz; oynayarak ve ödüllü reklamla kazanılır.",
    q5: "Renkleri ayırt etmekte zorlanıyorum, oynayabilir miyim?",
    a5: "Evet. Ayarlarda renk körlüğüne uygun görünüm var; çinilere küçük şekil işaretleri eklenir.",
    bye: "Bir tabak, bir bulmaca.",
    privacy: "Gizlilik politikası",
    notFound: "Sayfa bulunamadı",
    published: "Yayın tarihi",
    by: "Yazan",
    moves: (n) => `Hamle ${n}`,
    shelf: (n) => `Rafta ${n} çini`,
    ring: ['dış halka', 'iç halka'],
    motifs: {"lale": "Lale", "karanfil": "Karanfil", "nar": "Nar", "uzum": "Üzüm"},
    screens: {"turn": "Üç halkalı oyun tahtası", "match": "Rafta iki aynı çini, üçüncüsü fırçada", "win": "Seviye tamamlandı kartı", "rule": "Kolsuz halka tanıtımı", "broken": "Rafta kırık çini", "make": "Tabak yapma sayfası", "out": "Fırından yeni çıkan tabak", "wall": "Çini duvarında asılı tabaklar", "home": "Ana ekran", "daily": "Günlük tabak", "dark": "Koyu temada ana ekran", "weekly": "Haftanın dizisi ekranı", "chest": "Hazine odasında açılan bölüm sandığı"},
  },
  en: {
    footHow: "How to play",
    footMotifs: "Iznik motifs",
    footAbout: "About",
    home: "Home",
    moreRules: "All the rules and tips",
    moreMotifs: "Iznik tile motifs and how they are read",
    locale: "en_US",
    desc: "Turn the rings of a ceramic plate, take the tiles and match three. A thoughtful offline puzzle with no timer.",
    share: "Turn the rings of a ceramic plate, take the tiles and match three.",
    shareAlt: "The Cinimo name and three screens from the game: board, treasure chest, weekly set",
    suggest: "English version",
    title: "Cinimo: Offline Tile Match Puzzle with No Timer",
    skip: "Skip to content",
    navHow: "How to play",
    navOwn: "Your own plate",
    navPlates: "Plates",
    navFaq: "Questions",
    kind: "Tile match puzzle game",
    h1: "Turn the ring, take the tile, match three.",
    lead: "Cinimo is a thoughtful tile-matching puzzle played on ceramic plates. No timer; every move is yours to choose.",
    cta: "Try it here",
    status: "In the making for iPhone and Android.",
    f1: "Plays offline",
    f2: "No lives, no energy",
    f3: "Coins are never sold",
    hint: "Tap a tile or drag a ring sideways. Collect three alike.",
    blocked: "The tile in front is in the way. Take it first, or turn the outer ring.",
    plate: "Playable plate. Left and right arrow keys turn the ring of the focused tile.",
    brush: "Take the tile at the brush",
    again: "New plate",
    win: "Plate cleared",
    lose: "Shelf full",
    videoTitle: "One slot left. Which tile would you take?",
    videoText: "1, 2 or 3? Make your pick, then watch the video. It takes 17 seconds.",
    videoPlay: "Play the video",
    videoNote: "The video loads from YouTube when you press play.",
    howTitle: "Easy to learn, made to think",
    s1t: "Turn the ring",
    s1: "To reach an inner tile, bring a gap in the outer ring to the brush.",
    s2t: "Match on the shelf",
    s2: "Three alike on the shelf clear away. Space is short, so pick your order well.",
    s3t: "Finish in few moves",
    s3: "Empty the plate to clear the level. The fewer the moves, the more the stars.",
    rulesTitle: "New rules as you go",
    rules: "Each rule arrives with an easy level, then joins the others.",
    r1t: "No handle",
    r1: "This ring does not turn by itself. Turn the ring it is linked to and it follows.",
    r2t: "Broken tile",
    r2: "It takes up shelf space. Every match clears one.",
    r3t: "Frozen tile",
    r3: "Take the tile next to it and the ice melts.",
    r4t: "Three rings",
    r4: "From the outside in, think three layers deep.",
    r5t: "Seal",
    r5: "Collect three key tiles to open the sealed ring.",
    r6t: "Kiln order",
    r6: "Finish your matches in the order asked.",
    level: "Level {n}",
    ownTitle: "Make your own plate",
    own: "Pick a pattern and its colours, then send it to the kiln. It fires as you win levels, never by the clock. When it is done, it hangs on your wall.",
    o1t: "24 patterns, 12 colours",
    o1: "You start with three patterns, and each chapter you finish opens another.",
    o2t: "The first plate is a gift",
    o2: "Make the next ones with coins you earn by playing.",
    weeklyTitle: "Weekly set",
    weekly: "Five boards on one rule, new every week. It opens after level 20.",
    k1t: "Easy to hard",
    k1: "Two easy, two medium and one hard board. Paint them in order; the set waits until you finish it.",
    k2t: "A plate at the end",
    k2: "Paint all five and fire one more plate, with the pattern and colours you choose.",
    k3t: "Chapter chest",
    k3: "Every ten levels a chest opens in the treasure room: coins and a power-up.",
    wallTitle: "All 24 patterns",
    wall: "Tap a plate to look closer.",
    chapter: "The pattern of chapter {n}",
    prev: "Previous",
    next: "Next",
    close: "Close",
    moreTitle: "A plate for every day",
    d1t: "Daily plate",
    d1: "A new puzzle every day. Come back day after day and your streak grows.",
    d2t: "Missions and login rewards",
    d2: "Three small goals a day, and a small reward.",
    d3t: "Help when stuck",
    d3: "Undo, Hint and Shuffle. When you run out, use coins, or watch an ad if you like.",
    d4t: "Easy on your eyes",
    d4: "A dark theme and a colour-blind friendly look. Portrait, one-handed play, in six languages.",
    faqTitle: "Questions",
    q0: "What kind of tile matching game is this?",
    a0: "You bring three alike tiles together on a shelf. In Cinimo the tiles sit on the rings of a turning plate: turn a ring, take a tile and match three before the shelf fills. It is single player and has no timer.",
    q1: "Where can I get it?",
    a1: "The game is not in the stores yet. iPhone comes first, then Android.",
    q2: "Do I need internet?",
    a2: "No. Every level plays offline. Only ads and purchases need a connection.",
    q3: "Are there lives or energy?",
    a3: "No. Lose a level, tap “Try again” and carry on at once.",
    q4: "What about ads and purchases?",
    a4: "The game contains ads. Rewarded ads are optional. “Remove ads” is a one-time payment that takes away the ads between levels; reward videos stay optional. Coins are not sold; you earn them by playing and from rewarded ads.",
    q5: "I find colours hard to tell apart. Can I play?",
    a5: "Yes. A colour-blind friendly look in settings adds small shape marks to the tiles.",
    bye: "One plate, one puzzle.",
    privacy: "Privacy policy",
    notFound: "Page not found",
    published: "Published",
    by: "By",
    moves: (n) => `Moves ${n}`,
    shelf: (n) => `${n} tiles on the shelf`,
    ring: ['outer ring', 'inner ring'],
    motifs: {"lale": "Tulip", "karanfil": "Carnation", "nar": "Pomegranate", "uzum": "Grapes"},
    screens: {"turn": "Game board with three rings", "match": "Two alike on the shelf, the third at the brush", "win": "Level complete card", "rule": "The no-handle ring being introduced", "broken": "A broken tile on the shelf", "make": "The plate making page", "out": "A plate fresh from the kiln", "wall": "Plates hanging on the wall", "home": "Home screen", "daily": "Daily plate", "dark": "Home screen in the dark theme", "weekly": "The weekly set screen", "chest": "The chapter chest opening in the treasure room"},
  },
  es: {
    footHow: "Cómo se juega (en inglés)",
    footMotifs: "Motivos de Iznik (en inglés)",
    footAbout: "Acerca de (en inglés)",
    home: "Inicio",
    moreRules: "Todas las reglas y consejos (en inglés)",
    moreMotifs: "Los motivos de la cerámica de Iznik (en inglés)",
    locale: "es_ES",
    desc: "Gira los anillos de un plato de cerámica, toma los azulejos y junta tres. Un puzzle para pensar, sin reloj y sin conexión.",
    share: "Gira los anillos de un plato de cerámica, toma los azulejos y junta tres.",
    shareAlt: "El nombre Cinimo y tres pantallas del juego: tablero, cofre del tesoro, colección semanal",
    suggest: "Versión en español",
    title: "Cinimo: puzzle de azulejos sin reloj y sin conexión",
    skip: "Saltar al contenido",
    navHow: "Cómo se juega",
    navOwn: "Tu propio plato",
    navPlates: "Platos",
    navFaq: "Preguntas",
    kind: "Puzzle de azulejos",
    h1: "Gira el anillo, toma el azulejo, junta tres.",
    lead: "Cinimo es un puzzle de azulejos para pensar, sobre platos de cerámica. Sin reloj; cada jugada la eliges tú.",
    cta: "Pruébalo aquí",
    status: "En preparación para iPhone y Android.",
    f1: "Funciona sin conexión",
    f2: "Sin vidas ni energía",
    f3: "No se venden monedas",
    hint: "Toca un azulejo o desliza un anillo hacia un lado. Junta tres iguales.",
    blocked: "El azulejo de delante tapa el paso. Tómalo primero o gira el anillo exterior.",
    plate: "Plato jugable. Las flechas izquierda y derecha giran el anillo del azulejo seleccionado.",
    brush: "Tomar el azulejo del pincel",
    again: "Otro plato",
    win: "Plato completo",
    lose: "Estante lleno",
    videoTitle: "Queda un solo hueco. ¿Qué azulejo elegirías?",
    videoText: "¿1, 2 o 3? Decide y luego mira el video. Dura 17 segundos.",
    videoPlay: "Reproducir el video",
    videoNote: "El video se carga desde YouTube al reproducirlo.",
    howTitle: "Fácil de aprender, da que pensar",
    s1t: "Gira el anillo",
    s1: "Para llegar a un azulejo interior, lleva un hueco del anillo exterior hasta el pincel.",
    s2t: "Junta tres en el estante",
    s2: "Tres azulejos iguales en el estante desaparecen. Hay poco sitio: elige bien el orden.",
    s3t: "Termina en pocas jugadas",
    s3: "Vacía el plato para superar el nivel. Cuantas menos jugadas, más estrellas.",
    rulesTitle: "Reglas nuevas al avanzar",
    rules: "Cada regla llega con un nivel fácil y luego se mezcla con las demás.",
    r1t: "Sin asa",
    r1: "No gira por sí solo. Gira el anillo unido a él y lo seguirá.",
    r2t: "Azulejo roto",
    r2: "Ocupa sitio en el estante. Cada trío retira uno.",
    r3t: "Azulejo helado",
    r3: "Toma el azulejo de al lado y el hielo se derrite.",
    r4t: "Tres anillos",
    r4: "De fuera hacia dentro, piensa en tres capas.",
    r5t: "Sello",
    r5: "Junta los tres azulejos llave para abrir el anillo sellado.",
    r6t: "Orden de horno",
    r6: "Completa los tríos en el orden que se pide.",
    level: "Nivel {n}",
    ownTitle: "Crea tu propio plato",
    own: "Elige diseño y color y mételo al horno. Se cuece mientras superas niveles, nunca con el reloj. Cuando sale, se cuelga en tu pared.",
    o1t: "24 diseños, 12 colores",
    o1: "Empiezas con tres diseños y cada capítulo que terminas abre otro.",
    o2t: "El primer plato es un regalo",
    o2: "Los siguientes los haces con las monedas que ganas jugando.",
    weeklyTitle: "Colección semanal",
    weekly: "Cinco tableros con una misma regla, nuevos cada semana. Se abre después del nivel 20.",
    k1t: "De fácil a difícil",
    k1: "Dos fáciles, dos medios y uno difícil. Los pintas en orden; la colección espera hasta que la termines.",
    k2t: "Un plato al final",
    k2: "Pinta los cinco y cuece un plato más, con el diseño y el color que elijas.",
    k3t: "Cofre de capítulo",
    k3: "Cada diez niveles se abre un cofre en la sala del tesoro: monedas y un potenciador.",
    wallTitle: "Los 24 diseños",
    wall: "Toca un plato para verlo de cerca.",
    chapter: "El diseño del capítulo {n}",
    prev: "Anterior",
    next: "Siguiente",
    close: "Cerrar",
    moreTitle: "Un plato para cada día",
    d1t: "Plato del día",
    d1: "Un puzzle nuevo cada día. Si vuelves día tras día, tu racha crece.",
    d2t: "Misiones y premios por entrar",
    d2: "Tres pequeños objetivos al día y un pequeño premio.",
    d3t: "Ayuda si te atascas",
    d3: "Deshacer, Pista y Mezclar. Cuando se acaban, usa monedas o, si quieres, mira un anuncio.",
    d4t: "Cómodo para la vista",
    d4: "Tema oscuro y una vista pensada para daltónicos. En vertical, con una mano, en seis idiomas.",
    faqTitle: "Preguntas frecuentes",
    q0: "¿Qué tipo de juego de unir azulejos es?",
    a0: "Juntas tres azulejos iguales en un estante. En Cinimo los azulejos están en los anillos de un plato que gira: gira un anillo, toma un azulejo y une tres antes de que se llene el estante. Es para un jugador y no hay tiempo límite.",
    q1: "¿Dónde se descarga?",
    a1: "El juego aún no está en las tiendas. Primero saldrá en iPhone y después en Android.",
    q2: "¿Necesito internet?",
    a2: "No. Todos los niveles se juegan sin conexión. Solo los anuncios y las compras la necesitan.",
    q3: "¿Hay vidas o energía?",
    a3: "No. Si pierdes un nivel, tocas “Reintentar” y sigues al momento.",
    q4: "¿Y los anuncios y las compras?",
    a4: "El juego tiene anuncios. Los anuncios con premio son opcionales. “Quitar anuncios” es un solo pago que elimina los anuncios entre niveles; los vídeos con premio siguen siendo opcionales. No se venden monedas: se ganan jugando y con anuncios con premio.",
    q5: "Me cuesta distinguir los colores. ¿Puedo jugar?",
    a5: "Sí. En los ajustes hay una vista para daltónicos que añade pequeñas formas a los azulejos.",
    bye: "Un plato, un puzzle.",
    privacy: "Política de privacidad (en inglés)",
    moves: (n) => `Jugadas ${n}`,
    shelf: (n) => `${n} azulejos en el estante`,
    ring: ['anillo exterior', 'anillo interior'],
    motifs: {"lale": "Tulipán", "karanfil": "Clavel", "nar": "Granada", "uzum": "Uvas"},
    screens: {"turn": "Tablero con tres anillos", "match": "Dos iguales en el estante y el tercero en el pincel", "win": "Tarjeta de nivel completado", "rule": "Presentación del anillo sin asa", "broken": "Un azulejo roto en el estante", "make": "La página para crear un plato", "out": "Un plato recién salido del horno", "wall": "Platos colgados en la pared", "home": "Pantalla principal", "daily": "Plato del día", "dark": "Pantalla principal en tema oscuro", "weekly": "Pantalla de la colección semanal", "chest": "El cofre de capítulo en la sala del tesoro"},
  },
  pt: {
    footHow: "Como jogar (em inglês)",
    footMotifs: "Motivos de Iznik (em inglês)",
    footAbout: "Sobre (em inglês)",
    home: "Início",
    moreRules: "Todas as regras e dicas (em inglês)",
    moreMotifs: "Os motivos da cerâmica de Iznik (em inglês)",
    locale: "pt_BR",
    desc: "Gire os anéis de um prato de cerâmica, pegue os azulejos e junte três. Um puzzle para pensar, sem relógio e offline.",
    share: "Gire os anéis de um prato de cerâmica, pegue os azulejos e junte três.",
    shareAlt: "O nome Cinimo e três telas do jogo: tabuleiro, baú do tesouro, coleção da semana",
    suggest: "Versão em português",
    title: "Cinimo: puzzle de azulejos offline e sem relógio",
    skip: "Pular para o conteúdo",
    navHow: "Como jogar",
    navOwn: "Seu próprio prato",
    navPlates: "Pratos",
    navFaq: "Perguntas",
    kind: "Puzzle de azulejos",
    h1: "Gire o anel, pegue o azulejo, junte três.",
    lead: "Cinimo é um puzzle de azulejos para pensar, em pratos de cerâmica. Sem relógio; cada jogada é você quem escolhe.",
    cta: "Experimente aqui",
    status: "Em preparação para iPhone e Android.",
    f1: "Funciona offline",
    f2: "Sem vidas nem energia",
    f3: "Moedas não são vendidas",
    hint: "Toque num azulejo ou deslize um anel para o lado. Junte três iguais.",
    blocked: "O azulejo da frente está no caminho. Pegue-o primeiro ou gire o anel de fora.",
    plate: "Prato jogável. As setas esquerda e direita giram o anel do azulejo selecionado.",
    brush: "Pegar o azulejo do pincel",
    again: "Novo prato",
    win: "Prato limpo",
    lose: "Prateleira cheia",
    videoTitle: "Só resta um espaço. Qual azulejo você pegaria?",
    videoText: "1, 2 ou 3? Escolha e depois veja o vídeo. Dura 17 segundos.",
    videoPlay: "Reproduzir o vídeo",
    videoNote: "O vídeo é carregado do YouTube quando você dá play.",
    howTitle: "Fácil de aprender, faz pensar",
    s1t: "Gire o anel",
    s1: "Para alcançar um azulejo de dentro, leve uma vaga do anel de fora até o pincel.",
    s2t: "Junte três na prateleira",
    s2: "Três azulejos iguais na prateleira somem. O espaço é pouco: escolha bem a ordem.",
    s3t: "Termine em poucas jogadas",
    s3: "Esvazie o prato para vencer o nível. Quanto menos jogadas, mais estrelas.",
    rulesTitle: "Regras novas pelo caminho",
    rules: "Cada regra chega com um nível fácil e depois se junta às outras.",
    r1t: "Sem alça",
    r1: "Não gira sozinho. Gire o anel ligado a ele e ele vai junto.",
    r2t: "Azulejo quebrado",
    r2: "Ocupa espaço na prateleira. Cada trio remove um.",
    r3t: "Azulejo com gelo",
    r3: "Pegue o azulejo ao lado e o gelo derrete.",
    r4t: "Três anéis",
    r4: "De fora para dentro, pense em três camadas.",
    r5t: "Selo",
    r5: "Junte os três azulejos-chave para abrir o anel selado.",
    r6t: "Ordem do forno",
    r6: "Complete os trios na ordem pedida.",
    level: "Nível {n}",
    ownTitle: "Faça seu próprio prato",
    own: "Escolha o desenho e a cor e leve ao forno. Ele assa conforme você vence níveis, nunca pelo relógio. Quando sai, vai para o seu mural.",
    o1t: "24 desenhos, 12 cores",
    o1: "Você começa com três desenhos, e cada capítulo concluído abre mais um.",
    o2t: "O primeiro prato é presente",
    o2: "Os próximos você faz com as moedas que ganha jogando.",
    weeklyTitle: "Coleção da semana",
    weekly: "Cinco tabuleiros com uma mesma regra, novos a cada semana. Abre depois do nível 20.",
    k1t: "Do fácil ao difícil",
    k1: "Dois fáceis, dois médios e um difícil. Você pinta em ordem; a coleção espera até você terminar.",
    k2t: "Um prato no final",
    k2: "Pinte os cinco e asse mais um prato, com o desenho e a cor que você escolher.",
    k3t: "Baú do capítulo",
    k3: "A cada dez níveis um baú se abre na sala do tesouro: moedas e um reforço.",
    wallTitle: "Os 24 desenhos",
    wall: "Toque num prato para ver de perto.",
    chapter: "O desenho do capítulo {n}",
    prev: "Anterior",
    next: "Próximo",
    close: "Fechar",
    moreTitle: "Um prato para cada dia",
    d1t: "Prato do dia",
    d1: "Um puzzle novo todo dia. Volte dia após dia e sua sequência cresce.",
    d2t: "Missões e recompensas de login",
    d2: "Três pequenas metas por dia e uma pequena recompensa.",
    d3t: "Ajuda quando travar",
    d3: "Desfazer, Dica e Misturar. Quando acabam, use moedas ou, se quiser, veja um anúncio.",
    d4t: "Confortável para os olhos",
    d4: "Tema escuro e um visual pensado para daltônicos. Na vertical, com uma mão, em seis idiomas.",
    faqTitle: "Perguntas frequentes",
    q0: "Que tipo de jogo de combinar azulejos é este?",
    a0: "Você junta três azulejos iguais em uma prateleira. No Cinimo, os azulejos ficam nos anéis de um prato que gira: gire um anel, pegue um azulejo e combine três antes que a prateleira encha. É para um jogador e não há limite de tempo.",
    q1: "Onde baixar?",
    a1: "O jogo ainda não está nas lojas. Primeiro sai para iPhone, depois para Android.",
    q2: "Precisa de internet?",
    a2: "Não. Todos os níveis funcionam offline. Só anúncios e compras precisam de conexão.",
    q3: "Existem vidas ou energia?",
    a3: "Não. Se perder um nível, toque em “Tentar de novo” e continue na hora.",
    q4: "Como são os anúncios e as compras?",
    a4: "O jogo tem anúncios. Os anúncios com recompensa são opcionais. “Remover anúncios” é um pagamento único que tira os anúncios entre os níveis; os vídeos com recompensa continuam opcionais. Moedas não são vendidas: você ganha jogando e com anúncios com recompensa.",
    q5: "Tenho dificuldade com cores. Posso jogar?",
    a5: "Sim. Nos ajustes há um visual para daltônicos que acrescenta pequenas formas aos azulejos.",
    bye: "Um prato, um puzzle.",
    privacy: "Política de privacidade (em inglês)",
    moves: (n) => `Jogadas ${n}`,
    shelf: (n) => `${n} azulejos na prateleira`,
    ring: ['anel de fora', 'anel de dentro'],
    motifs: {"lale": "Tulipa", "karanfil": "Cravo", "nar": "Romã", "uzum": "Uvas"},
    screens: {"turn": "Tabuleiro com três anéis", "match": "Dois iguais na prateleira e o terceiro no pincel", "win": "Cartão de nível concluído", "rule": "Apresentação do anel sem alça", "broken": "Um azulejo quebrado na prateleira", "make": "A página de criar um prato", "out": "Um prato recém-saído do forno", "wall": "Pratos pendurados no mural", "home": "Tela inicial", "daily": "Prato do dia", "dark": "Tela inicial no tema escuro", "weekly": "Tela da coleção da semana", "chest": "O baú do capítulo na sala do tesouro"},
  },
  de: {
    footHow: "So wird gespielt (auf Englisch)",
    footMotifs: "Iznik-Motive (auf Englisch)",
    footAbout: "Über Cinimo (auf Englisch)",
    home: "Startseite",
    moreRules: "Alle Regeln und Tipps (auf Englisch)",
    moreMotifs: "Motive der Iznik-Fliesen (auf Englisch)",
    locale: "de_DE",
    desc: "Dreh die Ringe eines Keramiktellers, nimm die Fliesen und sammle drei gleiche. Ein Puzzle zum Nachdenken, offline und ohne Uhr.",
    share: "Dreh die Ringe eines Keramiktellers, nimm die Fliesen und sammle drei gleiche.",
    shareAlt: "Der Name Cinimo und drei Bildschirme aus dem Spiel: Brett, Schatztruhe, Wochen-Reihe",
    suggest: "Deutsche Version",
    title: "Cinimo: Fliesen-Puzzle, offline und ohne Zeitlimit",
    skip: "Zum Inhalt springen",
    navHow: "So wird gespielt",
    navOwn: "Eigener Teller",
    navPlates: "Teller",
    navFaq: "Fragen",
    kind: "Fliesen-Puzzle",
    h1: "Ring drehen, Fliese nehmen, drei sammeln.",
    lead: "Cinimo ist ein Fliesen-Puzzle zum Nachdenken auf Keramiktellern. Keine Uhr; jeden Zug wählst du selbst.",
    cta: "Hier ausprobieren",
    status: "Für iPhone und Android in Arbeit.",
    f1: "Offline spielbar",
    f2: "Keine Leben, keine Energie",
    f3: "Keine Münzen zu kaufen",
    hint: "Tippe eine Fliese an oder zieh einen Ring zur Seite. Sammle drei gleiche.",
    blocked: "Die Fliese davor ist im Weg. Nimm sie zuerst oder dreh den äußeren Ring.",
    plate: "Spielbarer Teller. Die Pfeiltasten links und rechts drehen den Ring der gewählten Fliese.",
    brush: "Fliese am Pinsel nehmen",
    again: "Neuer Teller",
    win: "Teller geschafft",
    lose: "Regal voll",
    videoTitle: "Nur noch ein Platz frei. Welche Fliese nimmst du?",
    videoText: "1, 2 oder 3? Entscheide dich und sieh dir dann das Video an. Es dauert 17 Sekunden.",
    videoPlay: "Video abspielen",
    videoNote: "Das Video wird erst beim Abspielen von YouTube geladen.",
    howTitle: "Leicht zu lernen, gut zum Grübeln",
    s1t: "Ring drehen",
    s1: "Um eine innere Fliese zu erreichen, bring eine Lücke im äußeren Ring zum Pinsel.",
    s2t: "Drei Gleiche im Regal",
    s2: "Drei gleiche Fliesen im Regal verschwinden. Der Platz ist knapp: Wähl die Reihenfolge gut.",
    s3t: "In wenigen Zügen fertig",
    s3: "Räum den Teller leer, um das Level zu schaffen. Je weniger Züge, desto mehr Sterne.",
    rulesTitle: "Unterwegs kommen neue Regeln",
    rules: "Jede Regel beginnt mit einem leichten Level und mischt sich dann mit den anderen.",
    r1t: "Ohne Griff",
    r1: "Er dreht sich nicht allein. Dreh den verbundenen Ring, dann dreht er mit.",
    r2t: "Zerbrochene Fliese",
    r2: "Sie belegt Platz im Regal. Jeder Drilling räumt eine weg.",
    r3t: "Fliese im Eis",
    r3: "Nimm die Fliese daneben, dann schmilzt das Eis.",
    r4t: "Drei Ringe",
    r4: "Von außen nach innen: drei Ebenen im Kopf behalten.",
    r5t: "Siegel",
    r5: "Sammle die drei Schlüsselfliesen, um den versiegelten Ring zu öffnen.",
    r6t: "Brennfolge",
    r6: "Vervollständige die Drillinge in der verlangten Reihenfolge.",
    level: "Level {n}",
    ownTitle: "Gestalte deinen eigenen Teller",
    own: "Wähl Muster und Farbe und gib ihn in den Ofen. Er brennt, während du Level schaffst, nie nach der Uhr. Danach hängt er an deiner Wand.",
    o1t: "24 Muster, 12 Farben",
    o1: "Du beginnst mit drei Mustern, jedes geschaffte Kapitel öffnet ein weiteres.",
    o2t: "Der erste Teller ist geschenkt",
    o2: "Die nächsten machst du mit Münzen, die du beim Spielen verdienst.",
    weeklyTitle: "Wochen-Reihe",
    weekly: "Fünf Bretter mit einer Regel, jede Woche neu. Sie öffnet sich nach Level 20.",
    k1t: "Von leicht bis schwer",
    k1: "Zwei leichte, zwei mittlere und ein schweres Brett. Du bemalst sie der Reihe nach; die Reihe wartet, bis du fertig bist.",
    k2t: "Am Ende ein Teller",
    k2: "Bemale alle fünf und brenn einen weiteren Teller, mit Muster und Farbe deiner Wahl.",
    k3t: "Kapiteltruhe",
    k3: "Alle zehn Level öffnet sich in der Schatzkammer eine Truhe: Münzen und ein Booster.",
    wallTitle: "Alle 24 Muster",
    wall: "Tippe einen Teller an, um ihn aus der Nähe zu sehen.",
    chapter: "Das Muster von Kapitel {n}",
    prev: "Zurück",
    next: "Weiter",
    close: "Schließen",
    moreTitle: "Jeden Tag ein Teller",
    d1t: "Tagesteller",
    d1: "Jeden Tag ein neues Puzzle. Kommst du täglich wieder, wächst deine Serie.",
    d2t: "Aufgaben und Login-Belohnungen",
    d2: "Drei kleine Ziele am Tag und eine kleine Belohnung.",
    d3t: "Hilfe, wenn es hakt",
    d3: "Zurück, Tipp und Mischen. Sind sie aufgebraucht, nimm Münzen oder sieh auf Wunsch eine Werbung an.",
    d4t: "Angenehm fürs Auge",
    d4: "Dunkles Design und eine Ansicht für Farbsehschwäche. Hochformat, mit einer Hand, in sechs Sprachen.",
    faqTitle: "Häufige Fragen",
    q0: "Was für ein Fliesen-Puzzle ist das?",
    a0: "Du bringst drei gleiche Fliesen auf einem Regal zusammen. Bei Cinimo liegen die Fliesen auf den Ringen eines drehbaren Tellers: Ring drehen, Fliese nehmen und drei gleiche sammeln, bevor das Regal voll ist. Für eine Person, ohne Zeitlimit.",
    q1: "Wo bekomme ich das Spiel?",
    a1: "Das Spiel ist noch nicht in den Stores. Zuerst kommt iPhone, dann Android.",
    q2: "Brauche ich Internet?",
    a2: "Nein. Alle Level laufen offline. Nur Werbung und Käufe brauchen eine Verbindung.",
    q3: "Gibt es Leben oder Energie?",
    a3: "Nein. Verlierst du ein Level, tippst du auf „Nochmal“ und machst sofort weiter.",
    q4: "Wie ist es mit Werbung und Käufen?",
    a4: "Das Spiel enthält Werbung. Belohnungsvideos sind freiwillig. „Werbung entfernen“ ist eine einmalige Zahlung, mit der die Werbung zwischen den Leveln wegfällt; Belohnungsvideos bleiben freiwillig. Münzen werden nicht verkauft; du verdienst sie beim Spielen und mit Belohnungsvideos.",
    q5: "Ich kann Farben schwer unterscheiden. Kann ich spielen?",
    a5: "Ja. In den Einstellungen gibt es eine Farbhilfe, die den Fliesen kleine Formen hinzufügt.",
    bye: "Ein Teller, ein Rätsel.",
    privacy: "Datenschutzerklärung (auf Englisch)",
    moves: (n) => `Züge ${n}`,
    shelf: (n) => `${n} Fliesen im Regal`,
    ring: ['äußerer Ring', 'innerer Ring'],
    motifs: {"lale": "Tulpe", "karanfil": "Nelke", "nar": "Granatapfel", "uzum": "Trauben"},
    screens: {"turn": "Spielbrett mit drei Ringen", "match": "Zwei gleiche im Regal, die dritte am Pinsel", "win": "Karte „Level geschafft“", "rule": "Vorstellung des Rings ohne Griff", "broken": "Eine zerbrochene Fliese im Regal", "make": "Die Seite zum Gestalten eines Tellers", "out": "Ein Teller frisch aus dem Ofen", "wall": "Teller an der Wand", "home": "Startbildschirm", "daily": "Tagesteller", "dark": "Startbildschirm im dunklen Design", "weekly": "Bildschirm der Wochen-Reihe", "chest": "Die Kapiteltruhe in der Schatzkammer"},
  },
  fr: {
    footHow: "Comment jouer (en anglais)",
    footMotifs: "Motifs d’Iznik (en anglais)",
    footAbout: "À propos (en anglais)",
    home: "Accueil",
    moreRules: "Toutes les règles et astuces (en anglais)",
    moreMotifs: "Les motifs des carreaux d’Iznik (en anglais)",
    locale: "fr_FR",
    desc: "Tourne les anneaux d’une assiette en céramique, prends les carreaux et réunis-en trois. Un puzzle sans chrono, jouable hors ligne.",
    share: "Tourne les anneaux d’une assiette en céramique, prends les carreaux et réunis-en trois.",
    shareAlt: "Le nom Cinimo et trois écrans du jeu : plateau, coffre au trésor, collection de la semaine",
    suggest: "Version française",
    title: "Cinimo : puzzle de carreaux hors ligne, sans chrono",
    skip: "Aller au contenu",
    navHow: "Comment jouer",
    navOwn: "Ton assiette",
    navPlates: "Assiettes",
    navFaq: "Questions",
    kind: "Puzzle de carreaux",
    h1: "Tourne l’anneau, prends le carreau, réunis-en trois.",
    lead: "Cinimo est un puzzle de carreaux qui fait réfléchir, sur des assiettes en céramique. Pas de chrono ; chaque coup, c’est toi qui le choisis.",
    cta: "Essaie ici",
    status: "En préparation pour iPhone et Android.",
    f1: "Jouable hors ligne",
    f2: "Ni vies ni énergie",
    f3: "Aucune pièce à acheter",
    hint: "Touche un carreau ou fais glisser un anneau sur le côté. Réunis-en trois pareils.",
    blocked: "Le carreau de devant barre le passage. Prends-le d’abord ou tourne l’anneau extérieur.",
    plate: "Assiette jouable. Les flèches gauche et droite tournent l’anneau du carreau sélectionné.",
    brush: "Prendre le carreau au pinceau",
    again: "Nouvelle assiette",
    win: "Assiette terminée",
    lose: "Étagère pleine",
    videoTitle: "Plus qu’une place. Quel carreau prendrais-tu ?",
    videoText: "1, 2 ou 3 ? Fais ton choix, puis regarde la vidéo. Elle dure 17 secondes.",
    videoPlay: "Lire la vidéo",
    videoNote: "La vidéo se charge depuis YouTube quand tu lances la lecture.",
    howTitle: "Simple à apprendre, fait réfléchir",
    s1t: "Tourne l’anneau",
    s1: "Pour atteindre un carreau intérieur, amène un vide de l’anneau extérieur au pinceau.",
    s2t: "Trois pareils sur l’étagère",
    s2: "Trois carreaux pareils sur l’étagère disparaissent. La place est comptée : choisis bien l’ordre.",
    s3t: "Finis en peu de coups",
    s3: "Vide l’assiette pour réussir le niveau. Moins de coups, plus d’étoiles.",
    rulesTitle: "De nouvelles règles en chemin",
    rules: "Chaque règle arrive avec un niveau facile, puis se mêle aux autres.",
    r1t: "Sans poignée",
    r1: "Il ne tourne pas seul. Tourne l’anneau relié et il suit.",
    r2t: "Carreau cassé",
    r2: "Il prend une place sur l’étagère. Chaque trio en enlève un.",
    r3t: "Carreau gelé",
    r3: "Prends le carreau voisin et la glace fond.",
    r4t: "Trois anneaux",
    r4: "De l’extérieur vers l’intérieur, pense sur trois niveaux.",
    r5t: "Sceau",
    r5: "Réunis les trois carreaux clés pour ouvrir l’anneau scellé.",
    r6t: "Ordre de cuisson",
    r6: "Complète les trios dans l’ordre demandé.",
    level: "Niveau {n}",
    ownTitle: "Crée ta propre assiette",
    own: "Choisis le motif et la couleur, puis enfourne. Elle cuit à mesure que tu réussis des niveaux, jamais à l’heure. Ensuite, elle s’accroche à ton mur.",
    o1t: "24 motifs, 12 couleurs",
    o1: "Tu commences avec trois motifs, et chaque chapitre terminé en ouvre un autre.",
    o2t: "La première assiette est offerte",
    o2: "Les suivantes, tu les fais avec les pièces gagnées en jouant.",
    weeklyTitle: "Collection de la semaine",
    weekly: "Cinq plateaux sur une même règle, renouvelés chaque semaine. Elle s’ouvre après le niveau 20.",
    k1t: "Du facile au difficile",
    k1: "Deux faciles, deux moyens et un difficile. Tu les peins dans l’ordre ; la collection attend que tu la finisses.",
    k2t: "Une assiette à la fin",
    k2: "Peins les cinq et fais cuire une assiette de plus, avec le motif et la couleur de ton choix.",
    k3t: "Coffre de chapitre",
    k3: "Tous les dix niveaux, un coffre s’ouvre dans la salle au trésor : des pièces et un bonus.",
    wallTitle: "Les 24 motifs",
    wall: "Touche une assiette pour la voir de près.",
    chapter: "Le motif du chapitre {n}",
    prev: "Précédente",
    next: "Suivante",
    close: "Fermer",
    moreTitle: "Une assiette pour chaque jour",
    d1t: "Assiette du jour",
    d1: "Un nouveau puzzle chaque jour. Reviens jour après jour et ta série grandit.",
    d2t: "Missions et cadeaux de connexion",
    d2: "Trois petits objectifs par jour et une petite récompense.",
    d3t: "De l’aide quand tu bloques",
    d3: "Annuler, Indice et Mélanger. Quand il n’y en a plus, utilise des pièces ou, si tu veux, regarde une publicité.",
    d4t: "Agréable pour les yeux",
    d4: "Thème sombre et affichage adapté aux daltoniens. En mode portrait, d’une main, en six langues.",
    faqTitle: "Questions fréquentes",
    q0: "Quel genre de jeu de carreaux est-ce ?",
    a0: "Tu réunis trois carreaux identiques sur une étagère. Dans Cinimo, les carreaux sont posés sur les anneaux d’une assiette qui tourne : tourne un anneau, prends un carreau et réunis-en trois avant que l’étagère soit pleine. On y joue seul, sans limite de temps.",
    q1: "Où le télécharger ?",
    a1: "Le jeu n’est pas encore dans les boutiques. D’abord sur iPhone, puis sur Android.",
    q2: "Faut-il internet ?",
    a2: "Non. Tous les niveaux se jouent hors ligne. Seuls la publicité et les achats demandent une connexion.",
    q3: "Y a-t-il des vies ou de l’énergie ?",
    a3: "Non. Si tu perds un niveau, touche « Réessayer » et continue aussitôt.",
    q4: "Et la publicité et les achats ?",
    a4: "Le jeu contient de la publicité. Les publicités avec récompense sont facultatives. « Supprimer les pubs » est un paiement unique qui retire la publicité entre les niveaux ; les vidéos avec récompense restent facultatives. Les pièces ne sont pas vendues : tu les gagnes en jouant et avec ces vidéos.",
    q5: "Je distingue mal les couleurs. Puis-je jouer ?",
    a5: "Oui. Les réglages proposent un affichage pour daltoniens qui ajoute de petites formes aux carreaux.",
    bye: "Une assiette, un puzzle.",
    privacy: "Politique de confidentialité (en anglais)",
    moves: (n) => `Coups ${n}`,
    shelf: (n) => `${n} carreaux sur l’étagère`,
    ring: ['anneau extérieur', 'anneau intérieur'],
    motifs: {"lale": "Tulipe", "karanfil": "Œillet", "nar": "Grenade", "uzum": "Raisin"},
    screens: {"turn": "Plateau à trois anneaux", "match": "Deux pareils sur l’étagère, le troisième au pinceau", "win": "Carte « Niveau réussi »", "rule": "Présentation de l’anneau sans poignée", "broken": "Un carreau cassé sur l’étagère", "make": "La page de création d’assiette", "out": "Une assiette qui sort du four", "wall": "Des assiettes accrochées au mur", "home": "Écran d’accueil", "daily": "Assiette du jour", "dark": "Écran d’accueil en thème sombre", "weekly": "Écran de la collection de la semaine", "chest": "Le coffre de chapitre dans la salle au trésor"},
  },
};

const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Each language is its own page (build.mjs writes it with the texts in place). */
const lang = document.documentElement.lang.slice(0, 2);
/* Pages sit at different depths; asset paths start where this script lives. */
const BASE = new URL('.', document.currentScript.src).href;

/* ---------- playable plate: the game's own rules, two rings with handles ---------- */
const MOTIFS = ['lale', 'karanfil', 'nar', 'uzum'];
const RINGS = [
  { slots: 10, gaps: [2, 7], turn: 0, el: null },
  { slots: 6, gaps: [1, 4], turn: 0, el: null },
];
const CAPACITY = 5;
let tiles = [], shelf = [], moves = 0, busy = false, over = null, blocked = false, round = 0;

const src = (motif) => `${BASE}assets/m_${motif}.webp`;
const pause = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));

function newPlate() {
  const bag = MOTIFS.flatMap((m) => [m, m, m]);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  shelf = []; moves = 0; over = null; busy = false; blocked = false; round++; tiles = [];
  $('done').hidden = true;
  $('ring').replaceChildren(...RINGS.map((ring, r) => {
    ring.turn = 0;
    ring.el = document.createElement('div');
    if (r) ring.el.className = 'inner';
    for (let k = 0; k < ring.slots; k++) {
      if (ring.gaps.includes(k)) continue;
      const arm = document.createElement('div');
      arm.className = 'arm';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tile';
      const tile = { motif: bag[tiles.length], ring, r, k, arm, button };
      button.innerHTML = `<img src="${src(tile.motif)}" alt="" width="192" height="192" draggable="false">`;
      button.addEventListener('click', () => { if (!dragged) bring(tile); });
      button.addEventListener('keydown', (e) => {
        const dir = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
        if (dir) { e.preventDefault(); turn(tile.ring, dir); }
      });
      tiles.push(tile);
      arm.append(button);
      ring.el.append(arm);
    }
    return ring.el;
  }));
  place();
  drawShelf();
  drawText();
}

/* Steps (signed, the shortest way) that bring the tile to the brush. */
function stepsTo(t) {
  const n = t.ring.slots;
  const d = (((n / 2 - t.k - t.ring.turn) % n) + n) % n;
  return d > n / 2 ? d - n : d;
}

const onPlate = (t) => !t.button.disabled;
/* The outermost tile on the brush line, the only one the brush can take. */
const atBrush = () => tiles.find((t) => onPlate(t) && stepsTo(t) === 0);

function place() {
  const next = atBrush();
  tiles.forEach((t) => {
    const a = (t.k + t.ring.turn) * (360 / t.ring.slots);
    t.arm.style.transform = `rotate(${a}deg)`;
    t.button.style.transform = `translate(-50%, -50%) rotate(${-a}deg)`;
    t.button.classList.toggle('at', t === next);
  });
}

function drawText() {
  const t = TEXT[lang];
  tiles.forEach((x) => x.button.setAttribute('aria-label', `${t.motifs[x.motif]}, ${t.ring[x.r]}`));
  $('moves').textContent = t.moves(moves);
  $('say').textContent = blocked ? t.blocked : t.hint;
  $('plate').setAttribute('aria-label', t.plate);
  $('brush').setAttribute('aria-label', t.brush);
}

function drawShelf(popping = null) {
  $('shelf').replaceChildren(...Array.from({ length: CAPACITY }, (_, i) => {
    const slot = document.createElement('div');
    const motif = shelf[i];
    slot.className = 'slot' + (motif ? ' full' : '') + (motif && motif === popping ? ' pop' : '');
    if (motif) slot.innerHTML = `<img src="${src(motif)}" alt="${TEXT[lang].motifs[motif]}" width="192" height="192">`;
    return slot;
  }));
  $('shelf').setAttribute('aria-label', TEXT[lang].shelf(shelf.length));
}

function finish(result) {
  over = result;
  $('doneText').textContent = TEXT[lang][result];
  $('done').hidden = false;
}

function turn(ring, steps) {
  if (busy || over || !steps) return;
  ring.turn += steps;
  moves += Math.abs(steps);
  blocked = false;
  place();
  drawText();
}

/* The tile leaves the brush and lands on its shelf slot. */
async function fly(tile, slotIndex) {
  const from = tile.button.getBoundingClientRect();
  const to = $('shelf').children[slotIndex].getBoundingClientRect();
  const flyer = document.createElement('img');
  flyer.className = 'flyer';
  flyer.src = src(tile.motif);
  flyer.alt = '';
  flyer.width = flyer.height = 192;
  Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(flyer);
  const dx = to.left - from.left, dy = to.top - from.top;
  await flyer.animate([
    { transform: 'translate(0, 0) scale(1)' },
    { transform: `translate(${dx / 2}px, ${dy / 2 - 30}px) scale(1.18)`, offset: .45 },
    { transform: `translate(${dx}px, ${dy}px) scale(${to.width / from.width})` },
  ], { duration: still ? 1 : 340, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.catch(() => {});
  flyer.remove();
}

/* Turns the tile's own ring to the brush, then takes it: the game's tap. */
async function bring(tile) {
  if (busy || over || !onPlate(tile)) return;
  const front = tile.r && tiles.find((t) => !t.r && onPlate(t) && stepsTo(t) === 0);
  if (front) {
    blocked = true;
    drawText();
    if (!still) front.button.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 260);
    return;
  }
  const mine = round, steps = stepsTo(tile), focused = document.activeElement === tile.button;
  turn(tile.ring, steps);
  blocked = false;
  busy = true;
  if (steps) await pause(420);
  if (mine !== round) return;
  const mate = shelf.lastIndexOf(tile.motif);
  const at = mate < 0 ? shelf.length : mate + 1;
  tile.button.classList.remove('at');
  const flight = fly(tile, at);
  tile.button.disabled = true;
  if (focused) (tiles.find(onPlate)?.button ?? $('brush')).focus({ preventScroll: true });
  await flight;
  if (mine !== round) return;
  shelf.splice(at, 0, tile.motif);
  moves++;
  const match = shelf.filter((m) => m === tile.motif).length === 3;
  drawText();
  place();
  drawShelf(match ? tile.motif : null);
  if (match) {
    await pause(430);
    if (mine !== round) return;
    shelf = shelf.filter((m) => m !== tile.motif);
    drawShelf();
  }
  busy = false;
  if (!tiles.some(onPlate)) finish('win');
  else if (shelf.length >= CAPACITY) finish('lose');
}

$('brush').addEventListener('click', () => { const t = atBrush(); if (t) bring(t); });
$('again').addEventListener('click', newPlate);

/* A sideways drag turns the ring under the finger, one slot at a time. */
const plate = $('plate');
let drag = null, dragged = false;
const polar = (e) => {
  const b = plate.getBoundingClientRect();
  const x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
  return { r: Math.hypot(x, y) / b.width, a: Math.atan2(y, x) * 180 / Math.PI };
};
plate.addEventListener('pointerdown', (e) => {
  dragged = false;
  const p = polar(e);
  drag = p.r > .07 && p.r < .42 ? { ring: RINGS[p.r > .225 ? 0 : 1], a: p.a } : null;
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  const p = polar(e), size = 360 / drag.ring.slots;
  const d = ((p.a - drag.a + 540) % 360) - 180;
  if (Math.abs(d) < size / 2) return;
  dragged = true;
  turn(drag.ring, Math.sign(d));
  drag.a += Math.sign(d) * size;
});
['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => { drag = null; }));

/* ---------- navigation ---------- */
/* The video is a plain link to YouTube; nothing loads from there before a click. */
$('video').addEventListener('click', (e) => {
  if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const link = e.currentTarget;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&playsinline=1&rel=0`;
  frame.title = TEXT[lang].videoTitle;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  link.replaceWith(frame);
  frame.focus();
});

const nav = $('top');
const solid = () => nav.classList.toggle('solid', scrollY > 30);
addEventListener('scroll', solid, { passive: true });
solid();

/* ---------- plate wall and viewer ---------- */
/* The plates are in the page (build.mjs): name, file addresses and all. */
const PLATE_BUTTONS = [...$('plates').querySelectorAll('button')];
const COUNT = PLATE_BUTTONS.length;
let shown = 0;

PLATE_BUTTONS.forEach((button, i) => button.addEventListener('click', () => { show(i); $('viewer').showModal(); }));

function show(i) {
  shown = (i + COUNT) % COUNT;
  const button = PLATE_BUTTONS[shown], name = button.querySelector('img').alt;
  const { medium, large } = button.dataset;
  $('big').srcset = `${medium} 540w, ${large} 720w`;
  $('big').sizes = 'min(92vw - 48px, 472px)';
  $('big').src = large;
  $('big').alt = name;
  $('pname').textContent = name;
  $('pchapter').textContent = TEXT[lang].chapter.replace('{n}', shown + 1);
}

$('prev').addEventListener('click', () => show(shown - 1));
$('next').addEventListener('click', () => show(shown + 1));
$('close').addEventListener('click', () => $('viewer').close());
$('viewer').addEventListener('click', (e) => { if (e.target === $('viewer')) $('viewer').close(); });
$('viewer').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(shown - 1);
  if (e.key === 'ArrowRight') show(shown + 1);
});

/* ---------- language ---------- */
const picker = $('lang');
addEventListener('click', (e) => { if (!picker.contains(e.target)) picker.open = false; });
picker.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { picker.open = false; picker.querySelector('summary').focus(); }
});

/* No redirect: a visitor whose browser speaks another language gets an offer. */
function suggest() {
  const want = (navigator.languages?.length ? navigator.languages : [navigator.language || ''])
    .map((l) => l.slice(0, 2).toLowerCase())
    .find((l) => Object.hasOwn(TEXT, l)) ?? 'en';
  if (want === lang) return;
  try { if (localStorage.getItem('noSuggest')) return; } catch { /* storage blocked */ }
  const bar = document.createElement('div');
  bar.className = 'suggest';
  bar.lang = want;
  const link = document.createElement('a');
  link.href = picker.querySelector(`a[lang|="${want}"]`).href;
  link.textContent = TEXT[want].suggest;
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.textContent = '×';
  dismiss.setAttribute('aria-label', TEXT[want].close);
  dismiss.addEventListener('click', () => {
    bar.remove();
    try { localStorage.setItem('noSuggest', '1'); } catch { /* storage blocked */ }
  });
  bar.append(link, dismiss);
  /* It floats on wide screens; on narrow ones it is a row above the game. */
  document.querySelector('.hero-grid').prepend(bar);
}

newPlate();
suggest();
