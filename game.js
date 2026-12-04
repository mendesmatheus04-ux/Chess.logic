// =========================================================
// JOGO: Do you can see?
// Autor: Matuê (8A) - Pensamento Lógico
// =========================================================

// Desenhos vetoriais (SVG) simples das peças estilo clássico para funcionar 100% offline
const SVGS_PECAS = {
  // Peças Brancas
  wP: '<svg viewBox="0 0 45 45" class="peca-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round"/></svg>',
  wR: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g></svg>',
  wN: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="14.5" cy="15.5" r="1" fill="#111"/></g></svg>',
  wB: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none"/></g></svg>',
  wQ: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>',
  wK: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#fff" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>',

  // Peças Pretas
  bP: '<svg viewBox="0 0 45 45" class="peca-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round"/></svg>',
  bR: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#eee" stroke-width="1"/></g></svg>',
  bN: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="14.5" cy="15.5" r="1.2" fill="#eee" stroke="none"/></g></svg>',
  bB: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none" stroke="#eee" stroke-width="1.2"/></g></svg>',
  bQ: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="#eee" stroke-width="1"/></g></svg>',
  bK: '<svg viewBox="0 0 45 45" class="peca-svg"><g fill="#222" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="#eee" stroke-width="1"/></g></svg>'
};

