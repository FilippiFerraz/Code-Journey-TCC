// TODO: futuramente mover esta base para o banco de dados e buscar via API
//
// Grimório do Mago: respostas para as dúvidas de JavaScript pesquisadas na
// barra da Home (modo "Dúvidas" — ver components/BarraPesquisa e
// utils/buscarDuvida.js). Sem IA: a busca compara o texto do jogador com as
// palavrasChave de cada entrada.
//
// Regras para escrever uma entrada:
// - explicar o CONCEITO para quem nunca programou, em poucas frases;
// - NUNCA entregar a resposta de um desafio do jogo (não copiar enunciados,
//   códigos ou alternativas dos desafios — use exemplos próprios);
// - palavrasChave em minúsculas e sem acento (a busca já normaliza o texto
//   do jogador assim). Termos com símbolos ("console.log", "===") são
//   procurados como estão; palavras comuns, como palavras inteiras. Inclua
//   singular e plural quando fizer sentido.
// - relacionadas: ids de outras entradas sugeridas junto com esta.
// - somenteEstesTermos: true nas perguntas gerais ("o que é javascript"): a
//   entrada só vale se TODAS as palavras da pergunta estiverem nas palavrasChave
//   dela (ver utils/buscarDuvida.js).
// - Em empate de pontos vence a que vem primeiro: por isso a resposta específica
//   ("o que é let") fica ANTES da geral ("variáveis"), que cobre o mesmo termo.

