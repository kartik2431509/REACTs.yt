import React from 'react'

const App = () => {

  // function btnclicked(){
  //   console.log("button is clicked");
  // }

  

  return (
    <div>
      {/* <h1>Hello, Kartik</h1>
      <button onClick={btnclicked}>change user</button>
      <button onClick={btnclicked}>login</button> */}
      <input onChange= {(elem)=>{
        console.log(elem.target.value); 
      }} type='text' placeholder='Enter Your Name'/>
    </div>
  )
}

export default App
