
// Save modal entry into localStorage
export function initJournalModal() {
  const saveBtn = document.getElementById("save-entry");
  const deleteBtn = document.getElementById("delete-entry");

  if (!saveBtn || !deleteBtn) return;

  saveBtn.addEventListener("click", () => {
    const title = document.getElementById("book-modal-title").textContent;
    const author = document.getElementById("modal-author").textContent;
    const cover = document.getElementById("modal-cover").src;
    const notes = document.getElementById("notes-input").value.trim();
    const progress = document.getElementById("progress-input").value;
    const rating = document.getElementById("rating-input").value;

    if (!notes) {
      alert("Please enter your review/notes before saving.");
      return;
    }

    // Build entry object
    const entry = { title, author, cover, notes, progress, rating };

    // Save to localStorage
    const entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
    entries.push(entry);
    localStorage.setItem("journalEntries", JSON.stringify(entries));

    // Reset modal inputs
    document.getElementById("notes-input").value = "";
    document.getElementById("rating-input").value = 0;
    document.getElementById("progress-input").value = 0;
    document.getElementById("progress-bar").value = 0;

    // Close modal
    document.getElementById("book-modal").setAttribute("aria-hidden", "true");
  });

  deleteBtn.addEventListener("click", () => {
    document.getElementById("book-modal").setAttribute("aria-hidden", "true");
  });
}

// Render entries on journal.html
export function loadJournalEntries() {
  const journalList = document.getElementById("journal-list");
  if (!journalList) return;

  const entries = JSON.parse(localStorage.getItem("journalEntries")) || [];

  entries.forEach(entry => {
    const li = document.createElement("li");
    li.classList.add("journal-item");

    li.innerHTML = `
      <div class="journal-card">
        <div class="journal-info">
          <h4>${entry.title}</h4>
          <p class="author">${entry.author}</p>
          <p class="rating">Rating: ${entry.rating}/5</p>
          <p class="notes">${entry.notes}</p>
        </div>
        <button class="remove-entry">Remove</button>
      </div>
    `;

    // Remove entry from DOM and localStorage
    li.querySelector(".remove-entry").addEventListener("click", () => {
      li.remove();
      const updated = entries.filter(e => e !== entry);
      localStorage.setItem("journalEntries", JSON.stringify(updated));
    });

    journalList.appendChild(li);
  });
}
