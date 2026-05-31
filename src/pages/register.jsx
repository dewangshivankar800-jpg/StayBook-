import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

function Register() {
  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center h-[80vh] bg-gray-100">

        <div className="bg-white shadow-xl rounded-2xl p-10 w-[400px]">

          <h1 className="text-3xl font-bold text-center mb-6">
            Register
          </h1>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
            Register
          </button>

          <p className="text-center mt-5 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register