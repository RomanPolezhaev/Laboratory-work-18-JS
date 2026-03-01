// Точка входа: ждем загрузки дерева тегов
document.addEventListener("DOMContentLoaded", () => {
  // Исходные данные (Логика)
  const product = {
    name: "Кроссовки Noname Air Max (White Edition)",
    price: 12990,
    currency: "₸.",
  };
  // Поиск элементов
  const titleNode = document.querySelector("#title");
  const priceNode = document.querySelector("#price");
  const buyBtn = document.querySelector("#buy-btn");
  // Если всё на месте — рисуем (UI)
  if (titleNode && priceNode) {
    renderProduct(product, titleNode, priceNode);
  }
  // Обработка событий
  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      alert(`Товар ${product.name} добавлен в корзину!`);
    });
  }
});
// Функция отрисовки: отвечает только за отображение данных в UI
function renderProduct(data, titleElement, priceElement) {
  titleElement.textContent = data.name;
  priceElement.textContent = `${data.price.toLocaleString()}
${data.currency}`;
}
