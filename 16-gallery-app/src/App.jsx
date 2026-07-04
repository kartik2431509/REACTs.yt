import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`) 
    
    setUserData(response.data)

  }

  useEffect(function () {
    getData();
  },[index]);

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2'>'Loading.....'</h3>

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){

      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='m-4 h-40 w-44 bg-white rounded-xl overflow-hidden'>
        <img className='h-full w-full object-cover' src={elem.download_url}></img>
      </div>
      <h2 className='m-4 flex items-center justify-center font-bold text-m'>{elem.author}</h2>
        </a>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen overflow-auto text-white '>
      <div className='flex h-[82%] flex-wrap gap-4'>
        {printUserData}
      </div>

     <div className=' flex justify-center gap-6 items-center p-4'>
      <button 
      className='rounded bg-green-700 text-xs font-semibold cursor-pointer active:scale-95 px-4 py-2 '
      onClick={()=>{
        if(index>1){
          setIndex(index-1)
          setUserData([])
        }
      }}
      >
      Prev
      </button>
      <h4>Page {index}</h4>
      <button 
      className='rounded bg-green-700 text-xs font-semibold cursor-pointer active:scale-95 px-4 py-2'
      onClick={()=>{
        setIndex(index+1)
        setUserData([])
      }}
      >
      Next
      </button>
    </div>
     </div>
  )
}

export default App
