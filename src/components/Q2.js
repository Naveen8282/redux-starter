import { useState } from "react";

function Q2(){

    // const fruits=["Apple","Banana","Mango"];
    // const nums = [1, 2, 3, 4];
    const [nums,setnums]=useState([1,2,3,4]);
    function convert2string(){
        const output = nums.map((x)=>x.toString())
        setnums(output)
    }
    return(
        <>
        <h1>NUM CONVERSION:</h1>
        <h2>{JSON.stringify(nums)}</h2>
        <button onClick={convert2string}>convert it</button>
        
        </>
    )
}
export default Q2