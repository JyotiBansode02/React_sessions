import { Component } from "react";

class ConverterWithClass extends Component{
    convert = (e) => {
    const meters = e.target.value;
    const kilometers = meters ? (meters / 1000) : "";
    document.getElementById("kmFunc1").textContent = `${kilometers} km`;
  };

  render() {
    return (
      <div>
        <h2>Meter to Kilometer Converter (Class Component)</h2>
        <input
            style={{borderRadius:'5px',color:'purple'}}
          type="number"
          placeholder="Enter meters"
          onChange={this.convert}
        />
        <p id="kmFunc1" style={{color:'purple',fontSize:'20px'}}></p>
      </div>
    );
  }

}
export default ConverterWithClass;