const bookItemTemplate = document.getElementById("tpl-book-item");

/**
 * @param {Object} info - Book info object from API 
 * @param {string} - [listId] - Optionial Id
 * @returns {Node} - Created book item element
 */

function saveListsToStorage() {
    const lists = {
        current: Array.from(document.querySelectorAll("#list-current .book-item")).map(item => ({
            title: item.querySelector(".book-title").textContent,
            author: item.querySelector(".book-author").textContent,
            cover: item.querySelector(".book-cover").src,
            progress: parseInt(item.querySelector(".progress-bar")?.value || 0)
        })),
        want: Array.from(document.querySelectorAll("#list-want .book-item")).map(item => ({
            title: item.querySelector(".book-title").textContent,
            author: item.querySelector(".book-author").textContent,
            cover: item.querySelector(".book-cover").src
        })),
        finished: Array.from(document.querySelectorAll("#list-finished .book-item")).map(item => ({
            title: item.querySelector(".book-title").textContent,
            author: item.querySelector(".book-author").textContent,
            cover: item.querySelector(".book-cover").src
        }))
    };
    localStorage.setItem("bookLists", JSON.stringify(lists));
}

export function makeBookItem(info, listId) {
    const fragment = bookItemTemplate.content.cloneNode(true);
    const item = fragment.querySelector(".book-item");

    // Populate content
    item.querySelector(".book-title").textContent = info.title || "No title";
    item.querySelector(".book-author").textContent = info.authors?.join(", ") || "Unknown author";
    item.querySelector(".book-cover").src = info.cover || "assets/default-cover.png";

    // Buttons and dropdown
    const moveBtn = item.querySelector("[data-action='move']");
    const moveSelect = item.querySelector(".move-select");
    const removeBtn = item.querySelector("[data-action='remove']");

    moveBtn.addEventListener("click", () => {
        moveSelect.classList.toggle("hidden");
    });

    moveSelect.addEventListener("change", () => {
        const targetList = document.getElementById(moveSelect.value);
        if (targetList) {
            targetList.appendChild(item);
            moveSelect.classList.add("hidden");
            moveSelect.value = "";
        }

        saveListsToStorage();
    });

    removeBtn.addEventListener("click", () => {
        item.remove();

        saveListsToStorage();
    });

    // 🔥 Progress bar logic (only for current list)
    const progressWrapper = item.querySelector(".progress-wrapper");
    const progressBar = item.querySelector(".progress-bar");
    const progressInput = item.querySelector(".progress-input");
    const updateBtn = item.querySelector(".update-progress");
    const moveFinishedBtn = item.querySelector(".move-finished");

    if (listId === "list-current") {
        progressWrapper.classList.remove("hidden");

        updateBtn.addEventListener("click", () => {
            let value = parseInt(progressInput.value);
            if (isNaN(value) || value < 0) value = 0;
            if (value > 100) value = 100;
            progressBar.value = value;

            saveListsToStorage();
        });

        moveFinishedBtn.addEventListener("click", () => {
            // Remove from current list
            item.remove();
            // Add to finished list
            const finishedList = document.getElementById("list-finished");
            finishedList.appendChild(item);
            // Hide progress controls in finished list
            progressWrapper.classList.add("hidden");

            saveListsToStorage();
        });
    }

    // Append to initial list if provided
    if (listId) {
        const list = document.getElementById(listId);
        list.appendChild(item);
    }

    return item;
}
