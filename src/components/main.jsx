import { useState } from "react";

export default function Main(){
    const [Plans,SetPlans]=useState([])
    const [InpPlan,SetInp] = useState('')
    
    const AddNewPlan = (e) =>{
        e.preventDefault();
        if(InpPlan.trim().length >0){
            SetPlans([...Plans,{id:Plans.length+1,Plan:InpPlan}])
            SetInp('')
        }else{
            alert('Please enter valid Plan.')
        }
    }

    const handleOnChange = (e)=>{
        SetInp(e.target.value)
    }

    let ListOfPlans = Plans.map(p=><li key={p.id} className="border rounded-[10px] w-full p-[10px] flex items-center justify-around">{p.id}. {p.Plan}</li>)

    let PLANS = ''
    if(Plans.length<1){
        PLANS = <section className="text-wrap flex">
                            <p className="font-mono text-med font-medium">No Tasks For Today</p>
                        </section>
    }else if(Plans.length>0){
        PLANS = <ul className="flex flex-col gap-2  w-full overflow-y-auto h-full">
                            {ListOfPlans}
                        </ul>
    }

    return(<>
        <main className="w-full p-[10px] flex flex-col justify-center items-center h-[95vh] ">
            <section className="flex flex-col ">
                <section className="w-full flex items-center justify-center my-[10px] text-wrap">
                    <label className="md:text-lg font-mono font-medium text-wrap text-center">Enter Your tasks for today</label>
                </section>
                <form className="flex flex-col md:flex-row items-center justify-center text-center w-auto" onSubmit={AddNewPlan}>
                    <input type="text" max={25} maxLength={25} placeholder="Enter Task.." value={InpPlan} onChange={(e)=>handleOnChange(e)} className="w-full border rounded-t-[10px] md:rounded-t-[0px] md:rounded-l-[10px] p-[10px] outline-none"/>
                    <button className="bg-[#000000] p-[10px]  w-full md:w-auto rounded-b-[10px] md:rounded-r-[10px] md:rounded-l-[0px] text-white font-bold font-mono text-xl cursor-pointer">Submit</button>
                </form>

                <section className="w-auto p-[10px] flex items-center justify-center text-center border my-[10px] rounded-[10px] h-[40vh]">
                    {PLANS}
                </section>
            </section>
        </main>
    </>)
}