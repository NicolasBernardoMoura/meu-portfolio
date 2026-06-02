const form = document.getElementById("form-contato");

const btnMensagem = document.getElementById("botao");
const iptName = document.getElementById("nome");
const iptEmail = document.getElementById("email");
const iptAssunto = document.getElementById("assunto");
const iptMensagem = document.getElementById("mensagem");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  alert(
    `Nome: ${iptName.value}\n Email:${iptEmail.value}\n Em breve entraremos em contato`,
  );
});
