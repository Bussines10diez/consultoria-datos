document.getElementById("calcular").addEventListener("click", () => {
  const horas = Number(document.getElementById("horas").value);
  const tarifa = Number(document.getElementById("tarifa").value);
  const costoAnual = horas * tarifa * 52;

  document.getElementById("resultado-roi").textContent = 
    `Automatizar estos reportes ahorraría aproximadamente $${costoAnual.toLocaleString()} USD al año.`;
});

document.getElementById("form-contacto").addEventListener("submit", (e) => {
  e.preventDefault();
  const correo = document.getElementById("correo").value;
  document.getElementById("confirmacion").textContent = 
    `¡Gracias! Hemos enviado una propuesta de agenda a ${correo}.`;
  e.target.reset();
});
