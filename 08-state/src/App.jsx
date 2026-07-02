// start to here
// import React, { useState } from 'react'

// const App = () => {

// const [num, setNum] = useState(20);
// const [userName, setUserName] = useState('Kartik');

// function changeNum(){
//   setNum(30)
//   setUserName('Anubhav')
// }

//   return (
//     <div>
//       <h1>Value of num is {num} <br/> value of userName is {userName} </h1>
//       <button onDoubleClick={changeNum}>click me</button>
//     </div>
//   )
// }

// export default App

// Counter code

import React, { useState } from 'react'


const App = () => {

  const [num, setNum] = useState(0);

  function increaseNum(){
    setNum(num+1)
  }

  function decreaseNum(){
    setNum(num-1)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
    </div>
  )
}

export default App

