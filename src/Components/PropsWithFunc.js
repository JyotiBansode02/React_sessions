const PropsWithFunc=(props)=>{

    var num1=parseInt(props.num1);
    var res="";
    if(num1%2==0)
    {
        res="Num1 is EVEN";
    }
    else{
        res="Num1 is ODD";
    }
    return(
        <div>
            <h1>My name is {props.name}</h1>
            <h2>state is {props.state}</h2>
            <h3>{props.num1} = {res}</h3>
        </div>
    )
}
export {PropsWithFunc}