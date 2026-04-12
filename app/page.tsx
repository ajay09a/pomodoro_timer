"use client";

import { useState, useEffect } from "react";
import Timer from "./components/timer";
import Todo from "./components/todo";
import "./globals.css"

export type Task = {
  id: number;
  text: string;
  description: string;
  completed: boolean;
};


export default function Home(){
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);

  const completeTask = (id: number)=>{
    setTasks((prev)=>prev.map((t)=>t.id === id ? {...t, completed: true}:t));
  }

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));

    if (activeTaskId === id) {
      setActiveTaskId(null);
    }
  };

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  
  return (
    <main className="main">
      <h1 className="title">Pomodoro</h1>
      <Timer
      activeTaskId = {activeTaskId}
      onComplete = {()=>{
        if(activeTaskId !== null){
          completeTask(activeTaskId);
          setActiveTaskId(null);
        }
      }}
      />
      <Todo
      tasks = {tasks}
      setTasks = {setTasks}
      activeTaskId = {activeTaskId}
      setActiveTaskId = {setActiveTaskId}
      deleteTask = {deleteTask}
      />
    </main>
  )
}