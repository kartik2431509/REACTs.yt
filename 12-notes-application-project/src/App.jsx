import React, { useState } from 'react'
import { FaTimes } from "react-icons/fa";

const App = () => {

   const [enterNotes, setNotes] = useState('')
   const [description, setDescription] = useState('')

   const [task, setTask] = useState([])

  const submitHandler = (e) => {
      e.preventDefault()
      
      const copyTask = [...task];

      copyTask.push({enterNotes,description})

      setTask(copyTask)
      
      

      setNotes('')
      setDescription('')
  }

  const deleteNote = (idx) =>{
    const copyTask = [...task]
    
    copyTask.splice(idx,1)

    setTask(copyTask)    
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
    
     <form onSubmit={(e)=>{
      submitHandler(e)
     }} className='flex gap-6 lg:w-1/2 items-start p-10 flex-col'>
      <h1 className='text-xl font-bold'>Add Notes</h1>

      <input 
      type='text' 
      placeholder='Enter Notes'
      className='px-5 font-medium w-full py-2 border-2 rounded outline-none'
      value={enterNotes} 
      onChange={(e)=>{
        setNotes(e.target.value)
      }}
      />

      <textarea 
      type="text" 
      placeholder='Enter Details'
      className='px-5 font-medium w-full h-32 py-2 flex items-start flex-row border-2 rounded'
      value={description}
      onChange={(e)=>{
        setDescription(e.target.value)
      }}
      />

      <button className='bg-white active:bg-gray-300 w-full text-black px-5 py-2 rounded font-bold'>Add Note</button>

      </form>

      <div className='p-10 lg:w-1/2 lg:border-l-2'>
      <h1 className='text-xl font-bold '>Your Notes</h1>
        <div className='flex items-start justify-start flex-wrap gap-5 h-[90%] overflow-auto mt-10'>
        {task.map(function(elem,idx){

          return <div key={idx} className="relative text-black p-4 h-52 w-40 rounded-2xl bg-cover bg-white bg-[url('data:image/jpeg;base64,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')]">
              <h2 onClick={()=>{
                deleteNote(idx)
              }} className='cursor-pointer active:sc95 absolute top-5 right-5 bg-blue-500 p-1 rounded-full text-xs'><FaTimes /></h2>
              <h3 className='leading-tight font-xl font-bold'>{elem.enterNotes}</h3>
              <p className='mt-4 leading-tight font-medium text-gray-800'>{elem.description}</p>
          </div>
        })}  
        
        </div>
      </div>
    </div>
  )
}

export default App
