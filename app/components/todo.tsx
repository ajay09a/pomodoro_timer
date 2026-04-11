import { useState } from "react"

export default function Todo(){
    const [task, setTask] = useState<{id:number; text:string; description:string}[]>([]);
    const [isTaskCreating, setIsTaskCreating] = useState(false);
    const [newTask, setNewTask] = useState({work:"", description: ""});

    const handleCreatingTask = ()=>{
        if(!newTask.work.trim()){
            return;
        }
        setTask((prev)=>[...prev, { id: Date.now(), text: newTask.work, description: newTask.description }])
        setNewTask({work:"",description:""});
        setIsTaskCreating(false);
    }

    const handleTaskDelete = (id:number)=>{
        setTask((prev)=>prev.filter((task) => task.id !== id));
    }

    return (
        <div>
            <div>
                <h1>Tasks</h1>
                <button>More</button>
            </div>
            {!isTaskCreating && <button onClick={()=>setIsTaskCreating(true)}>Add Task</button>}
            {isTaskCreating && (
                <div>
                    <input value={newTask.work} placeholder="Enter Task" onChange={(e)=>setNewTask((prev)=>({...prev, work: e.target.value}))}/>
                    <input value={newTask.description} placeholder="describe" onChange={(e)=>setNewTask((prev)=>({...prev, description: e.target.value}))} />
                    <button onClick={()=>setIsTaskCreating(false)}>Cancel</button>
                    <button onClick={handleCreatingTask}>Save</button>
                </div>
            )}
            <ul>
                {task?.map((t)=>(
                    <div key={t.id}>
                        <li><strong>{t.text}</strong><p>{t.description}</p></li>
                        <button onClick={()=>handleTaskDelete(t.id)}>Delete</button>
                    </div>
                ))}
            </ul>
        </div>
    )
}