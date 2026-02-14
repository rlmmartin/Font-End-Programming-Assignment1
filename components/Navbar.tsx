import Link from 'next/link';

// for the navbar, and the links
export default function Navbar() {
  return (
    <nav className="flex justify-center gap-30 p-4 bg-gray-900 text-white shadow-lg">
      <Link href="/" className="hover:text-green-500">Home</Link>
      <Link href="/about" className="hover:text-green-500">About</Link>
      <Link href="/thestate" className="hover:text-green-500">The State</Link>
    </nav>
  );
}