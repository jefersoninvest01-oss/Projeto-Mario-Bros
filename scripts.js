const form = document.querySelector(".formulario-fale-conosco");
const mascara = document.querySelector(".mascara-formulario");

function mostrarForm() {
    form.style.left = "50%";
    form.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible";
}

function esconderForm() {
    form.style.left = "-300px";
    form.style.transform = "translateX(0)";
    mascara.style.visibility = "hidden";
}

// Resposta imediata no clique do botão
form.addEventListener("submit", () => {
    const botao = form.querySelector("button");
    botao.innerText = "Enviando... Aguarde!";
    botao.style.backgroundColor = "#555";
    botao.style.cursor = "not-allowed";
});










