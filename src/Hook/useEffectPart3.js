import { useEffect, useState } from "react";

function Part3(){
    const [count,setCount]=useState(0);
    const [counter,setCounter]=useState(0);
    useEffect(()=>{
        console.log("side effect code");
    },[count]);
    return(
        <>
        <h2>Count : {count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
         <h2>Counter : {counter}</h2>
        <button onClick={()=>setCounter(counter+1)}>Counter</button>
        </>
    )
}
export default Part3;