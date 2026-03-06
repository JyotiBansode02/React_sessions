import React, { Component } from "react";

class UncontrolledForm extends Component{
    constructor(){
        super();
        // bind method to bind event handling method to class and pass the argument to func
        this.updateSubmit=this.updateSubmit.bind(this);
        this.input1=React.createRef();
        this.input2=React.createRef();
    }
    // updateSubmit(event){
    //     alert('username is '+this.input1.current.value+" & Company Name is "+this.input2.current.value)
    //     //event.preventDefault(); //it prevents rendering to new page as we creating SPA 
    // }
     updateSubmit=(event)=>{
        console.log(this.input1.current.value)
        alert('username is '+this.input1.current.value+"& Company Name is "+this.input2.current.value)
       // event.preventDefault(); //it prevents rendering to new page as we creating SPA 
    }
    render(){
        return(
            <>
            <form onSubmit={this.updateSubmit} >
                <h1>Uncontrolled Form Example</h1>
                <label>Username:&nbsp;
                    <input type="text" ref={this.input1}></input>
                </label>
                <p></p>
                 <label>CompanyName:&nbsp;
                    <input type="text" ref={this.input2}></input>
                </label>
                <p></p>
                <button type="submit">Submit</button>
            </form>
            </>
        )
    }
}
export default UncontrolledForm;