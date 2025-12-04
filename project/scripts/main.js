import { GOOGLE_BOOKS_API_KEY } from "./config.js";
import { makeBookItem } from "./bookList.js";

const searchForm = document.getElementById("search-form");
const resultsContainer = document.getElementById("search-results");
const template = document.getElementById("tpl-search-result");
const spinner = document.getElementById("loading-spinner");

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = document.getElementById("search-input").value.trim();
    resultsContainer.innerHTML = "";

    if (!query) {
        resultsContainer.textContent = "⚠️ Please enter a search term.";
        return;
    }
    spinner.classList.remove("hidden"); //Show spinner

    try {
        const res = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=5&key=${GOOGLE_BOOKS_API_KEY}`
        );

        if (!res.ok) {
            throw new Error(`API error: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();

        if (!data.items || data.items.length === 0) {
            resultsContainer.textContent = "❌ No books found. Try another search.";
            return;
        }

        data.items.forEach(book => {
            const info = book.volumeInfo;
            const clone = template.content.cloneNode(true);

            clone.querySelector(".result-title").textContent = info.title || "No title";
            clone.querySelector(".result-author").textContent = info.authors ? info.authors.join(", ") : "Unknown author";
            clone.querySelector(".result-desc").textContent = info.description ? info.description.substring(0, 150) + "..." : "No description available";
            clone.querySelector(".result-cover").src = info.imageLinks?.thumbnail || "assets/default-cover.png";

            clone.querySelector("[data-action='add-current']").addEventListener("click", () => {
                makeBookItem(info, "list-current");
            });
            clone.querySelector("[data-action='add-want']").addEventListener("click", () => {
                makeBookItem(info, "list-want");
            });
            clone.querySelector("[data-action='add-finished']").addEventListener("click", () => {
                makeBookItem(info, "list-finished");
            });

            resultsContainer.appendChild(clone);
        });

    } catch (err) {
        console.error(err);
        resultsContainer.textContent = "🚨 Something went wrong. Please try again later.";
    } finally {
        spinner.classList.add("hidden"); // Hide spinner again :)
    }
});
