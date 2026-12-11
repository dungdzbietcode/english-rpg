const menuButton = document.querySelector("#menuButton");
const sidebar = document.querySelector("#sidebar");
const toast = document.querySelector("#toast");

menuButton?.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item[data-view]").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    sidebar.classList.remove("open");
  });
});

document.querySelector("#continueButton")?.addEventListener("click", () => {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});
