"use client";
import { motion } from "framer-motion";
import { useJarvis } from "../hooks/useJarvis";
import { Mic, Zap, Shield } from "lucide-react";

export default function JarvisHUD() {
  const { transcript, response, listening, processCommand, startListening } = useJarvis();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-black text-cyan-400 p-6 flex flex-col items-center justify-center font-mono">
      
      {/* Top HUD Decorations */}
      <div className="fixed top-5 w-full flex justify-around opacity-50 text-[10px]">
        <div className="flex gap-2"><Zap size={12}/> SYSTEM_READY</div>
        <div className="animate-pulse">STARK_INDUSTRIES_ENCRYPTION_ACTIVE</div>
        <div className="flex gap-2"><Shield size={12}/> DEFENSE_PROTOCOL: STANDBY</div>
      </div>

      {/* Central Interactive Orb */}
      <motion.div 
        animate={{ scale: listening ? [1, 1.2, 1] : 1 }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="relative w-64 h-64 flex items-center justify-center rounded-full border-2 border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.2)]"
      >
        <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-ping" />
        <button 
          onClick={() => startListening({ continuous: false })}
          className="z-10 bg-cyan-500/10 p-6 rounded-full hover:bg-cyan-500/20 transition-all"
        >
          <Mic size={48} className={listening ? "text-red-500" : "text-cyan-400"} />
        </button>
      </motion.div>

      {/* Transcript & Response Area */}
      <div className="mt-10 text-center max-w-xl">
        <p className="text-cyan-700 h-6 mb-2">{transcript}</p>
        <motion.p 
          key={response}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-white"
        >
          {response}
        </motion.p>
      </div>

      <button 
        onClick={processCommand}
        className="mt-6 px-8 py-2 border border-cyan-500/50 hover:bg-cyan-500 hover:text-black transition-all text-xs tracking-widest"
      >
        EXECUTE COMMAND
      </button>

    </main>
  );
}