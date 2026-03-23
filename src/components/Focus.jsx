import { useRef } from 'react'
import '../App.css'

const Focus = () => {
    const inputRef = useRef(null);

    const handleFocus = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div>
            <input ref={ inputRef } type="text" placeholder='Ponme texto :)' />
            <button onClick={handleFocus}>Poner Focus</button>
        </div>
    )
}

export default Focus;