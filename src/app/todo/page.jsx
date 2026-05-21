"use client"

import { useEffect, useState } from "react";

const Todo = () => {
    const [addData , setAddData] = useState(false);
    const [data , setData]  =useState([])
    const [inputData , setInputData] = useState({title:"" , subtitle:"", marks:""});
   
async function getData (){
    let result = await fetch("http://localhost:3000/api/todo");
    let finalResult = await result.json();
    setData(finalResult)
}
    const handleChange = (e)=>{
        setInputData((pre) =>{
            return {...inputData , [e.target.name] :e.target.value}
        })
    }
    const handleAdd = async ()=>{   
     const result =  await fetch("http://localhost:3000/api/todo", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: inputData.title,
    subtitle: inputData.subtitle,
    marks: inputData.marks,
  }),
});
     console.log(result , "Festh Data Result ")
        setAddData(false)

    }
    useEffect(() =>{
        getData()
        console.log(addData);
        console.log(inputData, "Input Data")
    },[])
    return (<div className="w-2xl bg-blue-100 px-2 mx-auto my-2 rounded-2xl py-2">
        <h3 className="text-2xl font-semibold text-white mx-auto my-4">Todo App</h3>
         {data && data?.result?.map((data) => {
            return <div className="border border-b-blue-950 mb-3">
              <h4 className="text-xl font-semibold text-blue-950">{data.title}</h4>
              <p>{data.subtitle}</p>
              <p>{data.marks}</p>

            </div>
         })}
        <button onClick={() =>setAddData(true)} className="border-none bg-blue-900 text-white text-xl rounded-sm px-2 py-2"> Add Data </button>

        {addData && <form id="showdata" className="absolute top-3 bg-white border border-b-blue-900 py-2 px-2  w-full h-screen" > 
            <h3>Add Your Data Title and subtitle</h3>

            <input type="text" name="title" className="border border-b-blue-900 py-1  px-2 text-xl outline-0 my-3" onChange={handleChange} value={inputData.title}/><br/>

            <input type="text" name="subtitle"className="border border-b-blue-900 py-1 px-2  text-xl outline-0 my-3"  onChange={handleChange} value={inputData.subtitle}/><br />

            <input type="number" name="marks" className="border border-b-blue-900 py-1 text-xl outline-0 my-3" onChange={handleChange} value={inputData.marks}/> <br/>

            <button onClick={handleAdd} className="border-none bg-blue-900 text-white text-xl rounded-sm px-3 py-2 w-28">Add</button>
        </form>
        }
    </div >)
}

export default Todo;