import { Pokedex } from "@/components/Pokedex";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center p-4 md:p-8 font-sans bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="w-full max-w-6xl flex flex-col items-center">
        <h1 className="text-white font-heading text-4xl md:text-6xl text-center mb-8 tracking-widest drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-yellow-400">
          POKEDEX
        </h1>
        <Pokedex />
      </div>
    </main>
  );
}
