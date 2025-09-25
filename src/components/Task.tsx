import { memo } from "react";

type Props = {
  id: string;
  description: string;
  isDone: boolean;
  createdAt: string;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

export const Task = memo(({
  id,
  description,
  isDone,
  createdAt,
  onDelete,
  onToggle
}: Props) => {
  const handleToggle = () => onToggle(id);

  const handleTaskDelete = () => onDelete(id);

  return (
    <li className="list-group-item d-flex align-items-center gap-3 justify-content-between">
      <div className="d-flex align-items-center gap-2 overflow-hidden">
        <input
          type="checkbox"
          checked={isDone}
          onChange={handleToggle}
        />

        <p className="text-truncate" style={{ color: isDone ? '#a3a3a3' : 'black'}}>{description}</p>
      </div>

      <div className="d-flex align-items-center gap-2 flex-shrink-0">
        <p>{createdAt}</p>

        <button
          type="button"
          className="delete-btn"
          onClick={handleTaskDelete}
        >
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </li>
  );
});
