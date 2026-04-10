"use client";

import Timer from "./components/timer";

export default function Home(){
  return (
    <main className="main">
      <h1 className="title">Pomodoro</h1>
      <Timer/>
    </main>
  )
}