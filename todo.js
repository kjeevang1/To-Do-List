const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");

function addTodoToDOM(todoText,isCompleted = false){
    const listitem = document.createElement("li");
    listitem.classList.add("todo-item");
    
     
    const todoTextSpan = document.createElement("span");
    todoTextSpan.classList.add("todo-actions");
    todoTextSpan.textContent = todoText;


    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("todo-actions");


    const completeButton = document.createElement("button");
    completeButton.classList.add("action-button","complete-button");
    completeButton.textContent = isCompleted ? "Uncomplete" : "Complete";
    
    function saveTodos(){
        const todos=[];
        document.querySelectorAll(".todo-item").forEach((item) => {
            todos.push({
                text:item.querySelector(".todo-item-text").textContent,
                completed : item.classList.contains("completed")
            });
        });
        localStorage.setItem("todos",JSON.stringify(todos));
    }

    function toggleComplete(listitem,completeButton){
        listitem.classList.toggle("completed");
        if(listitem.classList.contains("completed")){
            completeButton.textContent = "Uncomplete";
            completeButton.style.backgroundColor = '#94a3b8';
            completeButton.style.cursor = "not-allowed";
        }
        else{
            completeButton.textContent = "Complete";
            completeButton.style.backgroundColor = "#22c55e";
            completeButton.style.cursor = "pointer";
        }
        saveTodos();
    }

    completeButton.addEventListener("click",
        ()=>toggleComplete(listitem,completeButton)
    );



    const deleteButton = document.createElement("button");
    deleteButton.classList.add("action-button","delete-button");
    deleteButton.textContent = "Delete";
    function deleteTodo(listitem,deleteButton){
        todoList.removeChild(listitem);
        saveTodos();
    }
    deleteButton.addEventListener("click",()=> deleteTodo(listitem));



    actionsDiv.appendChild(completeButton);
    actionsDiv.appendChild(deleteButton);

    listitem.appendChild(todoTextSpan);
    listitem.appendChild(actionsDiv);
    todoList.appendChild(listitem);
}

function addTodo(){
    const todoText = todoInput.value.trim();
    if(todoText.length>0){
        addTodoToDOM(todoText);
    }
}
addTodoBtn.addEventListener("click",addTodo);



function loadTodos(){
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach((todo) => addTodoToDOM(todo.text,todo.completed));
}
window.onload = loadTodos;