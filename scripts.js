
const form = document.querySelector(".formulario-fale-conosco");
const mascara = document.querySelector(".mascara-formulario");
const botaoEnviar = form.querySelector("button");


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


form.addEventListener("submit", async (evento) => {
    // Impede o recarregamento lento da página
    evento.preventDefault();

    
    botaoEnviar.innerText = "Enviando orçamento...";
    botaoEnviar.disabled = true;

    
    const dadosFormulario = new FormData(form);

    try {
        
        const resposta = await fetch(form.action, {
            method: "POST",
            body: dadosFormulario,
            headers: {
                "Accept": "application/json" // Pede uma resposta rápida ao servidor
            }
        });

        if (resposta.ok) {
            alert("Orçamento enviado com sucesso! Em breve entraremos em contato.");
            form.reset();      // Limpa os campos preenchidos
            esconderForm();    // Fecha o formulário automaticamente
        } else {
            alert("Ops! Houve um erro ao enviar. Tente novamente.");
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão. Verifique sua internet.");
    } finally {
        
        botaoEnviar.innerText = "Pedir Orçamento";
        botaoEnviar.disabled = false;
    }
});
















