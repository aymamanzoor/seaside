import Navbar from "../components/Navbar";

function Dashboard(){
    const card = [
        {
         title :"Total User",
         value: 12,
        },
        {
         title :"Active User",
         value: 10,
        },
        {
         title :"Block User",
         value: 8,
        },]
        const card1=[
        {
         title :"Total Companies",
         value: 10,
        },
        {
         title :"Active Companies",
         value: 12,
        },
        {
         title :"Pending Companies",
         value: 12,
        },
    ] 
    const card3 =[
        {
         title :"Total Vouchers",
         value: 15,
        },
       {
         title :"Approved Vouchers",
         value: 22,
        },
        {
         title :"Pending Vouchers",
         value: 20,
        },
    ]
    return(
        
        <div className="bg-[#3DDED0] min-h-screen w-full overflow-hidden">
        <Navbar/>

        <h1 className="font-Lato font-medium text-2xl underline p-5 ml-5 text-[#FFFFFF]">
            Dashboard
        </h1> 
        
         <div className=" flex flex-col lg:flex-row  px-10 gap-10 justify-center items-center">
            {card.map((item)=>(
                <div
                key ={item.title}>
                        <div className="flex flex-col gap-5 px-5 h-[10px]  bg-white rounded-3xl
                        justify-center items-center w-[273px] h-[112px] text-center">
                           <h1 className="font-Inter  font-medium text-[#00000099]
                           "> {item.title} </h1> 
                            <p className="font-Lato font-bold  text-[#000000] text-[35px]">{item.value}</p>
                            </div>
                        </div>  
                
            ))}
         </div>

           <div className="flex flex-col lg:flex-row px-10 py-5 gap-10 justify-center items-center">
            {card1.map((item)=>(
                <div
                key ={item.title}>
                        <div className="flex flex-col gap-5 px-5 h-[10px]  bg-white rounded-3xl
                        justify-center items-center w-[273px] h-[112px] text-center">
                           <h1 className="font-Inter  font-medium text-[#00000099]
                           "> {item.title} </h1> 
                            <p className="font-Lato font-bold  text-[#000000] text-[35px]">{item.value}</p>
                            </div>
                        </div>  
                
            ))}
         </div>
           <div className="flex flex-col lg:flex-row px-10 py-5 gap-10 justify-center items-center">
            {card3.map((item)=>(
                <div
                key ={item.title}>
                        <div className="flex flex-col gap-5 px-5 h-[10px]  bg-white rounded-3xl
                        justify-center items-center w-[273px] h-[112px] text-center">
                           <h1 className="font-Inter  font-medium text-[#00000099]
                           "> {item.title} </h1> 
                            <p className="font-Lato font-bold  text-[#000000] text-[35px]">{item.value}</p>
                            </div>
                        </div>  
                
            ))}
         </div>
         </div>
       
    );
}
export default Dashboard;