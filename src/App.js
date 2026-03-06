import { Button } from 'bootstrap';
import './App.css';
import ClassComp, { ClassComp1 } from './Components/ClassComp.js';
import ConverterWithClass from './Components/ConverterWithClass.js';
import { Converter, ConverterWithFunc } from './Components/ConverterWithFunc.js';
import Courses from './Components/Courses';
import { EventObject, InlineArrowFunction } from './Components/EventComp.js';
import EventDateWithClass from './Components/EventDateWithClass.js';
import { EventDateWithFunc } from './Components/EventDateWithFunc.js';
import { UserList } from './Components/FruitList.js';
import { FruitList } from './Components/FruitList.js';
import { FunWithJSX, FunWithoutJSX } from './Components/FunctionalComp';
import Greet from './Components/Greet';
import { Csk, Mi, Rcb } from './Components/Ipl';
import PropsWithClass from './Components/PropsWithClass.js';
import { PropsWithFunc } from './Components/PropsWithFunc.js';
import {Mycar,Showroom }from './Components/Mycar_Constructor.js';
import Calculator from './Components/Math.js';
import Counter from './Hook/Counter.js';
import { Count_Func } from './Hook/Count_Func.js';
import { CounterNew } from './Hook/CounterNew.js';
import { Assignment } from './Hook/Assignment.js';
import Part1 from './Hook/useEffectPart1.js';
import Part2 from './Hook/useEffectPart2.js';
import Part3 from './Hook/useEffectPart3.js';
import UncontrolledForm from './Forms/UnControlledForm.js';
import ControlledForm from './Forms/ControlledForm.js';
import FunctionalLifecycleExample from './Forms/FunctionalLifecycleExample.js';
import LifecycleExample from './Forms/ClassComponentLifeCycle.js';
import React from 'react';
import { Context1 } from './Forms/Context1.js';

export const UserContext=React.createContext()
export const AddressContext=React.createContext()

function App() {
  return (
    <>
    {/* <Greet></Greet> */}
    {/* <Courses></Courses> */}
    {/* <FunWithJSX></FunWithJSX>
    <FunWithoutJSX></FunWithoutJSX> */}
    {/* <Csk></Csk>
    <Mi></Mi>
    <Rcb></Rcb> */}
    {/* <FruitList></FruitList>
    <UserList></UserList> */}
  {/* <ClassComp></ClassComp>
  <ClassComp1></ClassComp1> */}
  {/* <InlineArrowFunction></InlineArrowFunction>
  <EventObject></EventObject> */}

  {/* <PropsWithFunc name="Jyoti" state="MH" num1="2"></PropsWithFunc> */}
  {/* <PropsWithClass name="SQL" tool="MYSQL Workbench"></PropsWithClass> */}

    {/* <ConverterWithClass></ConverterWithClass>
    <ConverterWithFunc></ConverterWithFunc>    
    <hr></hr>
    <EventDateWithClass></EventDateWithClass>
    <EventDateWithFunc></EventDateWithFunc> */}


      {/* <button className='btn btn-primary'>Click</button> */}
      {/* <Mycar></Mycar>
      <Showroom></Showroom> */}
      {/* <Calculator></Calculator> */}
      {/* <Counter></Counter> */}
      {/* <Count_Func></Count_Func> */}
      {/* <CounterNew></CounterNew> */}
      {/* <Assignment></Assignment> */}
        {/* <Part1></Part1> */}
        {/* <Part2></Part2> */}
        {/* <Part3></Part3> */}

        {/* <UncontrolledForm></UncontrolledForm> */}
        {/* <ControlledForm></ControlledForm> */}
        {/* <FunctionalLifecycleExample></FunctionalLifecycleExample> */}
        {/* <LifecycleExample></LifecycleExample> */}
        <UserContext.Provider value={"Ram"}>
          <AddressContext.Provider value={"Goa"}>
            <Context1></Context1>
          </AddressContext.Provider>
        </UserContext.Provider>

    </>

  );
}

export default App;
