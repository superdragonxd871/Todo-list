import React, { useState } from 'react'
import { FaCheckCircle } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'
import DateTime from './Components/DateTime'
import "./Todo.css"

const TodoList = () => {

  const Localtodo = "localtodo"

  

  const [input, setInput] = useState({})
 

  const [task, setTask] = useState(()=>{
    const getlocal = localStorage.getItem(Localtodo)
    if(!getlocal){
      return []
    }
    else{
      return JSON.parse(getlocal)

    }
  })


  const handleinputchange =(idk)=>{
    setInput({id:idk,content:idk,checked:false})

  }

  const handleform = (e) => {
    const {id,content,checked}=input;
    e.preventDefault()

    if (!content) return;

    // if (task.includes(input)) {
    //   setInput("")
    //   return;
    // };
    //USE INCLUDES WHEN WORKING WITH STRING AND FIND FOR OBJECT 

    const ifcontent = task.find((e)=>e.content===content)

    if(ifcontent){
      setInput({id:"",content:"",checked:false})
      return;
    }

    setTask((prev) => [...prev,{id,content,checked}])

    setInput({id:"",content:"",checked:false});
  }

  localStorage.setItem(Localtodo,JSON.stringify(task))

  const handledelete = (kuchv) => {
    // console.log(task)
    // console.log(kuchv)
    const updateTask = task.filter((e) => {
      return e !== kuchv
    })
    setTask(updateTask)
  }

  const handleClearAll = () => {
    setTask([])
  }

  const handlechecked =(current)=>{
    const updateTask = task.map((item)=>{
      if (item.content===current) {
        return{...item,checked:!item.checked}
      }
      else{
        return item
      }
    })
    setTask(updateTask)
  }



  return (
    <div className="max-w-xl h-[700px] mx-auto mt-10 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl flex flex-col">

      <header className="text-center mb-6">
        <h1 className="text-5xl font-bold text-white tracking-wider">
          TODO LIST
        </h1>
      </header>

      <DateTime />

      <section className="mt-6">
        <form onSubmit={handleform} className="flex gap-3">
          <input
            type="text"
            value={input.content}
            onChange={(e) => handleinputchange(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 px-4 py-3 rounded-lg bg-white text-black outline-none focus:ring-4 focus:ring-blue-400"
          />

          <button
            className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-6 rounded-lg font-semibold"
          >
            ADD
          </button>
        </form>
      </section>

      <section className="mt-8 flex-1 overflow-y-auto hide-scrollbar">
        <ul className="space-y-4 pr-2">
          {task.map((current) => (
            <li
              key={current.id}
              className="flex justify-between items-center bg-white text-black px-5 py-4 rounded-xl shadow-md hover:scale-[1.02] transition-all duration-300"
            >
              <span className="text-lg font-medium break-all  "
                 className={current.checked ? "line-through text-gray-500" : ""}>
                {current.content}
              </span>

              <div className="flex gap-3">
                <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition"
                  onClick={()=>handlechecked(current.content)}>
                  <FaCheckCircle size={22}  />
                </button>

                <button
                  onClick={() => handledelete(current)}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
                >
                  <MdDelete size={22} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <button
        onClick={handleClearAll}
        className="mt-6 w-full bg-red-600 hover:bg-red-700 transition-all duration-300 text-white py-3 rounded-lg font-bold text-lg"
      >
        CLEAR ALL
      </button>

    </div>
  )
}

export default TodoList
