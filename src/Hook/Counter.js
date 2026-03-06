import { Component } from "react";

class Counter extends Component{
    constructor(){
        super();
        this.state={count:0}
    }
    setCount=()=>{
        this.setState({
            count:this.state.count+1
        })
    }
    render(){
        return(
            <div>
                <button className="btn btn-info" onClick={this.setCount}>Count</button>
                <p>Count is {this.state.count}</p>
            </div>
        )
    }
}
export default Counter;