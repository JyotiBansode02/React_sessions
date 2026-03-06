import { Component } from "react";

class PrintArray extends Component{
    constructor(){
        super();
        this.state={
            cities:["Pune","Goa","Surat","Mumbai","Panvel"]
        }
    }
    render(){
        return(
            <div>
                <h3>City Filter</h3>
            </div>
        )
    }
}