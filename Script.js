
function orderFlower(flowerName) {
    alert("Thank you for choosing " + flowerName + "! 🌸");
}

function filterFlowers(category) {
    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        if (category === "all" ||
            card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name: name, price: price});
    total += price;

    document.getElementById("cart-count").textContent = cart.length;
    document.getElementById("cart-total").textContent = total;

    document.getElementById("cart-items").innerHTML =
        cart.map(item => item.name + " - ₹" + item.price).join("<br>");

    alert(name + " added to cart!");
}
