import { filterProducts } from "./search.js";
import {
  addItem,
  removeItem,
  setQuantity,
  summarize,
} from "./cart.js";
import { loadCart, saveCart } from "./storage.js";

const productList = document.querySelector("#products");
const message = createMessageElement();
const count = document.querySelector("#count");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const cartList = document.querySelector("#cart");
const summary = document.querySelector("#summary");
const productsById = new Map();
const state = {
  cart: [],
};

renderCart();

fetch("./products.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(
        `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`,
      );
    }

    return response.json();
  })
  .then((products) => {
    if (!Array.isArray(products)) {
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      return;
    }

    const validProducts = products.filter(
      (product) =>
        product &&
        Number.isInteger(product.price) &&
        product.price >= 0,
    );

    if (validProducts.length === 0) {
      message.textContent = "등록된 상품이 없습니다.";
      return;
    }

    const originalProducts = validProducts;
    originalProducts.forEach((product) => {
      productsById.set(product.id, product);
    });
    const restoredCart = loadCart(localStorage, originalProducts);
    state.cart = restoredCart.cart;
    if (restoredCart.warning) {
      message.textContent = restoredCart.warning;
    }

    renderProducts(originalProducts);
    renderCart();

    searchInput.addEventListener("input", () => {
      const filteredProducts = filterProducts(
        originalProducts,
        searchInput.value,
      );

      renderProducts(filteredProducts);
      message.textContent =
        filteredProducts.length === 0
          ? "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요."
          : "";
    });

    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      message.textContent = "";
      renderProducts(originalProducts);
    });
  })
  .catch((error) => {
    console.error(error);
    message.textContent =
      error instanceof Error &&
      error.message.startsWith("상품 데이터를 불러오지 못했습니다.")
        ? error.message
        : "상품 데이터를 불러오지 못했습니다.";
  });

function renderProducts(products) {
  productList.replaceChildren();
  count.textContent = `상품 ${products.length}개`;

  products.forEach((product) => {
    const card = document.createElement("li");
    const image = document.createElement("img");
    const name = document.createElement("h2");
    const price = document.createElement("p");
    const button = document.createElement("button");
    const productName = String(product.name ?? "");

    card.className = "product-card";
    image.src = product.image;
    image.alt = productName;
    name.textContent = productName;
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;
    button.textContent = `${productName} 담기`;
    button.addEventListener("click", () => {
      update(() => addItem(state.cart, product.id));
    });

    card.append(image, name, price, button);
    productList.append(card);
  });
}

function update(change) {
  try {
    state.cart = change();
    saveCart(localStorage, state.cart);
    message.textContent = "";
    renderCart();
    return true;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);
    message.textContent = `${errorMessage} (1~99 사이의 정수만 입력할 수 있습니다)`;
    return false;
  }
}

function renderCart() {
  cartList.replaceChildren();
  const { subtotal, shipping, payable } = summarize(
    state.cart,
    [...productsById.values()],
  );

  if (state.cart.length === 0) {
    summary.textContent = "장바구니가 비어 있습니다.";
    return;
  }

  summary.textContent =
    `소계 ${subtotal.toLocaleString("ko-KR")}원 · ` +
    `배송비 ${shipping.toLocaleString("ko-KR")}원 · ` +
    `합계 ${payable.toLocaleString("ko-KR")}원`;

  state.cart.forEach((item) => {
    const product = productsById.get(item.productId);
    const row = document.createElement("li");
    const name = document.createElement("p");
    const price = document.createElement("p");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const removeButton = document.createElement("button");
    const productName = String(product?.name ?? "");
    const inputId = `quantity-${item.productId}`;

    name.textContent = productName;
    price.textContent = `${product?.price.toLocaleString("ko-KR")}원`;
    label.textContent = `${productName} 수량`;
    label.htmlFor = inputId;
    input.id = inputId;
    input.type = "number";
    input.min = "1";
    input.max = "99";
    input.step = "1";
    input.value = String(item.quantity);
    input.addEventListener("change", () => {
      const previousQuantity = item.quantity;
      const succeeded = update(() =>
        setQuantity(state.cart, item.productId, Number(input.value)),
      );
      if (!succeeded) {
        input.value = String(previousQuantity);
      }
    });
    removeButton.type = "button";
    removeButton.textContent = `${productName} 삭제`;
    removeButton.addEventListener("click", () => {
      update(() => removeItem(state.cart, item.productId));
    });

    row.append(name, price, label, input, removeButton);
    cartList.append(row);
  });
}

function createMessageElement() {
  const existingMessage = document.querySelector("#message");

  if (existingMessage) {
    return existingMessage;
  }

  const newMessage = document.createElement("p");
  newMessage.id = "message";
  newMessage.setAttribute("role", "status");

  const shop = document.querySelector(".shop");
  (shop ?? document.body).append(newMessage);

  return newMessage;
}
