import { useState } from "react";
import Easy from "../easy/Easy";
import Medium from "../medium/Medium";
import Hard from "../hard/Hard";

function Home () {
    
    const [showAbout, setShowAbout] = useState(false);
    const [showNewGame, setShowNewGame] = useState(false);
    const [gameStarted, setGameStarted] = useState(null);

    return(
        <>
        {!gameStarted && (
            <>
            <div className="scene">
            <div className="box">
            <div className="box-face front">Front</div>
            <div className="box-face back">Back</div>
            <div className="box-face left">Left</div>
            <div className="box-face right">Right</div>
            <div className="box-face top">Top</div>
            <div className="box-face bottom">Bottom</div>
            </div>
            </div>
        <div className="home-buttons">
            <button className="about-button" onClick={() => setShowAbout(true)} >About</button>
            <button className="new-game-button" onClick={() => setShowNewGame(true)}>New Game</button>
        </div>
        {showAbout && (
            <>
            <div className="modal-overlay" onClick={() => setShowAbout(false)}></div>
            <div className="modal">
            <button className="about-closing-button" onClick={() => setShowAbout(false)}>X</button>
            <p>Himitsu is a traditional Japanese puzzle game inspired by secret wooden mechanisms.Players must slide hidden panels in the correct sequence to unlock the solution.Originating from Hakone, it blends craftsmanship, mystery, and logical thinking into a unique interactive challenge.</p>
            </div>
            </> 
        )}
            {showNewGame && (
                <>
                <div className="modal-new-game-overlay" onClick={() => setShowNewGame(false)}>
                <div className="modal-new-game">
                <button className="new-game-closing-button" onClick={() => setShowNewGame(false)}>X</button>
                <button className="easy-button" onClick={() => {setShowNewGame(false); setGameStarted("easy")}}>Easy</button>
                <button className="medium-button" onClick={() => {setShowNewGame(false); setGameStarted("medium")}}>Medium</button>
                <button className="hard-button" onClick={() => {setShowNewGame(false); setGameStarted("hard")}}>Hard</button>
                </div>
                </div>
                </>
            )}
            </>
        )}
        
            {gameStarted === "easy" && <Easy />}
            {gameStarted === "medium" && <Medium />}
            { gameStarted === "hard" && <Hard />}
            </>
        );
}

export default Home;