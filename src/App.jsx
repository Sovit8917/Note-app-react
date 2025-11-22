import React, { useEffectEvent, useState } from "react";
import { X } from 'lucide-react';

function App() {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState('');
  const[task,setTask] = useState([])

  function submitHandler(e) {
    e.preventDefault();
    const copyTask =  [...task]
    copyTask.push({title,details})
    setTask(copyTask)
    settitle("");
    setdetails("")
  }

  function deleteNote(idx){
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
}

  return (
    <div className="h-screen flex justify-between ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="
      flex
      border-r-4
      w-1/2
      flex-col
      gap-10
      p-10
      items-start"
      >
        <input
          className="
        px-5
        w-full
        py-2
        border-2
        rounded"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        <input
          className="
        h-15
        px-5
        py-2
        w-full
        border-2
        rounded"
          placeholder="Enter details"
          value={details}
          onChange={(e)=>{
            setdetails(e.target.value)
            
          }}
        />
        <button
          className="
        px-5
        py-2 
        w-full
        rounded
        bg-black
        text-white
        active:bg-blue-500"
        >
          Add Notes
        </button>
      </form>
      <div className="p-4 h-screen w-1/2">
        <h2 className="p-3 text-3xl font-bold">Your Notes</h2>

        <div className=" grid grid-cols-3 gap-4 h-[90%] overflow-auto p-5">
        {task.map(function(elem,idx){
          return <div key={idx} className="  relative bg-black  rounded-2xl">
                <h2 onClick={()=>{
                  deleteNote(idx)
                }} className=" absolute top-5 right-5 p-1 rounded bg-red-500 active:bg-red-200 cursor-pointer"> < X /> </h2>
                <h3 className="text-white text-2xl font-bold px-5 py-3">{elem.title}</h3>
                <p className="p-4 text-gray-300">{elem.details}</p>
              </div>

          
        })}
        </div>
      </div>
    </div>
  );
}

export default App;
