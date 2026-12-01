function Dashboard({totalTasks, pendingTasks, completedTasks}){
    return(
        <div className="max-w-5xl mx-auto px-6 py-8">
            <header className="mb-4">
                <h1 className="font-bold mb-2 text-slate-900 text-2xl">
                    Your Dashboard
                </h1>
                <p className="text-slate-500">
                    Here's an overview of your productivity.
                </p>
            </header>
            <main>
                <section className="cards">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div className="rounded-xl bg-blue-100 shadow-sm p-6 flex justify-center items-center flex-col">
                            <h2 className="text-center text-3xl text-blue-700 font-bold">{totalTasks}</h2>
                            <p>Total Tasks</p>
                        </div>
                        <div className="rounded-xl bg-yellow-50 shadow-sm p-6 flex flex-col justify-center items-center ">
                            <h2 className="text-center text-3xl font-bold text-yellow-700">{pendingTasks}</h2>
                            <p>Pending</p>
                        </div>
                        <div className="rounded-xl bg-green-50 shadow-sm p-6 flex flex-col justify-center items-center">
                            <h2 className="text-center text-3xl font-bold text-green-700">{completedTasks}</h2>
                            <p>Completed</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
export default Dashboard;