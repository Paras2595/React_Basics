
import './App.css'
import Card from './Card'

function App() {
  let myObbj={
    nam:'paras',
    age:25,
    address:{
      city:'Bengaluru',
      state:'karnataka',
      country:'India'
    }

  }
  let newArr=[1,2,3,4,5,6,7]

  return (
    <>
      <h1 className='flex text-3xl bg-green-500 p-3 rounded-md '>Vite with tailwind</h1>
      <Card username="paras" post="admin"/>
      <Card username="ABC" post="staff "/>
      <Card myArr={newArr} />    
    
    </>
  )
}

export default App
