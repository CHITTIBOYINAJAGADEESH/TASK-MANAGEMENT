// import {useEffect,useState} from "react";
// import API from "./services/api";
// import "./App.css";

// function App(){

// const [tasks,setTasks]=useState([]);
// const [loading,setLoading]=useState(false);

// const [filter,setFilter]=useState("All");

// const [editId,setEditId]=useState(null);

// const [formData,setFormData]=useState({

// title:"",
// description:"",
// dueDate:""

// });



// //GET TASKS

// const fetchTasks=async()=>{

// try{

// setLoading(true);

// const response=
// await API.get("/tasks");

// setTasks(
// response.data.data || []
// );

// }
// catch(error){

// console.log(error);

// }
// finally{

// setLoading(false);

// }

// };


// useEffect(()=>{

// fetchTasks();

// },[]);



// //INPUT

// const handleChange=(e)=>{

// setFormData({

// ...formData,
// [e.target.name]:
// e.target.value

// });

// };




// //ADD/UPDATE

// const submitTask=async(e)=>{

// e.preventDefault();

// try{

// if(editId){

// await API.put(

// `/tasks/${editId}`,

// formData

// );

// setEditId(null);

// }
// else{

// await API.post(

// "/tasks",

// formData

// );

// }

// setFormData({

// title:"",
// description:"",
// dueDate:""

// });

// await fetchTasks();

// }
// catch(error){

// console.log(error);

// }

// };




// //DELETE

// const deleteTask=async(id)=>{

// try{

// await API.delete(
// `/tasks/${id}`
// );

// await fetchTasks();

// }
// catch(error){

// console.log(error);

// }

// };




// //EDIT

// const editTask=(task)=>{

// setEditId(task._id);

// setFormData({

// title:task.title,
// description:task.description,

// dueDate:
// task.dueDate
// ?
// task.dueDate.slice(0,10)
// :
// ""

// });

// };




// //TOGGLE

// const toggleTask=async(task)=>{

// try{

// await API.put(

// `/tasks/${task._id}`,

// {
// completed:
// !task.completed
// }

// );

// await fetchTasks();

// }
// catch(error){

// console.log(error);

// }

// };



// const filteredTasks=
// tasks.filter((task)=>{

// if(filter==="Completed")
// return task.completed;

// if(filter==="Pending")
// return !task.completed;

// return true;

// });



// return(

// <div className="container">

// <h1>

// Task Manager 🚀

// </h1>


// <form
// className="taskForm"
// onSubmit={submitTask}
// >

// <input
// type="text"
// name="title"
// placeholder="Task Title"
// value={formData.title}
// onChange={handleChange}
// required
// />

// <textarea
// name="description"
// placeholder="Description"
// value={formData.description}
// onChange={handleChange}
// required
// />

// <input
// type="date"
// name="dueDate"
// value={formData.dueDate}
// onChange={handleChange}
// required
// />

// <button type="submit">

// {
// editId
// ?
// "Update Task"
// :
// "Add Task"
// }

// </button>

// </form>



// <div className="filters">

// <button
// type="button"
// onClick={()=>setFilter("All")}
// >
// All
// </button>


// <button
// type="button"
// onClick={()=>setFilter("Completed")}
// >
// Completed
// </button>


// <button
// type="button"
// onClick={()=>setFilter("Pending")}
// >
// Pending
// </button>

// </div>


// <div className="taskGrid">

// {

// filteredTasks.length===0

// ?

// <div className="empty">

// 📋 No Tasks Yet

// </div>

// :

// filteredTasks.map((task)=>(

// <div
// className="card"
// key={task._id}
// >

// <h2>

// {task.title}

// </h2>

// <p>

// {task.description}

// </p>

// <p>

// 📅
// {task.dueDate?.slice(0,10)}

// </p>

// <p>

// {
// task.completed
// ?
// "✅ Completed"
// :
// "⏳ Pending"
// }

// </p>


// <div className="buttons">

// <button
// type="button"
// onClick={()=>
// toggleTask(task)
// }
// >

// Toggle

// </button>

// <button
// type="button"
// onClick={()=>
// editTask(task)
// }
// >

// Edit

// </button>

// <button
// type="button"
// onClick={()=>
// deleteTask(task._id)
// }
// >

// Delete

// </button>

// </div>

// </div>

// ))

// }

// </div>

// </div>

// );

// }

// export default App;

import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

import {
FaCheckCircle,
FaTrash,
FaEdit,
FaTasks,
FaClock,
FaPlus,
FaSearch
} from "react-icons/fa";

import { motion } from "framer-motion";

function App() {

const [tasks,setTasks]=useState([]);
const [loading,setLoading]=useState(false);

const [search,setSearch]=useState("");
const [filter,setFilter]=useState("All");

const [editId,setEditId]=useState(null);

const [showForm,setShowForm]=useState(false);

const [formData,setFormData]=useState({

title:"",
description:"",
dueDate:""

});



// FETCH TASKS

const fetchTasks=async()=>{

try{

setLoading(true);

const res=await API.get("/tasks");

console.log(res.data);

setTasks(

Array.isArray(res.data)
? res.data
: res.data.data || []

);

}
catch(error){

console.log("Fetch Error:",error);

setTasks([]);

}
finally{

setLoading(false);

}

};



// HANDLE INPUT

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

};



