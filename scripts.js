const form = document.querySelector(".formulario-fale-conosco")
const checkboxModal = document.getElementById("abrir-formulario")

function esconderForm() {
    if (checkboxModal) {
        checkboxModal.checked = false
    }
}

async function enviarOrcamento(event) {
    event.preventDefault()

    const botao = form.querySelector("button")
    const textoOriginal = botao.innerText
    botao.innerText = "Enviando..."
    botao.disabled = true

    const formData = new FormData()
    formData.append("access_key", "47b2d5b5-74e0-4f42-8499-b7408c00efed")
    formData.append("subject", "Novo Orçamento - Mario & Luigi")
    formData.append("Nome", document.getElementById("input-nome").value)
    formData.append("Telefone", document.getElementById("input-telefone").value)
    formData.append("Problema", document.getElementById("input-mensagem").value)

    try {
        const resposta = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Accept": "application/json"
            },
            body: formData
        })

        const resultado = await resposta.json()

        if (resultado.success) {
            alert("Orçamento enviado com sucesso para jefersonr8w@gmail.com!")
            form.reset()
            esconderForm()
        } else {
            alert("Erro ao enviar: " + resultado.message)
        }
    } catch (erro) {
        alert("Erro de rede: verifique sua conexão, o Live Server ou bloqueador de anúncios.")
        console.error(erro)
    } finally {
        botao.innerText = textoOriginal
        botao.disabled = false
    }
}






















