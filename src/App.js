import './App.css';
// import About from './Components/About';
import NavBar from './Components/NavBar';
import TextForm from './Components/TextForm';
import Alert from './Components/Alert';
import React,{useState} from 'react'

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const[mode, setMode] = useState('light');
  const[alert,setAlert] = useState(null);

  const showAlert = (message, type) => {
  setAlert({
    msg: message,
    type: type
  });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };


  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = '#353639';
      showAlert("Dark mode has been enable","success");
      document.title = "TextUtils - Dark Mode";
    } else {
      setMode("light");
      document.body.style.backgroundColor = 'white';
      showAlert("light mode has been enable","success");
      document.title = "TextUtils - light Mode";
      
    }
  };
  return (
   <>
    {/* <Router> */}
      <NavBar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
       <Alert alert={alert}/>      
      <div className="container my-3">
        <TextForm heading="Enter text to analyze below" mode={mode} showAlert={showAlert} />
        {/* <Routes>          */}
           {/* <Route exact path="/about" element={<About />} />      */}
           {/* <Route exact path="/" element={<TextForm heading="Enter text to analyze below" mode={mode} showAlert={showAlert} />}/> */}
        {/* </Routes> */}
      </div>
      {/* </Router> */}
      
    </>
  );
}

export default App;
