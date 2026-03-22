function addTask(){

let input = 
document.getElementById("taskInput");
let task = input.value;

if(task==="") return;
createTask(task);

let tasks =
JSON.parse(localStorage.getItem("tasks")) ||
[];
tasks.push(task);
localStorage.setItem("tasks",JSON.stringify(tasks));

input.value = "";
}

function createTask(task){

let li = document.createElement("li");

li.innerText = task;

let deleteBtn = 
document.createElement("button");

deleteBtn.innerText = "X";

deleteBtn.onclick = function(){
li.remove();



let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];
tasks = tasks.filter(t => t !== task);
localStorage.setItem("tasks",
JSON.stringify(tasks));
};

li.appendChild(deleteBtn);

li.onclick = function(){
li.classList.toggle("completed");
};

document.getElementById("taskList").appendChild(li);

};

window.onload = function() {
let savedTasks =
JSON.parse(localStorage.getItem("tasks")) || [];
savedTasks.forEach(task => { 
createTask(task);
});
};
