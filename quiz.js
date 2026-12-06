// ============================================================
//  MÓDULOS — cada resposta pode adicionar um módulo ao plano.
//  "fixo: true" = sempre incluído.
// ============================================================
window.MODULOS = {
  base:     { nome: "Protocolo Corpo Leve 28", desc: "O passo a passo de cada um dos 28 dias", valor: 27, emoji: "📘", fixo: true },
  cardapio: { nome: "Cardápio Emagrecedor", desc: "Refeições simples, com comida de mercado, sem passar fome", valor: 17, emoji: "🥗", fixo: true },
  barriga:  { nome: "Barriga Seca", desc: "Treino de 12 minutos e cardápio focados na região da barriga", valor: 12, emoji: "🔥" },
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
//  {nome} é trocado pelo nome da cliente. lead = mensagem em destaque acima da pergunta.
// ============================================================
window.QUIZ_STEPS = [
  {
    id: "areas", type: "bodymap",
    title: "Quais áreas você quer trabalhar primeiro?",
    subtitle: "Toque em quantas quiser. O seu plano vai focar exatamente nessas áreas.",
  },
  {
    id: "problemas", type: "multi",
    title: "O que você quer conquistar com o seu plano?",
    subtitle: "Marque tudo o que é verdade para você. Só você vê.",
    options: [
      { label: "Aparecer nas fotos com confiança" },
      { label: "Voltar a usar as roupas que gosto" },
      { label: "Me sentir bem com o meu corpo" },
      { label: "Pernas mais leves no fim do dia", mod: "pernas" },
      { label: "Treinar sem forçar joelhos e costas", mod: "joelhos" },
      { label: "Mais disposição no dia a dia", mod: "energia" },
    ],
  },
  {
    id: "nome", type: "nome",
    // Mensagem logo depois das primeiras respostas: mostra que ela foi ouvida e que tem solução
    lead: answers => {
      const curto = { papada: "papada", bracos: "braços", barriga: "barriga", culote: "culote", pernas: "pernas" };
      const z = (answers.areas || []).map(id => curto[id]).filter(Boolean);
      const lista = z.length > 1 ? z.slice(0, -1).join(", ") + " e " + z[z.length - 1] : z[0];
      return `<b>${lista ? "Anotado: " + lista + " entram no seu plano." : "Anotado."}</b> E não é falta de força de vontade: o que faltou até hoje foi um plano feito para o seu corpo.`;
    },
    title: "Como você gosta de ser chamada?",
    subtitle: "O seu plano vai ser montado no seu nome.",
  },
  {
    id: "obstaculo", type: "single",
    title: "{nome}, o que mais te impede de emagrecer hoje?",
    subtitle: "Seja sincera: é isso que define o seu perfil.",
    options: [
      { label: "Vontade de doce, compulsão", mod: "doce" },
      { label: "Como por ansiedade", mod: "doce" },
      { label: "Falta de tempo", mod: "expressa" },
      { label: "Emagreço e engordo de novo" },
      { label: "Não sei por onde começar" },
    ],
  },
  { id: "medidas", type: "medidas", title: "Agora, o seu peso", subtitle: "Leva 5 segundos. Com isso calculamos uma meta saudável para você." },
  {
    id: "sonho", type: "single",
    title: "{nome}, qual é a primeira coisa que você vai fazer quando emagrecer?",
    options: [
      { label: "Usar aquele vestido guardado no armário", frase: "vestir aquele vestido guardado no armário" },
      { label: "Curtir a praia à vontade", frase: "curtir a praia à vontade" },
      { label: "Tirar fotos com confiança", frase: "aparecer nas fotos com confiança" },
      { label: "Me sentir desejada de novo", frase: "se sentir desejada de novo" },
      { label: "Ter disposição para brincar com meus filhos", frase: "ter disposição para brincar com seus filhos" },
    ],
  },
  { id: "loading", type: "loading" },
];

// Perfis do resultado (mostrados na página do plano)
window.PERFIS = {
  "Fome Emocional": "Ansiedade e vontade de doce costumam guiar as suas escolhas. O seu plano traz estratégias simples para a fome emocional, sem proibições.",
  "Efeito Sanfona": "Você contou que o peso costuma voltar depois das dietas. O seu plano foca em hábitos que cabem na rotina, para o resultado durar.",
  "Rotina Corrida": "Com a rotina corrida, cuidar de si fica para depois. O seu plano usa refeições práticas e treinos de 10 a 20 minutos.",
  "Passo a Passo": "Você quer um caminho simples e constante para emagrecer, um passo de cada vez.",
};
