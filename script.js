 const categoryLinks = document.querySelectorAll('.category a');

  categoryLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault(); 

      categoryLinks.forEach(item => item.classList.remove('active'));
      this.classList.add('active');
    });
  });
 
 
 
 const imagesCount = 3; 
const slider = document.getElementById("slider");
const container = document.getElementById("image-container");
const dotsContainer = document.getElementById("dots");

let current = 0;
let intervalId;


for (let i = 0; i < imagesCount; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".dot");

function updateDots() {
  dots.forEach(dot => dot.classList.remove("active"));
  dots[current]?.classList.add("active");
}

function slide() {
  const width = container.clientWidth;
  current++;

  slider.style.transition = "transform 0.5s ease-in-out";
  slider.style.transform = `translateX(-${width * current}px)`;

  if (current === imagesCount) {
    setTimeout(() => {
      slider.style.transition = "none";
      slider.style.transform = "translateX(0)";
      current = 0;
      updateDots();
    }, 500);
  } else {
    updateDots();
  }
}

function startSlider() {
  intervalId = setInterval(slide, 5000);
}

startSlider();


const products = [
  { name: "Cooker", price: 899, image: "images/card1.png" },
  { name: "pan", price: 1499, image: "images/card2.jpg" },
  { name: "Dosa Tawa", price: 1999, image: "images/card3.png" },
  { name: "Cookware Set", price: 2500, image: "images/card4.jpg" },
  { name: "Cooker", price: 899, image: "images/card1.png" },
  { name: "pan", price: 3500, image: "images/card2.jpg" },
  { name: "Dosa Tawa", price: 1200, image: "images/card3.png" },
  { name: "Cookware Set", price: 1800, image: "images/card4.jpg" }

];

const Box = document.getElementById("products-container");


function renderProducts(list) {
  Box.innerHTML = ""; 
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-cardd";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
    `;
    Box.appendChild(card);
  });
}


function filterProducts(maxPrice,btn) {
   document.querySelectorAll('.filter-buttons button').forEach(b => b.classList.remove('active'));
  
  
  btn.classList.add('active');
  if (!maxPrice) {
    renderProducts(products); 
  } else {
    const filtered = products.filter(p => p.price <= maxPrice);
    renderProducts(filtered);
  }
}


renderProducts(products);

