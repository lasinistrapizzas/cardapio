/* =========================================================
   LA SINISTRA · CARDÁPIO DA SEMANA
   Este é o único arquivo que muda toda semana.
   Troca textos, preços e datas aqui. O layout não precisa ser tocado.
   ========================================================= */

window.CARDAPIO = {
  // WhatsApp que recebe os pedidos (55 + DDD + número, só dígitos)
  whatsapp: "5551999442176",

  // Período: texto completo e curto (selo do topo)
  periodo: "Cardápio de 5 de dezembro",
  periodoCurto: "Só sábado · 05 dez",

  // Quantas pizzas por noite (inclui a doce). Vazio ou 0 esconde o aviso.
  pizzasPorNoite: 10,
  // Como os dias aparecem nos textos ("Como funciona" e rodapé)
  diasTexto: "sábado",
  // Dias de retirada. "aberto: false" mostra o aviso e não deixa escolher.
  // Cada horário fecha sozinho 15 minutos antes da retirada (não existe horário de corte geral).
  dias: [
    { rotulo: "Sexta",  data: "2026-12-04", aberto: false, aviso: "Sexta temos um evento. Esta semana a retirada é só no sábado." },
    { rotulo: "Sábado", data: "2026-12-05", aberto: true }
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
  ogDescricao: "La Prima: filé com mostarda e pimentões, a pizza que uma cliente sugeriu. Só sábado, 5 de dezembro. Pede aqui e busca com hora marcada.",

  // Legenda embaixo da primeira foto (vazio esconde)

  // Pizzas da semana. A primeira fica com a foto à direita, a segunda à esquerda.
  // "rotulo" aparece acima da foto; "nome" + "script" abaixo dela.
  // "foto" é o nome dos arquivos em img/ (ex.: img/bigode-800.webp)
  // "poster": topo terracota com a foto da pizza da semana, box preto e a frase do cliente (só quando há 1 destaque)
  // "toalha": topo com toalha xadrez e a pizza da semana num cartão (só quando há 1 destaque)
  topo: "poster",

  destaques: [
    { id: "la-prima", foto: "prima", nome: "La Prima", script: "Filé com mostarda e pimentões",
      pedido: "La Prima",
      // RASCUNHO: textos para aprovar
      intro: "A receita vem da casa da Fernanda, da Ballerin Cia de Dança. Ela pediu, a gente levou pra nossa massa de longa fermentação, e agora ela chega pra todo mundo. Prima é \"primeira\" em italiano: a primeira pizza da semana que nasce de uma cliente.",
      citacao: { texto: "Esse é o sabor que eu faço em casa quando faço pizzas. Fica uma delícia! Lá em casa é o nosso sabor favorito.", autor: "Fernanda de Christo" },
      descricao: ["Molho de tomate pelati, mozzarella de búfala e provolone, filé selado no alho e tomilho, molho de mostarda agridoce e pimentões assados.", "Finalizada com cebolinha."], preco: 95 }
  ],

  // Frase que aparece logo abaixo do título "Salgadas"
  baseSalgadas: "Todas levam molho de tomate pelati (exceto a 4\u00a0Queijos) e mozzarella de búfala.",

  // Salgadas (foto: img/sal-*.avif / .webp, meia pizza saindo pela lateral)
  salgadas: [
    { id: "4-queijos", nome: "4 Queijos", preco: 65, foto: "sal-4queijos",
      descricao: ["Provolone, queijo cremoso e gorgonzola."] },
    { id: "calabresa", nome: "Calabresa", preco: 65, foto: "sal-calabresa",
      descricao: ["Calabresa, cebola roxa e hot honey de limão siciliano."] },
    { id: "sinistra", nome: "Sinistra", preco: 70, foto: "sal-sinistra",
      descricao: ["Berinjela assada, gorgonzola, tomate seco e cebolinha."] },
    { id: "toscana", nome: "Toscana", preco: 70, foto: "sal-toscana",
      descricao: ["Linguiça toscana, cebola roxa e chimichurri de limão siciliano."] }
  ],

  // Doce no mesmo padrão das salgadas: meia pizza saindo pela esquerda, texto à direita
  doceLateral: true,

  // Doce (foto: img/doce-*.avif / .webp)
  doces: [
    { id: "cheesecake-frutas-vermelhas", foto: "doce-fv", nome: "Frutas vermelhas", pedido: "Frutas Vermelhas", preco: 50,
      descricao: ["Inspirada no cheesecake: cream cheese, geleia artesanal de frutas vermelhas, chocolate branco e butter cookies."] }
  ]
};
