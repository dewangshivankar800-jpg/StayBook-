import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow-md bg-white">

      <Link to="/">
  <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
    StayBook
  </h1>
</Link>

      <ul className="flex gap-8 font-medium">

        <Link to="/">
          <li className="hover:text-blue-600 cursor-pointer">
            Home
          </li>
        </Link>

        <Link to="/about">
          <li className="hover:text-blue-600 cursor-pointer">
            About
          </li>
        </Link>

        <Link to="/contact">
          <li className="hover:text-blue-600 cursor-pointer">
            Contact
          </li>
        </Link>

      </ul>

      <div className="flex gap-3">

        <Link to="/login">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50">
            Register
          </button>
        </Link>

      </div>

    </nav>
  )
}

export default Navbar