export const BASE_DUVIDAS = [
  {
    id: "o-que-e-javascript",
    titulo: "O que é JavaScript?",
    somenteEstesTermos: true,
    palavrasChave: ["javascript", "js", "ecmascript", "linguagem"],
    explicacao:
      "JavaScript é a língua mágica que dá vida às páginas da internet! Ele é uma linguagem de programação: com ela, você dá ordens ao computador. Enquanto o HTML monta a estrutura da página e o CSS cuida da aparência, o JavaScript faz as coisas acontecerem, como reagir a um clique. Ele já vem em todo navegador, então você não precisa instalar nada para começar.",
    exemplo: '// Uma ordem em JavaScript:\nconsole.log("Olá, aventureiro!");\n\n// Aperte F12 no navegador, abra a aba Console,\n// cole a linha acima e aperte Enter.',
    relacionadas: ["pra-que-serve-javascript", "o-que-e-programacao"],
  },
  {
    id: "pra-que-serve-javascript",
    titulo: "Para que serve o JavaScript?",
    somenteEstesTermos: true,
    palavrasChave: ["serve", "servir", "utilidade", "usado", "usada", "onde", "faz", "fazem", "javascript", "js"],
    explicacao:
      "O JavaScript serve para deixar os sites interativos: botões que respondem ao clique, formulários que avisam quando algo está errado, menus, animações e jogos no navegador. Ele também vai além das páginas: com o Node.js, roda em servidores, e existem ferramentas que usam JavaScript para criar aplicativos de celular. Este jogo que você está jogando foi feito com ele!",
    exemplo: '// Uma pequena decisão, como as que os sites tomam o tempo todo:\nconst senhaCerta = true;\n\nif (senhaCerta) {\n  console.log("Pode entrar no castelo!");\n}',
    relacionadas: ["o-que-e-javascript", "console-log"],
  },
  {
    id: "o-que-e-programacao",
    titulo: "O que é programação?",
    somenteEstesTermos: true,
    palavrasChave: ["programacao", "programar", "programador", "programadora", "codigo", "codigos", "linguagem", "aprender", "serve"],
    explicacao:
      "Programar é escrever instruções para o computador seguir, como um livro de feitiços: cada linha é uma ordem, executada na sequência. O computador é muito rápido, mas faz só o que foi escrito, nada além. Essas instruções são o código, escrito numa linguagem de programação, como o JavaScript. Errar faz parte: todo programador corrige erros o tempo todo.",
    exemplo: '// Três ordens, executadas de cima para baixo:\nconsole.log("1. Pegar a espada");\nconsole.log("2. Entrar no portal");\nconsole.log("3. Vencer o desafio");',
    relacionadas: ["logica-de-programacao", "o-que-e-javascript"],
  },
  {
    id: "logica-de-programacao",
    titulo: "O que é lógica de programação?",
    palavrasChave: ["logica", "raciocinio", "algoritmo", "algoritmos", "pseudocodigo"],
    explicacao:
      "Lógica de programação é a arte de quebrar um problema em passos pequenos e colocá-los na ordem certa, antes mesmo de escrever o código. Essa lista de passos se chama algoritmo. Três ideias formam quase tudo: seguir uma sequência, tomar decisões (se chover, leve o guarda-chuva) e repetir ações (bata até a porta abrir). Dica de mago: escreva os passos em português primeiro!",
    exemplo: '// Em português:\n// SE tiver poção, beber. SENÃO, fugir.\n\nconst temPocao = false;\n\nif (temPocao) {\n  console.log("Bebendo a poção...");\n} else {\n  console.log("Fugindo da batalha!");\n}',
    relacionadas: ["if-else", "laco-de-repeticao"],
  },
  {
    id: "console-log",
    titulo: "Como mostrar algo na tela com console.log?",
    palavrasChave: ["console", "console.log", "log", "print", "printar", "imprimir", "mostrar", "exibir", "aparecer", "saida", "tela"],
    explicacao:
      "O console.log() é o seu pergaminho de mensagens! Tudo que você colocar dentro dos parênteses aparece no console do navegador (aperte F12 e abra a aba Console para ver). Programadores usam ele o tempo todo para conferir o que o código está fazendo.",
    exemplo: 'console.log("A aventura começou!");\nconsole.log(42);\n\nconst heroi = "Ada";\nconsole.log(heroi); // mostra: Ada',
    relacionadas: ["variaveis", "strings"],
  },
  {
    id: "let",
    titulo: "O que é let?",
    palavrasChave: ["let"],
    explicacao:
      "O let cria uma variável cujo valor pode mudar depois: é como um baú que você pode abrir e trocar o que tem dentro. Use let para coisas que mudam durante o programa, como pontos ou vidas. Para trocar o valor, basta escrever o nome e o novo valor, sem repetir a palavra let.",
    exemplo: 'let moedas = 10;\nconsole.log(moedas); // 10\n\nmoedas = 25; // trocou o valor, sem repetir o let\nconsole.log(moedas); // 25',
    relacionadas: ["const", "variaveis"],
  },
  {
    id: "const",
    titulo: "O que é const?",
    palavrasChave: ["const", "constante", "constantes"],
    explicacao:
      "O const cria uma variável que não pode receber outro valor: é um baú trancado com feitiço! Você precisa dar o valor na hora de criar, e tentar trocá-lo depois gera erro. Use const sempre que o valor não precisar mudar. É o mais comum no dia a dia, e o let fica para quando a mudança for necessária.",
    exemplo: 'const nomeDoReino = "Eldoria";\nconsole.log(nomeDoReino); // Eldoria\n\nnomeDoReino = "Outro";\n// TypeError: Assignment to constant variable.',
    relacionadas: ["let", "variaveis"],
  },
  {
    id: "variaveis",
    titulo: "O que são variáveis? Qual a diferença entre let e const?",
    palavrasChave: ["variavel", "variaveis", "let", "const", "var", "declarar", "declaracao", "guardar", "armazenar", "constante"],
    explicacao:
      "Uma variável é um baú com nome, onde você guarda um valor para usar depois. Use const quando o valor não vai mudar (é o mais comum) e let quando ele vai mudar ao longo do programa. Tentar trocar o valor de uma const gera erro.",
    exemplo: 'const nomeDoMago = "Merlin"; // nunca muda\nlet vidas = 3;               // pode mudar\n\nvidas = vidas - 1;\nconsole.log(vidas); // 2',
    relacionadas: ["tipos-de-dados", "nao-definido"],
  },
  {
    id: "tipos-de-dados",
    titulo: "Quais são os tipos de dados básicos?",
    palavrasChave: ["tipo", "tipos", "typeof", "string", "number", "numero", "boolean", "booleano", "true", "false", "verdadeiro", "falso", "dado", "dados"],
    explicacao:
      "Todo valor tem um tipo. Os três que você mais vai usar são: texto (string), sempre entre aspas; número (number), sem aspas; e booleano (boolean), que só pode ser true (verdadeiro) ou false (falso). O comando typeof mostra o tipo de um valor.",
    exemplo: 'const nome = "Ada";     // string (texto)\nconst nivel = 7;         // number (número)\nconst temEspada = true;  // boolean\n\nconsole.log(typeof nivel); // "number"',
    relacionadas: ["variaveis", "strings"],
  },
  {
    id: "strings",
    titulo: "Como juntar textos (concatenação e template string)?",
    palavrasChave: ["string", "strings", "texto", "textos", "juntar", "concatenar", "concatenacao", "template", "crase", "crases", "${", "aspas", "frase"],
    explicacao:
      "Para juntar textos você pode usar o + entre eles. Um jeito mais moderno é a template string: escreva o texto entre crases (`) e coloque variáveis dentro de ${ }. Fica mais fácil de ler, sem precisar de tantos +.",
    exemplo: 'const heroi = "Ada";\nconst classe = "maga";\n\nconsole.log("Olá, " + heroi + "!");\nconsole.log(`${heroi} é uma ${classe} poderosa`);',
    relacionadas: ["tipos-de-dados", "console-log"],
  },
  {
    id: "operadores",
    titulo: "Como fazer contas (operadores matemáticos)?",
    palavrasChave: ["conta", "contas", "calcular", "calculo", "matematica", "operador", "operadores", "somar", "soma", "subtrair", "multiplicar", "dividir", "divisao", "resto", "%", "*"],
    explicacao:
      "O JavaScript faz contas como uma calculadora: + soma, - subtrai, * multiplica e / divide. Tem também o %, que dá o resto de uma divisão (ótimo para saber se um número é par). A ordem é a da matemática: multiplicação e divisão antes de soma e subtração, e parênteses mudam a ordem.",
    exemplo: "console.log(10 - 4);       // 6\nconsole.log(6 * 2);        // 12\nconsole.log(9 / 3);        // 3\nconsole.log(7 % 2);        // 1 (resto)\nconsole.log((2 + 3) * 4);  // 20",
    relacionadas: ["comparacao", "variaveis"],
  },
  {
    id: "comparacao",
    titulo: "Qual a diferença entre == e ===?",
    palavrasChave: ["==", "===", "!=", "!==", "comparar", "comparacao", "igual", "iguais", "igualdade", "diferente", "maior", "menor"],
    explicacao:
      "Os dois comparam valores, mas o === é mais rigoroso: ele confere o valor E o tipo. Já o == tenta converter os tipos antes de comparar, o que pode trazer surpresas. Prefira sempre === (e !== para \"diferente\").",
    exemplo: 'const vidas = 3;\n\nconsole.log(vidas === 3);   // true\nconsole.log(vidas === "3"); // false (número x texto)\nconsole.log(vidas !== 0);   // true',
    relacionadas: ["if-else", "tipos-de-dados"],
  },
  {
    id: "if",
    titulo: "O que é if?",
    palavrasChave: ["if"],
    explicacao:
      'O if quer dizer "se" em inglês, e é assim que o programa toma decisões. Você escreve uma condição entre parênteses e o código entre { } só roda se ela for verdadeira. Se for falsa, o JavaScript pula esse bloco e segue em frente.',
    exemplo: 'const chaves = 2;\n\nif (chaves > 0) {\n  console.log("A porta se abriu!");\n}',
    relacionadas: ["else", "comparacao"],
  },
  {
    id: "else",
    titulo: "O que é else?",
    palavrasChave: ["else", "senao"],
    explicacao:
      'O else quer dizer "senão". Ele vem logo depois de um if e guarda o caminho alternativo: o que fazer quando a condição é falsa. Um else nunca aparece sozinho e não leva condição própria. Assim, sempre um dos dois blocos é executado, nunca os dois juntos.',
    exemplo: 'const temMapa = false;\n\nif (temMapa) {\n  console.log("Seguindo o mapa.");\n} else {\n  console.log("Perdido na floresta!");\n}',
    relacionadas: ["if", "if-else"],
  },
  {
    id: "if-else",
    titulo: "Como usar if e else (condições)?",
    palavrasChave: ["if", "else", "senao", "condicao", "condicoes", "condicional", "decisao", "decidir"],
    explicacao:
      "O if é como uma porta mágica: o bloco entre { } só é executado se a condição for verdadeira. O else é o caminho alternativo, quando ela é falsa. Com else if você testa várias condições em sequência, e só a primeira verdadeira é executada.",
    exemplo: 'const energia = 40;\n\nif (energia > 70) {\n  console.log("Pronto para a batalha!");\n} else if (energia > 20) {\n  console.log("Melhor tomar uma poção.");\n} else {\n  console.log("Hora de descansar.");\n}',
    relacionadas: ["comparacao", "for"],
  },
  {
    id: "arrays",
    titulo: "Como criar um array e acessar suas posições?",
    palavrasChave: ["array", "arrays", "lista", "listas", "vetor", "vetores", "indice", "posicao", "posicoes", "length", "push", "elemento", "colchetes"],
    explicacao:
      "Um array é uma mochila com vários itens em ordem, escrito entre colchetes [ ]. Cada item tem uma posição (índice) que começa no 0, não no 1! Use .length para saber quantos itens existem e .push() para colocar um item no fim.",
    exemplo: 'const mochila = ["espada", "escudo", "poção"];\n\nconsole.log(mochila[0]);      // "espada"\nconsole.log(mochila.length);  // 3\n\nmochila.push("mapa");\nconsole.log(mochila[3]);      // "mapa"',
    relacionadas: ["for", "variaveis"],
  },
  {
    id: "laco-de-repeticao",
    titulo: "O que é um laço de repetição?",
    palavrasChave: ["laco", "lacos", "loop", "loops", "repetir", "repeticao", "repeticoes", "iterar", "vezes"],
    explicacao:
      "Um laço de repetição (ou loop) faz o programa repetir um trecho de código sem você precisar copiar e colar. Imagine o mago lançando o mesmo feitiço até o monstro cair! Os mais comuns são o for, ótimo quando você sabe quantas vezes vai repetir, e o while, que repete enquanto uma condição for verdadeira. Todo laço precisa de um fim, senão ele nunca para.",
    exemplo: '// Sem laço:\nconsole.log("Golpe!");\nconsole.log("Golpe!");\nconsole.log("Golpe!");\n\n// Com laço, o mesmo resultado:\nfor (let golpe = 1; golpe <= 3; golpe++) {\n  console.log("Golpe!");\n}',
    relacionadas: ["for", "while"],
  },
  {
    id: "for",
    titulo: "Como usar o laço for (repetição)?",
    palavrasChave: ["for", "laco", "lacos", "loop", "loops", "repetir", "repeticao", "repeticoes", "iterar", "vezes"],
    explicacao:
      "O for repete um bloco de código várias vezes, sem você precisar copiar e colar. Ele tem três partes separadas por ponto e vírgula: onde começa, até quando continua e o que muda a cada volta. Tudo que estiver dentro das { } roda em cada repetição.",
    exemplo: 'for (let passo = 1; passo <= 3; passo++) {\n  console.log("Subindo o degrau " + passo);\n}\n// Subindo o degrau 1\n// Subindo o degrau 2\n// Subindo o degrau 3',
    relacionadas: ["arrays", "if-else"],
  },
  {
    id: "while",
    titulo: "Como usar o laço while?",
    palavrasChave: ["while", "enquanto"],
    explicacao:
      'O while quer dizer "enquanto": ele repete o bloco entre { } enquanto a condição for verdadeira. Use quando você não sabe de antemão quantas repetições vai precisar. Cuidado com a armadilha: algo dentro do laço precisa mudar a condição, senão ele nunca termina e o programa trava.',
    exemplo: 'let energia = 3;\n\nwhile (energia > 0) {\n  console.log("Correndo... energia: " + energia);\n  energia = energia - 1; // sem isto, nunca pararia!\n}\n\nconsole.log("Hora de descansar.");',
    relacionadas: ["for", "laco-de-repeticao"],
  },
  {
    id: "objetos",
    titulo: "O que é um objeto?",
    palavrasChave: ["objeto", "objetos", "object", "propriedade", "propriedades"],
    explicacao:
      "Um objeto é uma ficha de personagem: guarda várias informações sobre a mesma coisa, cada uma com um nome. Ele é escrito entre chaves { }, com pares de nome e valor, que se chamam propriedades. Para ler uma propriedade, use um ponto depois do nome do objeto.",
    exemplo: 'const heroi = {\n  nome: "Ada",\n  classe: "maga",\n  nivel: 7,\n};\n\nconsole.log(heroi.nome);  // Ada\nconsole.log(heroi.nivel); // 7',
    relacionadas: ["arrays", "variaveis"],
  },
  {
    id: "funcoes",
    titulo: "Como criar e chamar uma função?",
    palavrasChave: ["funcao", "funcoes", "function", "chamar", "parametro", "parametros", "argumento", "argumentos", "return", "retornar", "retorno", "arrow", "=>"],
    explicacao:
      "Uma função é um feitiço guardado: você escreve uma vez e usa quantas vezes quiser, só chamando o nome dela com parênteses. Os parâmetros são os ingredientes que ela recebe, e o return devolve o resultado para quem chamou.",
    exemplo: 'function saudar(nome) {\n  return "Saudações, " + nome + "!";\n}\n\nconsole.log(saudar("Ada"));    // Saudações, Ada!\nconsole.log(saudar("Merlin")); // Saudações, Merlin!',
    relacionadas: ["variaveis", "console-log"],
  },
  {
    id: "nao-definido",
    titulo: 'O que significa o erro "is not defined"?',
    palavrasChave: ["is not defined", "not defined", "defined", "referenceerror", "erro", "erros", "nao definido", "nao definida", "undefined", "indefinido"],
    explicacao:
      'Esse erro quer dizer que o JavaScript não encontrou o nome que você usou. Quase sempre é: um erro de digitação (lembre que maiúsculas e minúsculas fazem diferença), uma variável que ainda não foi criada, ou uma variável criada dentro de { } e usada fora delas. Confira a mensagem: ela mostra o nome que faltou.',
    exemplo: 'const pontos = 10;\n\nconsole.log(pontos); // 10\nconsole.log(Pontos); // ReferenceError: Pontos is not defined\n                     // (P maiúsculo é outro nome!)',
    relacionadas: ["variaveis", "comentarios"],
  },
  {
    id: "comentarios",
    titulo: "Como escrever comentários no código?",
    palavrasChave: ["comentario", "comentarios", "comentar", "//", "/*", "anotacao", "anotar", "nota"],
    explicacao:
      "Comentários são anotações para pessoas: o JavaScript ignora tudo que estiver neles. Use // para comentar uma linha e /* ... */ para várias linhas. São ótimos para explicar o porquê de um trecho ou desligar uma linha temporariamente.",
    exemplo: '// Isto é um comentário de uma linha\nconst ouro = 50; // também dá para comentar no fim da linha\n\n/*\n  Comentário de várias linhas:\n  nada aqui é executado.\n*/',
    relacionadas: ["console-log", "nao-definido"],
  },
];
