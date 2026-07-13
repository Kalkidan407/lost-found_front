'use client'

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";



export default function Home() {
  
   const items = [
  {
    id: 1,
    title: "Wallet",
    description: "Black leather wallet",
    location: "AAU Campus",
    status:"LOST",
    image: "/image/wallet.jpg",
    
  },
  {
    id: 2,
    title: "Phone",
    description: "iPhone 13 Pro",
    location: "Bole",
    image: "/images/iphone.jpg",
    
  },
    {
    id: 3,
    title: "Keys",
    description: "House keys",
    location: "AAU Campus",
    image: "/image/c.jpg",
  },

    {
    id: 4,
    title: "Phone",
    description: "iPhone 13 Pro",
    location: "Bole",
    image: "/image/iphone.jpg",
  },
];

const router = useRouter();

  return (
 
    <div className="flex flex-col min-h-screen bg-white text-black">
      <nav className="items-center  justify-center gap-54 flex flex-row px-8 w-full h-16  font-sans border-b border-gray-200 bg-white text-black">
        <div className="font-bold">
          Lost&Found
        </div>
        <div className="flex flex-row gap-6">
          <div>Home</div>
          <div>Report</div>
          <div>Found</div>
        </div>
        <div className="flex gap-2">
          <button className=" text-black px-4 py-2 rounded-md text-sm hover:bg-gray-600 hover:text-white" onClick={() => router.push("././login")}>Login</button>
          <button className="border-2bg-black hover:bg-gray-700 bg-black font-semibold text-white   px-4 py-2 rounded-md text-sm"  onClick={() => router.push("././signup")}>Sign Up</button>
        </div>
      </nav>

      <main className="grow flex flex-col items-center justify-center px-4 py-12">
        <div className="flex flex-col items-center max-w-3xl w-full text-center gap-4">
          <div className="flex flex-col items-center justify-center gap-4 h-[calc(100vh-64px)] ">
            <h1 className="text-black text-5xl md:text-7xl font-bold font-sans leading-tight">
              Reunite LOST ITEMS <br /> With their owners.
            </h1>
            <p className="text-gray-600 text-lg font-sans max-w-2xl">
              Found something? Report it. Lost something? Find it. Our AI-powered verification system ensures secure and trustworthy handovers.
            </p>
            <div className="gap-4 flex flex-row w-full justify-center mt-4">
              <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800" onClick={() => router.push("././signup")}>Get started free</button>
              <button className="border border-black text-black px-6 py-3 rounded-md font-medium hover:bg-gray-800 hover:text-white">Learn more</button>
            </div>
          </div>
     <div className="w-full p-6  flex flex-col rounded-lg gap-12">
         <input type="text" className="border   active:border-gray-300 border-gray-400 rounded px-2 py-1 h-9 w-64 bg-gray-50" placeholder="What did you lose?"  />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {items.map( (item) => (
          <Card key={item.id} className="max-w-sm shadow-sm  rounded-lg ">

             <CardContent>
             <Image src={item.image} alt={item.title} width={400} height={300} />
             </CardContent>
              <CardFooter>
                 Location: {item.location} <br />
              Status: {item.status || "FOUND"}
            </CardFooter>
          </Card>
        ))}
        </div>
       </div>
        </div> 
      </main>

      <footer className="bg-black text-white py-8 text-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-center  text-gray-400 text-sm">
           <div className="c">
          Email: lost&found@gmail.com
           </div>
          <div className="c">
         Phone: +251 970 863 027
          </div>
        </div>
        <div className="border-t border-gray-700 mt-4 pt-4 text-sm text-gray-400">
           Made with 🧡 by Kal 
        </div>
      </footer>

    </div>
  );
}


