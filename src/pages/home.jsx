import Navbar from "../components/Navbar"
import HotelCard from "../components/HotelCard"

function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      >
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center text-white px-5">

          <h1 className="text-6xl font-bold text-center max-w-4xl">
            Find Your Perfect Stay With StayBook
          </h1>

          <p className="mt-5 text-lg text-center">
            Discover luxury hotels and amazing dining experiences
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-xl p-5 mt-10 flex gap-4 flex-wrap justify-center">

            <input
              type="text"
              placeholder="Enter Location"
              className="border p-3 rounded-lg text-black outline-none"
            />

            <input
              type="date"
              className="border p-3 rounded-lg text-black outline-none"
            />

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Search
            </button>

          </div>
        </div>
      </section>

      {/* Hotel Cards */}
      <section className="py-20 px-10 bg-gray-100">

        <h2 className="text-4xl font-bold text-center mb-10">
          Popular Hotels
        </h2>

        <div className="flex flex-wrap justify-center gap-8">

          <HotelCard
            name="Luxury Palace"
            location="Mumbai"
            price="4500"
            image="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          />

          <HotelCard
            name="Sea View Resort"
            location="Goa"
            price="6200"
            image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
          />

          <HotelCard
            name="Mountain Retreat"
            location="Manali"
            price="3800"
            image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
          />

        </div>
      </section>
    </div>
  )
}

export default Home