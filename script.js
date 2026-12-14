
const botao = document.querySelector(".btn-menu");
const menu = document.querySelector("nav");

botao.addEventListener("click", function() {
    menu.classList.toggle("aberto");
});