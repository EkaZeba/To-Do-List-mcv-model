class TodoView {
    constructor() {
        this.pendingTasksList = document.getElementById('pendingTasks');
        this.completedTasksList = document.getElementById('completedTasks');
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
    }

    render(todos) {
        // Clear existing lists
        this.pendingTasksList.innerHTML = '';
        this.completedTasksList.innerHTML = '';

        // Separate pending and completed tasks
        const pendingTodos = todos.filter(todo => !todo.completed);
        const completedTodos = todos.filter(todo => todo.completed);

        // Render pending tasks
        if (pendingTodos.length === 0) {
            this.pendingTasksList.innerHTML = '<li class="empty-state">No pending tasks. Add a new task above!</li>';
        } else {
            pendingTodos.forEach(todo => {
                const todoElement = this.createTodoElement(todo);
                this.pendingTasksList.appendChild(todoElement);
            });
        }

        // Render completed tasks
        if (completedTodos.length === 0) {
            this.completedTasksList.innerHTML = '<li class="empty-state">No completed tasks yet.</li>';
        } else {
            completedTodos.forEach(todo => {
                const todoElement = this.createTodoElement(todo);
                this.completedTasksList.appendChild(todoElement);
            });
        }
    }

    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `task-item ${todo.completed ? 'completed' : 'pending'}`;
        li.dataset.id = todo.id;

        li.innerHTML = `
            <span class="task-text">${todo.text}</span>
            <div class="task-actions">
                <button class="task-btn complete-btn">${todo.completed ? 'Undo' : 'Complete'}</button>
                <button class="task-btn delete-btn">Delete</button>
            </div>
        `;

        return li;
    }

    bindAddTodo(handler) {
        this.addTaskBtn.addEventListener('click', () => {
            const text = this.taskInput.value.trim();
            if (text) {
                handler(text);
                this.taskInput.value = '';
            }
        });

        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const text = this.taskInput.value.trim();
                if (text) {
                    handler(text);
                    this.taskInput.value = '';
                }
            }
        });
    }

    bindToggleTodo(handler) {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('complete-btn')) {
                const id = parseInt(e.target.closest('.task-item').dataset.id);
                handler(id);
            }
        });
    }

    bindDeleteTodo(handler) {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const id = parseInt(e.target.closest('.task-item').dataset.id);
                handler(id);
            }
        });
    }
}