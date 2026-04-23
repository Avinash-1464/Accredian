// components/Navbar.jsx
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md">
      <h1 className="text-xl font-bold text-blue-600">Accredian</h1>

      <ul className="hidden md:flex gap-6 font-medium">
        <li>Home</li>
        <li>Programs</li>
        <li>Enterprise</li>
        <li>Contact</li>
      </ul>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        Login
      </button>
    </nav>
  );
}