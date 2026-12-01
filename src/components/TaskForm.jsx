import {useState} from "react";
function TaskForm({tasks, setTasks}){
    const [inputTask, setinputTask]= useState("");
    const [editingTaskId, setEditingTaskId]= useState(null);
    function handleSubmit(event){
        event.preventDefault();
        if(inputTask.trim()===""){
            return;
        }

        // editing task id
        if(editingTaskId!==null){
            if(inputTask.trim()===""){
                return;
            }
            const updateTaskId= tasks.map(task => {
                if(task.id===editingTaskId){
                    return {
                        ...task,
                        title: inputTask
                    }
                }
                return task;
            });
            setTasks(updateTaskId);
            setEditingTaskId(null);
            setinputTask("");
            return;
        }
        
        // creating new task
        const newinputTask= {
            id: Date.now(),
            title: inputTask,
            completed: false
        }
        setTasks([...tasks, newinputTask]);
        setinputTask("");
    }
        function toggleTask(id){
            //obj.id= current task's id
            //id= clicked task's id
            const updatedTasks= tasks.map(obj => {
                if(obj.id===id){
                    return {
                        ...obj,
                        completed: !obj.completed
                    }
                }
                return obj;
            });
            setTasks(updatedTasks);
        }
        function editTask(id){
            const selectedTask= tasks.find(task => task.id===id);
            if(!selectedTask){
                return;
            }
            setinputTask(selectedTask.title);
            setEditingTaskId(selectedTask.id);
        }
    function deleteTask(id){
        const updatedTasks= tasks.filter(task => {
            if(task.id!==id){
                return task; //only return object in the array and not create new object
            }
        });
        setTasks(updatedTasks);
    }
    
    return(
        <>
        <section className="text-2xl font-bold max-w-xl px-4 mb-6">
                inputTaskForm
        </section>
            <form className="text-center mx-auto max-w-xl"
                onSubmit= {handleSubmit}
            >
                <input
                    className="text-lg bg-blue-100 rounded-xl px-4 py-3 w-full"
                    value={inputTask}
                    type="text"
                    placeholder="What needs to be done?"
                    onChange={(event) => setinputTask(event.target.value)}
                />
                
                <section className="mt-2">
                <h3 className="text-xl text-slate-500 mb-2">
                    <i>Live Preview: </i>
                </h3>
                <p className="text-2xl mb-4">
                    {inputTask}
                </p>
                </section>
                <button 
                className="shadow-lg text-lg bg-slate-600 w-fit px-4 py-2 rounded-2xl text-white mb-2 cursor-pointer"
                type="submit"
                >
                    <span>{editingTaskId!==null? "Save": "Add Task"}</span>
                </button>
            </form>
            
            {
                tasks.length===0? <p className="text-3xl flex justify-center items-center max-w-full rounded-lg mx-6 my-4 py-4">Oops...<i>No tasks yet</i></p>
            :
            <ul>
            {
                tasks.map(obj => (
                    <li key={obj.id} className="max-w-xl w-auto mx-auto px-6 py-4 flex items-center justify-between">
                        <span 
                        className={obj.completed ? "line-through text-slate-400" : "text-slate-800"}
                        >
                            <span className="text-xl style-i">{obj.title}</span>
                        </span>
                        <button
                        className="w-fit text-white rounded-xl p-2 bg-green-500 cursor-pointer"
                        type="button"
                        onClick = {() => toggleTask(obj.id)}
                        >
                        {obj.completed? "Undo": "Complete"}
                        </button>
                        <button type="button"
                        className="w-fit rounded-xl text-white bg-blue-500 cursor-pointer px-4 py-2"
                        onClick={() => editTask(obj.id)}
                        >
                            Edit
                        </button>
                        <button type="button"
                        className="w-fit text-white rounded-xl bg-red-600 px-4 py-2 cursor-pointer"
                        onClick={() => deleteTask(obj.id)}
                        >
                            Delete
                        </button>

                    </li>
                ))
            }
            </ul>
            }
        </>
    );
}
export default TaskForm;