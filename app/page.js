"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ===================== SONG LIST ===================== */
const SONGS = [
  { title: "Perfect", artist: "Ed Sheeran", videoId: "2Vv-BfVoq4g" },
  { title: "Hold On", artist: "Stephen Sanchez", videoId: "8ofCZObsnOo" },
  { title: "Tu Hai Meri", artist: "Arijit Singh", videoId: "GDND88fqt1o" },
];

/* ===================== MUSIC PLAYER ===================== */
function CuteMusicPlayer({ isPlaying }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  const next = () => setCurrent((c) => (c + 1) % SONGS.length);
  const prev = () => setCurrent((c) => (c - 1 + SONGS.length) % SONGS.length);
  const toggle = () => setPlaying((p) => !p);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(next, 180000);
    return () => clearTimeout(t);
  }, [current, playing]);

  return (
    <motion.div drag dragMomentum={false} className="fixed bottom-6 right-6 z-50">
      <div className="bg-white border-4 border-pink-400 shadow-[8px_8px_0_#e889a8] w-72 pixel-font">
        <div className="bg-pink-400 text-white text-[10px] px-2 py-2 flex justify-between border-b-4 border-pink-500">
          <span>💖 LOVE PLAYER</span>
          <span>— ☐ ✕</span>
        </div>

        <div className="flex items-center gap-4 p-3">
          <motion.div
            animate={{ rotate: playing ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-14 h-14 bg-black rounded-full flex items-center justify-center"
          >
            <div className="w-3 h-3 bg-pink-400 rounded-full" />
          </motion.div>

          <div className="flex gap-1 h-10 items-end">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                animate={{ height: playing ? ["30%", "100%", "40%"] : "30%" }}
                transition={{ repeat: Infinity, duration: 0.6 + i * 0.2 }}
                className="w-2 bg-pink-400 border border-black"
              />
            ))}
          </div>
        </div>

        <div className="text-center text-xs px-2">
          <p>{SONGS[current].title}</p>
          <p className="text-[9px] text-gray-500">{SONGS[current].artist}</p>
        </div>

        <div className="flex justify-center gap-4 py-3">
          <button onClick={prev}>⏮</button>
          <button onClick={toggle}>{playing ? "⏸" : "▶"}</button>
          <button onClick={next}>⏭</button>
        </div>

        {isPlaying && (
          <iframe
            key={SONGS[current].videoId}
            width="0"
            height="0"
            allow="autoplay"
            src={`https://www.youtube.com/embed/${SONGS[current].videoId}?autoplay=${playing ? 1 : 0}`}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ===================== WINDOW ===================== */
const WindowBox = ({ title, children }) => (
  <div className="bg-pink-200 border-4 border-pink-400 shadow-[8px_8px_0_#e889a8] max-w-sm w-full pixel-font">
    <div className="bg-pink-400 text-white px-3 py-2 text-[10px] flex justify-between border-b-4 border-pink-500">
      <span>{title}</span>
      <span>— ☐ ✕</span>
    </div>
    <div className="bg-pink-100 p-4 text-center border-4 border-pink-300">
      {children}
    </div>
  </div>
);

/* ===================== PAGE ===================== */
export default function Page() {
  const [step, setStep] = useState("envelope");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    setMounted(true);
    setHearts(
      [...Array(20)].map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: 6 + Math.random() * 4,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  const dodgeNo = () =>
    setNoPos({ x: Math.random() * 200 - 100, y: Math.random() * 200 - 100 });

  const start = () => {
    setStep("valentine");
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-[#fff0f5] flex items-center justify-center relative overflow-hidden px-4 pb-40">

      {/* HEARTS — CLIENT ONLY */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ y: "110vh", opacity: 0 }}
              animate={{ y: "-10vh", opacity: [0, 1, 0] }}
              transition={{
                duration: h.duration,
                repeat: Infinity,
                delay: h.delay,
                ease: "linear",
              }}
              style={{ left: h.left }}
              className="absolute text-pink-400 text-xl"
            >
              ♥
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === "envelope" && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} onClick={start} className="cursor-pointer text-center">
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-[120px]">
              💌
            </motion.div>
            <p className="mt-2 pixel-font text-xs">♡ Letter For You ♡</p>
          </motion.div>
        )}

        {step === "valentine" && (
          <WindowBox title="LOVE.EXE">
            <p className="text-xs mb-4">Will you be my Valentine?</p>
            <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3Z2czFudnNteW1menJrZ2FpeG1waGduYzI1dTZyczBweGRzM2J0MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8QbwUh40Hl96yMgvOx/giphy.gif" alt="" className="w-40 mx-auto mb-4" />
            <div className="flex gap-4 justify-center">
              <button onClick={() => setStep("rose")} className="px-4 py-2 bg-pink-400 border-2 border-black">YES</button>
              <motion.button animate={noPos} onMouseEnter={dodgeNo} className="px-4 py-2 bg-pink-200 border-2 border-black">NO</motion.button>
            </div>
          </WindowBox>
        )}

        {step === "rose" && (
          <WindowBox title="ROSE_DAY.EXE">
            <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGwyamViNHhjYmNzOGRpZWU4NjBxZ25vOTh2bTFqNXlkcWhmdGcwZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/WK7omsLop0431tZjXb/giphy.gif" alt="" className="w-32 mx-auto mb-3" />
            <p className="text-xs mb-4">Happy Rose Day 🌹</p>
            <button onClick={() => setStep("chocolate")} className="px-4 py-2 bg-pink-400 border-2 border-black">Next →</button>
          </WindowBox>
        )}

        {step === "chocolate" && (
          <WindowBox title="CHOCO_DAY.EXE">
            <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHhxc3lrdnJvdGpzenVnb2RkZndyNnU4NGh1NnE5c202YzU0MGx1ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/z6SINjHswPVwQ/giphy.gif" alt="" className="w-32 mx-auto mb-3" />
            <p className="text-xs mb-4">Happy Chocolate Day 🍫</p>
            <button onClick={() => setStep("teddy")} className="px-4 py-2 bg-pink-400 border-2 border-black">Next →</button>
          </WindowBox>
        )}

        {step === "teddy" && (
          <WindowBox title="TEDDY_DAY.EXE">
            <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjdkNmUwMzVnN3VsbXUyaXcwanplbG55azE2aTl5NjBldXozejVveCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/wpci3xdYmUZG/giphy.gif" alt="" className="w-32 mx-auto mb-3" />
            <p className="text-xs mb-4">Happy Teddy Day 🧸</p>
            <button onClick={() => setStep("final")} className="px-4 py-2 bg-pink-400 border-2 border-black">Final →</button>
          </WindowBox>
        )}

        {step === "final" && (
          <WindowBox title="LOVE_SUCCESS.EXE">
            <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTJjOXVkcDhtemxzcWtmNnVsaGhibWNvNG9zNHppNjZiaHVhMXNvNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jNJW9Bj6vVXIERUgK3/giphy.gif" alt="" className="w-36 mx-auto mb-4" />
            <p className="text-xs leading-relaxed">hahaha kesa laga ❤️</p>
          </WindowBox>
        )}
      </AnimatePresence>

      {isPlaying && <CuteMusicPlayer isPlaying={isPlaying} />}
    </div>
  );
}
