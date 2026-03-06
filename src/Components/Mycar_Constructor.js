import { Component } from "react";

class Mycar extends Component
{
    constructor(){
        super();
        this.state={car:"TATA",color:"blue"}
    }
    changeColor=()=>{
        this.setState({
            car:"Honda",
            color:"red"
        })
    }
    render(){
        return(
            <div>
                <h2>My car is {this.state.car}</h2>
                <h2>car color is {this.state.color}</h2>
                <button onClick={this.changeColor}>Change Color</button>
            </div>
        )
    }
}

class Showroom extends Component{
    
     constructor(){
        super();
        this.state={name:"Audi",car:"Audi"}
    }
    changeShowroom=()=>{
        this.setState({
            name:"Honda",
            car:"swift"
        })
    }
    render(){
        return(
            <div>
                <h2>My car name is {this.state.name}</h2>
                <h2>car color is {this.state.car}</h2>
                <button onClick={this.changeShowroom}>Change Showroom</button>
            </div>
        )
    }
}
 export {Mycar,Showroom};
