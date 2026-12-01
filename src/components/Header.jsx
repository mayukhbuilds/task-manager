function Header({title, subtitle}){
    return(
        <>
            <header className="p-6">
                <h1 className="text-3xl font-bold mb-2">
                    {title}
                </h1>
                <p className="text-slate-500">
                    {subtitle}
                </p>
            </header>
        </>
    );
}
export default Header;