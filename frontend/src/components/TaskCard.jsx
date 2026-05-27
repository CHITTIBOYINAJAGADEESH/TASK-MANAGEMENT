function TaskCard({

task,
fetchTasks

}){


const deleteTask=async()=>{

await fetch(

`http://localhost:5000/api/tasks/${task._id}`,

{
method:"DELETE"
}

);

fetchTasks();

};



const toggleComplete=async()=>{

await fetch(

`http://localhost:5000/api/tasks/${task._id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

completed:!task.completed

})

}

);

fetchTasks();

};


return(

<div className="card">

<h2>

{task.title}

</h2>

<p>

{task.description}

</p>

<p>

{task.dueDate.substring(0,10)}

</p>

<p>

{task.completed
?
"Completed"
:
"Pending"}

</p>


<button onClick={toggleComplete}>

Toggle

</button>

<button onClick={deleteTask}>

Delete

</button>

</div>

);

}

export default TaskCard;