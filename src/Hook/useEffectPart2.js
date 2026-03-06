import { useEffect, useState } from "react";

function Part2(){
    const [count,setCount]=useState(0);
    useEffect(()=>{
        console.log("side effect code");
    },[]);
    return(
        <>
        <h2>Count : {count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        </>
    )
}
export default Part2;