const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const priorityInput = document.getElementById('priority-input');

const taskList = document.getElementById('task-list');
const pendingCount = document.getElementById('pending-count');
const errorMessage = document.getElementById('error-message');
const emptyMessage = document.getElementById('empty-message');

const filterButtons = document.querySelectorAll('.filter-button');

let tasks = [];
let currentFilter = 'todas';
let nextId = 1;

taskForm.addEventListener('submit', function(event){
    event.preventDefault();
    const name = taskInput.value.trim();
    const priority = priorityInput.value;
    errorMessage.textContent = '';
        if(name === ''){
            errorMessage.textContent = 'Escribe el nombre de la tarea';
            return;
        }
        const newTask ={
            id:nextId,
            name:name,
            priority:priority,
            completed:false

        };
        nextId ++;
        tasks.push(newTask);
        renderTasks()= '';
        taskInput.focus();
});
 function renderTasks(){
    taskList.innerHTML = '';
    const filteredTasks = tasks.filter(function(task){
        if(currentFilter === 'pendientes'){
            return task.completed === false;
        }
         if (currentFilter === 'completadas') {
            return task.completed === true;
        }
        return true;
    });
    filteredTasks.forEach(function(task){
        const item = document.createElement('li');
         item.className = `
            flex flex-col gap-4 rounded-xl border border-slate-200
            bg-white p-4 shadow-sm transition hover:bg-slate-50
            sm:flex-row sm:items-center sm:justify-between
        `;
        if (task.completed) {
            item.classList.add('bg-slate-50', 'opacity-70');
        }

        item.title = 'Tarea: ' + task.name;
        item.innerHTML = `
            <div class="min-w-0 flex-1">

                <p class="task-name mb-2 font-semibold text-slate-800
                    ${task.completed ? 'line-through text-slate-400' : ''}">
                    ${task.name}
                </p>

                <span class="inline-block rounded-full px-3 py-1 text-xs font-semibold
                    ${task.priority === 'alta' ? 'bg-red-100 text-red-700' : ''}
                    ${task.priority === 'media' ? 'bg-yellow-100 text-yellow-700' : ''}
                    ${task.priority === 'baja' ? 'bg-green-100 text-green-700' : ''}">
                    Prioridad ${task.priority}
                </span>

            </div>

            <div class="flex gap-2">

                <button
                    class="complete-button rounded-lg bg-green-100 px-3 py-2 text-sm font-semibold text-green-700 hover:bg-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                    data-id="${task.id}"
                    ${task.completed ? 'disabled' : ''}
                >
                    ${task.completed ? 'Completada' : 'Completar'}
                </button>

                <button
                    class="delete-button rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                    data-id="${task.id}"
                >
                    Eliminar
                </button>

            </div>
        `;
        taskList.appendChild(item);
    });
    emptyMessage.style.display = filteredTasks.length === 0
        ? 'block'
        : 'none';
        if (filteredTasks.length === 0) {
        if (currentFilter === 'pendientes') {
            emptyMessage.textContent = 'No tienes tareas pendientes.';
        } else if (currentFilter === 'completadas') {
            emptyMessage.textContent = 'Todavía no has completado tareas.';
        } else {
            emptyMessage.textContent = 'Todavía no tienes tareas registradas.';
        }
    }
}

taskList.addEventListener('click', function(event){
    const id = Number(event.target.dataset.id);
    if(event.target.classList.contains('complete-button')){
        const selectedTask = tasks.find(function(task){
            return task.id === id;
        });
        if(selectedTask){
            selectedTask.completed = true;
        }
    }
    if(event.target.classList.contains('delete-button')){
        tasks = tasksList.filter(function(task){
            return task.id !== id;
        });
    }
    renderTasks();
    uptadePendingCount();
});
function updatePendingCount(){
    const pendingTasks = tasks.filter(function(task){
        return task.completed === false;
    });
    pendingCount.textContent = pendingTasks.length;
}
filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        currentFilter = button.dataset.filter;
        filterButtons.forEach(function(filterButton) {

            filterButton.classList.remove(
                'bg-blue-900',
                'text-white',
                'active'
            );

            filterButton.classList.add(
                'bg-slate-200',
                'text-slate-700'
            );
        });
        button.classList.remove(
            'bg-slate-200',
            'text-slate-700'
        );

        button.classList.add(
            'bg-blue-900',
            'text-white',
            'active'
        );
        renderTasks();
    });
});
