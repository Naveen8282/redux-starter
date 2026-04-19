import { useState } from "react"
const Test1=()=>{
    
const [state,setState]=useState(1,2,3,4);

function handlefilter(e){
    setState((e)=>e.target.value+state)
    
 }
return(
    <>
    <form onSubmit={handlefilter}>
        <input onChange={e=>e.target.value}></input>
        <button type="submit">Add Item</button>
        
    </form>
    <p>{state}</p>
    </>
)
}

export default Test1