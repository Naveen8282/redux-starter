import { use, useState } from "react";
const WelcomeMessage=(props)=>{
    const [count,setCount] = useState(0);
    const [input,setInput] = useState("");
    const names=['Naveen','Sonu','Sanjay','Vimal'];

    
    return(
        <div>
            <h1>Hello,{props.name}</h1>
            <button onClick={()=>{setCount(count+1)}}>Count : {count}</button>

            <br></br>
            <br></br>

            <input onChange={(e)=>{setInput(e.target.value)}}></input>
            <h3>{input}</h3>

            <br></br>
            <br></br>
            
            <ul>
                
          {names.map((name)=>(
            
            <li>{name}</li>))}
                
            </ul>
        </div>
    )
}

export default WelcomeMessage;

