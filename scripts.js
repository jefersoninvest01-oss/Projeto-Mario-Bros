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

async function enviarOrcamento(event) {
    event.preventDefault()

    const botao = form.querySelector("button")
    botao.innerText = "Enviando..."
    botao.disabled = true

    const formData = new FormData()
    formData.append("access_key", "47b2d5b5-74e0-4f42-8499-b7408c00efed")
    formData.append("subject", "Novo Orçamento - Mario & Luigi")
    formData.append("Nome", document.getElementById("input-nome").value)
    formData.append("Telefone", document.getElementById("input-telefone").value)
    formData.append("Problema", document.getElementById("input-mensagem").value)

    try {
        const resposta = await fetch("https://web3forms.com", {
            method: "POST",
            body: formData
        })

        const resultado = await resposta.json()

        if (resultado.success) {
            alert("Orçamento enviado com sucesso para jefersonr8w@gmail.com!")
            form.reset()
            esconderForm()
        } else {
            alert("Erro: " + resultado.message)
        }
    } catch (erro) {
        alert("Erro de rede: verifique sua conexão ou bloqueador de anúncios.")
    } finally {
        botao.innerText = "Pedir Orçamento"
        botao.disabled = false
    }
}






















