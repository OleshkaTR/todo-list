import { memo, useCallback, type Dispatch, type SetStateAction } from "react";

import { Task } from "./Task";

import type { TaskType } from "../lib/utils";

type Props = {
  tasks: TaskType[];
  setTodoList: Dispatch<SetStateAction<TaskType[]>>;
}

export const TaskList = memo(({ tasks, setTodoList }: Props) => {
  const handleTaskCheckToggle = useCallback((taskId: string) => {
    setTodoList((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, isDone: !task.isDone }
          : task
      )
    );
  }, [setTodoList]);

  const handleTaskDelete = useCallback((taskId: string) => {
    setTodoList((prev) => prev.filter((task) => task.id !== taskId));
  }, [setTodoList]);

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        <Task
          key={task.id}
          id={task.id}
          description={task.description}
          isDone={task.isDone}
          createdAt={task.createdAt}
          onDelete={handleTaskDelete}
          onToggle={handleTaskCheckToggle}
        />
      ))}
    </ul>
  );
});
