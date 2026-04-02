
import './App.css';
import Alertts from './Components/Alertts';
import Navbar from './Components/Navbar';
import TextForms from './Components/TextForms';
import About from './Components/About';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode,setMode]=useState("light");
  const [alert,setalert]=useState(null);
  const ShowAlert = (message,type)=>{
    setalert({
      msg:message,
      type:type,
    })
    setTimeout(()=>{
        setalert(null);
    },1000)
  }
    const togglemode=(event)=>{
    if(mode ==='light'){
        setMode('dark');
        document.body.style.backgroundColor='#062646ff';
        ShowAlert("Dark mode has been set","Success!");
    }
    else{   
      setMode('light');
      document.body.style.backgroundColor='white';
      ShowAlert("Dark mode has been removed","Success!");
    }
  }
  return (
    <>
    <Router>
      <Navbar title="ReactFirstApp" mode={mode} togglemode={togglemode}/>
      <Alertts alrts={alert}/>
      
        <Routes>
          <Route exact path="/About" element={<About  mode={mode}/>} />
          <Route path="/" element={<TextForms mode={mode} ShowAlert={ShowAlert}/>} />
          <Route path="/Home" element={<TextForms mode={mode} ShowAlert={ShowAlert}/>} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
