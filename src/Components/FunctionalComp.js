import React from "react";
const FunWithoutJSX=()=>
{
    return React.createElement('div',
        {style:{color:'purple',backgroundColor:'skyblue'}},
        "this is div tag without JSX",
        React.createElement('p',
        {style:{color:'red',backgroundColor:'skyblue'}},
        "this is p tag ")
    )
}

const FunWithJSX=()=>
{
    return <h1>This is h1 tag with JSX</h1>
}

export {FunWithoutJSX,FunWithJSX}