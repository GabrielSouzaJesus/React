import React from "react";
import useLocalStorage from "./use-local-storage";
import { deley } from "../helpers/utils";
import { TASKS_KEY, type Task } from "../models/task";

export default function useTask() {
  const [tasksData] = useLocalStorage<Task[]>(TASKS_KEY, []);
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [isloadingTasks, setIsLoadingTasks] = React.useState(true);

  async function fetchTasks() {
    if (isloadingTasks) {
      await deley(2000);
      setIsLoadingTasks(false);
    }
    setTasks(tasksData);
  }

  React.useEffect(() => {
    fetchTasks();
  }, [tasksData]);

  return {
    tasks,
    fetchTasks,
  };
}
