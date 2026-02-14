import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Home() {
  // here we can see the component handling its own state
  const [showHiddenMessage, setShowHiddenMessage] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      {/* A very beautiful home page with a welcome message */}
      <main className="flex flex-col items-center justify-center mt-20 px-4 text-center">
        <h1 className="text-5xl font-extrabold text-yellow-600 mb-8">
          Welcome to my 1st ever react page!!!
        </h1>
        
        <div className="space-y-6 max-w-2xl">
          <p className="text-lg text-gray-900">
            Hello, my name is Raymond and this is my first react page!!! It is a demonstartion
            of what i learned from week 1 to week 4
          </p>

          <p className="text-lg text-gray-900">
            This project took a while to complete, but things like event handelers, components, and 
            conditional rendering are included!
          </p>
        </div>

        {/* some event handelers */}
        <button 
          onClick={() => setShowHiddenMessage(!showHiddenMessage)}
          className="mt-10 bg-gray-900 text-white px-6 py-2 rounded hover:text-green-500 transition duration-300"
        >
          {showHiddenMessage ? 'Hide Message' : 'See Hidden Message'}
        </button>

        {/*some conditional rendering and stuff, so the user will see the hidden msg when after the trigger the event of clicking*/}
        {showHiddenMessage && (
          <p className="mt-6 text-xl font-bold text-yellow-500">
            This is the conditional rendering, if you are seing this, it works! super
          </p>
        )}
      </main>
    </div>
  );
}