export function normalizeQuery(text) {
  return text.trim().toLowerCase();
}

export function filterProducts(products, text) {
  const query = normalizeQuery(text);

  if (query === "") {
    return products.slice();
  }

  return products.filter((product) =>
    normalizeQuery(product.name).includes(query),
  );
}
