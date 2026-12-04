// ============================================================
//  CONTEÚDO DO PRODUTO — Protocolo Corpo Leve 28
//  Tudo o que aparece na área de membros sai daqui.
//  Dose de exercício: { t: segundos } ou { r: repetições }.
// ============================================================

window.EXERCICIOS = {
  // ---- Base / corpo todo ----
  marcha: { nome: "Marcha parada", dose: { t: 45 }, como: ["Em pé, marche no lugar levantando bem os joelhos.", "Balance os braços junto, como numa caminhada rápida.", "Respire pelo nariz e solte pela boca."], cuidado: "Se o joelho incomodar, levante menos a perna." },
  agachamento_cadeira: { nome: "Sentar e levantar da cadeira", dose: { r: 12 }, como: ["Fique em pé de costas para uma cadeira firme, pés na largura do quadril.", "Desça devagar, levando o quadril para trás, até encostar na cadeira.", "Suba empurrando o chão com os calcanhares, sem usar as mãos."], cuidado: "Os joelhos acompanham a direção dos pés e não passam muito da ponta deles." },
  flexao_parede: { nome: "Flexão na parede", dose: { r: 12 }, como: ["De frente para a parede, apoie as mãos na altura do peito.", "Afaste os pés um passo para trás, corpo reto.", "Dobre os cotovelos levando o peito perto da parede e volte."], cuidado: "Quanto mais longe os pés, mais difícil. Comece perto." },
  ponte: { nome: "Ponte de glúteo", dose: { r: 15 }, como: ["Deitada de barriga para cima, joelhos dobrados e pés no chão.", "Contraia o bumbum e suba o quadril até o corpo formar uma linha.", "Segure 2 segundos lá em cima e desça devagar."], cuidado: "Quem sente o esforço é o bumbum, não a lombar." },
  prancha_joelhos: { nome: "Prancha com joelhos apoiados", dose: { t: 20 }, como: ["Apoie os antebraços e os joelhos no chão.", "Alinhe cabeça, costas e quadril.", "Contraia a barriga como se fosse fechar uma calça apertada e segure."], cuidado: "Não deixe o quadril cair. Se doer a lombar, pare e descanse." },
  polichinelo_sem_salto: { nome: "Polichinelo sem salto", dose: { t: 40 }, como: ["Em pé, dê um passo para o lado abrindo os braços acima da cabeça.", "Volte ao centro e repita para o outro lado.", "Mantenha um ritmo que deixe você ofegante, mas consiga falar."], cuidado: "Sem pulos: protege joelhos e assoalho pélvico." },
  // ---- Barriga ----
  dead_bug: { nome: "Inseto morto", dose: { r: 10 }, como: ["Deitada de barriga para cima, braços para o teto e joelhos dobrados no ar.", "Estique devagar um braço para trás e a perna oposta para frente.", "Volte e troque o lado. Cada lado conta uma vez."], cuidado: "Mantenha a lombar encostada no chão o tempo todo." },
  bicicleta_lenta: { nome: "Bicicleta lenta", dose: { r: 16 }, como: ["Deitada, mãos atrás da cabeça sem puxar o pescoço.", "Leve o cotovelo direito em direção ao joelho esquerdo, esticando a outra perna.", "Troque o lado, devagar e com controle."], cuidado: "Movimento lento vale mais do que rápido." },
  joelho_alto_pe: { nome: "Joelho ao peito em pé", dose: { r: 20 }, como: ["Em pé, mãos atrás da cabeça.", "Suba um joelho em direção ao peito contraindo a barriga.", "Alterne os lados."], cuidado: "Coluna reta, sem curvar para frente." },
  prancha_lateral: { nome: "Prancha lateral com joelho apoiado", dose: { t: 20 }, como: ["Deite de lado apoiada no antebraço e no joelho de baixo.", "Suba o quadril até o corpo ficar reto.", "Segure e depois troque o lado."], cuidado: "O cotovelo fica embaixo do ombro." },
  // ---- Papada / postura ----
  queixo_tras: { nome: "Queixo para trás", dose: { r: 10 }, como: ["Sentada com as costas retas, olhe para frente.", "Leve o queixo para trás, como se fizesse um 'queixo duplo' de propósito.", "Segure 5 segundos e solte."], cuidado: "Movimento pequeno. É ele que corrige a postura do pescoço para frente." },
  beijo_teto: { nome: "Beijo no teto", dose: { r: 10 }, como: ["Incline a cabeça para trás devagar, olhando para o teto.", "Faça um bico, como se fosse beijar o teto, e segure 5 segundos.", "Volte a cabeça ao centro."], cuidado: "Se tiver tontura ou dor no pescoço, faça sem inclinar a cabeça." },
  lingua_ceu: { nome: "Língua no céu da boca", dose: { r: 10 }, como: ["Encoste a língua inteira no céu da boca.", "Empurre para cima e sinta os músculos embaixo do queixo trabalharem.", "Segure 5 segundos e solte."], cuidado: "Respire normalmente pelo nariz." },
  pescoco_lateral: { nome: "Alongamento lateral do pescoço", dose: { t: 30 }, como: ["Incline a cabeça levando a orelha em direção ao ombro.", "Segure 15 segundos de cada lado.", "Ombros relaxados e longe das orelhas."], cuidado: "Alongamento é sem dor." },
  // ---- Pernas leves ----
  panturrilha: { nome: "Elevação de panturrilha", dose: { r: 20 }, como: ["Em pé, apoiada numa parede ou cadeira.", "Suba na ponta dos pés o mais alto que conseguir.", "Desça devagar até o calcanhar tocar o chão."], cuidado: "A panturrilha funciona como uma bomba que ajuda o sangue a voltar para o coração." },
  tornozelo: { nome: "Bombeamento de tornozelo", dose: { t: 60 }, como: ["Sentada ou deitada, pernas esticadas.", "Puxe a ponta dos pés na sua direção e depois empurre para longe.", "Faça num ritmo constante."], cuidado: "Ótimo para fazer no trabalho, sentada, várias vezes por dia." },
  pernas_parede: { nome: "Pernas para cima na parede", dose: { t: 180 }, como: ["Deite perto de uma parede e apoie as pernas esticadas nela.", "Relaxe os braços ao lado do corpo.", "Respire fundo e fique parada."], cuidado: "Se tiver problema circulatório diagnosticado, confirme com seu médico." },
  // ---- Braços ----
  remada_garrafa: { nome: "Remada com garrafas", dose: { r: 12 }, como: ["Segure uma garrafa de água cheia em cada mão.", "Incline o tronco um pouco para frente, costas retas.", "Puxe as garrafas em direção à cintura, juntando as escápulas."], cuidado: "Comece com garrafas de 500 ml." },
  triceps_cadeira: { nome: "Tríceps na cadeira", dose: { r: 10 }, como: ["Sente na ponta de uma cadeira firme e apoie as mãos ao lado do quadril.", "Saia com o quadril para frente da cadeira.", "Dobre os cotovelos descendo um pouco e suba."], cuidado: "Desça pouco no começo. Se o ombro doer, troque por flexão na parede." },
  elevacao_lateral: { nome: "Elevação lateral com garrafas", dose: { r: 12 }, como: ["Em pé, uma garrafa em cada mão ao lado do corpo.", "Suba os braços abertos até a altura dos ombros.", "Desça devagar."], cuidado: "Cotovelos levemente dobrados." },
  circulo_bracos: { nome: "Círculos com os braços", dose: { t: 40 }, como: ["Braços abertos na altura dos ombros.", "Faça círculos pequenos para frente por 20 segundos.", "Depois 20 segundos para trás."], cuidado: "Vai queimar. É assim mesmo." },
  // ---- Culote / glúteo ----
  agachamento: { nome: "Agachamento livre", dose: { r: 12 }, como: ["Pés um pouco mais abertos que o quadril.", "Desça levando o quadril para trás, como se fosse sentar.", "Suba contraindo o bumbum."], cuidado: "Se for difícil, volte para o sentar e levantar da cadeira." },
  abducao: { nome: "Abertura de perna deitada", dose: { r: 15 }, como: ["Deite de lado, perna de baixo dobrada.", "Suba a perna de cima esticada, sem girar o quadril.", "Desça devagar. Depois troque o lado."], cuidado: "A ponta do pé aponta para frente, não para o teto." },
  coice: { nome: "Coice de glúteo em 4 apoios", dose: { r: 12 }, como: ["Fique de quatro apoios, mãos embaixo dos ombros.", "Empurre um pé em direção ao teto, joelho dobrado.", "Desça e repita. Depois troque o lado."], cuidado: "Não arqueie a lombar. Quem sobe é o bumbum." },
  afundo_apoio: { nome: "Afundo com apoio", dose: { r: 10 }, como: ["Segure numa cadeira, um pé à frente e outro atrás.", "Desça o joelho de trás em direção ao chão.", "Suba e repita. Depois troque a perna."], cuidado: "Desça só até onde for confortável." },
  // ---- Sem impacto / energia ----
  marcha_sentada: { nome: "Marcha sentada", dose: { t: 60 }, como: ["Sentada na ponta da cadeira, costas retas.", "Levante um joelho de cada vez, num ritmo constante.", "Balance os braços junto."], cuidado: "Bom para quem tem dor nos joelhos ou muito peso a perder." },
  extensao_sentada: { nome: "Extensão de perna sentada", dose: { r: 12 }, como: ["Sentada, estique uma perna até ficar reta.", "Segure 2 segundos e desça.", "Troque a perna."], cuidado: "Fortalece a coxa e protege o joelho." },
  respiracao: { nome: "Respiração para acordar", dose: { t: 40 }, como: ["Em pé ou sentada, inspire pelo nariz contando até 4.", "Segure 2 segundos.", "Solte pela boca contando até 6."], cuidado: "Se ficar tonta, volte a respirar normalmente." },
  ombros: { nome: "Rotação de ombros", dose: { t: 30 }, como: ["Gire os ombros para trás, em círculos grandes.", "Depois para frente.", "Solte o pescoço."], cuidado: "Movimento solto, sem pressa." },
  alongamento_geral: { nome: "Alongamento de corpo inteiro", dose: { t: 60 }, como: ["Em pé, estique os braços para cima e cresça.", "Incline para um lado e para o outro.", "Desça as mãos em direção aos joelhos, devagar, e suba."], cuidado: "Sem forçar. O alongamento é confortável." },
};

