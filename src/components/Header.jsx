import {version} from "../../data.js";
import Time from "./Time.jsx";


export default function Header() {
    return (
        <header style={{}}>
            <div style={{display: 'flex'}}>
                <a href={""}><img src={'./src/assets/react.svg'}/></a>
                <h2 style={{margin: 'auto', marginLeft: '1rem'}}> Game Launcher </h2>
            </div>

            <Time/>

            <span>version: {version}</span>
        </header>
    )
}