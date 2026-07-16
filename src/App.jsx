import './App.css'
import Header from "./components/Header.jsx";
import {useState} from "react";
import LeftSide from "./components/LeftSide.jsx";



function App() {
    const [tab, setTab] = useState('games')

    return (
        <>
            <Header />

            <main>
                <LeftSide active={tab} onChange = {(current) => setTab(current)} />
                {tab === 'games' && (
                    <>
                        <h1>games</h1>
                    </>
                )}
                {tab === 'settings' && (
                    <>
                        <h1>settings</h1>
                    </>
                )}
            </main>
        </>
    )
}

export default App
