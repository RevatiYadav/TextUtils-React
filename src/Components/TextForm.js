import React,{useState} from 'react'

 
export default function TextForm(props) {
    
    const handleUpClick=()=>{
        // console.log("UpperCase was Clicked "+text)
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase","success");
    }
    const handleLoClick=()=>{
        let newText= text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase","success");

    }

    const handleCopy=()=>{
      var text = document.getElementById("mybox");
      text.select();
      navigator.clipboard.writeText(text.value);
      props.showAlert("Copy to clipboard","success");

    }

    const handleExtraSpaces=()=>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "))
      props.showAlert("Extra spaces was removed","success");

    }

    const handleClear=()=>{
      setText(" ");
      props.showAlert("Text cleared!","success");

    }

    const handleOnChange=(event)=>{
        // console.log("On change")
        setText(event.target.value)
    }
    
    const [text, setText] = useState("");
  return (
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" id="mybox" onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#353639':'white',color: props.mode==='dark'?'white':'black'}} value={text} rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to UpperCase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to LowerCase</button>
        <button className="btn btn-primary mx-1" onClick={handleClear}>Clear Text</button>
        <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>

    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'black'}}>
      <h2>Your Text Summery</h2>
      <p>  {text.split(" ").filter(word => word !== "").length} words{" "} {text.length} characters </p>
      <p>{0.008 * text.split(" ").length}</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the textbox to preview it here"}</p>
    </div>
    </>
  )
}
