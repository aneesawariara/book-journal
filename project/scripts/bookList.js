const bookItemTemplate = document.getElementById("tpl-book-item");

/**
 * @param {Object} info - Book info object from API 
 * @param {string} - [listId] - Optionial Id
 * @returns {Node} - Created book item element
 */

export function makeBookItem(info, listId) {
    const clone = bookItemTemplate.contentEditable.cloneNode(true);

    clone.querySelector(".book-title").textContent = info.title || "No title";
    clone.querySelector(".book-author").textContent = info.authors?.join(",") || "Unknown author";
    clone.querySelector(".book-cover").src = info.imageLinks?.thumbnail || "assets/default-cover.png";

    if (listId) {
        const list = document.getElementById(listId);
        list.appendChild(clone);
    }

    return clone;
}
