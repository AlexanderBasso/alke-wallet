// Aseguramos que jQuery y el DOM estén listos
$(document).ready(function () {
  // ==========================================
  // 1. GESTIÓN DE SALDO (LocalStorage)
  // ==========================================
  if (localStorage.getItem("saldo") === null) {
    localStorage.setItem("saldo", "450000"); // Saldo inicial base
  }

  // Mostrar saldo actualizado en el Menú Principal si existe el contenedor
  const saldoVisual = $(".display-4");
  if (saldoVisual.length > 0) {
    const saldoActual = parseInt(localStorage.getItem("saldo"));
    saldoVisual.text("$" + saldoActual.toLocaleString("es-CL"));

    // INTERACCIÓN JQUERY: Ocultar el panel de operaciones rápidas y mostrarlo con una animación suave
    $(".card.shadow-sm").hide().fadeIn(1000);
  }

  // ==========================================
  // 2. AUTOCOMPLETAR CONTACTOS (jQuery en sendmoney.html)
  // ==========================================
  const campoBuscar = $("#search-contact");
  if (campoBuscar.length > 0) {
    // Lista simulada de contactos de la billetera
    const listaContactos = [
      "Juan Pérez",
      "María López",
      "Carlos Muñoz",
      "Andrea Silva",
      "Pedro Fernández",
    ];

    // Crear dinámicamente un contenedor para las sugerencias debajo del input
    campoBuscar.after(
      '<div id="sugerencias-box" class="list-group position-absolute w-100 style="z-index: 1000;"></div>',
    );
    const sugerenciasBox = $("#sugerencias-box");

    // Evento cuando el usuario escribe en el buscador
    campoBuscar.on("input", function () {
      const textoUsuario = $(this).val().toLowerCase();
      sugerenciasBox.empty(); // Limpiar sugerencias anteriores

      if (textoUsuario.length > 0) {
        // Filtrar coincidencias
        const filtrados = listaContactos.filter((contacto) =>
          contacto.toLowerCase().includes(textoUsuario),
        );

        // Mostrar las sugerencias en pantalla usando clases de Bootstrap
        filtrados.forEach((contacto) => {
          sugerenciasBox.append(`
                        <button type="button" class="list-group-item list-group-item-action sug-item">${contacto}</button>
                    `);
        });
      }
    });

    // Evento cuando el usuario hace clic en una sugerencia de la lista
    $(document).on("click", ".sug-item", function () {
      campoBuscar.val($(this).text()); // Asignar el nombre al input
      sugerenciasBox.empty(); // Ocultar la lista
    });

    // Ocultar sugerencias si el usuario hace clic fuera del buscador
    $(document).on("click", function (e) {
      if (!$(e.target).closest("#search-contact, #sugerencias-box").length) {
        sugerenciasBox.empty();
      }
    });
  }

  // ==========================================
  // 3. EVENTO: REALIZAR DEPÓSITO (deposit.html)
  // ==========================================
  const depositForm = $("form[action='menu.html']");
  if (depositForm.length > 0 && $("#deposit-amount").length > 0) {
    depositForm.on("submit", function (event) {
      event.preventDefault();

      const montoDeposito = parseInt(
        $("#deposit-amount").value || $("#deposit-amount").val(),
      );

      if (montoDeposito <= 0 || isNaN(montoDeposito)) {
        alert("Por favor, ingresa un monto válido mayor a 0.");
        return;
      }

      let saldoActual = parseInt(localStorage.getItem("saldo"));
      saldoActual += montoDeposito;
      localStorage.setItem("saldo", saldoActual.toString());

      alert(
        `¡Depósito exitoso! Se han abonado $${montoDeposito.toLocaleString("es-CL")} a tu cuenta.`,
      );
      window.location.href = "menu.html";
    });
  }

  // ==========================================
  // 4. EVENTO: REALIZAR TRANSFERENCIA (sendmoney.html)
  // ==========================================
  const sendForm = $("form[action='transactions.html']");
  if (sendForm.length > 0 && $("#amount").length > 0) {
    sendForm.on("submit", function (event) {
      event.preventDefault();

      const montoTransferir = parseInt($("#amount").val());
      const contacto = $("#search-contact").val().trim();
      let saldoActual = parseInt(localStorage.getItem("saldo"));

      if (montoTransferir <= 0 || isNaN(montoTransferir)) {
        alert("Monto inválido.");
        return;
      }

      if (montoTransferir > saldoActual) {
        alert("Fondos insuficientes para realizar esta transacción.");
        return;
      }

      saldoActual -= montoTransferir;
      localStorage.setItem("saldo", saldoActual.toString());

      alert(
        `Transferencia realizada con éxito a ${contacto} por el monto de $${montoTransferir.toLocaleString("es-CL")}.`,
      );
      window.location.href = "menu.html";
    });
  }
});
