import { Navbar } from "../components/Navbar";
import { Link } from "react-router-dom";
import heroicon from "../assets/page_png/hero.png"
import RoomChat from "../features/rooms/RoomChat";


export default function Home(){

    return(
        <>
      <section className="relative isolate overflow-hidden bg-slate-950">
        

       <div className="mx-auto grid max-w-7xl items-center px-5 pb-24 pt-18 sm:px-8 sm:pb-28 sm:pt-20 lg:gap-12
                       lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-32 lg:pt-24">
       
        <div>
          <p className=" mt-8 mb-5 inline-flex rounded-full border border-violet-400/20 text-violet-300 
          bg-violet-400/10 px-4 py-2
                       text-sm font-medium">
          Connect without borders</p>
          <h1 className="max-w-2xl text-4xl font-fold leading-[1.12] text-white tracking-[-0.045em] sm:text-5xl lg:text[64px]">
            Meet the {" "}
             <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">
           World
          </span>
            <br />
              One conversation away.
          </h1>
          <p className=" mt-6 text-slate-400 max-w-xl text-base leading-7 sm:text-lg">
               Video call, voice room, or text — matched instantly with someone
                from another part of the world with different culture and background.share your interests,
                and turn a simple hello into something meaningful.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/RoomChat" 
            className=" group inline-flex bg-violet-500 min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3.5
                        text-sm font-semibold text-white shadow-xl shadow-violet-700/25 transition duration-300 
                        hover:-translate-y-1 hover:bg-violet-400 hover:shadow-violet-500/30">
            Start a conversation</Link>
            <Link to="/RoomList"
                  className="inline-flex min-h-12 items-center justify-center text-white gap-2.5 rounded-xl border 
                             border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-slate-100 
                             transition duration-300  hover:-translate-y-1 hover:border-violet-400/40 
                             hover:bg-violet-400/[0.08]">
            Explore voice rooms
            </Link>
          </div>
        </div>
       </div>
      </section>
        </>
    )
}
 



















 
        <main className="pt-10">
        <section className="flex  flex-col md:flex-row min-h-screen justify-around  
         md:px-20 py-20 bg-gradient-to-br from-violet-950 to-violet-200">
           
            <div className="mt-8">
             <div>
                <h1 className="text-5xl font-extrabold text-amber-200 leading-tight">Meet the{" "}
                    <span className="text-purple-600">World.</span>
                <br/>
                One conversation away.</h1> 
              <p className="text-[1.05rem] leading-relaxed text-white max-w-[42ch] mb-6 lg:text-left">
                Video call, voice room, or text — matched instantly with someone
                from another part of the world with different culture and background.share your interests,
                and turn a simple hello into something meaningful.</p>
                </div>
              <div className="flex flex-wrap gap-4 ">
               <Link to="/RoomChat" className="mt-2 font-semibold  px-5 py-3.5 rounded-[10px] 
               bg-indigo-400 hover:bg-white hover:-translate-y-0.5 transition-transform">Start a conversation</Link> 
               
                <Link to="/RoomList"className="mt-2 font-semibold  px-5 py-3.5 rounded-[10px] 
               bg-indigo-400 shadow-xl hover:shadow-violet-800 hover:bg-violet-400
                hover:-translate-y-0.5 transition-transform text-white">Browse voice rooms</Link>
              </div>
            </div>
           
           <div className="">
            <img src={heroicon} alt="heroimg" className="w-full max-w-lg" />

           </div>
           </section>
           <section className="py-20 px-6">
             <div>
                <h1>How MeetWorld work </h1>
             </div>
           </section>
           </main>