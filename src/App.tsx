import { useEffect, useMemo, useState } from 'react';

import { TaskList } from './components/TaskList';
import { Form } from './components/TaskForm';

export type TaskType = {
  id: string;
  description: string;
  createdAt: string;
  isDone: boolean;
};

const localStorageKey = 'todoList';

function App() {
  const [todoList, setTodoList] = useState<TaskType[]>(() => {
    const savedTodoList = localStorage.getItem(localStorageKey);
    return savedTodoList ? JSON.parse(savedTodoList) : []
  });

  const pendingTasks = useMemo(
    () => todoList.filter((task) => !task.isDone),
    [todoList]
  );

  const doneTasks = useMemo(
    () => todoList.filter((task) => task.isDone),
    [todoList]
  );

  useEffect(() => {
    localStorage.setItem(localStorageKey, JSON.stringify(todoList));
  }, [todoList]);

  return (
    <div className='d-flex flex-column gap-3'>
      <header>
        <h1 className='text-center'>Todolist App</h1>
      </header>

      <main className='d-flex flex-column gap-3'>
        <Form setTodoList={setTodoList} />

        <hr className='hr my-0' />

        <section>
          {pendingTasks.length
            ? (
              <TaskList
                tasks={pendingTasks}
                setTodoList={setTodoList}
              />
            )
            : <p className='text-center'>You don't have any tasks yet.</p>
          }
        </section>

        {!!doneTasks.length && (
          <section>
            <h4 className='mb-2'>Done</h4>

            <TaskList
              tasks={doneTasks}
              setTodoList={setTodoList}
            />
        </section>
        )}
      </main>
    </div>
  );
}

export default App
