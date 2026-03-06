import { useEffect, useState } from "react"

export const Assignment=()=>{
    const [name,setName]=useState("");
    const[batch,setBatch]=useState("")
    const [mob,setMob]=useState("");
    return(
        <div>
            <h2>Welcome To  {name}</h2>
            <h2>your Batch is  {batch}</h2>
            <h2>your Mob. No. is  {mob}</h2>
            <button onClick={()=>{
        setName("ITVedant");
        setBatch("PS218");
        setMob("9876543210")}}>Click Me</button>
        </div>
    )
        
}