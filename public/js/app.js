let movies = [];
let filteredMovies = [];

document.addEventListener("DOMContentLoaded", () => {
    loadCSV();
    document.getElementById("applyFilters").addEventListener("click", applyFilters);
    document.getElementById("sortBy").addEventListener("change", sortMovies);
    updateCartCount();
});

function loadCSV() {
    Papa.parse("/movies.csv", {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: function(results) {

            // Parsiranje tipova odmah
            movies = results.data.map(m => ({
                ...m,
                Godina: parseInt(m.Godina),
                Ocjena: parseFloat(m.Ocjena),
                Zanr: m.Zanr,
                Zemlja_porijekla: m.Zemlja_porijekla
            }));

            filteredMovies = [...movies];

            populateGenreFilter();
            renderTable(filteredMovies);
        }
    });
}

function populateGenreFilter() {
    const genreSet = new Set();

    movies.forEach(m => {
        m.Zanr.split(",").forEach(g => {
            genreSet.add(g.trim());
        });
    });

    const genreSelect = document.getElementById("genreFilter");
    genreSelect.innerHTML = `<option value="">All Genres</option>`;

    [...genreSet].sort().forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;
        genreSelect.appendChild(option);
    });
}

function renderTable(data) {
    updateCartCount();
    const tbody = document.getElementById("movieTableBody");
    tbody.innerHTML = "";

    data.forEach((movie, index) => {

        const disabled = isInCart(movie.Naslov) ? "disabled" : "";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${movie.Naslov}</td>
            <td>${movie.Godina}</td>
            <td>${movie.Zanr}</td>
            <td>${movie.Trajanje_min}</td>
            <td>${movie.Zemlja_porijekla}</td>
            <td>${movie.Ocjena}</td>
            <td>
                <button class="add-btn" ${disabled}
                    onclick='addToCart(${JSON.stringify(movie)})'>
                    ${disabled ? "Added" : "Add"}
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function applyFilters() {
    const genre = document.getElementById("genreFilter").value;
    const yearFrom = parseInt(document.getElementById("yearFrom").value) || 0;
    const yearTo = parseInt(document.getElementById("yearTo").value) || 9999;
    const country = document.getElementById("countryFilter").value.toLowerCase();

    const ratingFrom = parseFloat(document.getElementById("ratingFrom").value) || 0;
    const ratingTo = parseFloat(document.getElementById("ratingTo").value) || 10;

    filteredMovies = movies.filter(m => {
        const genres = m.Zanr.split(",").map(g => g.trim());

        return (
            (genre === "" || genres.includes(genre)) &&
            m.Godina >= yearFrom &&
            m.Godina <= yearTo &&
            m.Ocjena >= ratingFrom &&
            m.Ocjena <= ratingTo &&
            m.Zemlja_porijekla.toLowerCase().includes(country)
        );
    });

    sortCurrentMovies();
    renderTable(filteredMovies);
}

function addToCart(movie) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!isInCart(movie.Naslov)) {
        cart.push(movie);
        localStorage.setItem("cart", JSON.stringify(cart));
        showNotification(`"${movie.Naslov}" added to cart`);
        renderTable(filteredMovies); // refresh da se gumb disable-a
    }
    updateCartCount();
}

function showNotification(message) {
    const notif = document.getElementById("notification");
    notif.textContent = message;
    notif.classList.add("show");

    setTimeout(() => {
        notif.classList.remove("show");
    }, 2500);
}

function isInCart(title) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    return cart.some(m => m.Naslov === title);
}

function sortMovies() {
    sortCurrentMovies();
    renderTable(filteredMovies);
}

function sortCurrentMovies() {
    const sortBy = document.getElementById("sortBy").value;

    if (sortBy === "year") {
        filteredMovies.sort((a, b) => a.Godina - b.Godina);
    } 
    else if (sortBy === "rating") {
        filteredMovies.sort((a, b) => b.Ocjena - a.Ocjena);
    }
}

function formatCountry(country) {
    return country.split(",").join(", ");
}