import { Headphones, Icon, MessageCircle, Mic,Video } from "lucide-react";
import { href, Link } from "react-router-dom";

const features=[
{
   icon:MessageCircle,
   number:"01",
   title: "text-chat",
   description:
      "Start a conversation, share your thoughts, and make friends across the globe.",
    href: "/chat",
    color: "from-violet-500 to-fuchsia-500"
},
{
 icon: Headphones,
   number:"02",
   title: "VoiceRoom",
   description:
      "Join live conversations, meet new people, and talk about what you love.",
    href: "/voiceroom"
},
{
  icon: Video,
    number: "03",
    title: "Video Calls",
    description:
      "Go beyond text and connect face-to-face with people around the world.",
    href:"/videocall"  
}]
function Discover(){
    return(
    <>
    <section className="scroll-mt-24 border-t border-white/[0.06] bg-[#130c22] py-17">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-2xl text-center ">
                <p className="mt-8 mb-5 inline-flex rounded-full border border-violet-400/20 border text-violet-300
                             px-4 py-2 text-sm font-medium ">
                   Made for real connections</p>
                <h2 className="text-3xl font-bold text-white tracking-tight sm:text-4xl lg:text-5xl">
                    Your world.{" "}
                    <span className="text-violet-300">your way</span>
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-400 "> 
                    Every great friendship starts somewhere. Choose how you want to
                    meet people, share stories, and discover something new.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
               {features.map((feature)=>{
                const Icon=feature.icon;
                return(
                  <a 
                  key={feature.title}
                  href={feature.href}
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1b1230] 
                             p-7 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-2 
                             hover:border-violet-400/30 hover:shadow-2xl ">
                    <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-500/[0.07] blur-3xl
                                    transition duration-500 group-hover:bg-violet-400/15"/>
                    <div className="relative flex items-start justify-between ">
                        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br 
                                         ${feature.color} shadow-lg shadow-violet-900/20 transition duration-300
                                         group-hover:scale-110 group-hover:rotate-3`}>
                             <Icon className="h-6 w-6 text-white"/> 
                        </span> 
                        <span className="text-sm font-medium tracking-wider text-slate-600">
                            {feature.number}
                        </span>                    
                    </div>
                        <h3 className="relative mt-7 text-xl font-bold text-white">
                          {feature.title}
                        </h3>
                        <p className="relative mt-3 min-h-[72px] text-sm leading-7 text-slate-400">
                           {feature.description}
                        </p>
                        <div className="relative mt-6 inline-flex items-center text-violet-300 gap-2 text-sm font-semibold
                                        transition group-hover:text-violet-200">
                           Explore feature 
                        </div>
                  </a>  
                )
               })} 
            </div>
        </div>
    </section>
    </>
    )
}
export default Discover;