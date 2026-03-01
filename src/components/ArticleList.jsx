import { useState } from "react"

export default function ArticleList() {
    const [newtask, setNewTask] = useState(" ");

    const [task, setTask] = useState([
        "gerazione X",
        "sanremo 2026",
        "scudetto "
    ])

    function addTask(event) {
        event.preventDefault();
        setTask([...task, newtask]);
        setNewTask(" ");
    }

    function remuveTask(index) {
        const trimmedTask = task.filter((element, i) => {
            return index !== i;
        })
        setTask(trimmedTask);
    }

    return (
        <div>
            <ul>
                {task.map((singleTask, indice) => {
                    return (
                        <li
                            key={indice}
                        >
                            {singleTask}
                            <button
                                onClick={() => { remuveTask(indice) }}>
                                x
                            </button>
                        </li>
                    )
                })}
            </ul>
            <form onSubmit={addTask}>
                <input
                    type="text"
                    value={newtask}
                    onChange={event => {
                        setNewTask(event.target.value);
                    }}
                />
                <button type="summit">
                    Invia
                </button>
            </form>

        </div>
    )
}