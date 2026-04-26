document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const sucesso = document.getElementById("sucesso");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const apelido = document.getElementById("apelido").value.trim();
      const data = document.getElementById("data").value.trim();
      const email = document.getElementById("email").value.trim();
      const telefone = document.getElementById("telefone").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const telefoneValido = /^[0-9+\s()-]{9,15}$/;

      if (
        nome === "" ||
        apelido === "" ||
        data === "" ||
        email === "" ||
        telefone === "" ||
        mensagem === ""
      ) {
        alert("Por favor, preencha todos os campos.");
        sucesso.classList.add("d-none");
        return;
      }

      if (!emailValido.test(email)) {
        alert("Por favor, introduza um email válido.");
        sucesso.classList.add("d-none");
        return;
      }

      if (!telefoneValido.test(telefone)) {
        alert("Por favor, introduza um número de telefone válido.");
        sucesso.classList.add("d-none");
        return;
      }

      sucesso.classList.remove("d-none");
      form.reset();
    });
  }
});