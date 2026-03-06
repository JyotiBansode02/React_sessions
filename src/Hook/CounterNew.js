import { useEffect, useState } from "react"

export const CounterNew=()=>{
    // const [c1,setC1]=useState(0);
    var _useState=useState(0);
    const c1=_useState[0];
    const setC1=_useState[1];
    const [count, setCount]=useState(0);
    useEffect(()=>{
        document.title=`you clicked ${c1}times`;
    })  
    useEffect(()=>{
        console.log("useEffect Called\n");
        setCount(()=>c1*2)
    },[c1])
    return(
        <div>
            <h3>useState & useEffect Hook</h3>
            <h2>{count}</h2>
            <button onClick={()=>setC1(c1+1)}>Count {c1}</button>
        </div>
    )

}