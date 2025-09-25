import { useEffect, useMemo, useState } from 'react';

import { TaskList } from './components/TaskList';
import { Form } from './components/TaskForm';

import { getTasksByStatus, type TaskType } from "./lib/utils";

const localStorageKey = 'todoList';

function App() {
  const [todoList, setTodoList] = useState<TaskType[]>(() => {
    const savedTodoList = localStorage.getItem(localStorageKey);
    return savedTodoList ? JSON.parse(savedTodoList) : []
  });

  const pendingTasks = useMemo(() => getTasksByStatus(todoList, false), [todoList]);

  const doneTasks = useMemo(() => getTasksByStatus(todoList, true), [todoList]);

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
            : <p className='text-center'>You have no unfinished tasks.</p>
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
