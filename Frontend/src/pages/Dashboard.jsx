import React from "react";
import NavbarLogin from "../components/NavbarLogin";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BsListTask } from "react-icons/bs";
import { IoCheckbox } from "react-icons/io5";
import { FaClock } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import Infobox from "../components/Infobox";
const Dashboard = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [dueDate, setDueDate] = useState();
  const [search, setSearch] = useState("");
  const [taskname, setTaskname] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [areTasksEdit, setAreTasksEdit] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [priority, setPriority] = useState("Low");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") {
      return task.completed === true;
    }
    if (filter === "Pending") {
      return task.completed === false;
    }
    return true;
  });

  let CountCompleted = tasks.filter((task) => task.completed === true).length;

  async function HandleEditTask(id) {
    const response = await fetch(
      `https://taskflow-backend-3eeo.onrender.com/task/${id}`,
      {
        method: "PATCH",
        credentials: "include",
      },
    );

    const task = await response.json();

    if (task.completed === true) CountCompleted += 1;

    setTaskname(task.title);
    setTaskDescription(task.description);
    setIsCompleted(task.completed);
    setPriority(task.priority);
    setDueDate(
      task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : "",
    );
    setAreTasksEdit(!areTasksEdit);
  }

  async function HandleDeleteTask(id) {
    const response = await fetch(
      `https://taskflow-backend-3eeo.onrender.com/task/${id}`,
      {
        method: "DELETE",
        credentials: "include",
      },
    );
    let task=await response.json();
    if (task.completed === true) CountCompleted -= 1;
    setAreTasksEdit(!areTasksEdit);
  }

  async function HandleCheckbox(id) {
    const response = await fetch(
      `https://taskflow-backend-3eeo.onrender.com/task/checkbox/${id}`,
      {
        method: "PATCH",
        credentials: "include",
      },
    );
    const task = await response.json();
    if (task.completed == true) CountCompleted += 1;
    else CountCompleted -= 1;
    setAreTasksEdit(!areTasksEdit);

  }

  async function HandleCreateTask() {
    const response = await fetch(
      "https://taskflow-backend-3eeo.onrender.com/task",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: taskname,
          description: taskDescription,
          completed: isCompleted,
          priority: priority,
          dueDate: dueDate,
        }),
      },
    );

    setTaskname("");
    setDueDate("");
    setTaskDescription("");
    setIsCompleted(false);
    HandleFetchTasks();
  }

  async function HandleSearch() {
    const response = await fetch(
      `https://taskflow-backend-3eeo.onrender.com/task/search?title=${encodeURIComponent(search)}`,
      {
        method: "GET",
        credentials: "include",
      },
    );
    const data = await response.json();
    setTasks(data);
  }

  async function HandleFetchTasks() {
    const response = await fetch(
      "https://taskflow-backend-3eeo.onrender.com/task/alltasks",
      {
        credentials: "include",
      },
    );

    if (response.status === 401) {
      navigate("/Login");
      return;
    }

    if (!response.ok) return;
    const data = await response.json();
    setTasks(data);
  }
  async function HandleFetchPending() {
    const pendingtasks = tasks.map((task) => {
      task.completed == false;
    });
    setFilteredTasks(pendingtasks);
  }
  async function HandleFetchCompleted() {
    const Completedtasks = tasks.map((task) => {
      task.completed == true;
    });
    setFilteredTasks(Completedtasks);
  }
  useEffect(() => {
    async function fetchUser() {
      const response = await fetch(
        "https://taskflow-backend-3eeo.onrender.com/user",
        {
          credentials: "include",
        },
      );
      const fetchedUser = await response.json();
      setUser(fetchedUser);
    }
    HandleFetchTasks();
    fetchUser();
  }, []);

  useEffect(() => {
    HandleFetchTasks();
  }, [areTasksEdit]);

  return (
    <div className=" bg-[#F5F3FF] pt-5 h-full md:w-full md:h-fit pb-5">
      <NavbarLogin />
      <div className="ml-5 mt-10 w-[90%] md:ml-10">
        <h1 className="font-bold text-xl md:text-4xl mb-10">
          Hello, {user.fullname}! Manage your tasks.
        </h1>
        <div className="grid grid-cols-2 gap-5 justify-between md:flex  md:gap-20 ">
          <Infobox
            Icon={BsListTask}
            Iconcolor="purple"
            count={tasks.length}
            title="Total"
          />
          <Infobox
            Icon={IoCheckbox}
            Iconcolor="green"
            count={CountCompleted}
            title="Completed"
          />
          <Infobox
            Icon={FaClock}
            Iconcolor="orange"
            count={tasks.length - CountCompleted}
            title="Pending"
          />
        </div>

        <div className="border-2 rounded-xl p-4 my-5 bg-white max-w-full">
          <p className="text-left font-bold text-xl md:text-4xl mb-2 ">
            Add a new task
          </p>
          <br />
          <input
            type="text"
            name="title"
            placeholder="Task name"
            className="border-2 rounded-xl w-3/4  p-4 mr-2  md:text-2xl"
            value={taskname}
            onChange={(e) => setTaskname(e.target.value)}
          />
          <br />
          <br />

          <input
            type="text"
            id="input"
            name="description"
            id="input"
            placeholder="Describe your task here...."
            className="border-2 rounded-xl w-3/4 p-4 md:text-2xl"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
          />

          <br />
          <br />

          <select
            value={priority}
            className="border-2 rounded-xl p-4 w-1/2 md:w-1/3 mr-2 md:text-2xl"
            onChange={(e) => {
              setPriority(e.target.value);
            }}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
          <br />
          <br />

          <label htmlFor="date" className="text-xl font-medium md:text-2xl">
            Due Date of Task:
          </label>
          <input
            type="date"
            value={dueDate}
            className="border-2  rounded-xl p-4 md:text-2xl"
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setDueDate(e.target.value);
            }}
          />
          <br />
          <br />

          <button
            onClick={() => {
              HandleCreateTask();
            }}
            className="border-2 rounded-xl p-4  text-white bg-[#5c3eee] md:text-2xl"
          >
            Create
          </button>
        </div>

        <br />
        <div className=" gap-5 md:flex  text-xl  justify-between  ">
          <div className="nav-links w-fit p-2 flex px-5 gap-10 bg-white rounded-2xl">
            <button
              onClick={() => setFilter("All")}
              className={`text-xl md:text-3xl ${
                filter === "All" ? "underline decoration-[#7c3aed]" : ""
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("Pending")}
              className={`text-xl md:text-3xl ${
                filter === "Pending" ? "underline decoration-[#7c3aed]" : ""
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("Completed")}
              className={`text-xl md:text-3xl ${
                filter === "Completed" ? "underline decoration-[#7c3aed]" : ""
              }`}
            >
              Completed
            </button>
          </div>
          <div className="flex mt-4">
            <input
              type="text"
              value={search}
              className="border-2 rounded-xl mr-1 p-4 text-[18px] w-[95%] md:text-2xl md:w-[90%] md:h-20 bg-white "
              placeholder="Search your task here"
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
            <button
              onClick={() => HandleSearch()}
              className=" rounded-xl p-2  text-white bg-[#5c3eee]"
            >
              Search
            </button>
          </div>
        </div>

        {filteredTasks.length == 0 && (
          <p className="font-bold text-2xl p-5">No Tasks Found!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 pt-5 ">
          {filteredTasks.map((task) => {
            return (
              <div className="flex gap-5 bg-white px-5 py-2 m-1 rounded-2xl w-2/3 md:w-[90%]      ">
                <div>
                  <input
                    type="checkbox"
                    name="completed"
                    className="scale-150"
                    onClick={() => {
                      HandleCheckbox(task._id);
                    }}
                    checked={task.completed}
                  />
                </div>
                <div className="w-full">
                  <div className="flex  justify-between ">
                    <h1
                      className={`flex-1 text-gray-600 min-w-0 font-bold text-lg wrap-anywhere ${
                        task.completed ? "line-through " : ""
                      }`}
                    >
                      {task.title}
                    </h1>
                    <h3
                      className={`${task.priority == "Low" ? "text-green-600 bg-green-100 font-bold rounded-2xl h-fit p-2" : task.priority == "Medium" ? "text-yellow-600 bg-yellow-100 font-bold rounded-2xl h-fit p-2" : "text-red-600 bg-red-100 font-bold rounded-2xl h-fit p-2"}`}
                    >
                      {task.priority}
                    </h3>
                  </div>
                  <p
                    className={`min-w-0 text-gray-400 font-bold text-lg wrap-anywhere ${
                      task.completed ? "line-through" : ""
                    }`}
                  >
                    {task.description}
                  </p>
                  <h3 className="flex gap-1 py-2 text-gray-500">
                    <FaCalendarAlt className="text-xl" />
                    {task.dueDate
                      ? new Date(task.dueDate).toISOString().split("T")[0]
                      : "No deadline"}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      name="edit"
                      onClick={() => {
                        HandleEditTask(task._id);
                      }}
                      style={{ height: "40px" }}
                      className="flex text-purple-700 border-2 rounded-xl p-1"
                    >
                      <FaEdit className="text-xl " /> Edit
                    </button>
                    <button
                      name="delete"
                      onClick={() => {
                        HandleDeleteTask(task._id);
                      }}
                      style={{ height: "40px" }}
                      className="flex text-red-700 border-2 rounded-xl p-1"
                    >
                      <MdDelete className="text-xl " />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