// Treinos: lista de exercícios + número de voltas no circuito
window.TREINOS = {
  A: { nome: "Treino A: corpo inteiro", min: 15, voltas: 2, lista: ["marcha", "agachamento_cadeira", "flexao_parede", "ponte", "prancha_joelhos"] },
  B: { nome: "Treino B: queima e barriga", min: 15, voltas: 2, lista: ["polichinelo_sem_salto", "dead_bug", "bicicleta_lenta", "joelho_alto_pe", "prancha_lateral"] },
  C: { nome: "Treino C: pernas e bumbum", min: 15, voltas: 2, lista: ["marcha", "agachamento", "afundo_apoio", "abducao", "coice", "panturrilha"] },
  caminhada: { nome: "Caminhada", min: 25, livre: "Caminhe 20 a 30 minutos num ritmo em que você fica ofegante, mas consegue conversar. Pode ser na rua, no shopping ou dentro de casa com a marcha parada." },
  livre: { nome: "Atividade livre", min: 30, livre: "Escolha algo que você goste: dançar em casa, passear com o cachorro, pedalar, brincar com os filhos. O importante é se mexer por 30 minutos." },
  descanso: { nome: "Descanso ativo", min: 10, voltas: 1, lista: ["respiracao", "ombros", "alongamento_geral", "pernas_parede"] },
};