// Lista dos 10 desafios em ordem crescente de dificuldade
// Coordenadas: linha 0 = rank 8 (topo), linha 7 = rank 1 (baixo)
// coluna 0 = 'a', coluna 7 = 'h'
const DESAFIOS = [
  {
    titulo: "1. Fuga do Rei (Básico)",
    descricao: "Seu Rei branco está em xeque pela Torre preta! Mova o Rei para uma casa segura.",
    pecas: { "7-4": "wK", "0-4": "bR", "0-0": "bK" },
    solucao: { origem: "7-4", destinos: ["7-3", "7-5", "6-3", "6-5"] },
    explicacaoAcerto: "Muito bem! Ao sair da coluna 'e', o Rei escapou do ataque em linha reta da Torre.",
    explicacaoErro: "Cuidado! A Torre ataca em linha reta pela coluna 'e'. Tire o Rei dessa linha!"
  },
  {
    titulo: "2. Primeiro Xeque!",
    descricao: "Use sua Torre branca para dar xeque no Rei preto.",
    pecas: { "7-0": "wR", "7-4": "wK", "0-4": "bK" },
    solucao: { origem: "7-0", destinos: ["0-0"] },
    explicacaoAcerto: "Excelente! A Torre subiu até a linha 8 e atacou o Rei preto diretamente.",
    explicacaoErro: "Quase! Para dar xeque, a Torre precisa ficar na mesma linha ou coluna do Rei preto."
  },
  {
    titulo: "3. Salve a Dama!",
    descricao: "O Bispo preto está mirando na sua Dama branca. Tire a Dama do perigo!",
    pecas: { "4-4": "wQ", "1-1": "bB", "7-4": "wK", "0-4": "bK" },
    solucao: { origem: "4-4", destinos: ["4-3", "4-5", "4-2", "4-6", "4-1", "4-7", "4-0", "3-4", "2-4", "5-4", "6-4", "3-5", "5-3", "6-2"] },
    explicacaoAcerto: "Boa visão! O Bispo só anda nas diagonais, então sair da diagonal resolveu o problema.",
    explicacaoErro: "Atenção! O Bispo ataca na diagonal. Se ficar na mesma diagonal, a Dama será capturada."
  },
  {
    titulo: "4. O Salto do Cavalo",
    descricao: "Dê um xeque no Rei preto usando o movimento em 'L' do Cavalo branco.",
    pecas: { "5-3": "wN", "7-4": "wK", "2-4": "bK" },
    solucao: { origem: "5-3", destinos: ["3-2", "4-5"] },
    explicacaoAcerto: "Perfeito! O Cavalo saltou em 'L' e atacou o Rei sem que ele possa revidar.",
    explicacaoErro: "Lembre-se: o Cavalo anda duas casas numa direção e uma para o lado (em L)."
  },
  {
    titulo: "5. Escudo Protetor",
    descricao: "Seu Rei está em xeque pela Torre preta na última fila. Use a Torre branca para entrar na frente e bloquear o ataque!",
    pecas: { "7-6": "wK", "6-5": "wP", "6-6": "wP", "6-7": "wP", "7-0": "bR", "5-3": "wR", "0-0": "bK" },
    solucao: { origem: "5-3", destinos: ["7-3"] },
    explicacaoAcerto: "Ótima defesa! Quando o Rei não tem saída, colocar uma peça no caminho bloqueia o ataque.",
    explicacaoErro: "Seu Rei está preso pelos próprios peões. Desça a Torre branca até a fileira 1 para fechar a passagem!"
  },
  {
    titulo: "6. Captura Defensiva",
    descricao: "O Cavalo preto está dando xeque no seu Rei. Capture o Cavalo para salvar o Rei!",
    pecas: { "7-4": "wK", "5-5": "bN", "5-1": "wR", "0-4": "bK" },
    solucao: { origem: "5-1", destinos: ["5-5"] },
    explicacaoAcerto: "Isso aí! Capturar a peça que está dando xeque é uma das melhores formas de defesa.",
    explicacaoErro: "Veja qual peça branca consegue alcançar e capturar o Cavalo preto em f3."
  },
  {
    titulo: "7. Xeque-Mate do Corredor",
    descricao: "O Rei preto está preso pelos próprios peões. Dê xeque-mate com a Torre!",
    pecas: { "0-6": "bK", "1-5": "bP", "1-6": "bP", "1-7": "bP", "7-0": "wR", "7-4": "wK" },
    solucao: { origem: "7-0", destinos: ["0-0"] },
    explicacaoAcerto: "Xeque-mate! Os próprios peões pretos atrapalharam a fuga do Rei.",
    explicacaoErro: "Observe a última fileira lá no topo: o Rei preto não tem para onde subir!"
  },
  {
    titulo: "8. Ataque Duplo (Garfo)",
    descricao: "Mova seu Cavalo para dar xeque no Rei preto E ameaçar a Torre preta ao mesmo tempo!",
    pecas: { "4-4": "wN", "0-6": "bK", "0-2": "bR", "7-4": "wK" },
    solucao: { origem: "4-4", destinos: ["2-5", "2-3"] },
    explicacaoAcerto: "Jogada de mestre! Esse ataque duplo se chama 'Garfo': o Rei precisa fugir e você ganha a Torre.",
    explicacaoErro: "Procure uma casa onde o Cavalo dê um salto em 'L' para atacar o Rei e a Torre ao mesmo tempo."
  },
  {
    titulo: "9. Cuidado com o Rei!",
    descricao: "Você quer dar xeque com a Dama, mas não pode deixar ela desprotegida perto do Rei. Onde colocar?",
    pecas: { "0-4": "bK", "3-4": "wQ", "4-3": "wB", "7-4": "wK" },
    solucao: { origem: "3-4", destinos: ["1-6"] },
    explicacaoAcerto: "Excelente raciocínio! Na casa g7, a Dama dá xeque na diagonal e está protegida pelo Bispo.",
    explicacaoErro: "Se chegar muito perto sem proteção, o próprio Rei preto captura sua Dama! Use a diagonal do Bispo."
  },
  {
    titulo: "10. Desafio Final: Mate com Apoio",
    descricao: "Use a Dama branca junto com o Rei para dar xeque-mate no Rei preto!",
    pecas: { "0-4": "bK", "2-4": "wK", "3-0": "wQ" },
    solucao: { origem: "3-0", destinos: ["1-4"] },
    explicacaoAcerto: "Parabéns! Você completou os 10 desafios e dominou o raciocínio lógico no tabuleiro!",
    explicacaoErro: "Quase lá! Coloque a Dama bem na frente do Rei preto (e7), onde o seu Rei branco protege ela."
  }
];

// Ajuste fino no desafio 8: garantindo apenas a casa exata que ataca Rei (g8) e Torre (c8) ao mesmo tempo
// De e4 (4-4) para f6 (2-5): ataca g8 (0-6) e h7/h5/g4/e4/d5/d7... Ops! De f6 (2-5) não ataca c8 (0-2).
// A casa que ataca g8 (0-6) e c8 (0-2) em L é e7 (1-4)!
// De e4 (4-4) para e7 não dá em 1 lance de Cavalo. De c6 (2-2) ou d5 (3-3) chega em e7 (1-4)!
DESAFIOS[7].pecas = { "3-3": "wN", "0-6": "bK", "0-2": "bR", "7-4": "wK" };
DESAFIOS[7].solucao = { origem: "3-3", destinos: ["1-4"] };

// Variáveis de estado do jogo
let indiceDesafioAtual = 0;
let vidas = 3;
let acertos = 0;
let casaSelecionada = null;
let movimentosValidosAtual = [];
let estadoTabuleiro = {};
let jogoBloqueado = false;
let tempoInicio = Date.now();

