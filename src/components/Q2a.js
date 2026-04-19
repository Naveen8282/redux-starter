import { useState } from "react"


const Q2a=()=>{

    const [fruits,setFruits]= useState(["Apple","Banana", "Mango"]);
    function AddFruit(){
        return(setFruits(x=>x.concat("orange")))
        
    }

    return(
        <div>
            <p>Fruits</p>
            <ul>
                {fruits.map((fruit, index)=>(
                    <li key={fruit+index}>{fruit}</li>
                ))}
            </ul>
            <button onClick={AddFruit}>ADD</button>
        </div>
    )
}

export default Q2a