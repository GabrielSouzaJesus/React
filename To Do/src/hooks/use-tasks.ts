import useLocalStorage from "./use-local-storage";
import { TASKS_KEY, TaskState, type Task } from "../models/task";

export default function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, []);

  const visibleTasks = tasks.filter(
    (task) => task.state === TaskState.Creating || task.title.trim().length > 0
  );

  function prepareTask() {
    setTasks([
      ...tasks,
      {
        id: Math.random().toString(36).substring(2, 9),
        title: "",
        state: TaskState.Creating,
      },
    ]);
  }

  function updateTask(id: string, payload: { title: Task["title"] }) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, state: TaskState.Created, ...payload } : task
      )
    );
  }

  function updateTaskStatus(id: string, concluded: boolean) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, concluded } : task)));
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return {
    tasks: visibleTasks,
    createdTasksCount: tasks.filter((task) => task.state === TaskState.Created).length,
    concludedTasksCount: visibleTasks.filter((task) => task.concluded).length,
    prepareTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  };
}
