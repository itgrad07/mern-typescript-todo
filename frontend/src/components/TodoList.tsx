import type { Todo } from "../types/Todo";

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

// const TodoList: FC<TodoListProps> = ({...}) => {}

const TodoList = ({ todos, onDelete, onEdit, onToggle }: TodoListProps) => {
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo._id} className="todo-item">
          <label className="todo-label">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo)}
            />

            <span className={todo.completed ? "completed" : ""}>
              {todo.title}
            </span>
          </label>

          <div className="actions">
            <button onClick={() => onEdit(todo)}>Edit</button>
            <button className="delete" onClick={() => onDelete(todo._id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
