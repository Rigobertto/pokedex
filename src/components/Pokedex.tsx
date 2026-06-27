"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { getPokemonDetail } from "@/services/pokeapi";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export function Pokedex() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedId, setSelectedId] = useState<number | string>(1);
  const [pokemonDetail, setPokemonDetail] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (selectedId) {
      setLoading(true);
      setError(false);
      getPokemonDetail(selectedId)
        .then(data => {
          setPokemonDetail(data);
          setSelectedId(data.id);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError(true);
          setLoading(false);
          setPokemonDetail(null);
        });
    }
  }, [selectedId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSelectedId(searchInput.toLowerCase().trim());
      setSearchInput("");
    }
  };

  const handleNext = () => {
    if (typeof selectedId === "number") setSelectedId(selectedId + 1);
  };
  const handlePrev = () => {
    if (typeof selectedId === "number" && selectedId > 1) setSelectedId(selectedId - 1);
  };

  return (
    <div className="flex flex-col md:flex-row w-full max-w-5xl mx-auto bg-red-600 border-[6px] border-black shadow-retro-sm md:shadow-retro p-4 md:p-8 rounded-[32px] gap-6 relative">

      {/* Left Panel: Display */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Screen Bezel */}
        <div className="bg-gray-200 border-4 border-black p-4 md:p-6 rounded-t-lg rounded-bl-lg rounded-br-[48px] shadow-[inset_-4px_-4px_0px_0px_rgba(0,0,0,0.2)] relative">
          {/* Top lights */}
          <div className="flex gap-2 mb-4 justify-center">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-black"></div>
            <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-black"></div>
            <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-black"></div>
          </div>

          {/* Screen */}
          <div className="bg-[#98CB98] border-4 border-black rounded-lg aspect-square sm:aspect-video flex items-center justify-center relative overflow-hidden p-2 shadow-[inset_4px_4px_0px_0px_rgba(0,0,0,0.1)]">
            {loading ? (
              <div className="flex flex-col items-center gap-4">
                <Skeleton className="w-24 h-24 bg-black/10 rounded-none" />
                <Skeleton className="w-32 h-6 bg-black/10 rounded-none" />
              </div>
            ) : error ? (
              <div className="font-heading text-black text-center p-4 text-xl">POKEMON NOT FOUND</div>
            ) : pokemonDetail ? (
              <div className="flex flex-col items-center text-black w-full h-full justify-center">
                <div className="relative w-32 h-32 md:w-48 md:h-48 mb-2">
                  <Image
                    src={pokemonDetail.sprites.other?.showdown?.front_default || pokemonDetail.sprites.front_default || "/placeholder.png"}
                    alt={pokemonDetail.name}
                    fill
                    className="object-contain pixelated drop-shadow-md"
                    unoptimized
                  />
                </div>
                <h2 className="font-heading text-lg md:text-xl uppercase tracking-widest text-center px-2">{pokemonDetail.name}</h2>
              </div>
            ) : (
              <div className="font-heading text-black text-center p-4">Select a Pokemon</div>
            )}
          </div>

          {/* Bottom Screen Buttons */}
          <div className="flex justify-between items-center mt-4">
            <div className="w-6 h-6 rounded-full bg-red-600 border-2 border-black shadow-retro-sm"></div>
            <div className="flex flex-col gap-2">
              <div className="w-16 h-1 bg-black"></div>
              <div className="w-16 h-1 bg-black"></div>
            </div>
          </div>
        </div>

        {/* D-Pad and extra buttons space */}
        <div className="items-center justify-between px-4 mt-4 hidden md:flex">
          <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-black shadow-retro-sm relative">
            <div className="absolute inset-1 rounded-full border-2 border-gray-600"></div>
          </div>
          <div className="flex gap-4">
            <button onClick={handlePrev} className="w-14 h-4 rounded-full bg-red-500 border-2 border-black shadow-retro-sm rotate-[-30deg] hover:bg-red-400 active:translate-y-1 transition-all"></button>
            <button onClick={handleNext} className="w-14 h-4 rounded-full bg-blue-500 border-2 border-black shadow-retro-sm rotate-[-30deg] hover:bg-blue-400 active:translate-y-1 transition-all"></button>
          </div>
          <div className="relative w-24 h-24">
            {/* Black background cross (acts as border) */}
            <div className="absolute top-8 left-0 right-0 h-8 bg-black rounded-md shadow-retro-sm"></div>
            <div className="absolute left-8 top-0 bottom-0 w-8 bg-black rounded-md shadow-retro-sm"></div>

            {/* Gray inner cross */}
            <div className="absolute top-[34px] left-[2px] right-[2px] h-[28px] bg-gray-800 rounded-[4px] z-10"></div>
            <div className="absolute left-[34px] top-[2px] bottom-[2px] w-[28px] bg-gray-800 rounded-[4px] z-10"></div>
            {/* Center square to connect the gray arms flawlessly */}
            <div className="absolute top-[34px] left-[34px] w-[28px] h-[28px] bg-gray-800 z-10"></div>

            {/* Center dent */}
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gray-900 rounded-full -translate-x-1/2 -translate-y-1/2 z-20"></div>

            {/* D-Pad Buttons for clicking */}
            <button onClick={handlePrev} className="absolute left-0 top-8 w-8 h-8 z-30 opacity-0 cursor-pointer"></button>
            <button onClick={handleNext} className="absolute right-0 top-8 w-8 h-8 z-30 opacity-0 cursor-pointer"></button>
          </div>
        </div>
      </div>

      {/* Middle Hinge */}
      <div className="hidden md:flex flex-col justify-between w-8 border-x-4 border-black bg-red-700 shadow-inner rounded-sm py-8">
        <div className="w-full h-1 bg-black/40"></div>
        <div className="w-full h-1 bg-black/40"></div>
        <div className="w-full h-1 bg-black/40"></div>
      </div>

      {/* Right Panel: List & Stats */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Stats Screen */}
        <div className="bg-black text-green-400 p-4 border-4 border-gray-600 rounded-lg font-vt323 min-h-[160px] shadow-[inset_0px_0px_10px_rgba(0,255,0,0.2)]">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="w-full h-5 bg-green-900/50 rounded-none" />
              <Skeleton className="w-3/4 h-5 bg-green-900/50 rounded-none" />
              <Skeleton className="w-1/2 h-5 bg-green-900/50 rounded-none" />
              <Skeleton className="w-2/3 h-5 bg-green-900/50 rounded-none mt-4" />
            </div>
          ) : error ? (
            <div className="text-red-500 text-2xl text-center mt-8">ERROR: NOT FOUND</div>
          ) : pokemonDetail ? (
            <div className="flex flex-col gap-2 text-xl tracking-wide">
              <div className="flex justify-between border-b border-green-800 pb-1">
                <span>NO. {String(pokemonDetail.id).padStart(3, '0')}</span>
                <span className="uppercase">{pokemonDetail.types.map((t: any) => t.type.name).join('/')}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>HT: {pokemonDetail.height / 10}m</span>
                <span>WT: {pokemonDetail.weight / 10}kg</span>
              </div>
              <div className="mt-2 text-base grid grid-cols-2 gap-x-4 gap-y-1">
                {pokemonDetail.stats.map((s: any) => (
                  <div key={s.stat.name} className="flex justify-between">
                    <span className="uppercase text-green-600">{s.stat.name.replace('-', '').substring(0, 6)}</span>
                    <span>{String(s.base_stat).padStart(3, ' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="animate-pulse">Waiting for selection...</p>
          )}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="mt-2 flex gap-2">
          <Input
            placeholder="SEARCH ID OR NAME..."
            className="font-heading uppercase text-sm border-4 border-black bg-white text-black shadow-retro-sm rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 p-6 flex-1"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="bg-blue-500 border-4 border-black text-white px-4 font-heading shadow-retro-sm hover:bg-blue-600 transition-colors">
            GO
          </button>
        </form>

        {/* Controls replacing the list */}
        <div className="flex-1 bg-white border-4 border-black p-4 shadow-retro-sm flex flex-col items-center justify-center gap-4 min-h-[160px]">
          <div className="font-heading text-lg text-center text-gray-700">
            NAVIGATE
          </div>
          <div className="flex gap-6">
            <button onClick={handlePrev} className="w-16 h-12 bg-gray-200 border-4 border-black shadow-retro-sm flex items-center justify-center hover:bg-gray-300 active:translate-y-1 active:shadow-none transition-all rounded">
              <div className="w-0 h-0 border-y-[8px] border-y-transparent border-r-[12px] border-r-black"></div>
            </button>
            <button onClick={handleNext} className="w-16 h-12 bg-gray-200 border-4 border-black shadow-retro-sm flex items-center justify-center hover:bg-gray-300 active:translate-y-1 active:shadow-none transition-all rounded">
              <div className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[12px] border-l-black"></div>
            </button>
          </div>
        </div>

        {/* Bottom decorative grid */}
        <div className="grid grid-cols-5 gap-3 mt-2 items-center">
          <div className="h-10 bg-gray-200 border-4 border-black col-span-2 shadow-retro-sm"></div>
          <div className="h-10 bg-gray-200 border-4 border-black col-span-2 shadow-retro-sm"></div>
          <div className="w-8 h-8 justify-self-end bg-yellow-400 border-4 border-black shadow-retro-sm rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
