let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {

localStorage.setItem("tasks", JSON.stringify(tasks));

}


function updateStats() {

document.getElementById("total").textContent = tasks.length;


const completedTasks = tasks.filter(

task => task.completed

).length;


document.getElementById("completed").textContent =

completedTasks;

}


function renderTasks() {

const taskList = document.getElementById("taskList");

taskList.innerHTML = "";


tasks.forEach((task, index) => {

const li = document.createElement("li");


li.innerHTML = `

<span class="${task.completed ? 'completed' : ''}"

onclick="toggleTask(${index})">

${task.text}

</span>


<div class="actions">

<button class="edit-button"

onclick="editTask(${index})">

Edit

</button>


<button class="delete-button"

onclick="deleteTask(${index})">

Delete

</button>

</div>

`;


taskList.appendChild(li);

});


updateStats();

}


function addTask() {

const input = document.getElementById("taskInput");

const text = input.value.trim();


if(text === "") {

alert("Please enter a task");

return;

}


tasks.push({

text:text,

completed:false

});


saveTasks();

renderTasks();

input.value = "";

}


function toggleTask(index) {

tasks[index].completed =

!tasks[index].completed;


saveTasks();

renderTasks();

}


function editTask(index) {

const newText = prompt(

"Edit Task",

tasks[index].text

);


if(newText !== null && newText.trim() !== "") {

tasks[index].text = newText.trim();


saveTasks();

renderTasks();

}

}


function deleteTask(index) {

if(confirm("Delete this task?")) {

tasks.splice(index, 1);


saveTasks();

renderTasks();

}

}


renderTasks();


js code