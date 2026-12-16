
const botao = document.querySelector(".btn-menu");
const menu = document.querySelector("nav");
const linkMenu = document.querySelectorAll("nav a");


botao.addEventListener("click", function() {
    menu.classList.toggle("aberto");
});

linkMenu.forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("aberto");
    });
});


const frases = ["Desenvolvedor em formação", "Estudante de Sistemas de Informação", "Do front-end ao banco de dados"];
const subTitulo = document.querySelector(".digitando");

let contador = 0;

function escrever() {
    subTitulo.textContent = frases[0].slice(0, contador);
    contador++;

    if (contador <= frases[0].length){
        setTimeout(escrever,150);
    }
}
 escrever();