import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState({user:'Kartik',age:19});

  const btnClicked = () =>{
    // const newNum = {...num};
    // newNum.user = 'Anubhav'
    // newNum.age = 20
    // setNum(newNum)

    setNum(prev=>({...prev,age:40}))
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App
