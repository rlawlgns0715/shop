const productList = document.querySelector("#product-list");

fetch("./products.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("상품 정보를 불러오지 못했습니다.");
    }

    return response.json();
  })
  .then((products) => {
    products.forEach((product) => {
      const card = document.createElement("article");
      const image = document.createElement("img");
      const name = document.createElement("h2");
      const price = document.createElement("p");

      card.className = "product-card";
      image.src = product.image;
      image.alt = product.name;
      name.textContent = product.name;
      price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

      card.append(image, name, price);
      productList.append(card);
    });
  })
  .catch((error) => {
    console.error(error);
    productList.textContent = "상품을 불러올 수 없습니다.";
  });
