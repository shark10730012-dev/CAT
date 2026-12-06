const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll(".filter");
const catCards = document.querySelectorAll(".cat-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    catCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.type !== filter);
    });
  });
});

document.querySelectorAll(".heart").forEach((button) => {
  button.addEventListener("click", () => {
    const isActive = button.classList.toggle("active");
    button.setAttribute("aria-pressed", String(isActive));
    button.textContent = isActive ? "♥" : "♡";
  });
});

const dialog = document.querySelector("#cat-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCopy = document.querySelector("#dialog-copy");

document.querySelectorAll(".cat-more").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.cat;
    dialogTitle.textContent = `認識 ${name}`;
    dialogCopy.textContent = `${name} 正在咖啡廳等你來認識牠，歡迎預約到館相見！`;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#dialog-visit").addEventListener("click", () => dialog.close());

const toast = document.querySelector("#toast");
const visitForm = document.querySelector("#visit-form");

visitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(visitForm);
  const name = formData.get("name");
  const date = formData.get("date");
  toast.textContent = `${name}，我們已收到你 ${date} 的來訪預約！`;
  toast.classList.add("show");
  visitForm.reset();

  window.setTimeout(() => toast.classList.remove("show"), 3600);
});
