import { useState } from "react";
import AddTaskModal from "./AddTaskModal";
import NoTaskFound from "./NoTaskFound";
import Search from "./Search";
import TaskAction from "./TaskAction";
import TaskList from "./TaskList";

const TaskBoard = () => {
  const defaultTask = {
    id: crypto.randomUUID(),
    title: "Learn React",
    description: "React is a JS Library to build UI for web Applicaiton.",
    tags: ["JS", "python", "api"],
    priority: "High",
    isFavorite: true,
  };

  const [tasks, setTasks] = useState([defaultTask]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState(null);

  const handleAddEditTask = (newTask, isAdd) => {
    if (isAdd) {
      setTasks([...tasks, newTask]);
    } else {
      setTasks(
        tasks.map((task) => {
          if (task.id === newTask.id) {
            return newTask;
          } else {
            return task;
          }
        }),
      );
    }
    setShowAddModal(false);
  };
  const handleDeleteALLTask = () => {
    console.log("Delete task");
    // tasks.length = 0;
    setTasks([]);
    console.log(tasks);
  };

  const handleEditTask = (task) => {
    setTaskToUpdate(task);
    setShowAddModal(true);
    // const task = tasks.find((task) => task.id === id);
    console.log(task);
  };

  const handleDeleteSingleTask = (taskId) => {
    const taskAfterDelete = tasks.filter((task) => task.id !== taskId);

    setTasks(taskAfterDelete);
  };

  const handleCloseClick = () => {
    setShowAddModal(false);
    setTaskToUpdate(null);
  };

  const handleFavourite = (taskId) => {
    const updatedTask = tasks.map((task) =>
      task.id === taskId ? { ...task, isFavorite: !task.isFavorite } : task,
    );

    // Alternate
    // const taskIndex = tasks.findIndex((task) => task.id === taskId);
    // const newTasks = [...tasks];

    // newTasks[taskIndex].isFavorite = !newTasks[taskIndex].isFavorite;

    setTasks(updatedTask);
    // setTasks(newTasks);
  };

  const handleSearch = (searchTerm) => {
    const filteredSearch = tasks.filter((task) => {
      return task.title.toLowerCase().includes(searchTerm.toLowerCase());
    });

    setTasks([...filteredSearch]);
  };

  return (
    <section className="mb-20" id="tasks">
      {showAddModal && (
        <AddTaskModal
          onSave={handleAddEditTask}
          taskToUpdate={taskToUpdate}
          onCloseClick={handleCloseClick}
        />
      )}
      <div className="container">
        <div className="p-2 flex justify-end">
          <Search onSearch={handleSearch} />
        </div>

        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction
            onAddTask={() => setShowAddModal(true)}
            onDeleteALLTask={handleDeleteALLTask}
          />
          {tasks.length > 0 ? (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteSingleTask}
              onFav={handleFavourite}
            />
          ) : (
            <NoTaskFound />
          )}
        </div>
      </div>
    </section>
  );
};

export default TaskBoard;