// Elementos da tela
const elTabuleiro = document.getElementById("tabuleiro");
const elTextoRodada = document.getElementById("texto-rodada");
const elTextoVidas = document.getElementById("texto-vidas");
const elTituloDesafio = document.getElementById("titulo-desafio");
const elDescricaoDesafio = document.getElementById("descricao-desafio");
const elCaixaFeedback = document.getElementById("caixa-feedback");
const elTextoFeedback = document.getElementById("texto-feedback");
const elBotaoProximo = document.getElementById("botao-proximo");
const elTelaFinal = document.getElementById("tela-final");
const elTituloFinal = document.getElementById("titulo-final");
const elResumoFinal = document.getElementById("resumo-final");
const elBotaoReiniciar = document.getElementById("botao-reiniciar");
const elBotaoTema = document.getElementById("botao-tema");

// Letras das colunas do tabuleiro
const COLUNAS = ["a", "b", "c", "d", "e", "f", "g", "h"];

// =========================================================
// REGRAS DE MOVIMENTO DO XADREZ
// =========================================================
function dentroDoTabuleiro(l, c) {
  return l >= 0 && l < 8 && c >= 0 && c < 8;
}

function obterMovimentosValidos(origem, tabuleiro) {
  const peca = tabuleiro[origem];
  if (!peca) return [];

  const cor = peca[0]; // 'w' ou 'b'
  const tipo = peca[1]; // 'P', 'R', 'N', 'B', 'Q', 'K'
  const [linha, col] = origem.split("-").map(Number);
  const movimentos = [];

  // Função auxiliar para peças que deslizam (Torre, Bispo, Dama)
  function adicionarDeslizamento(direcoes) {
    for (const [dl, dc] of direcoes) {
      let l = linha + dl;
      let c = col + dc;
      while (dentroDoTabuleiro(l, c)) {
        const coord = `${l}-${c}`;
        const alvo = tabuleiro[coord];
        if (!alvo) {
          movimentos.push(coord);
        } else {
          if (alvo[0] !== cor) {
            movimentos.push(coord); // Pode capturar peça inimiga
          }
          break; // Para ao encontrar qualquer peça no caminho
        }
        l += dl;
        c += dc;
      }
    }
  }

  if (tipo === "R") {
    // Torre: linhas retas (horizontal e vertical)
    adicionarDeslizamento([[-1, 0], [1, 0], [0, -1], [0, 1]]);
  } else if (tipo === "B") {
    // Bispo: apenas diagonais
    adicionarDeslizamento([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  } else if (tipo === "Q") {
    // Dama: linhas retas + diagonais
    adicionarDeslizamento([
      [-1, 0], [1, 0], [0, -1], [0, 1],
      [-1, -1], [-1, 1], [1, -1], [1, 1]
    ]);
  } else if (tipo === "N") {
    // Cavalo: saltos em 'L'
    const saltos = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];
    for (const [dl, dc] of saltos) {
      const l = linha + dl;
      const c = col + dc;
      if (dentroDoTabuleiro(l, c)) {
        const coord = `${l}-${c}`;
        const alvo = tabuleiro[coord];
        if (!alvo || alvo[0] !== cor) {
          movimentos.push(coord);
        }
      }
    }
  } else if (tipo === "K") {
    // Rei: 1 casa em qualquer direção
    for (let dl = -1; dl <= 1; dl++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dl === 0 && dc === 0) continue;
        const l = linha + dl;
        const c = col + dc;
        if (dentroDoTabuleiro(l, c)) {
          const coord = `${l}-${c}`;
          const alvo = tabuleiro[coord];
          if (!alvo || alvo[0] !== cor) {
            movimentos.push(coord);
          }
        }
      }
    }
  } else if (tipo === "P") {
    // Peão: anda para frente e captura na diagonal
    const dir = cor === "w" ? -1 : 1;
    const linhaInicial = cor === "w" ? 6 : 1;

    // 1 casa à frente
    const l1 = linha + dir;
    if (dentroDoTabuleiro(l1, col) && !tabuleiro[`${l1}-${col}`]) {
      movimentos.push(`${l1}-${col}`);
      // 2 casas à frente se estiver na posição inicial
      const l2 = linha + dir * 2;
      if (linha === linhaInicial && !tabuleiro[`${l2}-${col}`]) {
        movimentos.push(`${l2}-${col}`);
      }
    }

    // Capturas na diagonal
    for (const dc of [-1, 1]) {
      const cDiag = col + dc;
      if (dentroDoTabuleiro(l1, cDiag)) {
        const alvo = tabuleiro[`${l1}-${cDiag}`];
        if (alvo && alvo[0] !== cor) {
          movimentos.push(`${l1}-${cDiag}`);
        }
      }
    }
  }

  return movimentos;
}

