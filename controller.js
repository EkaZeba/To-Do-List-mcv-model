class TodoController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Display initial todos
        this.onTodoListChanged();

        // Bind view events
        this.view.bindAddTodo(this.handleAddTodo);
        this.view.bindToggleTodo(this.handleToggleTodo);
        this.view.bindDeleteTodo(this.handleDeleteTodo);
    }

    onTodoListChanged = () => {
        this.view.render(this.model.getTodos());
    }

    handleAddTodo = (text) => {
        this.model.addTodo(text);
        this.onTodoListChanged();
    }

    handleToggleTodo = (id) => {
        this.model.toggleTodo(id);
        this.onTodoListChanged();
    }

    handleDeleteTodo = (id) => {
        this.model.deleteTodo(id);
        this.onTodoListChanged();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new TodoController(new TodoModel(), new TodoView());
});