// Módulos (os mesmos da página de vendas)
window.MODULOS_TREINO = [
  { id: "barriga", nome: "Barriga Seca", desc: "Treino de 12 minutos focado no abdômen.", min: 12, voltas: 2, lista: ["joelho_alto_pe", "dead_bug", "bicicleta_lenta", "prancha_joelhos", "prancha_lateral"], nota: "Exercício de barriga fortalece e firma, mas a gordura da barriga sai com o emagrecimento do corpo todo. Por isso ele anda junto com o cardápio." },
  { id: "papada", nome: "Adeus Papada", desc: "5 minutos para o pescoço, o rosto e a postura.", min: 5, voltas: 1, lista: ["queixo_tras", "lingua_ceu", "beijo_teto", "pescoco_lateral"], nota: "Estes exercícios melhoram a postura e firmam a musculatura do pescoço. A gordura da papada diminui conforme você emagrece." },
  { id: "pernas", nome: "Pernas Leves", desc: "Para pernas pesadas, cansadas, com vasinhos ou varizes.", min: 10, voltas: 1, lista: ["tornozelo", "panturrilha", "marcha", "pernas_parede"], nota: "Ajuda a circulação e alivia a sensação de peso. Varizes já instaladas precisam de avaliação de um angiologista. Procure atendimento se uma perna inchar de repente, ficar vermelha, quente ou doer muito." },
  { id: "bracos", nome: "Braços Firmes", desc: "Tonificação com garrafas de água, para o \"tchauzinho\".", min: 10, voltas: 2, lista: ["circulo_bracos", "remada_garrafa", "triceps_cadeira", "elevacao_lateral", "flexao_parede"] },
  { id: "culote", nome: "Culote e Celulite", desc: "Quadril, coxas e bumbum mais firmes.", min: 12, voltas: 2, lista: ["agachamento", "abducao", "coice", "ponte", "afundo_apoio"] },
  { id: "joelhos", nome: "Treino Sem Impacto", desc: "Para quem tem dor nos joelhos ou nas costas, ou está começando com muito peso.", min: 12, voltas: 2, lista: ["marcha_sentada", "extensao_sentada", "agachamento_cadeira", "ponte", "flexao_parede"], nota: "Se algum movimento doer, pule e siga para o próximo." },
  { id: "energia", nome: "Energia da Manhã", desc: "7 minutos para acordar disposta.", min: 7, voltas: 1, lista: ["respiracao", "ombros", "marcha", "alongamento_geral", "agachamento_cadeira"] },
  { id: "expressa", nome: "Versão Expressa", desc: "O treino do dia em 10 minutos, para os dias corridos.", min: 10, voltas: 2, lista: ["polichinelo_sem_salto", "agachamento_cadeira", "flexao_parede", "joelho_alto_pe"] },
];

