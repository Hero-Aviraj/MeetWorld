import { useState } from "react"
import { useParams,useNavigate } from "react-router-dom";
const initialParticipants = [
  { id: 1, name: "Aarav", role: "Host", color: "bg-amber-400", muted: false },
  { id: 2, name: "Meera", role: "Co-host", color: "bg-teal-300", muted: false },
  { id: 3, name: "Sam", role: "", color: "bg-violet-300", muted: true },
  { id: 1, name: "Aarav", role: "Host", color: "bg-amber-400", muted: false },
  { id: 2, name: "Meera", role: "Co-host", color: "bg-teal-300", muted: false },
];

export default function VoiceRoom(){
  const navigate=useNavigate();
  const {RoomId}=useParams();

  const [showParticipants,setShowparticipants]=useState(true);
  const [participants,setParticipants]=useState(initialParticipants);
  const [showMenu,setShowMenu]=useState(false);
  const [message,setMessage]=useState(false)

  const roomName =RoomId
  ?"VoiceRoom"
  :"Late-night-talks";
  return(
    <>
    <main className="min-h-screen bg-[#0e0e13] py-8 p-3 text-white sm:p-6">
  
      <section className="mx-auto flex min-h[calc(100vh-3rem)] max-w-7xl flex-col rounded-2xl border border-slate-700
                          bg-[#131319] p-4 shadow-2xl sm:p-6">

         <header className="flex items-center justify between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#23232d] text-xl
                                 hover:bg-slate-700"
                      area-label="toggle participants"           >
                                  
                {showParticipants ?"⌄":"^"}
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold sm:text-xl">
                  {roomName}
                </h1>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Room {RoomId || "4823"} .  {participants.length} listining
                </p>
              </div>
            </div>

            <div className="">
               <button className="h-11 w-11 rounded-full bg-[#23232d] text-xl hover:bg-slate-700"
                        aria-label="Room menue">
                  ...
               </button>
               {showMenu &&(
                <div className="absolute right-0 top-12 z-10 w-44 rounded-xl border 
                                border-slate-700 bg-slate-800 p-2 shadow-xl">
                  <button className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-700">
                       Copy room link
                  </button>
                  <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-300 hover:bg-slate-700">
                       Leave room
                  </button>
                </div>
               )}
            </div>
         </header>

          {/* Participants */}
         <section className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
             {participants.map((person)=>(
              <div key={person.id}
                   className="flex flex-col items-center rounded-xl py-2 transition hover:bg-white/[0.03]">
                  <div className="relative"> 
                    <div className={`flex h-14 w-14 items-center justify-center rounded-full ${person.color} 
                                      text-lg font-bold text-slate-900 sm:h-16 sm:w-16` }>
                      {person.name.slice(0,2).toUpperCase()}
                    </div>
                    {person.muted &&(
                      <span className="absolute -bottom-1 -right-2 flex h-7 w-7 items-center
                                       justfy-center rounded-full bg-[#292934] text-sm">🎙️</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm font-medium">{person.name}</p>
                  <p className="mt-1 min-h-4 test-xs text-slate-500">
                    {person.role ||(person.muted ?"Muted":"listener")}</p>
              </div>
            ))} 
            <button className="flex flex-col items-center justify-center rounded-xl py-2 hover:bg-white/[0.03]">
              <div className="flex h-14 w-14 items-center justify-center border-2 rounded-full border-dashed
                               hover:bg-white/[0.03] text-slate-400 sm:h-16 sm:w-16">
                +
              </div>
              <p className="mt-3 text-sm text-slate-400">Seat open</p>
            </button>
         </section>
      </section>
    </main>
    </>
  )
}


