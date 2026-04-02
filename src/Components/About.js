import React from 'react'

export default function About(props) {
  return (
    <div className="form-group formcont ">
      <h1 style={{color:props.mode==='dark'?'white':'black'}}>About Us</h1>
        <p style={{border:props.mode==='dark'?'2px solid white':'2px solid black',color:props.mode==='dark'?'white':'black',padding:'5px'}}>
            TextUtils is your all-in-one text transformation and analysis tool, designed to make working with text
            faster, smarter, and easier. Whether you’re a developer, writer, student, or content creator,
              TextUtils helps you clean, format, and optimize your text in just a few clicks.

          From converting case styles and counting words or characters, to analyzing reading time — TextUtils is built
          to save you time and boost productivity. With a simple, intuitive interface and lightning-fast performance,
            it’s the perfect companion for anyone who works with words every day. 
        </p> 
    </div>
    )
}
