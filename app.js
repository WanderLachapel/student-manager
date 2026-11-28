
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let editingId = null;

const form = document.getElementById("studentForm");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        id: editingId ?? Date.now(),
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
        s => s.enrollment === student.enrollment &&
             s.id !== editingId
    );

    if (exists) {
        message.style.color = "#dc2626";
        message.textContent = "Esta matrícula ya está registrada.";
        return;
    }

    if (editingId !== null) {
        const index = students.findIndex(
            s => s.id === editingId
        );

        students[index] = student;
        message.textContent = "Estudiante actualizado correctamente.";
    } else {
        students.push(student);
        message.textContent = "Estudiante registrado correctamente.";
    }

    saveStudents();

    message.style.color = "#15803d";

    editingId = null;
    submitButton.textContent = "Registrar estudiante";

    form.reset();
    renderStudents();
});

function renderStudents() {
    const list = document.getElementById("studentList");
    list.innerHTML = "";

    document.getElementById("totalStudents").textContent =
        students.length;

   const query = document.getElementById("searchInput")
    .value.trim().toLowerCase();

const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(query) ||
    student.enrollment.toLowerCase().includes(query) ||
    student.email.toLowerCase().includes(query) ||
    student.career.toLowerCase().includes(query)
);

filteredStudents.forEach(student => {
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

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Editar";
        editButton.className = "btn-edit";

        editButton.onclick = () => editStudent(student.id);

        actions.appendChild(editButton);
        const deleteButton = document.createElement("button");

deleteButton.textContent = "Eliminar";
deleteButton.className = "btn-delete";

deleteButton.onclick = () => deleteStudent(student.id);

actions.appendChild(deleteButton);
        row.appendChild(actions);

        list.appendChild(row);
    });
}

function editStudent(id) {
    const student = students.find(s => s.id === id);

    if (!student) return;

    editingId = id;

    document.getElementById("name").value = student.name;
    document.getElementById("enrollment").value = student.enrollment;
    document.getElementById("email").value = student.email;
    document.getElementById("career").value = student.career;

    submitButton.textContent = "Guardar cambios";

    message.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

renderStudents();

function deleteStudent(id) {
    const confirmed = confirm(
        "¿Estás seguro de eliminar este estudiante?"
    );

    if (!confirmed) return;

    students = students.filter(s => s.id !== id);

    saveStudents();

    if (editingId === id) {
        editingId = null;
        form.reset();
        submitButton.textContent = "Registrar estudiante";
    }

    renderStudents();

    message.style.color = "#15803d";
    message.textContent = "Estudiante eliminado correctamente.";
}

document.getElementById("searchInput")
    .addEventListener("input", renderStudents);