let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Істі енгіз!");
    return;
  }

  // жаңа <li> жасау
  let li = document.createElement("li");
  li.textContent = taskText;

  // өшіру батырмасы
  let delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.className = "delete-btn";
  delBtn.onclick = () => li.remove();

  // іс басылғанда сызып тастау
  li.onclick = () => {
    li.classList.toggle("completed");
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = ""; // енгізу өрісін тазалау
}