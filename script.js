const form = document.getElementById("leadForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !phone) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  const whatsappNumber = "5583999999999";

  const message = `Olá, tenho interesse no curso Marketing Digital do Zero ao Profissional.%0A%0AMeu nome é ${name}.%0AMeu e-mail é ${email}.%0AMeu WhatsApp é ${phone}.`;

  const url = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(url, "_blank");
});
