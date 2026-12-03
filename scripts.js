const form = document.querySelector(".formulario-fale-conosco");
const mascara = document.querySelector(".mascara-formulario");
const modalServicos = document.querySelector(".modal-servicos");

function mostrarForm() {
    esconderServicos();

    form.style.left = "50%";
    form.style.transform = "translate(-50%, -50%)";
    mascara.style.visibility = "visible";
}

function esconderForm() {

    form.style.left = "-150%";
    form.style.transform = "translate(0, -50%)";
    mascara.style.visibility = "hidden";
}

function mostrarServicos() {
    esconderForm();
    modalServicos.classList.add("ativo");
    mascara.style.visibility = "visible";
}

function esconderServicos() {
    modalServicos.classList.remove("ativo");
    mascara.style.visibility = "hidden";
}

function fecharTudo() {
    esconderForm();
    esconderServicos();
}

function abrirOrcamentoPelosServicos() {
    esconderServicos();
    mostrarForm();
}