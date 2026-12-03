// ====== CONFIGURACIÓN: el número aquí y se actualiza en toda la página ======
// Formato: código de país + número, sin + ni espacios.
const WHATSAPP = "50379636160";
// Número para el botón "Llamar ahora" (ahora es el mismo; cámbialo si usas otro)
const TELEFONO = "50379636160";
// ====================================================================================

document.documentElement.classList.add("js");

// Links de WhatsApp con mensaje prellenado (data-wa="mensaje")
document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

// Botón de llamar
document.querySelectorAll("[data-tel]").forEach(a => a.href = `tel:+${TELEFONO}`);

// Menú en celular
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
if (btn && menu) {
  btn.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    btn.setAttribute("aria-expanded", abierto);
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      menu.classList.remove("abierto");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

// Tablero de traslados (solo en la página principal): las filas aparecen una vez
const board = document.querySelector(".board");
if (board) {
  new IntersectionObserver((entradas, obs) => {
    if (entradas[0].isIntersecting) {
      board.classList.add("visto");
      obs.disconnect();
    }
  }, { threshold: 0.25 }).observe(board);
}