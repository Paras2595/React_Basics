import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'
import App from './App.jsx'

const reactElement={
    type:'a',
    props:{
        href: "http://google.com",
        target: '_blank'
    },
    children: 'Click me to Visit Google '
}

function MyApp()
{
    return (
        <div>
            <h1>Custom React App </h1>
        </div>
    )    
}
const AnotherElement = (
    <a href="http://google.com" target='-_blank'>visit Google </a>
)
const areactElement = React.createElement(
    
    'a',
    {href:'http://google.com' , target:"_blank"},
    'click to visit google',
    username
)

ReactDOM.createRoot(document.getElementById('root')).render(
  
    
 <App/>  
  
)
