
// ================= CART SYSTEM =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
document.querySelectorAll(".product-card button").forEach((btn) => {
    btn.addEventListener("click", () => {

        let card = btn.parentElement;

        let name = card.querySelector("h3").innerText;
        let price = card.querySelector("p").innerText.replace("Rs. ", "");
        let img = card.querySelector("img").src;

        let product = {
            name: name,
            price: parseInt(price),
            img: img,
            qty: 1
        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added to Cart 🛒");
    });
});


// ================= SLIDER =================
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {

    if (slides.length === 0) return; // safety check

    slides.forEach(slide => slide.classList.remove("active"));

    slides[index].classList.add("active");

    index++;

    if (index === slides.length) {
        index = 0;
    }
}

setInterval(showSlide, 3000);