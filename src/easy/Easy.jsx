import { useState } from "react";
import "../Style/style.css";


function Easy () {
    
const [sequence, setSequence] = useState([]);
const [rotateX, setRotateX] = useState(0);
const [rotateY, setRotateY] = useState(0);
const [isDraging, setIsDraging] = useState(false);
const [lastMousePosition, setLastMousePosition] = useState({x:0, y:0});
const [isOpen, setIsOpen] = useState(false);
const correctSequence = ["front", "back"];


const handleMouseDown = (e) => {
        setIsDraging(true);
        setLastMousePosition({x:e.clientX, y:e.clientY });
    
};

const handleMouseMove = (e) => {
    if(!isDraging) return;
    
    const deltaX = e.clientX - lastMousePosition.x;
    const deltaY = e.clientY - lastMousePosition.y;

    setRotateY(prev => prev + deltaX * 0.5);
    setRotateX(prev => prev - deltaY * 0.5);
    setLastMousePosition({ x:e.clientX, y:e.clientY});
};

const handleMouseUp = () => {
    setIsDraging(false);
};

    return(
        <div className="easy-container"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}>
            <div className="scene-easy">
                <div className="box-easy" style={{
                    "--rotate-x": rotateX + "deg",
                    "--rotate-y": rotateY + "deg"
                }} >
                <div className="box-face front" onClick={ () => {
                    const newSequence = [...sequence, "front"];
                    setSequence(newSequence);
                    let isCorrect = true;
                    for (let i = 0; i <newSequence.length; i++) {
                        if (newSequence[i] !== correctSequence[i]) {
                            setSequence([]);
                            isCorrect = false;
                            break;
                        }
                    }
                    if (isCorrect && newSequence.length === correctSequence.length) {
                        setIsOpen(true);
                    }
                    }} ></div>
                <div className="box-face back" onClick={ () => {
                    const newSequence = [...sequence, "back"];
                    setSequence(newSequence);
                    let isCorrect = true;
                    for (let i = 0; i < newSequence.length; i++) {
                        if (newSequence[i] !== correctSequence[i]) {
                            setSequence ([]);
                            isCorrect = false;
                            break;
                        }
                    }
                    if (isCorrect && newSequence.length === correctSequence.length) {
                        setIsOpen(true);
                    }
                }}></div>
                <div className="box-face left inactive"></div>
                <div className="box-face right inactive"></div>
                <div className="box-face top inactive"></div>
                <div className="box-face bottom inactive"></div>
                </div>
            </div>
            {isOpen && (
                <>
            <div className="win-modal-overlay"></div>
            <div className="win-modal">
                <p>Congradulation, the box is opened, tresure is yours!</p>
                <button onClick={() => window.location.reload()}>Home</button>
            </div>
            </>
            )}
        </div>
    );
}

export default Easy;