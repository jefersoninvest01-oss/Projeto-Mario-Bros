const form = document.querySelector(".formulario-fale-conosco")
const mascara = document.querySelector(".mascara-formulario")

function mostrarForm() {
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
}

function esconderForm() {
    form.style.left = "-350px"
    form.style.transform = "translateX(0)"
    mascara.style.visibility = "hidden"
}

function enviarOrcamento(event) {
    event.preventDefault()

    const nome = document.getElementById("input-nome").value
    const telefone = document.getElementById("input-telefone").value
    const mensagem = document.getElementById("input-mensagem").value

    const assunto = encodeURIComponent("Novo Orçamento - Mario & Luigi")
    const corpo = encodeURIComponent(
        `Nome: ${nome}\nTelefone: ${telefone}\nProblema: ${mensagem}`
    )

    const urlGmail = `https://google.com{assunto}&body=${corpo}`

    window.open(urlGmail, "_blank")
    esconderForm()
    form.reset()
}






















