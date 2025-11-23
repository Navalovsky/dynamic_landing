import Link from "next/link";
import Sidebar from "@/components/sidebar";
export default function Home() {


return (
    <Sidebar title=" ">
        <h1 className="text-center text-4xl font-bold justify-center">Profile</h1>
    <div className="flex md:flex-row flex-col py-10">

<div className="flex flex-col md:flex-row items-center md:items-start gap-6">

 
  <div className="flex justify-center md:justify-start w-full md:w-auto">
    <div className="w-40 md:w-64 aspect-square rounded-full overflow-hidden border-4 ml-10 border-gray-300">
       <img src="/logo.jpeg" className="w-full h-full object-cover" alt="" />
      
    </div>
  </div>

 
  <div className="text-center md:text-left max-w-xl">
    <h2 className="text-xl font-bold mb-2">LIBERTY WALK</h2>
    <p className="text-sm leading-relaxed">
      Liberty Walk is a Japanese car tuning company known for its extreme wide-body kits...
    </p>

    <div className="mt-5">
      <p>Contact person: +65 0876 6586</p>
      <p>Ig: @lbwk.kato</p>
      <p>Youtube: Liberty Walk Official</p>
    </div>

  </div>
</div>
    </div>
</Sidebar>
    );
}

