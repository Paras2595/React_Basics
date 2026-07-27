import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [counter , setCounter] = useState(15)     //1.var & 2.function
  //let counter =15
  const addValue=()=>{
    setCounter((prevCounter)=> prevCounter + 1)
    setCounter((prevCounter)=> prevCounter + 1)
    setCounter((prevCounter)=> prevCounter + 1)
    setCounter((prevCounter)=> prevCounter + 1)
  }
  const lessValue=()=>{
    setCounter(counter-1)
  }


  return (
    <>
    <h1>React course with Paras {counter} </h1>
    <h2>Counter value : {counter}</h2>
    <button 
    onClick={addValue}
    >Add value</button>{" "}
    <button
    onClick={lessValue}
    >remove Value</button>
    <p> footer: {counter} </p>
    </>
  )

}

export default App
