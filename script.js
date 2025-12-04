const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

// Tambah tugas saat menekan Enter
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && input.value.trim() !== "") {
        
        // Buat elemen li baru
        let li = document.createElement("li");
        li.textContent = input.value;

        // Klik untuk coret
        li.addEventListener("click", function () {
            li.classList.toggle("done");
        });

        // Masukkan ke daftar
        list.appendChild(li);

        // Kosongkan input
        input.value = "";
    }
});