// ------------------------------------------------------------
//  RECEITAS
//  tipo: cafe | almoco | lanche | jantar | doce
// ------------------------------------------------------------
window.RECEITAS = [
  { id: "omelete", tipo: "cafe", nome: "Omelete de legumes", tempo: 10, ing: ["2 ovos", "Tomate, cebola e espinafre picados (o que tiver)", "Sal, pimenta e orégano", "1 fio de azeite"], prep: ["Bata os ovos com os temperos.", "Junte os legumes picados.", "Aqueça a frigideira com o azeite, despeje e tampe.", "Vire quando firmar embaixo e deixe mais 1 minuto."] },
  { id: "crepioca", tipo: "cafe", nome: "Crepioca", tempo: 8, ing: ["1 ovo", "2 colheres (sopa) de goma de tapioca", "1 pitada de sal", "Recheio: queijo branco ou frango desfiado"], prep: ["Misture o ovo, a goma e o sal com um garfo.", "Despeje numa frigideira antiaderente aquecida.", "Vire quando soltar, recheie e dobre ao meio."] },
  { id: "panqueca_banana", tipo: "cafe", nome: "Panqueca de banana e aveia", tempo: 10, ing: ["1 banana madura", "1 ovo", "2 colheres (sopa) de aveia", "Canela a gosto"], prep: ["Amasse a banana e misture com o ovo e a aveia.", "Coloque colheradas numa frigideira antiaderente.", "Doure dos dois lados e polvilhe canela."] },
  { id: "iogurte_fruta", tipo: "cafe", nome: "Iogurte com fruta e aveia", tempo: 3, ing: ["1 pote de iogurte natural sem açúcar", "1 fruta picada (banana, mamão, morango)", "1 colher (sopa) de aveia"], prep: ["Coloque o iogurte numa tigela.", "Cubra com a fruta e a aveia."] },
  { id: "prato_feito", tipo: "almoco", nome: "Prato feito equilibrado", tempo: 30, ing: ["Metade do prato: salada e legumes", "1 concha pequena de feijão", "3 colheres (sopa) de arroz", "1 filé de frango, carne magra ou 2 ovos"], prep: ["Monte primeiro a metade do prato com salada e legumes.", "Depois a proteína.", "Por último o arroz e o feijão, na quantidade indicada."] },
  { id: "frango_legumes", tipo: "almoco", nome: "Frango na frigideira com legumes", tempo: 25, ing: ["1 filé de frango em cubos", "Abobrinha, cenoura e brócolis", "Alho, sal e páprica", "1 colher (chá) de azeite"], prep: ["Tempere o frango com alho, sal e páprica.", "Doure na frigideira com o azeite.", "Junte os legumes picados, tampe e cozinhe por 8 minutos."] },
  { id: "escondidinho", tipo: "almoco", nome: "Escondidinho de abóbora", tempo: 40, ing: ["500 g de abóbora cabotiá", "300 g de carne moída magra", "Cebola, alho, tomate e cheiro-verde", "2 colheres (sopa) de queijo ralado"], prep: ["Cozinhe a abóbora e amasse como purê.", "Refogue a carne com cebola, alho e tomate.", "Num refratário, coloque a carne e cubra com o purê.", "Polvilhe o queijo e leve ao forno por 15 minutos.", "Rende 3 porções: guarde o resto para o jantar."] },
  { id: "salada_completa", tipo: "almoco", nome: "Salada completa de pote", tempo: 15, ing: ["Folhas verdes", "Tomate, pepino e cenoura ralada", "1 ovo cozido ou atum em água", "3 colheres (sopa) de grão-de-bico ou feijão", "Limão, azeite e sal"], prep: ["No fundo do pote, coloque o molho.", "Depois os legumes mais duros, o grão e a proteína.", "As folhas por último, para não murcharem.", "Misture na hora de comer."] },
  { id: "sopa", tipo: "jantar", nome: "Sopa de legumes com frango", tempo: 35, ing: ["1 peito de frango em cubos", "Abóbora, cenoura, chuchu e abobrinha", "Cebola, alho e cheiro-verde", "Água e sal"], prep: ["Refogue a cebola, o alho e o frango.", "Junte os legumes em cubos e cubra com água.", "Cozinhe por 25 minutos e finalize com cheiro-verde.", "Congela bem em porções."] },
  { id: "peixe_assado", tipo: "jantar", nome: "Peixe assado com legumes", tempo: 30, ing: ["1 filé de tilápia ou merluza", "Batata-doce em rodelas finas", "Tomate, cebola e pimentão", "Limão, sal e azeite"], prep: ["Tempere o peixe com limão e sal.", "Numa assadeira, coloque a batata-doce e os legumes.", "Coloque o peixe por cima e regue com um fio de azeite.", "Asse por 25 minutos a 200 °C."] },
  { id: "wrap_couve", tipo: "jantar", nome: "Wrap de folha de couve", tempo: 10, ing: ["2 folhas grandes de couve", "Frango desfiado ou atum", "Cenoura ralada e tomate", "1 colher (sopa) de requeijão light"], prep: ["Lave as folhas e tire o talo grosso.", "Espalhe o requeijão e o recheio.", "Enrole como um wrap e corte ao meio."] },
  { id: "ovos_mexidos_salada", tipo: "jantar", nome: "Ovos mexidos com salada", tempo: 8, ing: ["2 ovos", "Salada verde à vontade", "Tomate", "1 fatia de pão integral (opcional)"], prep: ["Mexa os ovos em fogo baixo até ficarem cremosos.", "Sirva com a salada temperada com limão e azeite."] },
  { id: "fruta_pasta", tipo: "lanche", nome: "Fruta com pasta de amendoim", tempo: 2, ing: ["1 maçã ou banana", "1 colher (sopa) de pasta de amendoim integral"], prep: ["Corte a fruta e passe a pasta de amendoim."] },
  { id: "pipoca", tipo: "lanche", nome: "Pipoca de panela", tempo: 6, ing: ["3 colheres (sopa) de milho de pipoca", "1 colher (chá) de óleo", "Sal ou páprica"], prep: ["Aqueça o óleo com 3 grãos.", "Quando estourarem, junte o resto e tampe.", "Tempere com pouco sal ou páprica."] },
  { id: "iogurte_lanche", tipo: "lanche", nome: "Iogurte com canela", tempo: 1, ing: ["1 iogurte natural", "Canela e 1 colher (chá) de mel"], prep: ["Misture e coma devagar."] },
  { id: "mousse_banana", tipo: "doce", nome: "Mousse de banana com cacau", tempo: 5, ing: ["1 banana congelada", "1 colher (sopa) de cacau em pó", "2 colheres (sopa) de iogurte natural"], prep: ["Bata tudo no liquidificador ou mixer até ficar cremoso.", "Coma na hora, como sorvete."] },
  { id: "banana_assada", tipo: "doce", nome: "Banana assada com canela", tempo: 15, ing: ["1 banana", "Canela", "1 colher (chá) de aveia"], prep: ["Corte a banana ao meio no comprimento.", "Polvilhe canela e aveia.", "Asse por 10 minutos ou faça na frigideira tampada."] },
  { id: "brigadeiro_fit", tipo: "doce", nome: "Brigadeiro de banana", tempo: 10, ing: ["1 banana madura amassada", "1 colher (sopa) de cacau em pó", "1 colher (sopa) de leite em pó", "Cacau para enrolar"], prep: ["Misture tudo numa panela em fogo baixo por 5 minutos.", "Deixe esfriar, enrole e passe no cacau.", "Rende 6 unidades. Coma 2 e guarde o resto."] },
  { id: "gelatina_iogurte", tipo: "doce", nome: "Gelatina cremosa", tempo: 10, ing: ["1 envelope de gelatina zero do sabor que preferir", "1 pote de iogurte natural"], prep: ["Prepare a gelatina com metade da água indicada.", "Quando amornar, bata com o iogurte.", "Leve à geladeira por 3 horas."] },
];

