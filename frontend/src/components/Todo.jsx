import { useEffect, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { IoSave } from "react-icons/io5";
import { ImCancelCircle } from "react-icons/im";
import { AiFillDelete } from "react-icons/ai";
import {
  getTodos,
  createTodo,
  deleteTodo,
  patchTodo,
} from "../api/todoApi";

export default function Todo() {
  const [todos, setTodos] = useState([]);

  // create
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // edit
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchTodos = async () => {
    const { data } = await getTodos();
    setTodos(data);
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    await createTodo({ title, description });
    setTitle("");
    setDescription("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await patchTodo(todo.id, { completed: !todo.completed });
    fetchTodos();
  };

  const saveEdit = async () => {
    await patchTodo(editId, {
      title: editTitle,
      description: editDescription,
    });
    setEditId(null);
    setEditTitle("");
    setEditDescription("");
    fetchTodos();
  };
const cancelEdit =() => {
    setEditId(null);
    setEditTitle("");
    setEditDescription("");
    fetchTodos();
  };
  const removeTodo = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);
  const input_style="border-2 px-3 py-2  focus:ring-2 focus:ring-blue-700 border-none outline-none  text-blue-700 rounded"


  return (
    <div className="max-w-md bg-blue-200 mx-auto mt-10 p-5 shadow rounded ">
      <h1 className="text-2xl font-bold gap-6 text-center text-blue-950 mb-4">TODO APP</h1>    
      <div className="flex flex-col gap-2 mb-4">
        <input
          className={input_style}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input
          className={input_style}

          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <button
          onClick={addTodo}
          className="bg-blue-900 text-blue-50 text-xl py-2 rounded-lg"
        >
          Add Todo
        </button>
      </div>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li key={todo.id} className="border-2  border-blue-600 p-3 rounded">
            {editId === todo.id ? (
              <div className="flex flex-col gap-2">
                <input
          className={input_style}                
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Title"
                />
                <input          
                className={input_style}

                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Description"
                />
                <button
                  onClick={saveEdit}
                  className="bg-blue-700 justify-center gap-2 focus:bg-blue-500 flex text-2xl text-blue-50 py-1 rounded"
                >
                  Save < IoSave className="text-xl"/>
                </button>
<button
                  onClick={cancelEdit}
                  className="bg-red-700 justify-center gap-2 focus:bg-blue-500 flex text-2xl text-blue-50 py-1 rounded"
                >
                 Cancel
                 <ImCancelCircle className="text-xl flex"/>
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p
                    onClick={() => toggleTodo(todo)}
                    className={`cursor-pointer text-blue-900 font-bold ${
                      todo.completed
                        ? "line-through "
                        : ""
                    }`}
                  >
                    {todo.title}
                  </p>
                  {todo.description && (
                    <p className="text-sm font-semibold text-blue-950">
                      {todo.description}
                    </p>
                  )}
                </div>

                <div className="space-x-2">
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditTitle(todo.title);
                      setEditDescription(todo.description || "");
                    }}
                    className="hover:text-blue-500 text-blue-800 text-3xl"
                  >
                   <FiEdit/>
                  </button>
                  <button
                    onClick={() => removeTodo(todo.id)}
                    className="hover:text-red-500 text-blue-800 text-3xl"
                  >
                  <AiFillDelete />
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}