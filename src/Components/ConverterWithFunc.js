export const ConverterWithFunc=()=>{
    const convert = (e) => {
    const meters = e.target.value;
    const kilometers = meters ? (meters / 1000) : "";
    document.getElementById("kmFunc").textContent =`${kilometers} km`
  };

  return (
    <div>
      <h2>Meter to Kilometer Converter (Function Component)</h2>
      <input style={{borderRadius:'5px',color:'purple'}}
        type="number"
        placeholder="Enter meters"
        onChange={convert}
        
      />
      <p id="kmFunc" style={{color:'purple',fontSize:'20px'}}></p>
    </div>
  );

}