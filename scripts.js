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

    const dados = {
        access_key: "47b2d5b5-74e0-4f42-8499-b7408c00efed",
        subject: "Novo Orçamento - Mario & Luigi",
        nome: document.getElementById("input-nome").value,
        telefone: document.getElementById("input-telefone").value,
        problema: document.getElementById("input-mensagem").value
    }

    try {
        const resposta = await fetch("https://web3forms.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify(dados)
        })

        const resultado = await resposta.json()

        if (resultado.success) {
            alert("Orçamento enviado com sucesso para jefersonr8w@gmail.com!")
            form.reset()
            esconderForm()
        } else {
            alert("Não foi possível enviar agora. Tente novamente.")
        }
    } catch (erro) {
        alert("Erro de conexão ao enviar o orçamento.")
    } finally {
        botao.innerText = "Pedir Orçamento"
        botao.disabled = false
    }
}






















