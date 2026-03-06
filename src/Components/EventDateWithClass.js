import { Component } from "react";

class EventDateWithClass extends Component{
     showDate = () => {
    const currentDate = new Date().toString();
    document.getElementById("dateClass").textContent = currentDate;
  };

  render() {
    return (
      <div>
        <h2>Show System Date (Class Component)</h2>
        <button onClick={this.showDate} style={{color:'purple',backgroundColor:'lightgray',borderRadius:'5px'}}>Show Date</button>
        <p id="dateClass" style={{fontSize:"20px",color:"purple"}}></p>
      </div>
    );
  }

}
export default EventDateWithClass;