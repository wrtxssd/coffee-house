
const products = [
  { id: 1, name: "Капучино", price: 220 },
  { id: 2, name: "Латте", price: 250 },
  { id: 3, name: "Американо", price: 180 },
  { id: 4, name: "Мокачино", price: 290 },
  { id: 5, name: "Флэт уайт", price: 270 },
  { id: 6, name: "Айс-кофе", price: 260 }
];

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const orderOverlay = document.getElementById("orderOverlay");
const closeOrder = document.getElementById("closeOrder");
const orderForm = document.getElementById("orderForm");
const formTotal = document.getElementById("formTotal");

// Подсчёт количества товаров
function getCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Подсчёт стоимости
function getTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
}

// Добавление товара
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const id = Number(button.dataset.id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ id, quantity: 1 });
    }

    renderCart();

    button.textContent = "Добавлено ✓";

    setTimeout(() => {
      button.textContent = "В корзину +";
    }, 900);
  });
});

// Открытие корзины
cartButton.addEventListener("click", () => {
  cartOverlay.classList.add("active");
});

// Закрытие корзины
closeCart.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});

// Закрытие по фону
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});

// Изменение количества
function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

// Обновление корзины
function renderCart() {
  cartCount.textContent = getCount();
  cartTotal.textContent = getTotal() + " ₽";

  if (cart.length === 0) {
    cartItems.textContent = "Корзина пока пустая.";
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <p>${product.price} ₽ за шт.</p>
        </div>

        <div class="quantity">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join("");
}

// Открытие оформления заказа
checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Сначала добавь кофе в корзину!");
    return;
  }

  formTotal.textContent = getTotal() + " ₽";

  cartOverlay.classList.remove("active");
  orderOverlay.classList.add("active");
});

// Закрытие формы
closeOrder.addEventListener("click", () => {
  orderOverlay.classList.remove("active");
});

// Закрытие формы по фону
orderOverlay.addEventListener("click", event => {
  if (event.target === orderOverlay) {
    orderOverlay.classList.remove("active");
  }
});

// Оформление демонстрационного заказа
orderForm.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Твоя корзина пуста!");
    orderOverlay.classList.remove("active");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const delivery = document.getElementById("deliveryType").value;
  const comment = document.getElementById("customerComment").value.trim();

  if (!name || !phone) {
    alert("Заполни обязательные поля!");
    return;
  }

  const total = getTotal();

  const orderDetails = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return `${product.name} × ${item.quantity}`;
  }).join("\n");

  alert(
    "Спасибо за заказ, " + name + "! ☕\n\n" +
    "Твой заказ:\n" + orderDetails + "\n\n" +
    "Итого: " + total + " ₽\n" +
    "Получение: " + delivery + "\n\n" +
    "Комментарий: " + (comment || "Нет") +
    "\n\nЭто демонстрационный заказ. " +
    "Данные никуда не отправлены."
  );

  cart = [];
  renderCart();
  orderForm.reset();
  orderOverlay.classList.remove("active");
});

// Закрытие окон клавишей Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    cartOverlay.classList.remove("active");
    orderOverlay.classList.remove("active");
  }
});

renderCart();

console.log("COFFEE HOUSE успешно запущен!");
