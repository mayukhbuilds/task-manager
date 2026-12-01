import {useState} from "react";
function Counter(){
const [count, setCount] = useState(0);
    return(
        <>
        <div className="px-4 py-8">
        <header className="mb-8">
            <h2 className="font-bold text-2xl text-center">Counter</h2>
        </header>
            
            <h3 className="text-blue-700 text-5xl text-center font-bold mb-4">
                {count}
            </h3>
            <section>
            <div className="flex flex-col items-center justify-center">
            <button 
            className="shadow-lg text-lg bg-green-600 w-fit px-4 py-2 rounded-2xl text-white mb-2 cursor-pointer"
            type="button"
            onClick= { () => setCount(count+1)}>
                Increase
            </button>
            <button 
            className="shadow-lg text-lg bg-yellow-600 w-fit px-4 py-2 rounded-2xl text-white mb-2 cursor-pointer"
            type="button"
            onClick={ () => setCount(prevCount => prevCount+5)}>Increase by 5</button>
            <button
            className="shadow-lg text-lg bg-red-600 w-fit px-4 py-2 rounded-2xl text-white mb-2 cursor-pointer"
            type="button"
            onClick={() => setCount(count-1)}>
                Decrease
            </button>
            </div>
            </section>
        </div>
        </>
    );
}
export default Counter;