import { useState } from "react"
import { Task } from "../page";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  activeTaskId: number | null;
  setActiveTaskId: React.Dispatch<React.SetStateAction<number | null>>;
  deleteTask: (id: number) => void;
};

export default function Todo({tasks, setTasks, activeTaskId, setActiveTaskId, deleteTask}: Props){
    const [isTaskCreating, setIsTaskCreating] = useState(false);
    const [newTask, setNewTask] = useState({work:"", description: ""});
    const [warning, setWarning] = useState("");
    const [activeNote, setActiveNote] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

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

    const deleteAllTasks = () => {
        setTasks([]);
        setActiveTaskId(null);
    };

    const deleteCompletedTasks = () => {
        setTasks((prev) => prev.filter((t) => !t.completed));
    };

    return (
        <div className="todo">
            <div className="todo_header">
                <h1>Tasks</h1>
                <button onClick={() => setShowMenu((prev) => !prev)}>More</button>
                {showMenu && (
                    <div className="more_menu">
                        <button onClick={()=>{deleteAllTasks(); setShowMenu((prev) => !prev)}}>Clear all Tasks</button>
                        <button onClick={()=>{deleteCompletedTasks(); setShowMenu((prev) => !prev)}}>Clear finished Tasks</button>
                        <button onClick={() => {setActiveTaskId(null); setShowMenu((prev) => !prev)}}>Clear Active Task</button>
                    </div>
                )}
            </div>
            {!isTaskCreating && <button className="new_task_btn" onClick={()=>setIsTaskCreating(true)}>Add Task</button>}
            {isTaskCreating && (
                <div className="new_task_section">
                    <input value={newTask.work} placeholder="Enter Task" onChange={(e)=>setNewTask((prev)=>({...prev, work: e.target.value}))}/>
                    {activeNote?
                        <input value={newTask.description} placeholder="Some notes..." onChange={(e)=>setNewTask((prev)=>({...prev, description: e.target.value}))} />
                        :
                        <button className="add_note_inside_task" onClick={()=>setActiveNote(true)}>Add Note</button>
                    }
                    <div className="new_task_section_btn">
                        <button onClick={()=>setIsTaskCreating(false)}>Cancel</button>
                        <button onClick={handleCreatingTask}>Save</button>
                    </div>
                </div>
            )}
            {warning && <p>{warning}</p>}
            <ul className="tasks">
                {tasks?.map((t)=>(
                    <li className={`task ${t.completed ? "completed" : ""}`} key={t.id}>
                        <strong>{t.text}</strong><p>{t.description}</p>
                        {t.completed && <span>Completed</span>}
                        <div className="task_btn">
                            <button className={t.completed?"disabled-btn":""} onClick={()=>handleTaskStart(t.id)} disabled={t.completed}>Start</button>
                            <button onClick={()=>deleteTask(t.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}