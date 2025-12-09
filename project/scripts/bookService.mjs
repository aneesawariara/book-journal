// bookService.mjs
import { GOOGLE_BOOKS_API_KEY } from "./config.js";

async function searchGoogleBooks(query) {
    const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=5&key=${GOOGLE_BOOKS_API_KEY}`
    );
    const data = await res.json();
    return data.items?.[0] || null;
}

async function searchOpenLibrary(query) {
    const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    return data.docs?.[0] || null;
}

function formatGoogleBook(item) {
    return {
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors || [],
        publishedDate: item.volumeInfo.publishedDate,
        description: item.volumeInfo.description,
        cover: item.volumeInfo.imageLinks?.thumbnail,
        source: "Google Books"
    };
}

function formatOpenLibraryBook(doc) {
    return {
        title: doc.title,
        authors: doc.author_name || [],
        publishedDate: doc.first_publish_year,
        description: doc.subject?.join(", ") || "",
        cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
        source: "Open Library"
    };
}

export async function fetchBookData(query) {
    let googleItem = await searchGoogleBooks(query);
    let book = googleItem ? formatGoogleBook(googleItem) : null;

    if (!book || !book.cover || !book.description) {
        const openItem = await searchOpenLibrary(query);
        if (openItem) {
            const openBook = formatOpenLibraryBook(openItem);
            book = {
                ...book,
                title: book?.title || openBook.title,
                authors: book?.authors?.length ? book.authors : openBook.authors,
                publishedDate: book?.publishedDate || openBook.publishedDate,
                description: book?.description || openBook.description,
                cover: book?.cover || openBook.cover,
                source: book ? "Google Books + Open Library" : "Open Library"
            };
        }
    }

    return book;
}
