import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="Parent">
     <Card user="Kartik"img="https://content.pexels.com/aigc-bundle/images/48fd8c7c-33cb-4909-a9a9-e4b122969fb0.jpg"/>
     <Card user="Adarsh" img="https://media.istockphoto.com/id/1222068994/photo/indian-rupee-symbol.jpg?b=1&s=612x612&w=0&k=20&c=rp6EmUhf6awpzAL00PYLEt94Lf4FolGxyKXMR8nlRLk="/>
    </div>
  )
}

export default App
