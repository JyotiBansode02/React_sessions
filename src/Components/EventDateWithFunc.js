export const EventDateWithFunc=()=>{
   const showDate = () => {
    const currentDate = new Date().toString();
    document.getElementById("dateFunc").textContent = currentDate;
  };

  return (
    <div>
      <h2>Show System Date (Function Component)</h2>
      <button onClick={showDate} style={{color:'purple',backgroundColor:'lightgray',borderRadius:'5px'}}>Show Date</button>
      <p id="dateFunc" style={{fontSize:"20px",color:"purple"}}></p>
    </div>
  );

}