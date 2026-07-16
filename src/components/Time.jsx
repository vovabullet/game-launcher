import {useState} from "react";

export default function Time() {
    const [time, setTime] = useState(new Date());

    setInterval(() => {
        setTime(new Date())
    }, 1000)


    return <span>{time.toLocaleTimeString()}</span>
}