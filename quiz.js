// ============================================================
//  MÓDULOS — cada resposta pode adicionar um módulo ao plano.
//  "fixo: true" = sempre incluído.
// ============================================================
window.MODULOS = {
  base:     { nome: "Protocolo Corpo Leve 28", desc: "O passo a passo de cada um dos 28 dias", valor: 27, emoji: "📘", fixo: true },
  cardapio: { nome: "Cardápio Emagrecedor", desc: "Refeições simples, com comida de mercado, sem passar fome", valor: 17, emoji: "🥗", fixo: true },
  barriga:  { nome: "Barriga Seca", desc: "Treino de 12 minutos e cardápio focados na gordura da barriga", valor: 12, emoji: "🔥" },
  papada:   { nome: "Adeus Papada", desc: "5 minutos de exercícios para o rosto e o pescoço", valor: 12, emoji: "🌙" },
  pernas:   { nome: "Pernas Leves", desc: "Exercícios para aliviar pernas pesadas, com vasinhos ou varizes", valor: 12, emoji: "🦵" },
  bracos:   { nome: "Braços Firmes", desc: "Tonificação sem peso, para o \"tchauzinho\"", valor: 9, emoji: "💪" },
  culote:   { nome: "Culote e Celulite", desc: "Treino localizado e rotina de cuidado", valor: 12, emoji: "🍑" },
  doce:     { nome: "SOS Fome Emocional", desc: "O que fazer quando bate a vontade de doce, e 30 receitas", valor: 9, emoji: "🍫" },
  joelhos:  { nome: "Treino Sem Impacto", desc: "Protege joelhos e costas", valor: 9, emoji: "🦴" },
  energia:  { nome: "Energia da Manhã", desc: "Rotina de 7 minutos para acordar disposta", valor: 7, emoji: "☀️" },
  expressa: { nome: "Versão Expressa", desc: "O plano inteiro em 10 minutos por dia", valor: 7, emoji: "⚡" },
  grupo:    { nome: "Grupo de acompanhamento", desc: "Tire dúvidas e siga junto com outras alunas", valor: 17, emoji: "💬", fixo: true },
};

// Zonas do mapa do corpo (coordenadas no SVG 200x400)
window.ZONAS = [
  { id: "papada",  label: "Papada e rosto",            mod: "papada",  spots: [[100, 80]] },
  { id: "bracos",  label: "Braços",                   mod: "bracos",  spots: [[47, 160], [153, 160]] },
  { id: "barriga", label: "Barriga",                  mod: "barriga", spots: [[100, 200]] },
  { id: "culote",  label: "Quadril, culote e celulite", mod: "culote", spots: [[66, 250], [134, 250]] },
  { id: "pernas",  label: "Pernas, vasinhos e varizes", mod: "pernas", spots: [[86, 330], [114, 330]] },
];

// ============================================================
//  PASSOS — tipos: nome | single | multi | bodymap | scale | info | medidas | loading
//  {nome} é trocado pelo nome da cliente.
// ============================================================
window.QUIZ_STEPS = [
  {
    id: "areas", type: "bodymap",
    title: "Onde a gordura mais te incomoda?",
    subtitle: "Toque em quantas quiser. Cada área vira uma parte do seu plano.",
  },
  {
    id: "sintomas", type: "multi",
    title: "O que o peso a mais já está causando no seu corpo?",
    subtitle: "Marque tudo o que você sente.",
    options: [
      { label: "Barriga que não diminui", mod: "barriga" },
      { label: "Pernas pesadas, com vasinhos ou varizes", mod: "pernas" },
      { label: "Papada aparecendo nas fotos", mod: "papada" },
      { label: "Dor nos joelhos ou nas costas", mod: "joelhos" },
      { label: "Falta de fôlego e cansaço", mod: "energia" },
      { label: "Roupas que não servem mais" },
    ],
  },
  {
    id: "autoestima", type: "multi",
    title: "O que se sentir gorda já te fez deixar de viver?",
    subtitle: "Só você vê estas respostas.",
    options: [
      { label: "Evito aparecer em fotos" },
      { label: "Não uso as roupas que gosto" },
      { label: "Fujo de praia e piscina" },
      { label: "Me sinto insegura na intimidade" },
      { label: "Tenho vergonha do meu corpo" },
    ],
  },
  {
    id: "info1", type: "info",
    title: "A culpa não é sua. Mas cada quilo a mais cobra um preço.",
    text: "O excesso de peso pressiona as veias das pernas, acumula gordura na barriga e no pescoço e pesa nos joelhos, todos os dias. E quanto mais tempo passa, mais difícil fica emagrecer.<br><br><b>Dieta da moda não resolve.</b> Faltam poucas perguntas para o seu plano de emagrecimento ficar pronto.",
    cta: "Continuar",
  },
  { id: "nome", type: "nome", title: "Como você gosta de ser chamada?", subtitle: "Seu plano vai ser montado no seu nome." },
  {
    id: "tentou", type: "multi",
    title: "{nome}, o que você já tentou para emagrecer e não funcionou?",
    options: [
      { label: "Dietas restritivas" }, { label: "Remédios ou fórmulas" },
      { label: "Chás e shakes" }, { label: "Academia" },
      { label: "Jejum" }, { label: "Nunca tentei nada sério" },
    ],
  },
  {
    id: "obstaculo", type: "single",
    title: "O que mais te impede de emagrecer hoje?",
    options: [
      { label: "Vontade de doce, compulsão", mod: "doce" },
      { label: "Como por ansiedade", mod: "doce" },
      { label: "Falta de tempo", mod: "expressa" },
      { label: "Emagreço e engordo de novo", },
      { label: "Não sei por onde começar" },
    ],
  },
  { id: "medidas", type: "medidas", title: "Agora, o seu peso", subtitle: "Arraste ou use os botões. Usamos isso para calcular a sua meta." },
  {
    id: "sonho", type: "single",
    title: "{nome}, qual é a primeira coisa que você vai fazer quando emagrecer?",
    options: [
      { label: "Usar aquele vestido guardado no armário", frase: "vestir aquele vestido guardado no armário" },
      { label: "Ir à praia sem me esconder", frase: "ir à praia sem se esconder" },
      { label: "Tirar fotos sem vergonha", frase: "aparecer nas fotos com orgulho" },
      { label: "Me sentir desejada de novo", frase: "se sentir desejada de novo" },
      { label: "Ter disposição para brincar com meus filhos", frase: "ter disposição para brincar com seus filhos" },
    ],
  },
  { id: "loading", type: "loading" },
];

// Perfis do resultado (mostrados na página do plano)
window.PERFIS = {
  "Fome Emocional": "Você não come só por fome, come por emoção. Ansiedade e vontade de doce fazem você comer sem perceber, e essa gordura vai direto para a barriga.",
  "Efeito Sanfona": "Você já emagreceu antes, mas o peso sempre volta. Dietas radicais fazem o corpo economizar energia e recuperar os quilos assim que você para.",
  "Rotina Corrida": "Sua rotina não deixa espaço para você. A alimentação fica para depois, o corpo fica parado, e os quilos vão se acumulando.",
  "Gordura Acumulada": "Os quilos foram chegando aos poucos e hoje pesam no corpo e na autoestima. Você precisa de um caminho simples, passo a passo, para emagrecer de vez.",
};
