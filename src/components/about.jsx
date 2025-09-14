export default function About(){
    return(<>
        <main className="w-full p-[10px] flex flex-col items-center justify-center h-[50vh] border-t">
            <h1 className="text-2xl font-bold font-mono text-wrap text-center">About - PlanIT</h1>
            <section className="w-full md:w-[500px] flex flex-wrap text-wrap p-[10px] text-md">
                <p className="text-center font-mono font-medium text-wrap"> 
                    PlanIT is Website where users can Plan their day - What they have to do/buy and so on... <br />Made By Lazare Mirziashvili.
                </p>
            </section>
        </main>
    </>)
}