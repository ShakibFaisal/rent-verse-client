import Link from "next/link";

export default async function Page({ params }) {
  const { id } = await params;

  const res = await fetch(`https://rent-verse.vercel.app/houses/${id}`, {
    cache: "no-store",
  });

  const house = await res.json();

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      {/* Image */}
      <div className="w-full h-[350px] relative mb-6">
        <img
          className="w-full  object-cover"
          src={house.image}
          alt={house.title}
        />
      </div>

      <h1 className="text-4xl font-bold mb-3">{house.title}</h1>

      <p>
        <strong>Location:</strong> {house.location}
      </p>
      <p>
        <strong>Price:</strong> {house.price_per_month} Tk
      </p>
      <p>
        <strong>Size:</strong> {house.size_sqft} sqft
      </p>
      <p>
        <strong>Bed:</strong> {house.bedrooms}
      </p>
      <p>
        <strong>Bath:</strong> {house.bathrooms}
      </p>

      <p className="mt-1">
        <strong>Description:</strong> {house.description}
      </p>
      <div className="mt-3.5">
        <Link
          href={"/"}
          className="bg-orange-500 mt-2.5 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
