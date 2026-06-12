const filters = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".menu-card");
const order = [];

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && !card.dataset.category.includes(filter));
    });
  });
});

document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const originalLabel = button.textContent;
    const existing = order.find((item) => item.name === button.dataset.item);
    if (existing) {
      existing.quantity += 1;
    } else {
      order.push({ name: button.dataset.item, price: Number(button.dataset.price), quantity: 1 });
    }
    button.classList.add("added");
    button.textContent = "追加しました";
    setTimeout(() => {
      button.classList.remove("added");
      button.textContent = originalLabel;
    }, 900);
    updateOrder();
  });
});

function updateOrder() {
  const count = order.reduce((sum, item) => sum + item.quantity, 0);
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector("#order-count").textContent = count;
  document.querySelector("#order-total").textContent = `${total.toLocaleString()}円`;
  document.querySelector("#modal-total").textContent = `${total.toLocaleString()}円`;
  document.querySelector(".order-bar").classList.toggle("show", count > 0);
  document.querySelector("#order-list").innerHTML = order.map((item, index) =>
    `<div class="order-row"><span>${item.name}<br><small>${item.price}円 × ${item.quantity}</small></span><button data-remove="${index}">削除</button></div>`
  ).join("");
  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      order.splice(Number(button.dataset.remove), 1);
      updateOrder();
    });
  });
}

const modal = document.querySelector("#order-modal");
document.querySelector("#order-open").addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});
document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-header nav");
navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("open")));
