const burger = document.querySelector(".mobile-menu-toggle");
const nav = document.querySelector(".nav-links");

// открытие/закрытие меню
burger.addEventListener("click", () => {
  nav.classList.toggle("active");
  burger.classList.toggle("open");
});

// закрывать меню по клику на ссылку (на мобилке удобно)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    burger.classList.remove("open");
  });
});

// поддержка клавиши Enter (для доступности)
burger.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    nav.classList.toggle("active");
    burger.classList.toggle("open");
  }
});