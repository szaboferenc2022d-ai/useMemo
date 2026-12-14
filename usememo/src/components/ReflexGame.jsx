import { useState, useRef } from "react";
import "./reflex.css";

export default function ReflexGame() {
    const [status, setStatus] = useState("idle");
    const timeStart = useRef(null);


    const startGame = () => {
        setStatus("waiting");
        setTimeout(() => {
            setStatus("ready");
            timeStart.current = Date.now();
        }, Math.random() * 2000 + 1000);
    }

    const targetFire = () => {
        if (status === "ready") {
            setStatus("hit");
            const reactionTime = Date.now() - timeStart.current;
            alert(`Reaction time: ${reactionTime} ms`);
        } else if (status === "waiting") {
            setStatus("miss");
        }
    };

  return (
    <main>
        <div className="game-container">
            <button className="start-button" onClick={startGame}>
                Start Game
            </button>
            <div className="game-area">
                <div className={`target ${status}`} onClick={targetFire}></div>
            </div>
            <div className="scoreboard">
                <p>Score: <span id="score">0</span></p>
                <p>Time: <span id="time">30</span> seconds</p>
                <p className="message">{status === "hit" && "Hit!"}{status === "miss" && "Miss!"}</p>
            </div>
        </div>
    </main>
  );
}