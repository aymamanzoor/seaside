import { use, useState } from "react";

import background from "../assets/background.png";
import message from "../assets/message.png";
import view from "../assets/view.png";
import cross from "../assets/cross.png";
import key from "../assets/key.png";
import rectangle from "../assets/rectangle.png";
import castle from "../assets/castle.png";
import title from "../assets/title.png";
import oval from "../assets/oval.png";


function Login(){

     const[email,setEmail]= useState("");
     const[password,setPassword]= useState("");

    return(
  <div
  className="min-h-screen flex justify-center items-center bg-cover bg-center"
  style={{ backgroundImage: `url(${background})` }}
>
     <div className="absolute inset-0 bg-black/50"></div>
      {/* Logo container */}
<div className="absolute top-8 left-8 z-20">
  {/* Main Container */}
  <div className="relative h-[104px] w-[104px] overflow-hidden rounded-[20px] bg-[#3DDED0] shadow-md border border-black/10">
    
    {/* Castle Asset */}
    <img
      src={castle}
      alt="Castle Logo"
      className="absolute top-2 left-1/2 -translate-x-1/2 z-10 h-[58px] w-auto object-contain"
    />

    {/* Bottom Orange Section */}
    <div className="absolute bottom-0 inset-x-0 h-[38px] bg-[#FF9E33] rounded-b-[18px] flex items-center justify-center z-20">
      <img
        src={title}
        alt="Seaside Vouchers"
        className="h-[30px] w-auto object-contain"
      />
    </div>

  </div>
</div>
  <div
    className="
     bg-[#3DDED0B3]
     opacity-70
      w-[90%]
      max-w-[367px]
      min-h-[300px]
      mx-auto
      border-[2.17px]
      border-[#0000000F]
      rounded-2xl
    "
  >
    <h1 className="font-Inter text-2xl mt-5 text-[#FFFFFF] font-bold text-center">
       Login
    </h1>
    <div className="flex flex-col ml-5 mr-5">
    <h2 className="font-Inter font-medium tracking-[0.04em] leading-[21.8px] text-white">
        EmailAddress
    </h2>
    <div className="relative">
       <img src={message}
       className="absolute left-4 top-1/2 bg-[#FFFFFF] h-[11.81px] w-[13.53px] -translate-y-1/2"></img>
       <img src ={cross}
       className="absolute right-4 top-1/2 h-[11px] w-[11px] -translate-y-1/2"></img>
    <input type ="email" required placeholder ="example.com" 
    className="rounded-lg font-Inter w-full pl-10 pr-10 border h-[35px] border-[#FFFFFF]
     outline-none text-[#FFFFFF] "></input>
     </div>
    </div>
     <div className="flex flex-col ml-5 mr-5">
    <h2 className="font-Inter font-medium leading-[21.8px] tracking-[0.04em]  text-white">
       Password
    </h2>
    <div className="relative">
        <img src ={key}
        className="absolute left-4 top-1/2 h-[11px] w-[11px] -translate-y-1/2"></img>
        <img src ={view}
        className="absolute right-4 top-1/2 h-[11px] w-[11px] -translate-y-1/2"></img>
    <input type ="password" required placeholder ="*******"
    className="rounded-lg font-Inter w-full pl-10 pr-10 h-[35px] border border-[#FFFFFF] outline-none
     text-[#FFFFFF] "></input>
    </div>
    </div>
<div className="flex justify-center py-10 items-center">
    <button className="bg-[#FE9D33] font-Inter rounded-lg
      h-[40px] w-1/2  text-white">
        Login
    </button>
    </div>
  </div>
</div>
    );
}
export default Login;