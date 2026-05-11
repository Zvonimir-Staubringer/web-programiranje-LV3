document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    updateCartCount();
}
);

function renderCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const tbody = document.getElementById("cartBody");
    tbody.innerHTML = "";

    cart.forEach((movie, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${movie.Naslov}</td>
            <td><button onclick="removeFromCart(${index})">Remove</button></td>
        `;
        tbody.appendChild(row);
    });
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

document.getElementById("confirm").addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    showNotification(`Uspješno ste dodali ${cart.length} filma u svoju košaricu za vikend maraton!`);

    localStorage.removeItem("cart");
    renderCart();
});

function showNotification(message) {
    const notif = document.getElementById("notification");
    notif.textContent = message;
    notif.classList.add("show");

    setTimeout(() => {
        notif.classList.remove("show");
    }, 2500);
}