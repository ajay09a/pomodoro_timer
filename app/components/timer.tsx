import { useState, useEffect } from "react"

export default function Timer(){
    const [isRunning, setIsRunning] = useState(false);
    const [pomoTimer, setPomoTimer] = useState(25*60);

    useEffect(()=>{
        if(!isRunning){
            return;
        }
        const interval = setInterval(() => {
            setPomoTimer((prev) => {
                if (prev === 0) {
                clearInterval(interval);
                return 0;
                }
                return prev - 1;
            });
            }, 1000);

            return () => clearInterval(interval);

    },[isRunning])

    const formatTime = (pomoTimer:number) => {
        const minutes = Math.floor(pomoTimer / 60);
        const seconds = pomoTimer % 60;
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    };
    return (
        <div>
            <div className="select-section">
                <button onClick={()=>{setPomoTimer(25*60); setIsRunning(false)}}>Pomodoro</button>
                <button onClick={()=>{setPomoTimer(5*60); setIsRunning(false)}}>Short Break</button>
                <button onClick={()=>{setPomoTimer(15*60); setIsRunning(false)}}>Long Break</button>
            </div>
            <h1>{formatTime(pomoTimer)}</h1>
            <button className="start-btn" onClick={()=>setIsRunning(!isRunning)}>{isRunning?"Pause":"Start"}</button>
        </div>
    )
}