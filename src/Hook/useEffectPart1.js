import { useEffect, useState } from "react";

function Part1(){
    const [count,setCount]=useState(0);
    useEffect(()=>{
        console.log("side effect code");
    });
    return(
        <>
        <h2>Count : {count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        </>
    )
}
export default Part1