// Cardápio do dia: rotação de 7 dias
window.CARDAPIO_SEMANA = [
  { cafe: "omelete", almoco: "prato_feito", lanche: "fruta_pasta", jantar: "sopa" },
  { cafe: "iogurte_fruta", almoco: "frango_legumes", lanche: "iogurte_lanche", jantar: "ovos_mexidos_salada" },
  { cafe: "crepioca", almoco: "escondidinho", lanche: "pipoca", jantar: "escondidinho" },
  { cafe: "panqueca_banana", almoco: "salada_completa", lanche: "fruta_pasta", jantar: "wrap_couve" },
  { cafe: "omelete", almoco: "prato_feito", lanche: "iogurte_lanche", jantar: "peixe_assado" },
  { cafe: "iogurte_fruta", almoco: "frango_legumes", lanche: "pipoca", jantar: "sopa" },
  { cafe: "crepioca", almoco: "prato_feito", lanche: "mousse_banana", jantar: "ovos_mexidos_salada" },
];

// Treino do dia: rotação de 7 dias (com módulo complementar)
window.TREINO_SEMANA = [
  { treino: "A", extra: "papada" },
  { treino: "caminhada", extra: "pernas" },
  { treino: "B", extra: "barriga" },
  { treino: "caminhada", extra: "bracos" },
  { treino: "C", extra: "culote" },
  { treino: "livre", extra: "papada" },
  { treino: "descanso", extra: null },
];