// ADD OR UPDATE TASK

const submitTask=async(e)=>{

e.preventDefault();

try{

if(editId){

await API.put(

`/tasks/${editId}`,

formData

);

setEditId(null);

}
else{

await API.post(

"/tasks",

formData

);

}

setFormData({

title:"",
description:"",
dueDate:""

});

setShowForm(false);

fetchTasks();

}
catch(error){

console.log("Submit Error:",error);

}

};



// DELETE TASK

const deleteTask=async(id)=>{

try{

await API.delete(

`/tasks/${id}`

);

fetchTasks();

}
catch(error){

console.log("Delete Error:",error);

}

};



// EDIT TASK

const editTask=(task)=>{

setEditId(task._id);

setShowForm(true);

setFormData({

title:task.title || "",

description:task.description || "",

dueDate:
task.dueDate
?
task.dueDate.substring(0,10)
:
""

});

};



// TOGGLE STATUS

const toggleTask=async(task)=>{

try{

await API.put(

`/tasks/${task._id}`,

{
...task,
completed:!task.completed
}

);

fetchTasks();

}
catch(error){

console.log("Toggle Error:",error);

}

};



// FILTER + SEARCH

const filteredTasks=(tasks || []).filter((task)=>{
const matchesSearch=

(task.title || "")
.toLowerCase()
.includes(search.toLowerCase()) ||

(task.description || "")
.toLowerCase()
.includes(search.toLowerCase());

const matchesFilter=

filter==="All"
? true
: filter==="Completed"
? task.completed
: !task.completed;

return matchesSearch && matchesFilter;

});



// STATS

const completedCount=

tasks.filter(task=>task.completed).length;

const pendingCount=

tasks.filter(task=>!task.completed).length;



return(

<div className="container">

{/* HEADER */}

<div className="header">

<div>

<h1>Task Manager</h1>

<p>Task Management Dashboard</p>

</div>


<button
className="createBtn"
type="button"
onClick={()=>setShowForm(!showForm)}
>

<FaPlus />

{
showForm
?
"Close Form"
:
"Create Task"
}

</button>

</div>




{/* STATS */}

<div className="statsGrid">

<div className="statCard blue">

<FaTasks />

<h2>{tasks.length}</h2>

<p>Total Tasks</p>

</div>


<div className="statCard green">

<FaCheckCircle />

<h2>{completedCount}</h2>

<p>Completed</p>

</div>


<div className="statCard orange">

<FaClock />

<h2>{pendingCount}</h2>

<p>Pending</p>

</div>

</div>




{/* FORM */}

{
showForm && (

<form
className="taskForm"
onSubmit={submitTask}
>

<input
type="text"
name="title"
placeholder="Task Title"
value={formData.title}
onChange={handleChange}
required
/>


<textarea
name="description"
placeholder="Description"
value={formData.description}
onChange={handleChange}
required
/>


<input
type="date"
name="dueDate"
value={formData.dueDate}
onChange={handleChange}
required
/>


<button type="submit">

{
editId
?
"Update Task"
:
"Add Task"
}

</button>

</form>

)
}




{/* TOOLBAR */}

<div className="toolbar">

<div className="searchBar">

<FaSearch />

<input
type="text"
placeholder="Search tasks..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>



<div className="filters">

<button
type="button"
onClick={()=>setFilter("All")}
>
All
</button>

<button
type="button"
onClick={()=>setFilter("Completed")}
>
Completed
</button>

<button
type="button"
onClick={()=>setFilter("Pending")}
>
Pending
</button>

</div>

</div>





{/* TASK GRID */}

{
loading
?
(
<h2 className="loading">

Loading...

</h2>
)
:
(
<div className="taskGrid">

{
filteredTasks.length===0
?
(
<div className="empty">

No Tasks Found

</div>
)
:

(filteredTasks || []).map((task)=>(

<motion.div
className="taskCard"
key={task._id}
whileHover={{scale:1.03}}
>

<div className="cardTop">

<h2>

{task.title || "Untitled Task"}

</h2>

<span
className={
task.completed
?
"done"
:
"pending"
}
>

{
task.completed
?
"Completed"
:
"Pending"
}

</span>

</div>


<p>

{task.description || "No Description"}

</p>


<div className="date">

📅 {

task.dueDate
?
task.dueDate.substring(0,10)
:
"No Date"

}

</div>


<div className="actions">

<button
className="toggle"
type="button"
onClick={()=>toggleTask(task)}
>

<FaCheckCircle />

Done

</button>


<button
className="edit"
type="button"
onClick={()=>editTask(task)}
title="Edit Task"
>

<FaEdit />

</button>


<button
className="delete"
type="button"
onClick={()=>deleteTask(task._id)}
title="Delete Task"
>

<FaTrash />

</button>

</div>

</motion.div>

))
}

</div>
)
}

</div>

);

}

export default App;