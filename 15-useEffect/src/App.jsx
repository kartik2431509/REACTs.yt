import React, { useEffect, useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  const [num2, setNum2] = useState(100)

  const num1Changing = () => {
    console.log("num1 is changing");
  }

  const num2Changing = () => {
    console.log("num2 is changing");
  }


  useEffect(function(){
    num1Changing()
    num2Changing()
    console.log('useEffect is runnig');
  },[num])

  return (
    <div>
      <h2>value of num is {num}</h2>
      <h2>value of num2 is {num2}</h2>
      <button 
      onClick={()=>{
        setNum(num+1)
      }}
      onDoubleClick={()=>{
        setNum2(num2+1)
      }} 
      >click</button>
    </div>
  )
}

export default App
