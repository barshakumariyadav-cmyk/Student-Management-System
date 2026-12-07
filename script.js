const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${course}</td>
        <td><button type="button" class="deleteBtn">Delete</button></td>
    `;

    row.querySelector(".deleteBtn").addEventListener("click", function() {
        row.remove();
    });

    studentList.appendChild(row);

    studentForm.reset();
});