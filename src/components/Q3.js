import { useState } from "react";

const Q3=()=>{
 const [name,setname]= useState("");
 function handlesubmit(){
    return(
        setname("")
    )
 }
return(
    
    <>
    <form onSubmit={handlesubmit}>
        <p>Enter your name</p>
        <input placeholder="your name" value={name} onChange={(e)=>setname(e.target.value)}></input>
        <button type="submit">Submit</button>
        <p>{name}</p>
        </form>
    </>
)
}

export default Q3