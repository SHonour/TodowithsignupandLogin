import { useState, useEffect } from "react";
import remove from "../assets/remove.svg";
import axios, { Axios } from "axios";
import tomorrow from "../components/date";

function Todo() {
  const [value, setValue] = useState("");
  const [task, setTask] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const users = JSON.parse(localStorage.getItem("userDetails"));

  useEffect(() => {
    async function fetchTask() {
      try {
        const { data } = await axios.get(
          "https://global-be.onrender.com/api/tasks/",
          { headers: { Authorization: `Bearer ${users?.token}` } },
        );
        setTask(data.tasks);
      } catch (error) {
        console.log(error.message);
      }
    }
    if (users?.token) fetchTask();
  }, [users?.token, refresh]);

  async function createTask({ title, description, dueDate }) {
    try {
      await axios.post(
        "https://global-be.onrender.com/api/tasks/",
        {
          title,
          description,
          dueDate,
        },
        {
          headers: { Authorization: `Bearer ${users?.token}` },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async function taskDelete(id) {
    try {
      axios.delete(`https://global-be.onrender.com/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${users?.token}` },
      });
    } catch (error) {
      console.log(error.message);
    }
  }

  async function taskComplete(id, isCompleted) {
    try {
      await axios.patch(
        `https://global-be.onrender.com/api/tasks/${id}/complete`,
        { isCompleted },
        { headers: { Authorization: `Bearer ${users?.token}` } },
      );
    } catch (error) {
      console.log(error.message);
    }
  }

  async function addTask() {
    if (value.trim() === "") return;
    await createTask({
      title: value,
      description: value,
      dueDate: tomorrow,
    });
    setRefresh((prev) => !prev);
    setValue("");
  }

  function deleteTask(id) {
    setTask((prev) =>
      prev.filter((task) => {
        return task._id !== id;
      }),
    );
    taskDelete(id);
  }

  function toggleCheck(id) {
    setTask((prev) =>
      prev.map((task) => {
        if (task._id === id) {
          taskComplete(id, !task.isCompleted);
          return { ...task, isCompleted: !task.isCompleted };
        }
        return task;
      }),
    );
  }

  const sortedTasks = [...task].sort((a, b) => a.isCompleted - b.isCompleted);

  return (
    <div className="w-full flex flex-col mt-26 items-center">
      <div>
        <h1 className="text-2xl font-bold mb-[14.87px] mr-auto">
          Honour, here are your TO-DOs
        </h1>
        <div className="flex gap-1.75">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            placeholder="Add new task"
            className="placeholder:text-base border-b focus:outline-none placeholder:text-[#DEDBDB] placeholder:font-medium w-105 "
          />

          <p
            onClick={addTask}
            className="bg-[#232323] text-[35.25px] font-medium text-[#FFFFFF] w-[36.72px] h-[35.99px] rounded-[5.88px] flex items-center justify-center hover:cursor-pointer"
          >
            +
          </p>
        </div>

        <ul className="mt-8.5 flex flex-col gap-2.75">
          {sortedTasks.map((todo) => {
            return (
              <li
                key={todo._id}
                className={`w-116.5 h-13.25 border border-[#000000] rounded-md text-base font-medium flex items-center px-4 ${todo.isCompleted ? "text-[#B3B0B0] line-through " : "text-black"}"}`}
              >
                <input
                  type="checkbox"
                  className={`mr-3.75  ${todo.isCompleted ? "accent-[#B3B0B0]" : "accent-white"} `}
                  checked={todo.isCompleted}
                  onChange={() => toggleCheck(todo._id)}
                />
                {todo.title}
                <div
                  className={`hover:cursor-pointer ml-auto  ${todo.isCompleted && "hidden"}`}
                  onClick={() => deleteTask(todo._id)}
                >
                  <img src={remove} alt="remove" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
