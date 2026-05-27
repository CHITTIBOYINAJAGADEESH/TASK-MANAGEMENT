import {useState} from "react";

function TaskForm({fetchTasks}){

const [task,setTask]=useState({

title:"",
description:"",
dueDate:""

});

const handleChange=(e)=>{

setTask({

...task,
[e.target.name]:e.target.value

});

};

const submitTask=async(e)=>{

e.preventDefault();

try{

const res=await fetch(

"http://localhost:5000/api/tasks",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(task)

}

);

await res.json();

fetchTasks();

setTask({

title:"",
description:"",
dueDate:""

});

}
catch(error){

console.log(error);

}

};

return(

<form onSubmit={submitTask}>

<input
name="title"
placeholder="Title"
value={task.title}
onChange={handleChange}
/>

<input
name="description"
placeholder="Description"
value={task.description}
onChange={handleChange}
/>

<input
type="date"
name="dueDate"
value={task.dueDate}
onChange={handleChange}
/>

<button>

Add Task

</button>

</form>

)

}

export default TaskForm;