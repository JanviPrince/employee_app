import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">Employee List</h1>

      <div className="flex gap-4">
        <Link
          to="/add"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add
        </Link>

        <Link
          to="/list"
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          List
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;