// ============================================================
//  VERSÃO APROVADA pelo Sandro em 27/12/2026 (texto da seção 3.1).
//  A página de captura do Sandro Dwarffy · TEST Success · 100kMMG
//  Textos refeitos com a fase 1 pronta (1.3, 1.5, 1.6 e 1.7 do Dossiê).
//  Textos neutros em gênero (ele atende mulheres e homens).
//  Seção vazia some sozinha. Nunca coloque preço aqui: é página de captura.
// ============================================================

window.PAGINA = {
  // Quem você é
  nomeProfissional: "Sandro Dwarffy",
  profissao: "Especialista TOEFL iBT",
  foto: "foto.jpg",

  // 1 · Hero
  titulo: "Em 12 semanas, chegue no TOEFL iBT sabendo pensar como ele, sem inglês perfeito.",
  subtitulo: "Para quem vai fazer mestrado ou doutorado fora e precisa de uma nota no TOEFL dentro de um prazo. Acompanhamento individual, rumo ao score que o seu programa pede, sem precisar de um inglês perfeito.",
  botao: "Quero minha estratégia para o TOEFL",

  // 2 · Problema (sintomas 2, 3 e 1 da seção 1.7, ouvidos de clientes)
  problema: {
    titulo: "Se você se reconhece em alguma dessas",
    texto: "",
    itens: [
      "Você trava no meio de uma frase em inglês procurando a palavra ideal, e a frase não sai.",
      "Você fica entre duas alternativas e escolhe a errada em toda prova de múltipla escolha.",
      "Você lê artigo científico em inglês sem dificuldade, mas reescreve dez vezes o e-mail para um professor de fora antes de enviar."
    ],
    fecho: "O problema não é falta de vocabulário. É a crença de que nota alta exige um inglês perfeito, que faz você travar procurando a palavra ideal. E por isso aulas de inglês geral e conteúdo solto não resolveram."
  },

  // 3 · Resultado
  resultado: {
    titulo: "Como fica depois",
    texto: "Você chega no dia da prova sabendo o que cada parte cobra e como responder, com a sensação de que é só mais um simulado. E fica mais perto do que veio buscar: a nota que o seu programa pede e a chance de trabalhar perto das grandes referências da sua área."
  },

  // 4 · Como funciona
  metodo: {
    nome: "Método D.E.A.L.",
    titulo: "Aprenda a pensar como o TOEFL",
    texto: "Em vez de ensinar mais inglês, eu mostro como a prova pensa. O acompanhamento é individual, online e ao vivo, feito para a sua meta.",
    etapas: [
      { nome: "D · Diagnostic test", ganho: "Você sabe de onde está saindo e quanto falta até a nota do seu programa. E recebe o Plano de Voo, o cronograma semana a semana até a data da prova." },
      { nome: "E · Expansion", ganho: "Você conhece o formato do TOEFL, o que cada parte cobra e o que a prova pontua." },
      { nome: "A · Application", ganho: "Você faz, acerta, erra e ajusta a rota, com feedback e modelos de resposta para o Speaking e o Writing." },
      { nome: "L · Let's go for it", ganho: "Você faz a inscrição no dia certo e vai para a prova sabendo o que esperar dela." }
    ]
  },

  // 5 · Prova. Só provas reais, com autorização de uso fora do Instagram.
  prova: {
    titulo: "Quem já passou por aqui",
    depoimentos: [
      // MB: autorizada em 30/11. Trechos exatos do vídeo (1:15 a 1:36).
      { texto: "Eu me senti muito mais confiante, porque pra mim era como se fosse mais um simulado. [...] Eu precisava de uma nota de oitenta pontos no TOEFL, e eu consegui uma nota de noventa e um.", autor: "Manuela B., de Itaúna (MG) · 91 de 120, na primeira vez que fez o TOEFL" },
      // Jéssica: vídeo autorizado em 17/12 e nota em 22/12. Trecho exato (1:52).
      { texto: "Eu consegui tirar o nível que eu precisava, o nível B2, para eu me inscrever para o mestrado.", autor: "Jéssica Gonçalves, do Rio de Janeiro (RJ) · 86 de 120, na primeira vez que fez o TOEFL" }
    ],
    demonstracao: "Sandro Dwarffy prepara candidatos para o TOEFL há mais de 15 anos. São mais de 500 alunos treinados, dentro e fora do Brasil. Qualificado pela ETS.",
    garantia: {
      titulo: "E se eu não chegar na nota?",
      texto: "No plano de 12 horas por mês: se você fizer todos os encontros e os 3 simulados oficiais da ETS e ainda assim não tiver alcançado o seu score pretendido, eu sigo com você por um mês sem custo adicional."
    }
  },

  // 6 · CTA final
  ctaFinal: {
    titulo: "Quer chegar na prova sabendo pensar como ela?",
    texto: "Deixe seu nome e WhatsApp. O WhatsApp abre com uma mensagem pronta para mim, e a gente marca a sua conversa inicial, gratuita, para eu entender o seu objetivo e o prazo da sua prova.",
    urgencia: "Atendo no máximo 15 candidatos ao mesmo tempo, para cada um ter acompanhamento de verdade. Quando lota, abro lista de espera."
  },

  // O contato
  modoCTA: "captacao",
  mensagemWhatsApp: "Oi, Sandro! Aqui é {nome}, vim pela sua página. Vou fazer o TOEFL para estudar fora e quero uma estratégia para chegar na nota que preciso. Podemos marcar uma conversa?",
  mensagemWhatsAppDireto: "Oi, Sandro! Vim pela sua página. Vou fazer o TOEFL para estudar fora e quero uma estratégia para chegar na nota que preciso. Podemos marcar uma conversa?",
  textoConsentimento: "Autorizo o Sandro Dwarffy, da TEST Success, a falar comigo pelo WhatsApp sobre a minha preparação para o TOEFL.",

  // Técnico: igual ao config.js no ar
  whatsapp: "5521979564068", // dado pelo Sandro em 14/11
  pixelId: "1083250545574011", // pixel "Workshop", do print do Gerenciador de Eventos (25/11)
  webhookUrl: "https://script.google.com/macros/s/AKfycbwdaiQGgxKIIqJPyUdXo54XVuzFAPLCsblJumWxKm5EKQ4YDZg9g3VA4X0YTzL5Kv0A/exec", // planilha "Leads · TEST Success 2" (19/12)
  modoTeste: false
};
