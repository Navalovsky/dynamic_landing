import Link from "next/link";
import Sidebar from "@/components/sidebar";
export default function Home() {


return (
    <Sidebar title=" ">
        <h1 className="text-center text-4xl font-bold justify-center">Berita Terbaru</h1>
    <div className="flex md:flex-row flex-col py-10">


    <div className="md:w-1/3 w-full p-4 transition-property: transform hover:scale-105 duration-300">
        <img src="/nissan.jpeg" alt="gambar berita" className="ml-17 rounded-md mb-4"/>
        <h2 className="text-2xl">Nissan R-33 </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, eligendi!
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat sint, ipsam voluptatibus eveniet vel praesentium.</p>
        <Link href="/berita/1" className="text-blue-500 underline flex justify-center transition-property: transform hover:scale-107 duration-300">Baca selengkapnya</Link>
    </div>

        <div className="md:w-1/3 w-full p-4 transition-property: transform hover:scale-105 duration-300">
        <img src="/rx7.jpeg" alt="gambar berita" className="ml-20 rounded-md mb-4"/>
        <h2  className="text-2xl">Mazda RX-7</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, eligendi!
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat sint, ipsam voluptatibus eveniet vel praesentium.</p>
        <Link href="/berita/1" className="text-blue-500 underline flex justify-center  transition-property: transform hover:scale-107 duration-300">Baca selengkapnya</Link>
    </div>

        <div className="md:w-1/3 w-full p-4 transition-property: transform hover:scale-105 duration-300">
        <img src="/lambo.jpeg" alt="gambar berita" className="ml-13 rounded-md mb-4"/>
        <h2 className="text-2xl">Lamborghini Countach</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, eligendi!
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat sint, ipsam voluptatibus eveniet vel praesentium.</p>
        <Link href="/berita/1" className="text-blue-500 underline flex justify-center  transition-property: transform hover:scale-107 duration-300">Baca selengkapnya</Link>
        </div>
        </div>
</Sidebar>
    );
}
