import { useState, useEffect } from "react"

type Props = {
  activeTaskId: number | null;
  onComplete: () => void;
};

export default function Timer({activeTaskId, onComplete}: Props){
    const [isRunning, setIsRunning] = useState(false);
    const [pomoTimer, setPomoTimer] = useState(25*60);
    const [mode, setMode] = useState<"pomodoro" | "short" | "long">("pomodoro");

    useEffect(()=>{
        if(!isRunning){
            return;
        }
        if(mode === "pomodoro" && !activeTaskId){
            setIsRunning(false);
        }
        const interval = setInterval(() => {
            setPomoTimer((prev) => {
                if(prev === 1){
                    onComplete();
                }
                if (prev === 0) {
                clearInterval(interval);
                return 0;
                }
                return prev - 1;
            });
            }, 1000);

            return () => clearInterval(interval);

    },[isRunning, onComplete])

    const formatTime = (pomoTimer:number) => {
        const minutes = Math.floor(pomoTimer / 60);
        const seconds = pomoTimer % 60;
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    };
    return (
        <div className="pomodoro">
            <div className="select_pomotimer_section">
                <button onClick={()=>{setMode("pomodoro"); setPomoTimer(25*60); setIsRunning(false)}}>Pomodoro</button>
                <button onClick={()=>{setMode("short"); setPomoTimer(5*60); setIsRunning(false)}}>Short Break</button>
                <button onClick={()=>{setMode("long"); setPomoTimer(15*60); setIsRunning(false)}}>Long Break</button>
            </div>
            <h1 className="timer_screen">{formatTime(pomoTimer)}</h1>
            <button className="start-btn" onClick={()=>setIsRunning((prev)=>!prev)} disabled={mode==="pomodoro" &&!activeTaskId}>{isRunning?"Pause":"Start"}</button>
            {mode==="pomodoro" && !activeTaskId && <p>Select a task to start</p>}
        </div>
    )
}