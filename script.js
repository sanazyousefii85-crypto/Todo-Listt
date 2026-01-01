let todos = [];


if (localStorage.getItem("todos")) {
    todos = JSON.parse(localStorage.getItem("todos"));
}

let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let allBtn = document.getElementById("allBtn");
let activeBtn = document.getElementById("activeBtn");
let completedBtn = document.getElementById("completedBtn");


function showTodos(listToShow) {
    taskList.innerHTML = "";

    for (let i = 0; i < listToShow.length; i++) {
        let li = document.createElement("li");
        li.innerText = listToShow[i].text;

        if (listToShow[i].completed) {
            li.className = "done";
        }


        let doneBtn = document.createElement("button");
        doneBtn.innerText = "Done";


        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";

        doneBtn.onclick = function () {
            listToShow[i].completed = !listToShow[i].completed;
            localStorage.setItem("todos", JSON.stringify(todos));
            showTodos(listToShow);
        }


        delBtn.onclick = function () {

            let index = todos.indexOf(listToShow[i]);
            todos.splice(index, 1);
            localStorage.setItem("todos", JSON.stringify(todos));
            showTodos(listToShow);
        }

        li.appendChild(doneBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    }
}


addBtn.onclick = function () {
    let text = input.value;
    if (text === "") {
        return;
    }

    let todo = {
        text: text,
        completed: false
    };

    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    input.value = "";
    showTodos(todos);
}


allBtn.onclick = function () {
    showTodos(todos);
}

activeBtn.onclick = function () {
    let activeList = [];
    for (let i = 0; i < todos.length; i++) {
        if (!todos[i].completed) {
            activeList.push(todos[i]);
        }
    }
    showTodos(activeList);
}

completedBtn.onclick = function () {
    let doneList = [];
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].completed) {
            doneList.push(todos[i]);
        }
    }
    showTodos(doneList);
}

showTodos(todos);