function HotelCard({ name, location, price, image }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-[320px]">

      <img
        src={image}
        alt={name}
        className="w-full h-[220px] object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-bold">
          {name}
        </h2>

        <p className="text-gray-500 mt-2">
          📍 {location}
        </p>

        <p className="text-blue-600 font-semibold mt-2">
          ₹{price} / night
        </p>

        <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg">
          Book Now
        </button>
      </div>

    </div>
  )
}

export default HotelCard