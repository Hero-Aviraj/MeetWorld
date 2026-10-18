import { RoomCard } from "./RoomCard";
import { useState } from "react";

function RoomList(){
 const[Search,SetSearch]= useState("")
 

  const rooms=[
    {id:1, name:"gaming room", user:3},
    {id:2, name:"gaming room", user:3},
    {id:3, name:"gaming room", user:3}
  ];
 
  return(
   <>
     <main className="min-h-screen bg-slate-700 pb-12 px-4 pt-20 sm:px-6 lg:px-10">
       <div className="mx-auto mb-7 max-w-7xl">
          <div className="flex flex-row gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
               <h1 className="text-3xl font-bold text-white">Discover Rooms</h1>
               <p className="mt-2">
                Find your community and join the conversation.
              </p>
            </div>  
            <button className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3
                               font-semibold text-white hover:bg-violet-500">
              <span>+</span>Create Room</button>
          </div>
       </div> 
       <div className="mx-auto max-w-7xl mb-8">
          <input type="text" value={Search} onChange={(e)=>SetSearch(e.target.value)}
          placeholder="Search rooms by names..."
          className="w-full rounded-xl border px-4 py-2 text-white outline-none focus:border-violet-500
                    focus:ring-2 focus:ring-violet-500/20"/>
       </div>
      
        {rooms.length ===0 ? (     
          <p className="py-10 text-center">
           No rooms available right now
          </p>
           ):(  
           <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2 ">
            {rooms.map((room)=>(
            <RoomCard key={room.id} room={room}/>
              ))}
           </div>
          )}    
    </main>
   </>
  )
  
}
 export default RoomList;






















