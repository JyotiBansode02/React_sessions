const InlineArrowFunction=()=>{
    return(
        <>
        <button onClick={()=>alert("hello")}>Click</button></>
    )
}
const EventObject=()=>{
    const handleChange=(event)=>{
        console.log(event.target.value)
    }
    return(
        <>
        <input onChange={handleChange}/>
        </>
    )
}
export {InlineArrowFunction,EventObject}