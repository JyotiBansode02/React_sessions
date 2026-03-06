import React from "react";

class Calculator extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      num1: 0,
      num2: 0,
      result: null,
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleAdd = () => {
    this.setState({
      result: Number(this.state.num1) + Number(this.state.num2),
    });
  };

  handleSub = () => {
    this.setState({
      result: Number(this.state.num1) - Number(this.state.num2),
    });
  };

  handleMul = () => {
    this.setState({
      result: Number(this.state.num1) * Number(this.state.num2),
    });
  };

  handleDiv = () => {
    if (Number(this.state.num2) === 0) {
      this.setState({ result: "Cannot divide by zero" });
    } else {
      this.setState({
        result: Number(this.state.num1) / Number(this.state.num2),
      });
    }
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2 style={{color:"orange"}}>Calculator</h2>
        <div>
          <input
            type="number"
            name="num1"
            value={this.state.num1}
            onChange={this.handleChange}
            placeholder="Enter first number"
          /><br>
          </br><br></br>
          <input
            type="number"
            name="num2"
            value={this.state.num2}
            onChange={this.handleChange}
            placeholder="Enter second number"
          />
        </div>
        <div style={{ marginTop: "10px"}}>
          <button style={{borderRadius:"5px",color:"green",marginRight: "10px" }} onClick={this.handleAdd}>ADD </button>
          <button style={{borderRadius:"5px",color:"red",marginRight: "10px" }} onClick={this.handleSub}>SUB </button>
          <button style={{borderRadius:"5px",color:"blue",marginRight: "10px" }} onClick={this.handleMul}>MUL </button>
          <button style={{borderRadius:"5px",color:"purple",marginRight: "10px" }} onClick={this.handleDiv}>DIV </button>
        </div>
        <h3 style={{ marginTop: "10px",color:"orange"}}>Result: {this.state.result}</h3>
      </div>
    );
  }
}

export default Calculator;