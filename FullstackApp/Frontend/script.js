const API_URL = "https://localhost:7290/api/movies";

// 1. Gets movies from the API when the page loads
document.addEventListener("DOMContentLoaded", getMovies);

async function getMovies() {
    try {
        const response = await fetch(API_URL);
        const movies = await response.json();
        displayMovies(movies);
    } catch (error) {
        console.error("Kunde inte hämta filmer:", error);
        document.getElementById("movie-list").innerHTML = "<p>Kunde inte ladda filmer. Är API:et igång?</p>";
    }
}

// 2. Render movies in the DOM
function displayMovies(movies) {
    const list = document.getElementById("movie-list");
    list.innerHTML = ""; // Clear existing content

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
            <h3>${movie.title}</h3>
            <p><strong>Regissör:</strong> ${movie.director}</p>
            <p><strong>År:</strong> ${movie.releaseYear} | <strong>Genre:</strong> ${movie.genre}</p>
            <button class="delete-btn" onclick="deleteMovie(${movie.id})">Radera</button>
        `;
        list.appendChild(card);
    });
}

// 3. Add a new movie (POST)
document.getElementById("movie-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const newMovie = {
        title: document.getElementById("title").value,
        director: document.getElementById("director").value,
        releaseYear: parseInt(document.getElementById("year").value),
        genre: document.getElementById("genre").value,
        isWatched: false
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newMovie)
        });

        if (response.ok) {
            getMovies(); // Updates list
            e.target.reset(); // empty form after submission
        }
    } catch (error) {
        alert("Något gick fel vid sparning!");
    }
});

// 4. Delete a movie (DELETE)
async function deleteMovie(id) {
    if (!confirm("Vill du verkligen radera filmen?")) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        getMovies(); // updates list after deletion
    } catch (error) {
        console.error("Fel vid radering:", error);
    }
}