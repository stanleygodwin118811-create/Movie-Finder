const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsContainer = document.getElementById("results");
const message = document.getElementById("message");

searchForm.addEventListener("submit", searchMovies);

async function searchMovies(event) {
    event.preventDefault();

    const query = searchInput.value.trim();
    if (!query) {
        message.textContent = "Enter a TV show title to search.";
        return;
    }

    resultsContainer.replaceChildren();
    message.textContent = "Searching...";

    try {
        const params = new URLSearchParams({ q: query });
        const response = await fetch(`https://api.tvmaze.com/search/shows?${params}`);

        if (!response.ok) {
            throw new Error("TV show search is unavailable. Please try again.");
        }

        const results = await response.json();

        if (results.length === 0) {
            message.textContent = `No TV shows found for "${query}".`;
            return;
        }

        message.textContent = `Found ${results.length} TV show${results.length === 1 ? "" : "s"}.`;
        results.forEach((result) => addShowResult(result.show));
    } catch (error) {
        message.textContent = error.message || "Something went wrong. Please try again.";
    }
}

function addShowResult(show) {
    const card = document.createElement("article");
    card.className = "show";

    if (show.image?.medium) {
        const image = document.createElement("img");
        image.src = show.image.medium;
        image.alt = `Poster for ${show.name}`;
        image.loading = "lazy";
        card.append(image);
    }

    const details = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = show.name || "Untitled TV show";
    details.append(title);

    if (show.premiered) {
        const premiered = document.createElement("p");
        premiered.textContent = `Premiered: ${show.premiered.slice(0, 4)}`;
        details.append(premiered);
    }

    if (show.summary) {
        const description = document.createElement("p");
        description.textContent = new DOMParser()
            .parseFromString(show.summary, "text/html")
            .body.textContent.trim();
        if (description.textContent) {
            details.append(description);
        }
    }

    if (show.url) {
        const link = document.createElement("a");
        link.href = show.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on TVmaze";
        details.append(link);
    }

    card.append(details);
    resultsContainer.append(card);
}