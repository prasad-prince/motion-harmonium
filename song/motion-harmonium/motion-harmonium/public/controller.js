const socket = io();

const connectionStatus = document.getElementById("connection-status");
const statusDot = document.querySelector(".status-dot");
const activeNote = document.getElementById("active-note");

socket.on("connect", () => {
    connectionStatus.textContent = "Connected";
    statusDot.classList.add("connected");
});

socket.on("disconnect", () => {
    connectionStatus.textContent = "Disconnected";
    statusDot.classList.remove("connected");
});

const noteButtons = document.querySelectorAll(".note-btn");

noteButtons.forEach((btn) => {
    const note = btn.dataset.note;

    btn.addEventListener("mousedown", () => pressNote(note, btn));
    btn.addEventListener("mouseup", () => releaseNote(btn));
    btn.addEventListener("mouseleave", () => releaseNote(btn));

    btn.addEventListener("touchstart", (e) => { e.preventDefault(); pressNote(note, btn); });
    btn.addEventListener("touchend",   (e) => { e.preventDefault(); releaseNote(btn); });
});

function pressNote(note, btn) {
    socket.emit("play_note", note);
    activeNote.textContent = note.toUpperCase();
    btn.classList.add("pressed");
}

function releaseNote(btn) {
    btn.classList.remove("pressed");
    activeNote.textContent = "—";
}