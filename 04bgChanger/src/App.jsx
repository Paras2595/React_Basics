
import './App.css'
import { useState } from "react";

function App() {
  
  const [ color , setcolor ] = useState('olive')
  //used for onclick changecolor
  // function changeColor(color){
  //   setcolor(color)
  // }
  return (
    <>
       <div className='w-full h-screen duration-800 bg-black ' style={ {backgroundColor: color }}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 '>
          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl '>
          <button 
          onClick={() =>setcolor('red')}
          className='outline-none px-4 rounded-full text-black shadow-lg  '
          style={{backgroundColor:'red'}}
          >RED</button>
          <button 
          onClick={()=> setcolor(' green ')}
          className='outline-none px-4 rounded-full text-black shadow-lg  '
          style={{backgroundColor:'green'}}
          >GREEN</button>
          <button 
          onClick={()=> setcolor(' yellow ')}
          className='outline-none px-4 rounded-full text-black shadow-lg  '
          style={{backgroundColor:'yellow'}}
          >YELLOW</button>
           
          </div>
        </div>
       </div>
    </>
  )
}

export default App
