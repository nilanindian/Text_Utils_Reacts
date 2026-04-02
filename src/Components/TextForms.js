
import '../css/TextForms.css';
import {useState} from 'react';

export default function TextForms(props) {
  const [text,setText]=useState("Your Converting text will show here....");
  const [Usertext,setUserText]=useState("");
  const convtoUp=()=>{
    let newtext=Usertext.toUpperCase();
    setText(newtext);
    props.ShowAlert("Text has been convert to Upper case","Success!")
  }
  const convtoLow=()=>{
    let newtext=Usertext.toLowerCase();
    setText(newtext);
    props.ShowAlert("Text has been convert to Lower case","Success!")
  }
  const convtoRev=()=>{
    let newtext=Usertext.split("").reverse().join("");
    setText(newtext);
    props.ShowAlert("Text has been Reverse","Success!")
  }
  const convtoUpRev=()=>{
    let newtext=(Usertext.split("").reverse().join("")).toUpperCase();
    setText(newtext);
    props.ShowAlert("Text has been Reverse and upper","Success!")
  }
  const clearText=()=>{
    setText("");
    setUserText("");
  }
  const newtextinput=(event)=>{
    setUserText(event.target.value)
  }
  return (
    <div>
      <form>
        <div className="form-group formcont ">
            <textarea type="text" className="form-control fromtext BBT"  style={{border:props.mode==='dark'?'2px solid white':'2px solid black', backgroundColor:props.mode==='dark'?'lightgray':'white',color:props.mode==='dark'?'white':'black',}} value={Usertext}id="exampleInputEmail1" onChange={newtextinput} placeholder='Enter Your Text Here ....' />
            <textarea type="text" className="form-control fromtext BBT" style={{color:props.mode==='dark'?'grey':'black'}}  value={text}  id="exampleInputEmail2" readOnly/>
            <p className={`text-${props.mode==='light'?'dark':'light'}`}> <b>Note : </b>{Usertext.length>0?Usertext.split(/\s+/).filter((elements)=>{return elements.length!==0}).length:0} words & {Usertext.length} charecters.</p>
            <p className={`text-${props.mode==='light'?'dark':'light'}`}> <b>Note : </b>Near about <b>{Usertext.length>0?Usertext.split(/\s+/).filter((elements)=>{return elements.length!==0}).length*0.008:0}</b> minutes need to read this text.</p>
        </div>
        <div className="form-group formbtn ">
            <button type="button" className="btn btn-primary chk" onClick={convtoUpRev}>RevUpper</button>
            <button type="button" className="btn btn-primary chk" onClick={convtoRev}>Reverse</button>
            <button type="button" className="btn btn-primary chk" onClick={convtoUp}>Upper</button>
            <button type="button" className="btn btn-primary chk" onClick={convtoLow}>Lower</button>
            <button type="button" className="btn btn-primary chk" onClick={clearText}>Clear</button>
        </div>
        </form>
    </div>
  )
}
