import TaskCard from "./TaskCard";

function TaskList({

tasks,
fetchTasks

}){

return(

<div>

{

tasks.map((task)=>(

<TaskCard

key={task._id}

task={task}

fetchTasks={fetchTasks}

/>

))

}

</div>

);

}

export default TaskList;