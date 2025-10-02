// Product listing with filter, sort, reset, search
const products = [
  { name: "Smartphone", price: 19999, rating: 4.5, category: "electronics", image: "images/mobile.jpg" },
  { name: "Laptop", price: 59999, rating: 4.8, category: "electronics", image: "images/laptop.jpg" },
  { name: "Shoes", price: 600, rating: 4.0, category: "fashion", image: "images/shoes.jpg" },
  { name: "Shirt", price: 700, rating: 3.9, category: "fashion", image: "images/shirt.jpg" },
  { name: "Novel", price: 350, rating: 4.7, category: "books", image: "images/book.jpg" },
  { name: "Headphones", price: 1299, rating: 4.3, category: "electronics", image: "images/headphones.jpg" },
  { name: "Watch", price: 250, rating: 4.2, category: "electronics", image: "images/watch.jpg" },
  { name: "Camera", price: 50000, rating: 4.6, category: "electronics", image: "images/camera.jpg" },
  { name: "Bag", price: 800, rating: 4.1, category: "fashion", image: "images/bag.jpg" },
  { name: "Tablet", price: 25999, rating: 4.4, category: "electronics", image: "images/tablet.jpg" }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortOptions = document.getElementById("sortOptions");
const applyFilters = document.getElementById("applyFilters");
const resetFilters = document.getElementById("resetFilters");
const searchBar = document.getElementById("searchBar");

function renderProducts(arr) {
  productList.innerHTML = "";
  if (arr.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }
  arr.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: ₹${p.price}</p>
      <p>Rating: ⭐${p.rating}</p>
      <p>Category: ${p.category}</p>
    `;
    productList.appendChild(div);
  });
}

function filterSortSearch() {
  let filtered = [...products];
  const searchTerm = searchBar.value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
  }
  const cat = categoryFilter.value;
  if (cat !== "all") {
    filtered = filtered.filter(p => p.category === cat);
  }
  const maxP = parseFloat(priceFilter.value);
  if (!isNaN(maxP)) {
    filtered = filtered.filter(p => p.price <= maxP);
  }
  const sortBy = sortOptions.value;
  if (sortBy === "lowToHigh") {
    filtered.sort((a,b) => a.price - b.price);
  } else if (sortBy === "highToLow") {
    filtered.sort((a,b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filtered.sort((a,b) => b.rating - a.rating);
  }
  renderProducts(filtered);
}

applyFilters.addEventListener("click", filterSortSearch);
searchBar.addEventListener("input", filterSortSearch);
resetFilters.addEventListener("click", () => {
  categoryFilter.value = "all";
  priceFilter.value = "";
  sortOptions.value = "default";
  searchBar.value = "";
  renderProducts(products);
});

// initial
renderProducts(products);
