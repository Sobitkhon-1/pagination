import "./style.css";
const products = [
  "🍎 Apple", "🍌 Banana", "🍊 Orange",
  "🍇 Grapes", "🍉 Watermelon", "🥭 Mango",
  "🍓 Strawberry", "🍍 Pineapple", "🍒 Cherry",
  "🥝 Kiwi"
];

const productsPerPage = [3, 3, 4]; // Page1=3, Page2=3, Page3=4

// URLdan page raqamini olish
function getCurrentPage() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("page")) || 1;
}

// URLni yangilash
function setPage(page) {
  const params = new URLSearchParams(window.location.search);
  params.set("page", page);
  window.history.pushState({}, "", `?${params.toString()}`);
  render();
}

function render() {
  const currentPage = getCurrentPage();
  const productsDiv = document.getElementById("products");
  const pageNumbersDiv = document.getElementById("pageNumbers");

  productsDiv.innerHTML = "";
  pageNumbersDiv.innerHTML = "";

  // Hamma page productlarini hisoblash
  let start = 0;
  for (let i = 1; i < currentPage; i++) {
    start += productsPerPage[i - 1];
  }
  let end = start + productsPerPage[currentPage - 1];
  const currentProducts = products.slice(start, end);

  // Productlarni chiqarish
  currentProducts.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = p;
    productsDiv.appendChild(card);
  });

  // Pagination tugmalari
  productsPerPage.forEach((_, i) => {
    const pageBtn = document.createElement("button");
    pageBtn.textContent = i + 1;
    if (i + 1 === currentPage) pageBtn.classList.add("active");
    pageBtn.onclick = () => setPage(i + 1);
    pageNumbersDiv.appendChild(pageBtn);
  });

  // Next / Prev boshqarish
  document.getElementById("prev").disabled = currentPage === 1;
  document.getElementById("next").disabled = currentPage === productsPerPage.length;

  document.getElementById("prev").onclick = () => setPage(currentPage - 1);
  document.getElementById("next").onclick = () => setPage(currentPage + 1);
}

// Sahifa yuklanganda render
render();
