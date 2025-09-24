taskNameInput = document.getElementById('task-name-input');
createTaskButton = document.getElementById('create-task-button');
tasksContainer = document.getElementById('tasks');

function registerListeners() {
    createTaskButton.addEventListener('click', () => {
        addTask();
    });
}

function addTask() {
    const name = taskNameInput.value;

    if (!name.trim()) return;

    const newTask = document.createElement('div');
    newTask.className = 'task';

    const taskName = document.createElement('p');
    taskName.textContent = name;

    const taskButtons = document.createElement('div');
    taskButtons.className = 'task-buttons';

    const removeButton = document.createElement('button');
    removeButton.classList.add('default-button', 'remove-button');
    removeButton.textContent = '-';

    removeButton.addEventListener('click', () => {
        removeTask(newTask);
    });

    taskButtons.appendChild(removeButton);
    newTask.appendChild(taskName);
    newTask.appendChild(taskButtons);
    tasksContainer.appendChild(newTask);
    taskNameInput.value = '';
}

function removeTask(taskElement) {
    taskElement.remove();
}

registerListeners();