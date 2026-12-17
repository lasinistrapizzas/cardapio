/* =========================================================
   LA SINISTRA · CARDÁPIO DA SEMANA
   Este é o único arquivo que muda toda semana.
   Troca textos, preços e datas aqui. O layout não precisa ser tocado.
   ========================================================= */

window.CARDAPIO = {
  // WhatsApp que recebe os pedidos (55 + DDD + número, só dígitos)
  whatsapp: "5551999442176",

  // Período: texto completo e curto (selo do topo)
  periodo: "Cardápio de 18 e 19 de dezembro",
  periodoCurto: "18 e 19 dez",

  // Quantas pizzas por noite (inclui a doce). Vazio ou 0 esconde o aviso.
  pizzasPorNoite: 10,
  // Como os dias aparecem nos textos ("Como funciona" e rodapé)
  diasTexto: "sexta e sábado",
  // Dias de retirada. "aberto: false" mostra o aviso e não deixa escolher.
  // Cada horário fecha sozinho 15 minutos antes da retirada (não existe horário de corte geral).
  dias: [
    { rotulo: "Sexta",  data: "2026-12-18", aberto: true },
    { rotulo: "Sábado", data: "2026-12-19", aberto: true }
  ],

  // Horários de retirada oferecidos
  horarios: ["19h", "19h15", "19h30", "19h45", "20h", "20h15", "20h30", "20h45", "21h"],

  // Bloqueio automático de horários: desligado (vazio).
  reservas: "https://script.google.com/macros/s/AKfycbxW6cb_vb3eYwEwL03RQz6-5bpDv4Zq67T99XtgQpHo_HT9zDomng-9MF1B3ji6b1Gw/exec",

  endereco: {
    linha: "Rua Farroupilha, 536, subsolo, sala 1, junto à Pousada Relicário",
    // como aparece no rodapé, uma linha por item
    linhas: ["Rua Farroupilha, 536", "Subsolo, sala 1", "Junto à Pousada Relicário"],
    cidade: "Nova Petrópolis/RS",
    mapa: "https://www.google.com/maps/search/?api=1&query=Rua+Farroupilha,+536,+Nova+Petr%C3%B3polis,+RS"
  },

  instagram: "lasinistrapizzas",

  // Texto da prévia do link no WhatsApp (vazio: monta sozinho com a pizza da semana e as datas)
  ogDescricao: "Fraldinha ao Malbec: vocês escolheram. Última fornada de 2026, sexta e sábado, 18 e 19 de dezembro. Pede aqui e busca com hora marcada.",

  // Legenda embaixo da primeira foto (vazio esconde)

  // Pizzas da semana. A primeira fica com a foto à direita, a segunda à esquerda.
  // "rotulo" aparece acima da foto; "nome" + "script" abaixo dela.
  // "foto" é o nome dos arquivos em img/ (ex.: img/bigode-800.webp)
  // "poster": topo terracota com a foto da pizza da semana, box preto e a frase do cliente (só quando há 1 destaque)
  // "toalha": topo com toalha xadrez e a pizza da semana num cartão (só quando há 1 destaque)
  topo: "poster",

  // Tema de cor do topo: "" (terracota) ou "noite" (preto, com o box em cartão de rótulo)
  tema: "noite",

  // Selo redondo colado na foto da pizza da semana (vazio esconde). Use | para quebrar linha.
  seloFoto: "Última|fornada|de 2026",

  // Aviso logo acima do botão "Montar meu pedido" (vazio esconde)
  aviso: "Depois dessa, vamos dar uma folga para o forno. Voltamos dia 8 de janeiro.",

  // Cor do box da pizza da semana: "" (preto) ou "creme"
  boxCor: "creme",

  destaques: [
    { id: "fraldinha", foto: "fral", nome: "Fraldinha ao Malbec",
      // título montado: palavra em Playfair (caixa baixa) + complemento em Cherolina
      titulo: { nome: "fraldinha", script: "ao malbec" },
      pedido: "Fraldinha ao Malbec",
      intro: "Pizza da semana não volta. É a regra da casa. Mas essa é a última fornada antes do recesso, e a gente deixou vocês escolherem qual merecia fechar o ano. Deu Fraldinha ao Malbec.",
      descricao: ["Molho de tomate pelati, mozzarella de búfala, fraldinha preparada na panela de pressão com vinho malbec.",
                  "Finalizada com rúcula e parmesão fresco."], preco: 80 }
  ],

  // Frase que aparece logo abaixo do título "Salgadas"
  baseSalgadas: "Todas levam molho de tomate pelati (exceto a 4\u00a0Queijos) e mozzarella de búfala.",

  // Salgadas (foto: img/sal-*.avif / .webp, meia pizza saindo pela lateral)
  salgadas: [
    { id: "4-queijos", nome: "4 Queijos", preco: 65, foto: "sal-4q2",
      descricao: ["Provolone, queijo cremoso e gorgonzola."] },
    { id: "calabresa", nome: "Calabresa", preco: 65, foto: "sal-calabresa",
      descricao: ["Calabresa, cebola roxa e hot honey de limão siciliano."] },
    { id: "sinistra", nome: "Sinistra", preco: 70, foto: "sal-sinistra",
      descricao: ["Berinjela assada, gorgonzola, tomate seco e cebolinha."] },
    { id: "toscana", nome: "Toscana", preco: 70, foto: "sal-toscana",
      descricao: ["Linguiça toscana, cebola roxa e chimichurri de limão siciliano."] }
  ],

  // Doce no mesmo padrão das salgadas: meia pizza saindo pela esquerda, texto à direita
  doceInteira: true,
  // Fundo da doce: "" (preto) ou "terracota"
  doceFundo: "terracota",

  // Doce (foto: img/doce-*.avif / .webp)
  doces: [
    { id: "romeo-giulietta", foto: "romeu", nome: "Romeo e Giulietta", pedido: "Romeo e Giulietta", preco: 50,
      intro: "Também escolhida por vocês na enquete: a doce que fecha o ano.",
      descricao: ["Goiabada, cream cheese e raspas de limão siciliano."] }
  ]
};