window.FASES = [
  { nome: "Arrancada", resumo: "Organizar a alimentação e criar o hábito de se mexer. É quando os primeiros quilos vão embora e a calça começa a folgar.", voltasExtra: 0 },
  { nome: "Queima", resumo: "Os treinos ganham uma volta a mais e o corpo passa a queimar mais gordura todos os dias.", voltasExtra: 1 },
  { nome: "Firmeza", resumo: "Foco nas áreas que mais te incomodam, com treinos localizados mais intensos.", voltasExtra: 1 },
  { nome: "Manutenção", resumo: "Tudo vira rotina, para você continuar emagrecendo depois dos 28 dias e não engordar de novo.", voltasExtra: 2 },
];

// Um hábito novo por dia (eles se somam)
window.HABITOS = [
  "Beba 2 litros de água hoje. Deixe uma garrafa sempre à vista.",
  "Tire os doces e biscoitos da frente: guarde no alto do armário.",
  "Coma devagar: solte o garfo entre uma garfada e outra.",
  "Monte o prato com metade de salada e legumes.",
  "Troque o refrigerante por água com gás e limão.",
  "Durma 30 minutos mais cedo hoje.",
  "Faça a lista de compras da semana com as receitas do cardápio.",
  "Tire uma foto de frente e de lado. Ela vai ser o seu antes.",
  "Jante pelo menos 2 horas antes de deitar.",
  "Faça o café da manhã com proteína: ovo, iogurte ou queijo.",
  "Suba de escada pelo menos uma vez hoje.",
  "Antes de beliscar, beba um copo de água e espere 10 minutos.",
  "Coma uma fruta no lugar do doce depois do almoço.",
  "Separe as marmitas de amanhã hoje à noite.",
  "Anote o seu peso na aba Progresso. Compare com o primeiro dia.",
  "Caminhe 10 minutos depois do almoço ou do jantar.",
  "Desligue o celular 30 minutos antes de dormir.",
  "Coma sentada à mesa, sem televisão nem celular.",
  "Troque o pão branco por integral ou por ovos.",
  "Prepare um doce leve do SOS em vez de comprar um doce pronto.",
  "Escreva 3 coisas de que você gosta no seu corpo hoje.",
  "Beba um copo de água assim que acordar.",
  "Faça o Pernas Leves no fim do dia, com as pernas para cima.",
  "Diminua o sal: tempere com ervas, alho e limão.",
  "Mande uma mensagem no grupo contando como está indo.",
  "Experimente um legume que você não come há muito tempo.",
  "Tire a foto de novo, de frente e de lado, e compare com a do dia 8.",
  "Escreva o que você vai manter depois dos 28 dias.",
];

