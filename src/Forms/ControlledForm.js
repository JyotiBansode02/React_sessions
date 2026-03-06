import { Component } from "react";

class ControlledForm  extends Component{
    constructor(){
        super();
        this.state={
            username:'',
            address:'',
            profession:''
        };
    }
    onformSubmit=(event)=>{
        alert(this.state.username+ " "+this.state.address+ " "+this.state.profession);
        event.preventDefault();
    }
    changeState=(event)=>{
        this.setState({
            [event.target.name]:event.target.value
        })
    }
    changeUsername=(event)=>{
        this.changeState({
            username:event.target.value
        })
    }
    render(){
        return(
            <>
            <form onSubmit={this.onformSubmit}>
                <h1>ControlledForm Example</h1>
                <label>Username :</label>
                <input type="text"  name='username'value={this.state.username} onChange={this.changeState}></input>
                <label>Address :</label>
                <textarea type="text" name='address'value={this.state.address} onChange={this.changeState}></textarea>
                <select name='profession' onChange={this.changeState}>
                    <option value={"none"} selected disabled hidden>Select an Option</option>
                    <option value={"Teacher"}>Teacher</option>
                    <option value={"Doctor"}>Doctor</option>
                    <option value={"Engineer"}>Engineer</option>
                    {/* <option>Farmer</option> */}
                </select>
                <button type="submit">Submit</button>
            </form>
            </>
        )
    }
}
export default ControlledForm;