function handle() {
    console.log("pressed")
}

export default function Button() {
    return (
        <button onClick={handle}>
        </button>
    )
}



export default function Button() {
    function handle() {
        console.log("pressed")
    }

    return (
        <button onClick={handle}>
        </button>
    )
}

export default function Button({onClick}) {
    return <button onClick={onClick} />
}