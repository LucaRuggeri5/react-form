import { useState } from 'react'

function MyMain() {

    const initialArticle = ['Per sbaglio ho evocato Totti', 'Diprè è stato rapito', 'Uomo crede che il Wrestling sia reale', 'Signora, i limoniii'];

    const [tasks, setTasks] = useState(initialArticle);
    const [newTask, setNewTask] = useState('');

    const addTask = e => {
        e.preventDefault();
        const cleanTask = newTask.trim();
        const updatedTasks = [...tasks, cleanTask];
        setTasks(updatedTasks);
        setNewTask('');
    }

    const removeTask = i => {
        const updatedTasks = tasks.filter((task, taskIndex) => {
            return taskIndex !== i
        });
        setTasks(updatedTasks);
    }

    return (
        <>
            <form onSubmit={addTask}>
                <input type="text"
                    placeholder='Inserisci un nuovo articolo'
                    value={newTask}
                    onChange={(e) => { setNewTask(e.target.value) }}
                />
                <button type='submit'>Inserisci articolo</button>
            </form>
            <ul>
                {tasks.map((task, index) => (
                    <li
                        key={index}>
                        {task}
                        <button onClick={() => removeTask(index)}>
                            <i class="fa-solid fa-trash fa-xs"></i>
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default MyMain