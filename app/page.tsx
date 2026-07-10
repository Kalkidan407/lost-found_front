import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Home() {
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
          <button className=" text-black px-4 py-2 rounded-md text-sm">Login</button>
          <button className="border-2bg-black  bg-black font-semibold text-white   px-4 py-2 rounded-md text-sm">Sign Up</button>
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
              <button className="bg-black text-white px-6 py-3 rounded-md font-medium">Get started free</button>
              <button className="border border-black text-black px-6 py-3 rounded-md font-medium">Learn more</button>
            </div>
          </div>

          <div className="w-full p-6  flex flex-col rounded-lg gap-12">
           
            <input type="text" className="border border-black rounded px-2 py-1 h-9 w-64 bg-white" placeholder="What did you lose?" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <Card className="max-w-sm border border-gray-300 rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>
          Track progress and recent activity for your Next.js app.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Your design system is ready. Start building your next component.
      </CardContent>
    </Card>

               <Card className="max-w-sm border border-gray-300 rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>
          Track progress and recent activity for your Next.js app.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Your design system is ready. Start building your next component.
      </CardContent>
    </Card>

               <Card className="max-w-sm border border-gray-300 rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>
          Track progress and recent activity for your Next.js app.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Your design system is ready. Start building your next component.
      </CardContent>
    </Card>
               <Card className="max-w-sm border border-gray-300 rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>
          Track progress and recent activity for your Next.js app.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Your design system is ready. Start building your next component.
      </CardContent>
    </Card>

            </div>



          </div>

        </div> 
      </main>

      <footer className="bg-black text-white py-8 text-center w-full">
        <div>
           This is footer.
        </div>
      </footer>

    </div>
  );
}
