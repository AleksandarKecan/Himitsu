import { useState } from "react";
import "../Style/style.css";


function Hard () {
    
const [sequence, setSequence] = useState([]);
const [rotateX, setRotateX] = useState(0);
const [rotateY, setRotateY] = useState(0);
const [isDraging, setIsDraging] = useState(false);
const [lastMousePosition, setLastMousePosition] = useState({x:0, y:0});
const [isOpen, setIsOpen] = useState(false);
const correctSequence = ["front", "back", "right", "left", "top", "bottom"];


const handleMouseDown = (e) => {
    console.log("mouse down", e.target);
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
const handleClick = (face) => {
    const newSequence = [...sequence, face];
    setSequence(newSequence);
    let isCorrect = true;
    for (let i = 0; i < newSequence.length; i++) {
        if (newSequence[i] !== correctSequence[i] ){
            setSequence([]);
            isCorrect = false;
            break;
        }
    }
    if (isCorrect && newSequence.length === correctSequence.length){
        setIsOpen(true);
    }
};

    return(
        <div className="hard-container"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            >
            <div className="scene-hard">
                <div className="box-hard" style={{
                    "--rotate-x": rotateX + "deg",
                    "--rotate-y": rotateY + "deg"
                }} >
        <div className="box-face front" onClick={ () => handleClick("front")}></div>
        <div className="box-face back" onClick={ () => handleClick("back")}></div>
        <div className="box-face right" onClick={ () => handleClick("right")}></div>
        <div className="box-face left" onClick={ () => handleClick("left")}></div>
        <div className="box-face top" onClick={ () => handleClick("top")}></div>
        <div className="box-face bottom" onClick={ () => handleClick("bottom")}></div>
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

export default Hard;