// =========================================================
// FLUXO DO JOGO
// =========================================================

// Inicializa o jogo ao carregar a página
function iniciarJogo() {
  indiceDesafioAtual = 0;
  vidas = 3;
  acertos = 0;
  tempoInicio = Date.now();
  elTelaFinal.classList.add("oculto");
  carregarDesafio(indiceDesafioAtual);
  notificarAlturaPortal();
}

// Carrega um desafio específico na tela
function carregarDesafio(indice) {
  const desafio = DESAFIOS[indice];
  estadoTabuleiro = { ...desafio.pecas };
  casaSelecionada = null;
  movimentosValidosAtual = [];
  jogoBloqueado = false;

  elTextoRodada.textContent = `${indice + 1} / ${DESAFIOS.length}`;
  atualizarVidasTela();
  elTituloDesafio.textContent = desafio.titulo;
  elDescricaoDesafio.textContent = desafio.descricao;
  elCaixaFeedback.classList.add("oculto");
  elCaixaFeedback.classList.remove("acerto", "erro");

  desenharTabuleiro();
  notificarAlturaPortal();
}

// Atualiza os corações de vidas na tela
function atualizarVidasTela() {
  const coracoes = "❤️".repeat(vidas) + "🖤".repeat(3 - vidas);
  elTextoVidas.textContent = coracoes;
  elTextoVidas.setAttribute("aria-label", `${vidas} vidas restantes`);
}

// Desenha as 64 casas do tabuleiro e coloca as peças
function desenharTabuleiro() {
  elTabuleiro.innerHTML = "";

  for (let linha = 0; linha < 8; linha++) {
    for (let col = 0; col < 8; col++) {
      const coord = `${linha}-${col}`;
      const casa = document.createElement("button");
      casa.type = "button";
      casa.classList.add("casa");

      // Alterna cor clara e escura
      const ehClara = (linha + col) % 2 === 0;
      casa.classList.add(ehClara ? "clara" : "escura");

      if (casaSelecionada === coord) {
        casa.classList.add("selecionada");
      }

      // Mostra bolinha nas casas permitidas pelas regras da peça
      if (movimentosValidosAtual.includes(coord)) {
        casa.classList.add("movimento-valido");
      }

      // Acessibilidade: nome da casa (ex: e4)
      const nomeCasa = `${COLUNAS[col]}${8 - linha}`;
      const peca = estadoTabuleiro[coord];
      casa.setAttribute("aria-label", peca ? `Casa ${nomeCasa} com peça` : `Casa ${nomeCasa} vazia`);

      // Adiciona números na primeira coluna e letras na última linha
      if (col === 0) {
        const spanNum = document.createElement("span");
        spanNum.className = "coord-num";
        spanNum.textContent = 8 - linha;
        casa.appendChild(spanNum);
      }
      if (linha === 7) {
        const spanLetra = document.createElement("span");
        spanLetra.className = "coord-letra";
        spanLetra.textContent = COLUNAS[col];
        casa.appendChild(spanLetra);
      }

      // Se houver peça nessa casa, insere o SVG
      if (peca && SVGS_PECAS[peca]) {
        const divPeca = document.createElement("div");
        divPeca.innerHTML = SVGS_PECAS[peca];
        casa.appendChild(divPeca.firstChild);
      }

      casa.addEventListener("click", () => clicarNaCasa(coord));
      elTabuleiro.appendChild(casa);
    }
  }
}

// Lógica ao clicar em uma casa do tabuleiro
function clicarNaCasa(coord) {
  if (jogoBloqueado) return;

  const pecaClicada = estadoTabuleiro[coord];

  // Se ainda não selecionou peça, só permite selecionar peças brancas ('w')
  if (!casaSelecionada) {
    if (pecaClicada && pecaClicada.startsWith("w")) {
      casaSelecionada = coord;
      movimentosValidosAtual = obterMovimentosValidos(coord, estadoTabuleiro);
      desenharTabuleiro();
    }
    return;
  }

  // Se clicou na mesma peça, desmarca
  if (casaSelecionada === coord) {
    casaSelecionada = null;
    movimentosValidosAtual = [];
    desenharTabuleiro();
    return;
  }

  // Se clicou em outra peça branca, troca a seleção
  if (pecaClicada && pecaClicada.startsWith("w")) {
    casaSelecionada = coord;
    movimentosValidosAtual = obterMovimentosValidos(coord, estadoTabuleiro);
    desenharTabuleiro();
    return;
  }

  // Bloqueia movimentos que quebram as regras da peça no xadrez
  if (!movimentosValidosAtual.includes(coord)) {
    return;
  }

  // Tenta realizar o movimento válido da peça selecionada até a casa clicada
  verificarJogada(casaSelecionada, coord);
}

