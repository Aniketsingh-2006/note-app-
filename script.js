let notes = JSON.parse(localStorage.getItem("notes")) || [];

function addNote() {
  const input = document.getElementById("noteInput");
  const text = input.value.trim();

  if (text === "") {
    alert("Note empty hai!");
    return;
  }

  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
  input.value = "";

  displayNotes();
}

function displayNotes() {
  const list = document.getElementById("notesList");
  list.innerHTML = "";

  notes.forEach((note, index) => {
    const li = document.createElement("li");

    // 👇 IMPORTANT CHANGE (textContent use किया)
    const span = document.createElement("span");
    span.textContent = note;

    const div = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editNote(index);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteNote(index);

    div.appendChild(editBtn);
    div.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(div);

    list.appendChild(li);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

function editNote(index) {
  const newText = prompt("Edit your note:", notes[index]);
  if (newText !== null) {
    notes[index] = newText;
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
  }
}

displayNotes();