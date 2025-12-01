const buttons = document.querySelectorAll("nav button");
const sections = document.querySelectorAll(".section");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.section;

    // Quitar estado "active" de todo
    buttons.forEach(btn => btn.classList.remove("active"));
    sections.forEach(sec => sec.classList.remove("active"));

    // Activar botón y sección correspondiente
    button.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});
