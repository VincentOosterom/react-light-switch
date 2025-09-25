import React from 'react';
import './App.css';
import {useState} from 'react'

function App() {
    const [isLightOn, setIsLightOn] = useState(false);

    const toggleLightOn = () => {
        setIsLightOn(prevState => {
            const newState = !prevState;
            console.log("Licht aan", newState);
            return newState;

        })
    }


    return (
        <main className={isLightOn ? 'on' : 'off'}>
            <section>
                <div className="dot"></div>
                <button type="button" onClick={toggleLightOn}>Turn on/off</button>
            </section>
        </main>
    );
}

export default App;
