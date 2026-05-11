function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCartCount() {
    const el = document.getElementById("cartCount");
    if (el) el.textContent = getCart().length;
}

// automatski se poziva kad se stranica učita
document.addEventListener("DOMContentLoaded", updateCartCount);

// automatski se poziva kad se localStorage promijeni (druga stranica)
window.addEventListener("storage", updateCartCount);