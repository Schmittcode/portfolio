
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