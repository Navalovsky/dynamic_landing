import Sidebar from "@/components/sidebar";
import Link from "next/link";

export default function Dashboard() {
  return (
    <Sidebar title="">
      <h1 className="text-center pt-8 text-4xl"></h1>
      <div className="flex md:flex-row flex-col">
      </div>
    <h2 className="flex justify-center text-2xl font-bold">Berita Terbaru </h2>
    <div className="flex justify-center">
      <img className="mt-10 w-150 rounded-2xl" src="/baru.jpeg" alt="berita" />
    </div>
      <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold px-25 md:px-50">Liberty Walk</div>
                    <p className="mt-2 text-gray-500 px-25 md:px-50">
                        Liberty Walk is a Japanese car tuning company known for its extreme wide-body kits, which involve heavily modifying expensive sports cars to give them a very aggressive and distinctive style. Founded by Wataru Kato in 1993, the company is famous for its "sledgehammer" approach, which includes cutting the factory bodywork and adding riveted-on over fenders, wide wheels, and other dramatic aero parts. The company's philosophy, reflected in its name, is "walk free," encouraging owners to express themselves through their cars without concern for critics.</p>
        </div>
      <Link href="/berita/1" className="mb-50 text-blue-500 underline flex justify-center transition-property: transform hover:scale-107 duration-300">Baca selengkapnya</Link>

    </Sidebar>
  );
}