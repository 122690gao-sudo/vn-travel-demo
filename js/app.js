// ==========================
// My Tasks
// ==========================

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.done ? "checked":""}
                    onchange="toggleTask(${index})">

                <span class="${task.done ? "done":""}">

                    ${task.text}

                </span>

            </div>

            <span
                class="delete-btn"
                onclick="deleteTask(${index})">

                Delete

            </span>

        `;

        taskList.appendChild(li);

    });

}

function addNewTask(){

    const value = taskInput.value.trim();

    if(value==="") return;

    tasks.push({

        text:value,

        done:false

    });

    saveTasks();

    renderTasks();

    taskInput.value="";

}

function toggleTask(index){

    tasks[index].done = !tasks[index].done;

    saveTasks();

    renderTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

addTask.addEventListener("click",addNewTask);

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addNewTask();

    }

});

renderTasks();



// ==========================
// Notes
// ==========================

const notes = document.getElementById("notes");

notes.value = localStorage.getItem("tripNotes") || "";

notes.addEventListener("input",()=>{

    localStorage.setItem(

        "tripNotes",

        notes.value

    );

});



// ==========================
// Checklist
// ==========================

const checklist = document.querySelectorAll(".checklist input");

const checkData = JSON.parse(

    localStorage.getItem("checklist")

) || [];

checklist.forEach((item,index)=>{

    item.checked = checkData[index] || false;

    item.addEventListener("change",()=>{

        checkData[index] = item.checked;

        localStorage.setItem(

            "checklist",

            JSON.stringify(checkData)

        );

    });

});



// ==========================
// Hero Image Auto
// ==========================

const hero = document.querySelector(".hero-image");

if(hero){

    hero.style.backgroundImage =
        "url('assets/images/hero.jpg')";

}



// ==========================
// Smooth Fade
// ==========================

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});

document.body.style.opacity="0";

document.body.style.transition=".45s";



// ==========================
// Bottom Nav Active
// ==========================

const navLinks = document.querySelectorAll(".bottom-nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>{

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});



// ==========================
// Ready
// ==========================

console.log("Vietnam Trip Ready ✈️");