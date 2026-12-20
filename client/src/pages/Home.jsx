import { Navbar } from "../components/Navbar";
import { Link } from "react-router-dom";
import heroicon from "../assets/page_png/hero.png"
import RoomChat from "../features/rooms/RoomChat";
import {Mic,MessageCircle,ShieldCheck,Sparkle} from "lucide-react";
import Discover from "../components/Discover";

export default function Home(){

    return(
        <> 
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-700/15 blur-[130px]" />
        <div className="absolute right-0 top-20 h-[480px] w-[480px] rounded-full bg-fuchsia-700/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-96 rounded-full bg-indigo-700/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff09_1px,transparent_1px)] [background-size:30px_30px] 
        opacity-30" />
      </div>

       <div className="mx-auto grid max-w-7xl items-center px-5 pb-24 pt-18 sm:px-8 sm:pb-28 sm:pt-20 lg:gap-12
                       lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-32 lg:pt-24">
       
        <div className="animate-fade-up">
           <p className=" mt-8 mb-5 inline-flex rounded-full border border-violet-400/20 text-violet-300 
                         bg-violet-400/10 px-4 py-2 text-sm font-medium"> 
                         <Sparkle className="h-3.5 w-3.5"/>         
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
                        <MessageCircle className="h-4 w-4"/>  
                   Start a conversation</Link>
            <Link to="/RoomList"
                  className="inline-flex min-h-12 items-center justify-center text-white gap-2.5 rounded-xl border 
                             border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-slate-100 
                             transition duration-300  hover:-translate-y-1 hover:border-violet-400/40 
                             hover:bg-violet-400/[0.08]">
                              <Mic className="h-4 w-4 text-violet-300"/>
                    Explore voice rooms
            </Link>
          </div>
           <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-white/[0.08] pt-6">
             <div>
                <div>
                  <p className="text-sm font-semibold text-white">
                     A world of possibilities
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                      Your next conversation starts here
                  </p>
                </div>
             </div>
                <span className="hidden h-8 w-px bg-white/10 sm:block" />
               <div className="flex items-center gap-1 text-xs text-slate-400">
                  <ShieldCheck className="h-4 w-3 text-slate-300"/>
                  Connect at your own pace
               </div>
          </div> 
        </div>
            
          {/*right side  */}
         <div className="relative mx-auto w-full max-w-[520px] ">
          <div className="absolute -inset-6 rounded-[3rem] bg-violet-600/15 blur-3xl">
            <div className="reletive overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#1a112a]/95 
                            p-4 shadow-2xl shadow-black/30 sm:p-6 ">
                <p className="text-3xl text-white">meet</p>
            </div>
          </div>
        </div>
       </div>
      
      </section>
      <Discover/>
        </>
    )
}
 



















 
       