/* JAVASCRIPT DO FORMULÁRIO DE CONTATO */
// Seleciona o formulário
const formulario = document.getElementById("form-contato");

// Verifica se o formulário existe
if(formulario){

    // Evento de envio
    formulario.addEventListener("submit", function(event){

        // Impede recarregar a página
        event.preventDefault();

        // Captura valores
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Área da mensagem
        const mensagemStatus = document.getElementById("mensagem-status");

/* CAMPOS VAZIOS */
        if(nome === "" || email === "" || mensagem === ""){
            mensagemStatus.textContent = "Preencha todos os campos.";
            mensagemStatus.style.color = "red";
            return;
        }

/* SUCESSO*/
        mensagemStatus.textContent = "Mensagem enviada com sucesso!";
        mensagemStatus.style.color = "green";
        // Limpa formulário
        formulario.reset();
    });

}

/* JAVASCRIPT PARA TROCA DE TEMAS DARK E LIGHT MODE */
// Botão
const botaoTema = document.getElementById("toggle-tema");

// Verifica tema salvo
const temaSalvo = localStorage.getItem("tema");

// Se existir tema dark salvo
if(temaSalvo === "dark"){
    document.body.classList.add("dark");

    // Troca ícone
    if(botaoTema){
        botaoTema.textContent = "☀️";
    }
}

// Clique do botão
if(botaoTema){
    botaoTema.addEventListener("click", () => {

        // Alterna classe
        document.body.classList.toggle("dark");

        // Verifica se está dark
        const temaEscuro = document.body.classList.contains("dark");

        // Salva no navegador
        if(temaEscuro){
            localStorage.setItem("tema", "dark");
            botaoTema.textContent = "☀️";

        }else{
            localStorage.setItem("tema", "light");
            botaoTema.textContent = "🌙";
        }
    });
}