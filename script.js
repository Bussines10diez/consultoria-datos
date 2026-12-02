document.getElementById("calcular").addEventListener("click", () => {
  const horas = Number(document.getElementById("horas").value);
  const tarifa = Number(document.getElementById("tarifa").value);
  const costoAnual = horas * tarifa * 52;

  document.getElementById("resultado-roi").textContent = 
    `Automatizar estos reportes ahorraría aproximadamente $${costoAnual.toLocaleString()} USD al año.`;
});

document.getElementById("form-contacto").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const confirmacion = document.getElementById("confirmacion");
  const datos = new FormData(form);

  confirmacion.textContent = "Enviando solicitud...";

  try {
    const respuesta = await fetch("https://web3forms.com", {
      method: "POST",
      body: datos
    });
    const resultado = await respuesta.json();

    if (resultado.success) {
      confirmacion.textContent = "¡Solicitud enviada con éxito! Te contactaremos muy pronto.";
      form.reset();
    } else {
      confirmacion.textContent = "Hubo un problema al enviar. Intenta nuevamente.";
    }
  } catch (error) {
    confirmacion.textContent = "Error de conexión. Revisa tu internet e intenta de nuevo.";
  }
});

