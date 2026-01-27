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




const testimonials = [
  {
    name: "Meena K",
    rating: "★★★★★",
    title: "Excellent craftsmanship",
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel, aperiam possimus et voluptatem sit recusandae quam mollitia autem. Laboriosam dolor saepe cum quis nulla commodi assumenda in! Cupiditate vel, tempore eos illum excepturi voluptate. Ab odio debitis repellendus error voluptatem fugit mollitia ad, quam similique, vitae eius quod dolor nesciunt?",
    userImg: "images/Ellipse 79.png",
    productImg: "images/p1.jpg"
  },
  {
    name: "Rahul S",
    rating: "★★★★★",
    title: "Premium quality",
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel, aperiam possimus et voluptatem sit recusandae quam mollitia autem. Laboriosam dolor saepe cum quis nulla commodi assumenda in! Cupiditate vel, tempore eos illum excepturi voluptate. Ab odio debitis repellendus error voluptatem fugit mollitia ad, quam similique, vitae eius quod dolor nesciunt?",
    userImg: "images/Ellipse 79.png",
    productImg: "images/p1.jpg"
  },
  {
    name: "Anita R",
    rating: "★★★★★",
    title: "Worth every rupee",
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel, aperiam possimus et voluptatem sit recusandae quam mollitia autem. Laboriosam dolor saepe cum quis nulla commodi assumenda in! Cupiditate vel, tempore eos illum excepturi voluptate. Ab odio debitis repellendus error voluptatem fugit mollitia ad, quam similique, vitae eius quod dolor nesciunt?",
    userImg: "images/Ellipse 79.png",
    productImg: "images/p1.jpg"
  },
  {
    name: "Vikram P",
    rating: "★★★★★",
    title: "Highly recommended",
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel, aperiam possimus et voluptatem sit recusandae quam mollitia autem. Laboriosam dolor saepe cum quis nulla commodi assumenda in! Cupiditate vel, tempore eos illum excepturi voluptate. Ab odio debitis repellendus error voluptatem fugit mollitia ad, quam similique, vitae eius quod dolor nesciunt?",
    userImg: "images/Ellipse 79.png",
    productImg: "images/p1.jpg"
  }
];

const card = document.querySelector(".testimonial-card");
const dottsContainer = document.getElementById("dotts");

const userImg = document.getElementById("userImg");
const productImg = document.getElementById("productImg");
const userName = document.getElementById("userName");
const rating = document.getElementById("rating");
const title = document.getElementById("title");
const description = document.getElementById("description");

let currentIndex = 0;
let startX = 0;


testimonials.forEach((_, i) => {
  const dott = document.createElement("span");
  dott.className = "dott" + (i === 0 ? " active" : "");
  dott.addEventListener("click", () => changeSlide(i));
  dottsContainer.appendChild(dott);
});

const dotts = document.querySelectorAll(".dott");


function renderData(index) {
  const t = testimonials[index];
  userImg.src = t.userImg;
  productImg.src = t.productImg;
  userName.textContent = t.name;
  rating.textContent = t.rating;
  title.textContent = t.title;
  description.textContent = t.description;
}


function changeSlide(newIndex) {
  if (newIndex === currentIndex) return;

  const direction = newIndex > currentIndex ? "slide-left" : "slide-right";

  card.classList.remove("active");
  card.classList.add(direction);

  setTimeout(() => {
    renderData(newIndex);
    card.classList.remove("slide-left", "slide-right");
    card.classList.add("active");

    dotts[currentIndex].classList.remove("active");
    dotts[newIndex].classList.add("active");

    currentIndex = newIndex;
  }, 300);
}


document.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
  const diff = startX - e.changedTouches[0].clientX;

  if (diff > 50 && currentIndex < testimonials.length - 1) {
    changeSlide(currentIndex + 1);
  } else if (diff < -50 && currentIndex > 0) {
    changeSlide(currentIndex - 1);
  }
});




renderData(0);
const faqs = [
  {
    question: "The Indus Valley Cookware – The Best Cooking Utensils For Health",
    answer: "Indus Valley cookware is made using traditional and toxin-free materials that preserve nutrients and enhance taste."
  },
  {
    question: "Wondering Which Cooking Utensil Material Is Best For Health?",
    answer: "Cast iron, stainless steel, and clay cookware are considered safest for daily cooking."
  },
  {
    question: "Which is The Best Cookware for Health!",
    answer: "Cast iron cookware is widely recommended due to its durability and natural iron infusion."
  },
  {
    question: "9 Types of Cast Iron Utensils",
    answer: "Skillet, kadai, tawa, grill pan, dosa tawa, saucepan, dutch oven, wok, and roaster."
  },
  {
    question: "Iron Cookware",
    answer: "Iron cookware improves hemoglobin levels and ensures even heat distribution."
  },
  {
    question: "Stainless Steel Cookware",
    answer: "High-quality stainless steel is non-reactive and perfect for everyday use."
  },
  {
    question: "Premium Stainless Steel Pressure Cooker",
    answer: "Designed for safety, faster cooking, and long-lasting performance."
  }
];

const faqContainer = document.getElementById("faqContainer");

faqs.forEach((item, index) => {
  const faq = document.createElement("div");
  faq.className = "faq-item";

  faq.innerHTML = `
    <div class="faq-question">
      <p>${item.question}</p>
      <div class="faq-toggle"><img src="images/Group 104.png"/></div>
    </div>
    <div class="faq-answer">
      ${item.answer}
    </div>
  `;

  faq.querySelector(".faq-toggle").addEventListener("click", () => {
    document.querySelectorAll(".faq-item").forEach(el => {
      if (el !== faq) el.classList.remove("active");
    });
    faq.classList.toggle("active");
  });

  faqContainer.appendChild(faq);
});

const date =new Date()
const year=date.getFullYear()

const footer=document.querySelector(".footer")

footer.innerHTML=`<p>Copyright © ${year} Good Roots Kitchenware Private Limited | All Rights Reserved</p>`
