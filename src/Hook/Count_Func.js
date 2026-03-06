import { useState } from "react"

export const Count_Func=()=>{
    const [count,SetCount]=useState();
    const [name,SetName]=useState()
    return <div>
        <h1>Count is {count}</h1>
        <h3>Hello {name}</h3>
        <button onClick={()=>{SetCount(count);SetName("Ram")}}>Click1</button>
    </div>
}