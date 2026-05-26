// path: frontend/task-manager-ui/src/context/TaskContext.jsx
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// forces Axios to automatically attach cookies on every single transaction
axios.defaults.withCredentials = true;

export const TaskContext = createContext();

const API_URL = 'http://localhost:5174/api/tasks';
const AUTH_URL = 'http://localhost:5174/auth';

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // check authorization footprint on system initial boot
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get(`${AUTH_URL}/status`);
        if (response.data.isAuthenticated) {
          setIsAuthenticated(true);
          setUser(response.data.user);
          await fetchTasks(); // pre-load records immediately if cookie matches
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Authentication handshake failure:", error);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [isAuthenticated]);

  // fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // login handler
  const login = async (username, password) => {
    try {
      const response = await axios.post(`${AUTH_URL}/login`, {
        username: username.trim(), // trim to prevent accidental copy-paste whitespace
        password: password,
      });
      setIsAuthenticated(true);
      setUser(response.data.user);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data || "Invalid username or password",
      };
    }
  };

  // logout handler
  const logout = async () => {
    try {
      await axios.post(`${AUTH_URL}/logout`);
      setIsAuthenticated(false);
      setUser(null);
      setTasks([]);
    } catch (error) {
      console.error("Logout request failed:", error);
    }
  };

  // add task
  const addTask = async (task) => {
    try {
      const response = await axios.post(API_URL, task);
      setTasks((prevTasks) => [
        ...(Array.isArray(prevTasks) ? prevTasks : []),
        response.data,
      ]);
      return { success: true };
    } catch (error) {
      console.error("Error adding task:", error);
      let validationErrors = [];

      if (error.response && error.response.data) {
        const data = error.response.data;
        if (data.errors && typeof data.errors === "object") {
          validationErrors = Object.values(data.errors).flat();
        }
        else if (typeof data === "object" && !Array.isArray(data)) {
          validationErrors = Object.values(data).flat();
        } else if (Array.isArray(data)) {
          validationErrors = data;
        } else if (typeof data === "string") {
          validationErrors = [data];
        }
      }

      if (validationErrors.length === 0) {
        validationErrors = ["An error occurred while validating task models."];
      }
      return { success: false, errors: validationErrors };
    }
  };

  // update task
  const updateTask = async (id, updatedTask) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedTask);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? response.data : task)),
      );
      return { success: true };
    } catch (error) {
      console.error("Error updating task:", error);
      return { success: false, message: "Could not update task data." };
    }
  };

  // delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
      return { success: true };
    } catch (error) {
      console.error("Error deleting task:", error);
      return { success: false };
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        fetchTasks,
        user,
        isAuthenticated,
        loading,
        login,
        logout,
        addTask,
        deleteTask,
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
