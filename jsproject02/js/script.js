function verify() {
  var currentDate = new Date(); // declara uma variável de nome currentDate que captura um objeto Date com a data e hora atuais do sistema
  var currentYear = currentDate.getFullYear(); // Declara uma variável 'currentYear' que armazena apenas o ano da data contida em 'currentDate'
  var inputYear = document.querySelector("input#born"); // declara uma variável de nome inputYear onde irá pegar o input com id 'born'
  var inptYear = Number(inputYear.value); // declara a variável inptYear que recebe o valor de inputYear convertido de string para number (número)
  var results = document.querySelector("p.results"); // declara a variável 'results' que se refere ao elemento p(parágrafo) de classe 'results'
  if (!inptYear || inptYear > currentYear) {
    // se inptYear não tiver um valor válido ou inptYear for maior que o ano atual armazenado
    window.alert("[ERRO] Digite um dado válido!"); // Mostra um alerta relacionado a linha de código acima informando um erro, caso o usuário não digite um número válido.
  } else {
    // senão
    var femsex = document.getElementsByName("sex"); // declara uma variável de nome femsex que armazena uma NodeList com todos os elementos do documento que possuem o atributo name='sex'
    var age = currentYear - inptYear; // declara uma variável de nome age que armazena a diferença entre o ano atual e o ano digitado pelo usuário, representando sua idade
    var gender = ""; // declara uma variável de nome gender e a inicializa com uma string vazia, para futuramente armazenar o gênero escolhido pelo usuário
    var image = document.createElement("img"); // declara a variável 'image' que se refere a um novo elemento <img> criado dinamicamente via JavaScript (ainda não inserido no DOM)
    image.setAttribute("class", "image"); // define o atributo class do elemento image como 'image' o que permite que sejam adicionados estilos via CSS
    if (femsex[0].checked) {
      // verifica se a primeira opção (bullet 0) do conjunto de elementos com name='sex' está marcada
      gender = "Homem"; // atribui à variável gender o valor 'Homem'
      if (age >= 0 && age < 13) {
        // verifica se a variável age está entre 0 e 13
        // Criança
        image.setAttribute("src", "img/bebe-h.jpg"); // define o atributo src do elemento image como 'img/bebe-h.jpg' o que mostrará a imagem de uma criança homem
      } else if (age < 21) {
        // verifica se a variável age é maior ou igual a 13 e menor que 21
        // Jovem
        image.setAttribute("src", "img/jovem-h.jpg"); // define o atributo src do elemento image como 'img/jovem-h.jpg' o que mostrará a imagem de uma jovem homem
      } else if (age < 60) {
        // verifica se a variável age é maior ou igual a 21 e menor que 60
        // Adulto
        image.setAttribute("src", "img/adulto-h.jpg"); // define o atributo src do elemento image como 'img/adulto-h.jpg' o que mostrará a imagem de uma adulto homem
      } else {
        // verifica se a variável age abrange idades iguais ou maiores que 60
        // Idoso
        image.setAttribute("src", "img/idoso-h.jpg"); // define o atributo src do elemento image como 'img/idoso-h.jpg' o que mostrará a imagem de uma idoso homem
      }
    } else if (femsex[1].checked) {
      // verifica se a segunda opção (bullet 1) do conjunto de elementos com name='sex' está marcada
      // se a variavel femsex estiver marcada a opção de número 1
      gender = "Mulher"; // o gender irá armazenar "Mulher"
      if (age >= 0 && age < 13) {
        // verifica se a variável age está entre 0 e 13
        // Criança
        image.setAttribute("src", "img/bebe-m.jpg"); // define o atributo src do elemento image como 'img/bebe-h.jpg' o que mostrará a imagem de uma criança mulher
      } else if (age < 21) {
        // verifica se a variável age é maior ou igual a 13 e menor que 21
        // Jovem
        image.setAttribute("src", "img/jovem-m.jpg"); // define o atributo src do elemento image como 'img/jovem-h.jpg' o que mostrará a imagem de uma jovem mulher
      } else if (age < 60) {
        // verifica se a variável age é maior ou igual a 21 e menor que 60
        // Adulto
        image.setAttribute("src", "img/adulto-m.jpg"); // define o atributo src do elemento image como 'img/adulto-h.jpg' o que mostrará a imagem de uma adulto mulher
      } else {
        // verifica se a variável age abrange idades iguais ou maiores que 60
        // Idoso
        image.setAttribute("src", "img/idoso-m.jpg"); // define o atributo src do elemento image como 'img/idoso-h.jpg' o que mostrará a imagem de uma idoso mulher
      }
    }
    results.innerHTML = `Detectamos <strong>${gender}</strong> com <strong>${age} anos</strong>.`; // substitui todo o conteúdo HTML do elemento 'results' pelo texto interpolado que mostra o gênero e a idade detectados. - interpolação uso de template literal: envolvidas entre crases (``)
    results.appendChild(image); // adiciona o elemento img chamado image abaixo do conteudo results
  }
}
