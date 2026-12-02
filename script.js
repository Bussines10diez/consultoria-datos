const btnTema = document.getElementById("toggle-tema");
const html = document.documentElement;

btnTema.addEventListener("click", () => {
  const temaActual = html.getAttribute("data-theme");
  if (temaActual === "dark") {
    html.setAttribute("data-theme", "light");
    btnTema.textContent = "🌙 Modo Oscuro";
  } else {
    html.setAttribute("data-theme", "dark");
    btnTema.textContent = "☀️ Modo Claro";
  }
});

document.getElementById("calcular").addEventListener("click", () => {
  const horas = Number(document.getElementById("horas").value);
  const tarifa = Number(document.getElementById("tarifa").value);
  const ahorroAnual = horas * tarifa * 52;

  document.getElementById("resultado-roi").innerHTML = 
    `Automatizar estos reportes ahorraría aproximadamente <strong>$${ahorroAnual.toLocaleString()} USD</strong> al año.`;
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
