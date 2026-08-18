import React, { useEffect, useRef, useState } from 'react'

const Courses = () => {

  const [todoList, setTodoList] = useState([])
  const inputRef = useRef(); 

  const handleAdd = () => {
    // alert("button was clicked!")
    const val = inputRef.current.value.trim()
    if(val) {
      setTodoList([...todoList, val])
      inputRef.current.value = ""
    } else {
      alert("add a todo inside the textbox")
    }
  }

  useEffect(()=>{
    console.log("todoList: " + todoList); 
  }, [todoList])

  return (
    <div className='w-6/12 min-h-96 my-5 px-4 py-6 mx-auto bg-teal-500 rounded-lg'>
      <h1 className='text-2xl text-white'> TodoManager </h1>
      <input ref={inputRef} className='w-xl pl-2 bg-white ' placeholder='Enter a todo.'/>
      <button className='ml-2 px-4 py-2 bg-pink-500 active:bg-pink-600 active:scale-90 rounded-2xl' 
        onClick={handleAdd}>
        Add
      </button>

      <div>
        {
          todoList && todoList.map((item, index) => (
            <div key={index}>{item}</div>
          ))
        }
      </div>

    </div>
  )
}

export default Courses