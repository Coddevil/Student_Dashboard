let students = JSON.parse(localStorage.getItem("students")) || []
let editIndex = -1

const nameInput = document.getElementById("name")
const regInput = document.getElementById("regno")
const deptInput = document.getElementById("dept")
const yearInput = document.getElementById("year")
const marksInput = document.getElementById("marks")
const tableBody = document.getElementById("tableBody")
const searchInput = document.getElementById("search")

function renderTable(data = students) {
  tableBody.innerHTML = ""
  data.forEach((s, i) => {
    const row = document.createElement("tr")
    row.innerHTML = `
      <td>${s.name}</td>
      <td>${s.reg}</td>
      <td>${s.dept}</td>
      <td>${s.year}</td>
      <td>${s.marks}</td>
      <td>
        <button class="edit" onclick="editStudent(${i})">Edit</button>
        <button class="delete" onclick="deleteStudent(${i})">Delete</button>
      </td>
    `
    tableBody.appendChild(row)
  })
}

function addStudent() {
  const student = {
    name: nameInput.value,
    reg: regInput.value,
    dept: deptInput.value,
    year: yearInput.value,
    marks: marksInput.value
  }

  if (editIndex === -1) {
    students.push(student)
  } else {
    students[editIndex] = student
    editIndex = -1
  }

  localStorage.setItem("students", JSON.stringify(students))
  clearForm()
  renderTable()
}

function editStudent(index) {
  const s = students[index]
  nameInput.value = s.name
  regInput.value = s.reg
  deptInput.value = s.dept
  yearInput.value = s.year
  marksInput.value = s.marks
  editIndex = index
}

function deleteStudent(index) {
  students.splice(index, 1)
  localStorage.setItem("students", JSON.stringify(students))
  renderTable()
}

function clearForm() {
  nameInput.value = ""
  regInput.value = ""
  deptInput.value = ""
  yearInput.value = ""
  marksInput.value = ""
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase()
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(value) ||
    s.reg.toLowerCase().includes(value)
  )
  renderTable(filtered)
})

renderTable()
