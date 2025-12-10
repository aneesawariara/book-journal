// modal.js
let currentRating = 0;

export function initModal() {
  const starContainer = document.getElementById("star-rating");
  const saveBtn = document.getElementById("save-entry");
  const deleteBtn = document.getElementById("delete-entry");
  const closeBtn = document.querySelector(".modal-close");
  const backdrop = document.querySelector(".modal-backdrop");
  const modal = document.getElementById("book-modal");

  if (!starContainer || !saveBtn || !deleteBtn || !closeBtn || !backdrop || !modal) return;

  // ⭐ Star rating logic
  starContainer.querySelectorAll("span").forEach(star => {
    star.addEventListener("click", () => {
      currentRating = parseInt(star.dataset.value);
      starContainer.querySelectorAll("span").forEach(s => {
        s.classList.toggle("active", parseInt(s.dataset.value) <= currentRating);
      });
    });
  });

  // 💾 Save entry → push to Journal (localStorage)
  saveBtn.addEventListener("click", () => {
    const title = document.getElementById("book-title-input").value.trim();
    const author = document.getElementById("book-author-input").value.trim();
    const notes = document.getElementById("notes-input").value.trim();

    if (!title || !author || !notes) {
      alert("Please fill in book title, author, and notes before saving.");
      return;
    }

    const entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
    entries.push({ title, author, notes, rating: currentRating });
    localStorage.setItem("journalEntries", JSON.stringify(entries));

    // Reset modal inputs
    document.getElementById("book-title-input").value = "";
    document.getElementById("book-author-input").value = "";
    document.getElementById("notes-input").value = "";
    currentRating = 0;
    starContainer.querySelectorAll("span").forEach(s => s.classList.remove("active"));

    // Close modal
    modal.setAttribute("aria-hidden", "true");
  });

  // ❌ Delete entry logic (just closes modal for now)
  deleteBtn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
  });

  // ❌ Close button logic
  closeBtn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
  });

  // 🖼️ Backdrop click logic
  backdrop.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
  });
}
