import { useEffect, useRef, useState } from "react";
import "./reflex.css";

const loadGame = () => {
    try {
        const saved = JSON.parse(sessionStorage.getItem("reflexGame"));
        return saved?.status === "waiting" || saved?.status === "ready"
            ? { ...saved, status: "idle" }
            : saved || { status: "idle", reactionTime: null, attemptCount: 0 };
    } catch {
        return { status: "idle", reactionTime: null, attemptCount: 0 };
    }
};

export default function ReflexGame() {
    const [game, setGame] = useState(loadGame);
    const timeStart = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        sessionStorage.setItem("reflexGame", JSON.stringify(game));
    }, [game]);

    useEffect(() => {
        return () => clearTimeout(timeoutRef.current);
    }, []);

    const startGame = () => {
        clearTimeout(timeoutRef.current);
        timeStart.current = null;
        setGame((previous) => ({
            status: "waiting",
            reactionTime: null,
            attemptCount: previous.attemptCount + 1,
        }));
        timeoutRef.current = setTimeout(() => {
            setGame((previous) => ({ ...previous, status: "ready" }));
            timeStart.current = Date.now();
            timeoutRef.current = setTimeout(() => {
                setGame((previous) => ({ ...previous, status: "miss" }));
                timeStart.current = null;
            }, 5000);
        }, Math.random() * 2000 + 1000);
    };

    const targetFire = () => {
        if (game.status === "ready") {
            clearTimeout(timeoutRef.current);
            setGame((previous) => ({
                ...previous,
                status: "hit",
                reactionTime: Date.now() - timeStart.current,
            }));
        } else if (game.status === "waiting") {
            clearTimeout(timeoutRef.current);
            setGame((previous) => ({ ...previous, status: "miss" }));
        } else {
            startGame();
        }
    };

    return (
        <main>
            <div className="game-container">
                <button onClick={startGame}>Start Game</button>
                <div className="game-area">
                    <div className={`target ${game.status}`} onClick={targetFire}></div>
                </div>
                <div className="scoreboard">
                    <p>Score: <span id="score">{game.reactionTime ? `${game.reactionTime} ms` : "0"}</span></p>
                    <p>Attempts: <span id="attempts">{game.attemptCount}</span></p>
                    <p className="message">{game.status === "hit" && "Hit!"}{game.status === "miss" && "Miss!"}</p>
                </div>
            </div>
        </main>
    );
}