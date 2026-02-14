import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function About() {
  // here again, we can see the Component handling its own state 
  const [likes, setLikes] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50"> 
      <Navbar />
      <div className="p-10 text-center">
        <h2 className="text-4xl font-extrabold text-yellow-600 tracking-tight">
          About the project
        </h2>
        
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          I started this project on February 12, 2026, with the aim of completing the objectives,
          which are having 3 components with their own state, some event handelers, and some
          conditional rendering! This project took around 2 days to complete.
        </p>

        {/* here is encharge with updating the component state, based on what the user does. when they click on the button, it increases the likes by 1 */}
        <div className="mt-12">
          <p className="text-slate-600 mb-4 font-bold">If you click me, i would be happy</p>
          <button 
            onClick={() => setLikes(likes + 1)}
            className="px-6 py-2 bg-gray-900 text-white rounded hover:text-green-500 transition duration-300"
          >
             Like(s) ({likes})
          </button>
        </div>
      </div>
    </div>
  );
}