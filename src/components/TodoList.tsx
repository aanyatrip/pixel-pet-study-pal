import { useState, useEffect } from "react";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("kawaii-todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTodo, setNewTodo] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("kawaii-todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now().toString(), text: newTodo.trim(), completed: false }]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 pixel-btn bg-card text-foreground font-pixel text-[8px] px-3 py-2"
      >
        to-do
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed left-4 top-14 z-40 pixel-card bg-card p-4 w-64 max-h-80 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-pixel text-[10px] text-foreground">my tasks</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="font-pixel text-[10px] text-muted-foreground hover:text-foreground"
            >
              x
            </button>
          </div>

          {/* Add new todo */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="add task..."
              className="flex-1 bg-muted border-2 border-foreground px-2 py-1 font-pixel-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              onClick={addTodo}
              className="pixel-btn bg-primary text-primary-foreground font-pixel text-[8px] px-2 py-1"
            >
              +
            </button>
          </div>

          {/* Todo list */}
          <div className="flex-1 overflow-y-auto space-y-2">
            {todos.length === 0 ? (
              <p className="font-pixel-body text-sm text-muted-foreground text-center py-4">
                no tasks yet~
              </p>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex items-center gap-2 p-2 bg-muted border-2 border-border ${
                    todo.completed ? "opacity-60" : ""
                  }`}
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`w-4 h-4 border-2 border-foreground flex items-center justify-center ${
                      todo.completed ? "bg-primary" : "bg-card"
                    }`}
                  >
                    {todo.completed && (
                      <span className="text-primary-foreground text-[8px]">x</span>
                    )}
                  </button>
                  <span
                    className={`flex-1 font-pixel-body text-sm text-foreground ${
                      todo.completed ? "line-through" : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="font-pixel text-[8px] text-muted-foreground hover:text-destructive"
                  >
                    x
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default TodoList;
