let movies = [];

Papa.parse("/movies.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function(results) {
        movies = results.data.map(m => ({
            ...m,
            Ocjena: parseFloat(m.Ocjena)
        }));

        createGenreChart();
        createAverageRatingChart();
    }
});

function createGenreChart() {
    const genreCount = {};

    movies.forEach(m => {
        m.Zanr.split(",").forEach(g => {
            g = g.trim();
            genreCount[g] = (genreCount[g] || 0) + 1;
        });
    });

    new Chart(document.getElementById("genreChart"), {
        type: "doughnut",
        data: {
            labels: Object.keys(genreCount),
            datasets: [{
                data: Object.values(genreCount)
            }]
        },
        options: {
            plugins: {
                legend: { display: true }
            }
        }
    });
}

function createAverageRatingChart() {
    const genreRatings = {};
    const genreCounts = {};

    movies.forEach(m => {
        m.Zanr.split(",").forEach(g => {
            g = g.trim();

            genreRatings[g] = (genreRatings[g] || 0) + m.Ocjena;
            genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
    });

    const genres = Object.keys(genreRatings);
    const averages = genres.map(g =>
        (genreRatings[g] / genreCounts[g]).toFixed(2)
    );

    new Chart(document.getElementById("ratingChart"), {
        type: "bar",
        data: {
            labels: genres,
            datasets: [{
                label: "Average Rating",
                data: averages
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}