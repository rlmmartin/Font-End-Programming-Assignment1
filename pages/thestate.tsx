import { useState } from 'react';
import Navbar from '../components/Navbar';

// This is the child component that gets data from the parent using Props
function SelectionDisplay({ userPreference }) {
  // a simple if else statement. if the user clicks a button, the message changes based on what they picked.
  if (userPreference === 'React') {
    return <p className="mt-4 text-green-500 font-bold text-xl">You prefer to code in react! very modern, very super</p>;
  } else if (userPreference === 'JavaScript') {
    return <p className="mt-4 text-yellow-500 font-bold text-xl">You prefer to code in JavaScript! i guess it works</p>;
  } else {
    return <p className="mt-4 text-gray-900 italic">Please my freind, click any of the 2 buttons</p>;
  }
}

export default function TheState() {
  // down here, we can see the component handling its own state 
  const [preference, setPreference] = useState('');

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      {/* this page, as you can see,  is where we handle the state and pass it down as props */}
      <main className="flex flex-col items-center mt-20 px-4 text-center">
        <h1 className="text-5xl font-extrabold text-yellow-600 mb-6">
          The State
        </h1>
        <p className="text-lg text-gray-900 mb-8 max-w-md">
          This page, pretty much displayes how props and state link to eachother and such
        </p>

        {/* here is the event handling so when you click a button, it updates the state */}
        <div className="flex gap-4 mb-10">
          <button 
            onClick={() => setPreference('React')}
            className="bg-gray-900 text-white px-6 py-2 rounded hover:text-green-500 transition duration-300"
          >
            React
          </button>
          
          <button 
            onClick={() => setPreference('JavaScript')}
            className="bg-gray-900 text-white px-6 py-2 rounded hover:text-yellow-500 transition duration-300"
          >
            JavaScript
          </button>
        </div>

        {/* here we pass the state to the child component as a Prop */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">Result:</h2>
          <SelectionDisplay userPreference={preference} />
        </div>
      </main>
    </div>
  );
}