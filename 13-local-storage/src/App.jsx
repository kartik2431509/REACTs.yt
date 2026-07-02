import React from 'react'

const App = () => {

  // localStorage.clear()     for clear local storage data

  // localStorage.removeItem('userName')  for remove given thing

  // localStorage.setItem("user","kartik")  for set item

  // localStorage.getItem("user")  for get item

  const user = {
    userName:'kartik',
    age:18,
    city:'kanpur'
  }

  localStorage.setItem('user',JSON.stringify(user))  //JSON.stringfy is use for convet object to string form


  return (
    <div>
      
    </div>
  )
}

export default App
