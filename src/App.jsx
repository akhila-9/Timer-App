import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import styled from "styled-components";
import './App.css'
import Settingpage from './components/Settingpage';


function App() {
 const EntireContainer =styled.div`
height:100vh;
width:100vw;
display: flex;
    flex-direction: column;
justify-content:center;
align-items:center;
 background:white;`

  return (
    <>
   

   <EntireContainer>
   
     <h1>Hii Timer</h1>
     <Settingpage/>
   </EntireContainer>
</>














  )
}

export default App
