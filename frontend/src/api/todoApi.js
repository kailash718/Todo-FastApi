import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000", // FastAPI
});

export const getTodos = () => API.get("/todos");
export const createTodo = (data) => API.post("/todos", data);
export const updateTodo = (id, data) => API.put(`/todos/${id}`, data);
export const deleteTodo = (id) => API.delete(`/todos/${id}`);
export const patchTodo = (id, data) =>API.patch(`/todos/${id}`, data);
