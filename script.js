// imports
import * as TaskManager from "./tasks.js"

let addTaskButton = document.getElementById("add-task");

addTaskButton.addEventListener("click", getTaskDetails)

// remove modal when clicked outside
window.addEventListener("click", function(event) {

    const taskDetailModalForms = document.getElementsByClassName("task-details-modal");
    if ( taskDetailModalForms.length === 0 ) return;

    const taskDetailModalForm = taskDetailModalForms[0];
    if (!taskDetailModalForm.contains(event.target)) {
        taskDetailModalForm.remove();
    }
    
});



function getTaskDetails(event) {

    event.preventDefault();
    event.stopPropagation();
    
    let taskDetailModal = document.createElement("div");
    taskDetailModal.className = "task-details-modal";

    let taskDetailsModalForm = document.createElement("form");
    taskDetailsModalForm.id = "task-details-modal-form";
    taskDetailsModalForm.innerHTML = `
        <div class="field-group">
            <label for="task-title">Title</label>
            <input type="text" name="title" id="task-title">
        </div>
        <div class="field-group">
            <label for="task-description">Description</label>
            <textarea type="text" name="description" id="task-description"></textarea>
        </div>
        <div class="submit-btn">
            <button id="new-task-submit" class="fw-b" type="submit">SAVE</button>
        </div>
    `;

    taskDetailsModalForm.addEventListener("submit", formAction)
    taskDetailModal.appendChild(taskDetailsModalForm);
    let mainContainerElement = document.getElementById("tasks-container");
    mainContainerElement.appendChild(taskDetailModal);

}

function formAction(event) {

    event.preventDefault();

    let formData = new FormData(event.currentTarget);
    formData = Object.fromEntries(formData);

    let taskID = TaskManager.getTask()

    console.log("form input data: ", formData);

    if (Object.hasOwn(formData, "id")) {
        // update
        console.log("updating task");
        TaskManager.updateTask({"id": formData.id, "title": formData.title, 
            "description": formData.description
        });
        console.log("updated task");
    } else {
        // create
        console.log("creating new task");
        let {success, data, error} = TaskManager.createTask(formData.title, formData.description);
        if (success === false) return error;
        TaskManager.addTask(data);
        console.log("task added");
    }

    updateTasksContainer();
}



function updateTasksContainer() {

    let allTasks = TaskManager.getAllTasks().data;
    let tasksContainer = document.getElementById("tasks-container");
    tasksContainer.innerHTML = '';
    
    for(let task of allTasks) {
        createTaskElement(task, tasksContainer);
    }
}

function createTaskElement(taskElement, taskContainer) {
    let element = document.createElement("div");
    element.className = "task";

    // creating task fields element
    let taskFields = document.createElement("div");
    taskFields.className = "task-fields";
    taskFields.innerHTML = `
        <p class="hidden">${taskElement.id}</p>
        <p>${taskElement.title}</p>
        <p class="hidden">${taskElement.description}</p>
    `;


    // creating delete icon
    let deleteIcon = document.createElement("div");
    deleteIcon.className = "task-delete-icon";
    deleteIcon.innerHTML = `
        <img src="./delete-svg.svg" alt="delete-icon">
        
    `;
    deleteIcon.addEventListener("click", deleteTaskHandler);
    
    // adding to element
    element.appendChild(document.createElement("div"))  // add empty div
    element.appendChild(taskFields);
    element.appendChild(deleteIcon);
    element.addEventListener("click", expandTask);
    taskContainer.appendChild(element);

}


function deleteTaskHandler(event) {


    console.log("deleting task");
    event.stopPropagation();
    
    const deleteIcon = event.currentTarget;
    const taskId = deleteIcon.parentElement.firstElementChild.firstElementChild.textContent;

    
    let {success, data, error} = TaskManager.deleteTask(taskId);

    if (success === false) {
        console.log(error);
        return;
    }
    
    console.log("task deleted");

    updateTasksContainer();    
}

function expandTask(event) {

    event.stopPropagation();
    let taskElement = event.currentTarget;
    let taskID = taskElement.firstElementChild.firstElementChild.textContent;
    
    let taskDetails = TaskManager.getTask(taskID).data;

    let mainContainerElement = document.getElementById("tasks-container");
    
    let taskViewModal = document.createElement("div")
    taskViewModal.className = "task-details-modal";

    let taskDetailsModalForm = document.createElement("form");
    taskDetailsModalForm.id = "task-details-modal-form";
    taskDetailsModalForm.innerHTML = `
        <input class="hidden"type="text" name="id" id="task-id" value=${taskDetails.id}>
        
        <div class="field-group">
            <label for="task-title">Title</label>
            <input type="text" name="title" id="task-title" value=${taskDetails.title}>
        </div>
        <div class="field-group">
            <label for="task-description">Description</label>
            <textarea type="text" name="description" id="task-description">${taskDetails.description}</textarea>
        </div>
        <div class="submit-btn">
            <button id="new-task-submit" class="fw-b" type="submit">SAVE</button>
        </div>
    `;
    
    taskDetailsModalForm.addEventListener("submit", formAction);
    taskViewModal.appendChild(taskDetailsModalForm);
    mainContainerElement.appendChild(taskViewModal);

}

