import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


// const root1=document.getElementById('root1');
// const root2=ReactDOM.createRoot(document.getElementById('root2'));

// setInterval(()=>{
//   //Actual Dom
//   root1.innerHTML=`
//   <div>
//   <h1>Hello Actual DOM </h1>
//   <b> ${new Date().toLocaleTimeString()}</b>
//   </div>`

//   //Virtual DOM
//   root2.render(
//     <div>
//       <h1>Hello Virtual DOM</h1>
//       <p>{new Date().toLocaleTimeString()}</p>
//     </div>
//   );
// },1000)

