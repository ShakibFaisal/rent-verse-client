// "use client";
// import HouseCard from "@/Component/HouseCard";
// import React, { useEffect, useState } from "react";

// const Available = () => {
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("https://rent-verse.vercel.app/houses");
//         if (!res.ok) {
//           throw new Error("Failed to fetch data");
//         }
//         const json = await res.json();
//         setData(json);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchData();
//   }, []);
//   return (
//     <>
//      <h3  className='text-3xl font-bold text-center mb-4 text-[#e94fe6] mt-9'>Available Houses</h3>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//         {data.map((house) => (
//           <HouseCard house={house} key={house._id} />
//         ))}
//       </div>
//     </>
//   );
// };

// export default Available;

"use client";
import HouseCard from "@/Component/HouseCard";
import React, { useEffect, useState } from "react";

const Available = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://rent-verse.vercel.app/houses");
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const filtered = data.filter((house) => {
    const query = search.toLowerCase();
    return (
      house.title?.toLowerCase().includes(query) ||
      house.location?.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <h3 className="text-3xl font-bold text-center mb-4 text-[#e94fe6] mt-9">
        Available Houses
      </h3>

      {/* Search Box */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[90%] md:w-1/2 p-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#e94fe6]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filtered.length === 0 ? (
          <p className="text-center col-span-3 text-gray-500 text-lg">
            No houses found.
          </p>
        ) : (
          filtered.map((house) => <HouseCard house={house} key={house._id} />)
        )}
      </div>
    </>
  );
};

export default Available;
