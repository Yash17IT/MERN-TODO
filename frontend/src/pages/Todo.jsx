import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch("http://localhost:5000/api/todos", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    setTodos(data);
  };

  // ADD
  const addTodo = async () => {
    if (!title) return;

    await fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title })
    });

    setTitle("");
    fetchTodos();
  };

  // TOGGLE
  const toggleTodo = async (todo) => {
    await fetch(`http://localhost:5000/api/todos/${todo._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ completed: !todo.completed })
    });

    fetchTodos();
  };

  // DELETE
  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchTodos();
  };

  // UPDATE
  const updateTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title: editText })
    });

    setEditId(null);
    setEditText("");
    fetchTodos();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center items-start pt-10">
      <div className="w-96 bg-white p-6 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          ✨ My Todos
        </h2>

        {/* INPUT */}
        <div className="flex mb-5 shadow rounded overflow-hidden">
          <input
            type="text"
            placeholder="Enter task..."
            className="flex-1 p-2 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4"
          >
            Add
          </button>
        </div>

        {/* LIST */}
        {todos.map((todo) => (
          <div
            key={todo._id}
            className="bg-gray-50 p-3 rounded-lg mb-3 shadow-sm"
          >

            {/* EDIT MODE */}
            {editId === todo._id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border p-2 w-full rounded mb-2"
                />

                <button
                  onClick={() => updateTodo(todo._id)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-1 rounded"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <>
                {/* TASK TEXT */}
                <div className="flex justify-between items-center">
                  <span
                    className={`text-lg cursor-pointer ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                    onClick={() => {
                      setEditId(todo._id);
                      setEditText(todo.title);
                    }}
                  >
                    {todo.title}
                  </span>

                  {/* ACTION BUTTONS */}
                  <div className="flex gap-2">

                    {/* COMPLETE */}
                    <button
                      onClick={() => toggleTodo(todo)}
                      className="bg-green-100 hover:bg-green-200 px-2 py-1 rounded"
                    >
                      ✔
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="bg-red-100 hover:bg-red-200 px-2 py-1 rounded"
                    >
                      🗑
                    </button>

                  </div>
                </div>
              </>
            )}
          </div>
        ))}

      </div>
    </div>
  );
}

export default Todo;