import { filterProducts } from "./search.js";

const productList = document.querySelector("#products");
const message = createMessageElement();
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");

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
    renderProducts(originalProducts);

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

    card.append(image, name, price, button);
    productList.append(card);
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
