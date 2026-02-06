let tasks = [];
let count = 0;


/*
task is incorrect? -> error: invalid task
task does not exists -> error: task not found
*/


export function createTask(title, description) {
    let task = {"title": title, "description": description};
    if (!isValidTask(task)) return {"success": false, "data": task, error: "invalid task"};

    count++
    task.id = count;
    return {"success": true, "data": task, error: null};
}


export function isValidTask(task) {
    if (typeof(task.title) != "string" || task.title.trim().length == 0) return false;

    return true;
}


export function addTask(task) {
    // task: a valid task
    tasks.push(task);
    return {"success": true, "data": task, error: null};
}

export function getAllTasks() {
    return {"success": true, "data": tasks, error: null};
}

export function getTask(taskID) {
    let taskIndex = getTaskIndex(taskID);

    if (taskIndex === -1) return {"success": false, "data": null, "error": "task not found"};

    return {"success": true, "data": tasks[taskIndex], "error": null};
}

export function updateTask(task) {

    if (!isValidTask(task)) return {"success": false, "data": task, error: "invalid task"};

    let taskIndex = getTaskIndex(task.id);

    if (taskIndex === -1) return {"success": false, "data": null, error: "task not found"};

    // update task details
    tasks[taskIndex].title = task.title;
    tasks[taskIndex].description = task.description;

    return {"success": true, "data": task, "error": null};

}


export function deleteTask(taskId) {
    
    let taskIndex = getTaskIndex(taskId);
    if (taskIndex === -1) return {"success": false, "data": null, error: "task not found"};

    let task = tasks[taskIndex];
    tasks.splice(taskIndex , 1);
    return {"success": true, "data": task, "error": null};

}

function getTaskIndex(taskId) {
    
    let taskIndex = -1;
    for(let index=0; index<tasks.length; index++) {
        if (tasks[index].id == taskId) {
            taskIndex = index;
            break;
        }
    }

    return taskIndex;
}
