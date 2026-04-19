import { useState } from "react"
function Q1(){
    const [state,setState]=useState(0);
    const [minus,setminus]=useState(state);
    function handlecplus(){
        setState(state+1);
    }
    function handleminus(){
        setState(state-1);
    }
    return(
        <div>
            <h1>{state}</h1>
            <button onClick={handlecplus}>Increment</button>
            <button onClick={handleminus}>Decrement</button>
        </div>
    )
}
export default Q1