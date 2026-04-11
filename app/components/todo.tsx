import { useState } from "react"
import { Task } from "../page";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  activeTaskId: number | null;
  setActiveTaskId: (id: number) => void;
  deleteTask: (id: number) => void;
};

export default function Todo({tasks, setTasks, activeTaskId, setActiveTaskId, deleteTask}: Props){
    const [isTaskCreating, setIsTaskCreating] = useState(false);
    const [newTask, setNewTask] = useState({work:"", description: ""});
    const [warning, setWarning] = useState("");

    const handleCreatingTask = ()=>{
        if(!newTask.work.trim()){
            return;
        }
        setTasks((prev)=>[...prev, { id: Date.now(), text: newTask.work, description: newTask.description, completed: false }])
        setNewTask({work:"",description:""});
        setIsTaskCreating(false);
    }

    const handleTaskStart = (id: number) =>{
        if(activeTaskId){
            setWarning("Task is already running. First finish that task then move on to next task")
            setTimeout(() => {
                setWarning("");
            }, 5000);
        }
        else{
            setActiveTaskId(id)
        }
    }

    return (
        <div className="todo">
            <div className="todo_header">
                <h1>Tasks</h1>
                <button>More</button>
            </div>
            {!isTaskCreating && <button className="new_task_btn" onClick={()=>setIsTaskCreating(true)}>Add Task</button>}
            {isTaskCreating && (
                <div className="new_task_section">
                    <input value={newTask.work} placeholder="Enter Task" onChange={(e)=>setNewTask((prev)=>({...prev, work: e.target.value}))}/>
                    <input value={newTask.description} placeholder="describe" onChange={(e)=>setNewTask((prev)=>({...prev, description: e.target.value}))} />
                    <button onClick={()=>setIsTaskCreating(false)}>Cancel</button>
                    <button onClick={handleCreatingTask}>Save</button>
                </div>
            )}
            {warning && <p>{warning}</p>}
            <ul className="tasks">
                {tasks?.map((t)=>(
                    <li className="task" key={t.id}>
                        <strong>{t.text}</strong><p>{t.description}</p>
                        <div className="task_btn">
                            <button onClick={()=>handleTaskStart(t.id)}>Start</button>
                            <button onClick={()=>deleteTask(t.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}