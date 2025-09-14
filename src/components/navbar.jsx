
export default function Navbar(){
    const handleScroll = () => {
        window.scrollTo({
            top: 1000, // number of pixels from the top
            behavior: 'smooth'
        });
    };
    return(<>
        <nav className="w-full p-[10px] flex  items-center justify-around text-white bg-[#000000] NAVBAR ">
            <h1 className="text-[30px] md:text-[35px] font-mono font-bold">PlanIT.</h1>
            <section className="hidden invisible md:visible md:flex gap-4">
                <a href="https://lazare-mirziashvili.vercel.app/home" className="text-md font-bold text-white font-mono hover:scale-110 ease-in-out duration-200 cursor-pointer">Author</a>
                <a onClick={handleScroll} className="text-md font-bold text-white font-mono cursor-pointer hover:scale-110 ease-in-out duration-200">About</a>
            </section>
        </nav>
    </>)
}