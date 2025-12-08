// JavaScript code for the task manager application

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskButton = document.getElementById('add-task-button');
    const taskList = document.getElementById('task-list');

    addTaskButton.addEventListener('click', addTask);
    taskList.addEventListener('click', handleTaskListClick);

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            return;
        }

        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <span class="task-text">${taskText}</span>
            <button class="delete-task-button" aria-label="Delete task">Delete</button>
            <button class="complete-task-button" aria-label="Mark task as completed">Complete</button>
        `;
        taskList.appendChild(taskItem);
        taskInput.value = '';
    }

    function handleTaskListClick(event) {
        if (event.target.classList.contains('delete-task-button')) {
            event.target.parentElement.remove();
        } else if (event.target.classList.contains('complete-task-button')) {
            const taskText = event.target.previousElementSibling;
            taskText.classList.toggle('completed');
        }
    }
});