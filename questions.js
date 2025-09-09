const questions = [
  {
    question: "Qual é a linguagem usada para estruturar páginas web?",
    options: ["HTML", "Python", "C#", "SQL"],
    answer: 0
  },
  {
    question: "Qual tecnologia é usada para estilizar páginas web?",
    options: ["CSS", "JavaScript", "PHP", "Java"],
    answer: 0
  },
  {
    question: "Qual destas é uma linguagem de programação?",
    options: ["MySQL", "CSS", "HTML", "JavaScript"],
    answer: 3
  },
  {
    question: "Qual destes é um banco de dados?",
    options: ["Oracle", "React", "Vue", "Tailwind"],
    answer: 0
  },
  {
    question: "O que significa CSS?",
    options: ["Cascading Style Sheets", "Computer Style System", "Creative Style Solutions", "Coding Style Syntax"],
    answer: 0
  },
  {
    question: "Qual framework JavaScript é mais popular?",
    options: ["React", "Angular", "Vue", "Svelte"],
    answer: 0
  },
  {
    question: "O que é um array em programação?",
    options: ["Uma estrutura de dados", "Um tipo de variável", "Um método", "Um loop"],
    answer: 0
  },
  {
    question: "O que é Git?",
    options: ["Sistema de controle de versão", "Linguagem de programação", "Banco de dados", "Framework CSS"],
    answer: 0
  },
  {
    question: "Qual linguagem é usada para desenvolvimento Android?",
    options: ["Kotlin", "Swift", "C#", "PHP"],
    answer: 0
  },
  {
    question: "O que é API?",
    options: ["Interface de Programação de Aplicações", "Ambiente de Programação Integrado", "Aplicativo para Internet", "Arquivo de Programação Interface"],
    answer: 0
  },
  {
    question: "Qual destes é um paradigma de programação?",
    options: ["Orientação a Objetos", "HTML", "CSS", "SQL"],
    answer: 0
  },
  {
    question: "O que significa HTTP?",
    options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Hyper Transfer Text Protocol", "High Transfer Text Process"],
    answer: 0
  },
  {
    question: "Qual destes é um editor de código?",
    options: ["VS Code", "Excel", "Photoshop", "Word"],
    answer: 0
  },
  {
    question: "O que é JavaScript?",
    options: ["Linguagem de programação para web", "Banco de dados", "Framework CSS", "Sistema operacional"],
    answer: 0
  },
  {
    question: "Qual destes NÃO é um banco de dados?",
    options: ["React", "MySQL", "PostgreSQL", "MongoDB"],
    answer: 0
  },
  {
    question: "O que significa SQL?",
    options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Structured Question Logic"],
    answer: 0
  },
  {
    question: "Qual linguagem é usada para desenvolvimento iOS?",
    options: ["Swift", "Kotlin", "Java", "C#"],
    answer: 0
  },
  {
    question: "O que é um loop em programação?",
    options: ["Estrutura de repetição", "Tipo de variável", "Método de ordenação", "Estrutura condicional"],
    answer: 0
  },
  {
    question: "Qual destes é um framework CSS?",
    options: ["Bootstrap", "React", "Angular", "Django"],
    answer: 0
  },
  {
    question: "O que é Python?",
    options: ["Linguagem de programação", "Banco de dados", "Editor de código", "Sistema operacional"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de dado primitivo?",
    options: ["String", "Array", "Object", "Function"],
    answer: 0
  },
  {
    question: "O que é um algoritmo?",
    options: ["Sequência de passos para resolver um problema", "Tipo de variável", "Linguagem de programação", "Banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um método HTTP?",
    options: ["GET", "SEND", "RECEIVE", "FETCH"],
    answer: 0
  },
  {
    question: "O que é TypeScript?",
    options: ["Superset do JavaScript", "Framework CSS", "Banco de dados", "Linguagem de servidor"],
    answer: 0
  },
  {
    question: "Qual destes é um sistema operacional?",
    options: ["Linux", "MySQL", "React", "Python"],
    answer: 0
  },
  {
    question: "O que é Docker?",
    options: ["Plataforma de containerização", "Linguagem de programação", "Banco de dados", "Framework web"],
    answer: 0
  },
  {
    question: "Qual destes é um protocolo de internet?",
    options: ["TCP/IP", "HTML", "CSS", "JavaScript"],
    answer: 0
  },
  {
    question: "O que é Node.js?",
    options: ["Runtime JavaScript para servidor", "Framework front-end", "Banco de dados", "Editor de código"],
    answer: 0
  },
  {
    question: "Qual destes é um conceito de POO?",
    options: ["Herança", "CSS", "HTML", "SQL"],
    answer: 0
  },
  {
    question: "O que é JSON?",
    options: ["Formato de troca de dados", "Linguagem de programação", "Banco de dados", "Protocolo de rede"],
    answer: 0
  },
  {
    question: "Qual destes é um comando Git?",
    options: ["git commit", "python run", "java compile", "node start"],
    answer: 0
  },
  {
    question: "O que é React?",
    options: ["Framework JavaScript para UI", "Linguagem de programação", "Banco de dados", "Sistema operacional"],
    answer: 0
  },
  {
    question: "Qual destes é um paradigma funcional?",
    options: ["Imutabilidade", "Herança", "Polimorfismo", "Encapsulamento"],
    answer: 0
  },
  {
    question: "O que é MongoDB?",
    options: ["Banco de dados NoSQL", "Framework front-end", "Linguagem de programação", "Editor de código"],
    answer: 0
  },
  {
    question: "Qual destes é um design pattern?",
    options: ["Singleton", "Python", "Java", "CSS"],
    answer: 0
  },
  {
    question: "O que é AWS?",
    options: ["Serviço de cloud computing", "Linguagem de programação", "Framework web", "Banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um teste unitário?",
    options: ["Teste de função individual", "Teste de sistema completo", "Teste de usabilidade", "Teste de performance"],
    answer: 0
  },
  {
    question: "O que é UX Design?",
    options: ["Experiência do usuário", "Linguagem de programação", "Banco de dados", "Protocolo de rede"],
    answer: 0
  },
  {
    question: "Qual destes é um hook do React?",
    options: ["useState", "useHTML", "useCSS", "useSQL"],
    answer: 0
  },
  {
    question: "O que é CI/CD?",
    options: ["Integração Contínua/Entrega Contínua", "Código Inteligente/Controle Digital", "Computação em Nuvem/Desenvolvimento", "Controle de Versão/Implementação"],
    answer: 0
  },
  {
    question: "Qual destes é um operador lógico?",
    options: ["&&", "++", "--", "=="],
    answer: 0
  },
  {
    question: "O que é Scrum?",
    options: ["Framework ágil", "Linguagem de programação", "Banco de dados", "Editor de código"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de join em SQL?",
    options: ["INNER JOIN", "OUTER LINK", "CONNECT JOIN", "MERGE JOIN"],
    answer: 0
  },
  {
    question: "O que é GraphQL?",
    options: ["Linguagem de consulta para APIs", "Framework CSS", "Banco de dados", "Linguagem de programação"],
    answer: 0
  },
  {
    question: "Qual destes é um princípio SOLID?",
    options: ["Responsabilidade Única", "Herança Múltipla", "Polimorfismo Composto", "Encapsulamento Total"],
    answer: 0
  },
  {
    question: "O que é Kubernetes?",
    options: ["Sistema de orquestração de containers", "Linguagem de programação", "Banco de dados", "Framework web"],
    answer: 0
  },
  {
    question: "Qual destes é um método ágil?",
    options: ["Kanban", "SQL", "NoSQL", "HTTP"],
    answer: 0
  },
  {
    question: "O que é machine learning?",
    options: ["Aprendizado de máquina", "Programação web", "Banco de dados", "Design gráfico"],
    answer: 0
  },
  {
    question: "Qual destes é um operador ternário?",
    options: ["? :", "&&", "||", "!"],
    answer: 0
  },
  {
    question: "O que é Firebase?",
    options: ["Plataforma de desenvolvimento do Google", "Linguagem de programação", "Framework CSS", "Editor de código"],
    answer: 0
  },
  {
    question: "Qual destes é um conceito de segurança?",
    options: ["HTTPS", "HTML", "CSS", "JS"],
    answer: 0
  },
  {
    question: "O que é REST?",
    options: ["Estilo arquitetural para APIs", "Linguagem de programação", "Banco de dados", "Framework front-end"],
    answer: 0
  },
  {
    question: "Qual destes é um comando Linux?",
    options: ["ls", "dir", "list", "show"],
    answer: 0
  },
  {
    question: "O que é VR?",
    options: ["Realidade Virtual", "Virtual Response", "Visual Reality", "Video Render"],
    answer: 0
  },
  {
    question: "Qual destes é um teste de software?",
    options: ["Teste de integração", "Teste de hardware", "Teste de rede", "Teste de design"],
    answer: 0
  },
  {
    question: "O que é IoT?",
    options: ["Internet das Coisas", "Internet of Technology", "Integrated Online Tools", "Internet Operations Team"],
    answer: 0
  },
  {
    question: "Qual destes é um operador de comparação?",
    options: ["==", "=", "=>", "->"],
    answer: 0
  },
  {
    question: "O que é UI?",
    options: ["Interface do usuário", "Unidade Inteligente", "User Integration", "Universal Interface"],
    answer: 0
  },
  {
    question: "Qual destes é um padrão de projeto?",
    options: ["Observer", "Python", "Java", "C++"],
    answer: 0
  },
  {
    question: "O que é SEO?",
    options: ["Otimização para motores de busca", "Sistema de Entrada Online", "Software Engineering Operations", "Search Engine Operations"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de variável?",
    options: ["const", "function", "class", "import"],
    answer: 0
  },
  {
    question: "O que é blockchain?",
    options: ["Tecnologia de registro distribuído", "Linguagem de programação", "Framework web", "Banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um método de array JavaScript?",
    options: ["map", "create", "build", "make"],
    answer: 0
  },
  {
    question: "O que é DevOps?",
    options: ["Cultura de integração entre dev e ops", "Linguagem de programação", "Framework front-end", "Banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um protocolo de email?",
    options: ["SMTP", "HTTP", "FTP", "TCP"],
    answer: 0
  },
  {
    question: "O que é big data?",
    options: ["Análise de grandes volumes de dados", "Linguagem de programação", "Framework web", "Banco de dados pequeno"],
    answer: 0
  },
  {
    question: "Qual destes é um conceito de rede?",
    options: ["IP Address", "CSS Grid", "JavaScript Promise", "SQL Query"],
    answer: 0
  },
  {
    question: "O que é agile?",
    options: ["Metodologia de desenvolvimento iterativo", "Linguagem de programação", "Banco de dados", "Framework CSS"],
    answer: 0
  },
  {
    question: "Qual destes é um operador de atribuição?",
    options: ["=", "==", "===", "!=="],
    answer: 0
  },
  {
    question: "O que é SQL injection?",
    options: ["Ataque de segurança em bancos de dados", "Método de consulta SQL", "Tipo de join", "Comando de inserção"],
    answer: 0
  },
  {
    question: "Qual destes é um framework backend?",
    options: ["Express.js", "React", "Vue", "Angular"],
    answer: 0
  },
  {
    question: "O que é responsive design?",
    options: ["Design que se adapta a diferentes telas", "Design rápido", "Design responsivo a comandos", "Design para mobile apenas"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de teste?",
    options: ["Teste de regressão", "Teste de velocidade", "Teste de cor", "Teste de som"],
    answer: 0
  },
  {
    question: "O que é API RESTful?",
    options: ["API que segue princípios REST", "API rápida", "API para descanso", "API com muitas funções"],
    answer: 0
  },
  {
    question: "Qual destes é um comando SQL?",
    options: ["SELECT", "FIND", "GET", "SEEK"],
    answer: 0
  },
  {
    question: "O que é pair programming?",
    options: ["Programação em par", "Programação individual", "Programação em grupo grande", "Programação remota"],
    answer: 0
  },
  {
    question: "Qual destes é um conceito de JavaScript?",
    options: ["Hoisting", "Lowering", "Raising", "Dropping"],
    answer: 0
  },
  {
    question: "O que é cache?",
    options: ["Armazenamento temporário de dados", "Linguagem de programação", "Banco de dados permanente", "Protocolo de rede"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de banco de dados?",
    options: ["Relacional", "Visual", "Sonoro", "Tátil"],
    answer: 0
  },
  {
    question: "O que é refatoração?",
    options: ["Melhorar código sem mudar comportamento", "Escrever código novo", "Testar código", "Documentar código"],
    answer: 0
  },
  {
    question: "Qual destes é um método HTTP seguro?",
    options: ["GET", "POST", "PUT", "DELETE"],
    answer: 0
  },
  {
    question: "O que é terminal?",
    options: ["Interface de linha de comando", "Editor de código", "Banco de dados", "Framework web"],
    answer: 0
  },
  {
    question: "Qual destes é um conceito de CSS?",
    options: ["Flexbox", "Python", "Java", "SQL"],
    answer: 0
  },
  {
    question: "O que é debug?",
    options: ["Encontrar e corrigir erros", "Escrever código", "Testar velocidade", "Otimizar performance"],
    answer: 0
  },
  {
    question: "Qual destes é um padrão arquitetural?",
    options: ["MVC", "ABC", "XYZ", "123"],
    answer: 0
  },
  {
    question: "O que é npm?",
    options: ["Gerenciador de pacotes do Node.js", "Linguagem de programação", "Banco de dados", "Framework CSS"],
    answer: 0
  },
  {
    question: "Qual destes é um operador de spread?",
    options: ["...", "&&", "||", "!!"],
    answer: 0
  },
  {
    question: "O que é UX?",
    options: ["Experiência do usuário", "User Expression", "Universal Experience", "User Extension"],
    answer: 0
  },
  {
    question: "Qual destes é um comando Git para criar branch?",
    options: ["git branch", "git create", "git new", "git make"],
    answer: 0
  },
  {
    question: "O que é CDN?",
    options: ["Rede de entrega de conteúdo", "Central Data Network", "Content Development Node", "Code Delivery Network"],
    answer: 0
  },
  {
    question: "Qual destes é um tipo de dado complexo?",
    options: ["Object", "Number", "String", "Boolean"],
    answer: 0
  },
  {
    question: "O que é JWT?",
    options: ["JSON Web Token", "JavaScript Web Tool", "Java Web Technology", "JSON Web Technology"],
    answer: 0
  },
  {
    question: "Qual destes é um princípio de clean code?",
    options: ["Nomes significativos", "Nomes curtos", "Nomes complexos", "Nomes secretos"],
    answer: 0
  },
  {
    question: "O que é websocket?",
    options: ["Protocolo de comunicação bidirecional", "Protocolo de email", "Protocolo de arquivos", "Protocolo de banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um hook do React para efeitos?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    answer: 0
  },
  {
    question: "O que é TDD?",
    options: ["Desenvolvimento orientado a testes", "Teste depois de desenvolver", "Teste de design", "Teste de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um operador de nullish coalescing?",
    options: ["??", "||", "&&", "!!"],
    answer: 0
  },
  {
    question: "O que é serverless?",
    options: ["Arquitetura sem servidor gerenciado", "Sem servidor físico", "Sem backend", "Sem banco de dados"],
    answer: 0
  },
  {
    question: "Qual destes é um método de string?",
    options: ["toUpperCase", "toNumber", "toArray", "toObject"],
    answer: 0
  },
  {
    question: "O que é microservices?",
    options: ["Arquitetura de serviços independentes", "Serviços pequenos", "Serviços rápidos", "Serviços simples"],
    answer: 0
  }
];

// Embaralhar perguntas
function shuffle(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}
let shuffledQuestions = [];