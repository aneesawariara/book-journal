import { makeBookItem } from "./bookList.js";
import { fetchBookData } from "./bookService.mjs";

const searchForm = document.getElementById("search-form");
const resultsContainer = document.getElementById("search-results");
const template = document.getElementById("tpl-search-result");
const spinner = document.getElementById("loading-spinner");
const searchInput = document.getElementById("search-input");

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    resultsContainer.innerHTML = "";

    if (!query) {
        resultsContainer.textContent = "⚠️ Please enter a search term.";
        return;
    }
    spinner.classList.remove("hidden");

    try {
        const book = await fetchBookData(query);

        if (!book) {
            resultsContainer.textContent = "❌ No books found. Try another search.";
            return;
        }

        const clone = template.content.cloneNode(true);
        clone.querySelector(".result-title").textContent = book.title || "No title";
        clone.querySelector(".result-author").textContent = book.authors?.join(", ") || "Unknown author";
        clone.querySelector(".result-desc").textContent = book.description ? book.description.substring(0, 150) + "..." : "No description available";
        clone.querySelector(".result-cover").src = book.cover || "assets/default-cover.png";

        clone.querySelector("[data-action='add-current']").addEventListener("click", () => {
            makeBookItem(book, "list-current");
        });
        clone.querySelector("[data-action='add-want']").addEventListener("click", () => {
            makeBookItem(book, "list-want");
        });
        clone.querySelector("[data-action='add-finished']").addEventListener("click", () => {
            makeBookItem(book, "list-finished");
        });

        resultsContainer.appendChild(clone);

    } catch (err) {
        console.error(err);
        resultsContainer.textContent = "🚨 Something went wrong. Please try again later.";
    } finally {
        spinner.classList.add("hidden");
    }
});

// Clear results when input is emptied (including clicking the X)
searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        resultsContainer.innerHTML = "";
    }
});
