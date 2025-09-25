import { memo, useState, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from "react";

import type { TaskType } from "../App";

import { getFormattedCurrentTime } from "../lib/utils";

type Props = {
  setTodoList: Dispatch<SetStateAction<TaskType[]>>;
};

export const Form = memo(({ setTodoList }: Props) => {
  const [taskDescription, setTaskDescription] = useState('');
  const [error, setError] = useState('');

  const handleTaskDescriptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTaskDescription(event.target.value);
    setError('');
  };

  const isValidTask = (value: string) => {
    const pattern = /^(?!\d+$).{3,}$/;

    return pattern.test(value.trim());
  };

  const handleTaskCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValidTask(taskDescription)) {
      if (taskDescription.trim().length < 3) {
        setError("Task must be at least 3 characters.");
      } else if (/^\d+$/.test(taskDescription.trim())) {
        setError("Task cannot be only numbers.");
      } else {
        setError("Invalid task description.");
      }
      return;
    }

    const task: TaskType = {
      id: Date.now().toString(),
      description: taskDescription,
      isDone: false,
      createdAt: getFormattedCurrentTime()
    };

    setTodoList((prev) => [...prev, task]);
    setTaskDescription('');
    setError('');
  };

  const disabled = !taskDescription.trim();

  const handleInputClear = () => {
    setTaskDescription('');
    setError('');
  };

  return(
    <form
      onSubmit={handleTaskCreate}
      className="d-flex justify-content-between gap-2 overflow-hidden"
    >
      <div className="w-100">
        <div className="position-relative">
          <input
            autoFocus
            required
            type="text"
            value={taskDescription}
            onChange={handleTaskDescriptionChange}
            placeholder="New task"
            name="description"
            className={`form-control shadow-none create-input ${error ? "is-invalid" : ""}`}
          />

          {!!taskDescription && (
            <button
              type="button"
              onClick={handleInputClear}
              className="clear-btn close"
              aria-label="Close"
            >
              <i className="bi bi-x"></i>
            </button>
          )}
        </div>

        {error && <div className="invalid-feedback d-block">{error}</div>}
      </div>

      <button
        type="submit"
        disabled={disabled}
        className={`btn ${disabled ? 'btn-secondary' : 'btn-primary'} create-btn flex-shrink-0`}
        aria-label="Close"
      >
        <i className="bi bi-plus"></i>
      </button>
    </form>
  );
});