window.SOS = {
  passos: [
    { t: "Pare 10 minutos", d: "A vontade de doce vem em onda e passa. Ponha um cronômetro de 10 minutos antes de decidir." },
    { t: "Beba um copo de água", d: "Muitas vezes a sede se disfarça de fome. Água gelada com limão ajuda." },
    { t: "Pergunte: é fome ou é emoção?", d: "Fome de verdade aceita qualquer comida, até um ovo. Se só serve doce, é emoção: tédio, cansaço, ansiedade ou tristeza." },
    { t: "Respire fundo 5 vezes", d: "Inspire em 4 segundos, segure 2, solte em 6. Isso acalma o corpo e diminui a urgência." },
    { t: "Mude de lugar", d: "Saia da cozinha. Escove os dentes, tome um banho, dê uma volta no quarteirão." },
    { t: "Se ainda quiser, coma com consciência", d: "Escolha um doce leve desta página, sente, coma devagar e sem culpa. Um doce não estraga o plano. Desistir, sim." },
  ],
};

window.PRATO = [
  { parte: "Metade do prato", item: "Salada e legumes", ex: "Alface, tomate, pepino, abobrinha, brócolis, cenoura, couve" },
  { parte: "Um quarto do prato", item: "Proteína", ex: "Frango, carne magra, peixe, ovos, feijão, lentilha" },
  { parte: "Um quarto do prato", item: "Carboidrato", ex: "Arroz, batata, batata-doce, mandioca, macarrão (pouco)" },
  { parte: "Para beber", item: "Água", ex: "Sem refrigerante e sem suco de caixinha" },
];

window.LISTA_COMPRAS = {
  "Hortifruti": ["Folhas verdes (alface, rúcula, couve)", "Tomate, pepino, cenoura", "Abobrinha, chuchu, brócolis", "Abóbora cabotiá", "Batata-doce", "Cebola, alho, limão, cheiro-verde", "Banana, maçã, mamão"],
  "Proteínas": ["Ovos (2 dúzias)", "Peito de frango", "Carne moída magra", "Filé de tilápia ou merluza", "Atum em água", "Iogurte natural sem açúcar", "Queijo branco"],
  "Mercearia": ["Arroz e feijão", "Aveia em flocos", "Goma de tapioca", "Grão-de-bico", "Cacau em pó", "Pasta de amendoim integral", "Milho de pipoca", "Gelatina zero", "Azeite, canela, páprica, orégano"],
};
