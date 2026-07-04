import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  // DATA CALL USING FETCH. IT WORKS WITHOUT IMPORT IT IS BUILTIN


  // const getData = async () => {

  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos')

  //   const data = await response.json()

  //   console.log(data);
  // }

  // NOW I WILL API CALL USING AXIOS I WANT TO IMPORT AXIOS

  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1')

    setData(response)
  }

  return (
    <div>
      <button onClick={getData}>get data</button>
      {/* <div>
        {data.map(function(){

          return <h2>hello</h2>
        })}
      </div> */}
      
    </div>
  )
}

export default App
