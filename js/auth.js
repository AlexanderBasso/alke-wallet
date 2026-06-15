// Esperar a que el documento HTML esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector("form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      // Detenemos el envío automático para hacer la validación manual
      event.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      // Validaciones básicas de seguridad
      if (email === "" || password === "") {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
      }

      if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;
      }

      // Simulación de credenciales correctas (puedes cambiarlas si gustas)
      if (email === "user@alkewallet.com" && password === "123456") {
        alert("¡Inicio de sesión exitoso! Bienvenido a Alke Wallet.");
        // Redirecciona manualmente al menú principal si los datos son correctos
        window.location.href = "menu.html";
      } else {
        alert(
          "Credenciales incorrectas. Intenta con user@alkewallet.com y 123456",
        );
      }
    });
  }
});
