
const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");


formulario.addEventListener("submit", function(event) {
    
    event.preventDefault();


    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);

    if (idade < 18) {
        mensagem.textContent = "As seletivas são destinadas a maiores de 18 anos.";
        mensagem.style.color = "#ff6b6b";
    } else {
        mensagem.textContent = "Obrigado, " + nome + "! Seu interesse foi registrado nesta demonstração.";
        mensagem.style.color = "#70d68a";

        formulario.reset();
    }
});
