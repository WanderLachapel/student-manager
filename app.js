
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

const form = document.getElementById("studentForm");
const message = document.getElementById("message");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        enrollment: document.getElementById("enrollment").value.trim(),
        email: document.getElementById("email").value.trim(),
        career: document.getElementById("career").value.trim()
    };

    if (!student.name || !student.enrollment ||
        !student.email || !student.career) {
        message.style.color = "#dc2626";
        message.textContent = "Completa todos los campos.";
        return;
    }

    const exists = students.some(
        s => s.enrollment === student.enrollment
    );

    if (exists) {
        message.style.color = "#dc2626";
        message.textContent = "Esta matrícula ya está registrada.";
        return;
    }

    students.push(student);
    saveStudents();

    message.style.color = "#15803d";
    message.textContent = "Estudiante registrado correctamente.";

    form.reset();
    renderStudents();
});

function renderStudents() {
    const list = document.getElementById("studentList");
    list.innerHTML = "";

    document.getElementById("totalStudents").textContent =
        students.length;

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.name,
            student.enrollment,
            student.email,
            student.career
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        list.appendChild(row);
    });
}

renderStudents();