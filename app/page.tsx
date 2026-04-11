"use client";

import Timer from "./components/timer";
import Todo from "./components/todo";

export default function Home(){
  return (
    <main className="main">
      <h1 className="title">Pomodoro</h1>
      <Timer/>
      <Todo/>
    </main>
  )
}