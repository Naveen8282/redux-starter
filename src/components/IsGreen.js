import { useState } from "react";

function IsGreen(){
 const [state,setState]=useState("false");

 function handleclick(){
    setState(!state)
 }
    return(
        <div>
            <h1>The status is {state ? "ON": "OFF"}</h1>
            <button onClick={handleclick}>switch</button>
        </div>
    )
}

export default IsGreen;