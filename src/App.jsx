import React from 'react';
import './App.css';
import {useState} from 'react'

function App() {
    const [isLightOn, setIsLightOn] = useState(false);
    console.log(isLightOn)



    return (
        <main className={isLightOn === false ? 'on' : 'off'}>
            <section>
                <div className="dot"></div>
                <button type="button" onClick={()=> setIsLightOn(!isLightOn)}>
                    {isLightOn === true ? 'Turn on' : 'Turn off'}
                </button>
            </section>
        </main>
    )
}

export default App;
