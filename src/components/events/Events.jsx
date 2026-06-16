import React from "react";
import { useState } from "react";
const Events = () => {
    
const [number, setNumber] = useState(10);

const increment = () => {
    setNumber(number +1 );
}; 
const decrement = () => {
    if (number>0){ 
    setNumber(number -1 );
    }


};
  return (
    <>
    <button onClick={increment}>Increment</button>
    <h1>Number {number} </h1>
    <button onClick={decrement}>Decrement</button>
      
    </>
  );
};

export default Events