// Verifica se o movimento resolve o desafio
function verificarJogada(origem, destino) {
  const desafio = DESAFIOS[indiceDesafioAtual];
  const acertouOrigem = origem === desafio.solucao.origem;
  const acertouDestino = desafio.solucao.destinos.includes(destino);

  // Move visualmente a peça no tabuleiro
  const pecaMovida = estadoTabuleiro[origem];
  delete estadoTabuleiro[origem];
  estadoTabuleiro[destino] = pecaMovida;
  casaSelecionada = null;
  movimentosValidosAtual = [];
  desenharTabuleiro();

  jogoBloqueado = true;
  elCaixaFeedback.classList.remove("oculto", "acerto", "erro");

  if (acertouOrigem && acertouDestino) {
    acertos++;
    elCaixaFeedback.classList.add("acerto");
    elTextoFeedback.textContent = "✅ " + desafio.explicacaoAcerto;
    elBotaoProximo.textContent = indiceDesafioAtual < DESAFIOS.length - 1 ? "Próximo Desafio" : "Ver Resultado Final";
    elBotaoProximo.dataset.acao = "avancar";
  } else {
    vidas--;
    atualizarVidasTela();
    elCaixaFeedback.classList.add("erro");

    if (vidas > 0) {
      elTextoFeedback.textContent = `❌ ${desafio.explicacaoErro} (Você ainda tem ${vidas} ${vidas === 1 ? "vida" : "vidas"}).`;
      elBotaoProximo.textContent = "Tentar Novamente";
      elBotaoProximo.dataset.acao = "tentar";
    } else {
      elTextoFeedback.textContent = "❌ Suas 3 vidas acabaram! Vamos ver seu resultado.";
      elBotaoProximo.textContent = "Ver Resultado";
      elBotaoProximo.dataset.acao = "fim";
    }
  }

  notificarAlturaPortal();
}

// Botão de continuar após feedback
elBotaoProximo.addEventListener("click", () => {
  const acao = elBotaoProximo.dataset.acao;

  if (acao === "tentar") {
    carregarDesafio(indiceDesafioAtual);
  } else if (acao === "avancar") {
    indiceDesafioAtual++;
    if (indiceDesafioAtual < DESAFIOS.length) {
      carregarDesafio(indiceDesafioAtual);
    } else {
      finalizarJogo(true);
    }
  } else {
    finalizarJogo(false);
  }
});

// Mostra a tela final e avisa o portal
function finalizarJogo(venceu) {
  elCaixaFeedback.classList.add("oculto");
  elTelaFinal.classList.remove("oculto");

  const tempoTotalMs = Date.now() - tempoInicio;
  const segundos = Math.floor(tempoTotalMs / 1000);

  if (venceu) {
    elTituloFinal.textContent = "🏆 Parabéns! Você venceu!";
    elResumoFinal.textContent = `Você resolveu todos os ${DESAFIOS.length} desafios de lógica em ${segundos} segundos!`;
  } else {
    elTituloFinal.textContent = "Fim das tentativas!";
    elResumoFinal.textContent = `Você completou ${acertos} de ${DESAFIOS.length} desafios. Que tal tentar de novo para chegar até o fim?`;
  }

  // Envia resultado para o portal escolar
  window.parent.postMessage({
    type: "vrgame:finish",
    score: acertos,
    maxScore: DESAFIOS.length,
    timeMs: tempoTotalMs,
    detail: { jogo: "do-you-can-see" }
  }, "*");

  notificarAlturaPortal();
}

// Reiniciar jogo
elBotaoReiniciar.addEventListener("click", iniciarJogo);

// Alternar tema claro/escuro manualmente
elBotaoTema.addEventListener("click", () => {
  const html = document.documentElement;
  const temaAtual = html.getAttribute("data-theme");
  const novoTema = temaAtual === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", novoTema);
});

// =========================================================
// CONTRATO DE COMUNICAÇÃO COM O PORTAL ESCOLAR
// =========================================================
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (event) => {
  const dados = event.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && (dados.theme === "light" || dados.theme === "dark")) {
    document.documentElement.setAttribute("data-theme", dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

window.addEventListener("load", () => {
  iniciarJogo();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
});