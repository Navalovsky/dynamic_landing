"use client";
import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";

type SidebarProps = {
    children: ReactNode;
    title: string;
};

export default function Sidebar({children, title}: SidebarProps) {
    const [isOpen, setIsopen] = useState(false);
    return (
        <>
        <div className="p-4 bg-gray-950 text-white flex justify-center">
            <div className="hidden md:inline flex-col">
                <Link href="/" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Home</Link>
                <Link href="/profile" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Profile</Link>
                <Link href="/berita" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Berita</Link>
            </div>
            {isOpen? (
                <button onClick={()=> setIsopen(false)} className="md:hidden absolute right-6 top-1 text-sm font-bold">=</button>
            ):(
                <button onClick={()=> setIsopen(true)} className="md:hidden absolute right-6 top-1 text-sm font-bold">=</button>
            )} 
        </div>
        {isOpen && (
            <div className="md:hidden">
                <div className="p-4 bg-gray-900 text-white flex-col ">
                    <Link href="/" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Home</Link>
                    <Link href="/profile" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Profile</Link>
                    <Link href="/berita" className="p-4 hover:bg-orange-500 rounded-b-3xl text-2xl font-bold">Berita</Link>
                </div>
            </div> 
        )}
        <div className="text-2xl">{title}</div>
        <div className="bg-[url('/bgg.jpg')] flex justify-center relative bg-cover bg-center h-100  mb-10">
            <h2 className="flex justify-center p-40 text-7xl font-bold border- ">LBWK</h2>
        </div>
        <div className="mt-8">
            {children}
        </div>
        
        
</>
)
}