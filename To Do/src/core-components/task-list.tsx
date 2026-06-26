import Button from "../components/button";
import PlusIcon from "../assets/icons/plus.svg?react";
import TaskItems from "./task-items";
import useTasks from "../hooks/use-tasks";
import { TaskState } from "../models/task";

export default function TaskList() {
  const { tasks, prepareTask, updateTask, updateTaskStatus, deleteTask } = useTasks();

  function handleNewTask() {
    prepareTask();
  }

  return (
    <>
      <section>
        <Button
          icon={PlusIcon}
          className="w-full"
          onClick={handleNewTask}
          disabled={tasks.some((task) => task.state === TaskState.Creating)}
        >
          Nova Tarefa
        </Button>
      </section>
      <section className="space-y-2">
        {tasks.map((task) => (
          <TaskItems
            key={task.id}
            task={task}
            updateTask={updateTask}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
        ))}
      </section>
    </>
  );
}
