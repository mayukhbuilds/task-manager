import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Counter from "./components/Counter";
import TaskForm from "./components/TaskForm";
import { useState } from "react";
function App(){
    const [tasks, setTasks]= useState([]);
    const totalTasks= tasks.length;
    const pendingTasks= tasks.filter(task => !task.completed).length; 
    const completedTasks= tasks.filter(task => task.completed).length; 
    return(
        <>
            <Header 
                title= "TaskFlow"
                subtitle= "Manage your day, one task at a time."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mx-auto mb-6">
            <Dashboard 
                totalTasks={totalTasks}
                pendingTasks={pendingTasks}
                completedTasks={completedTasks}
            />
            <Counter/>
            </div>
            
            <TaskForm tasks={tasks} setTasks={setTasks}/>
        </>
    );
}
export default App;