const addBtn = document.getElementById("add-btn");
const noteInput = document.getElementById("note-input");
const notesContainer = document.getElementById("notes-container");

addBtn.addEventListener("click", () => {
    const text = noteInput.value.trim();

    if (text === "") return alert("Please write something!");

    const note = document.createElement("div");
    note.classList.add("note");
    note.innerHTML = `
        ${text}
        <span class="delete-btn">❌</span>
    `;

    notesContainer.appendChild(note);
    noteInput.value = "";

    // Delete functionality
    note.querySelector(".delete-btn").addEventListener("click", () => {
        note.remove();
    });
});
