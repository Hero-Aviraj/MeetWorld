import { Link } from "react-router-dom"
export function RoomCard({id,room}){
    return(
        <>
        <div className="group rounded-2xl border border-white/10 bg-slate-800/80 p-6 shadow-lg 
                        transition duration-300 hover:-translate-y-1 hover:border-violet-400/50
                        hover:shadow-xl hover:shadow-violet-950/30">

        <h2 className="text-xl font-semibold text-white 
        transition group-hover:text-violet-300">{room.name}</h2>

        <p className="mt-2 text-sm text-slate-400">
            Connect with people and enjoy the conversation</p>

        <p className="mt-5 flex items-center gap-2 text-sm text-slate-300 ">
            <span>👥</span><span>{room.user}people</span></p>

        <Link to="/Voiceroom" className="mt-6 block w-full rounded-xl text-center bg-violet-700 px-4 py-2 font-semibold
        text-white transition hover:bg-violet-600 ">Join Room</Link>
      </div>
        
        </>
    )
}