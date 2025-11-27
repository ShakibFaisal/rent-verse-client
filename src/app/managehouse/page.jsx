"use client";
import React, { useEffect, useState, useContext } from "react";

import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { AuthContext } from "@/provider/AuthContext";
import { useRouter } from "next/navigation";

const ManageHouse = () => {
  const { user } = useContext(AuthContext);
  const router = useRouter(); 

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, []);
  const [myHouses, setMyHouses] = useState([]);
  const [selectedHouse, setSelectedHouse] = useState(null);

  useEffect(() => {
    if (user) {
      fetch(`https://rent-verse.vercel.app/userhouse?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setMyHouses(data))
        .catch(() => toast.error("Failed to load houses"));
    }
  }, [user]);

  // Open update modal
  const openUpdateModal = (house) => {
    setSelectedHouse(house);
    document.getElementById("update_modal").showModal();
  };

  // Handle update submit
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const updatedHouse = {
      ...selectedHouse,
      title: e.target.title.value,
      image: e.target.image.value,
      location: e.target.location.value,
      price_per_month: e.target.price.value,
      bedrooms: e.target.bedrooms.value,
      bathrooms: e.target.bathrooms.value,
      size_sqft: e.target.size.value,
      description: e.target.description.value,
    };

    const res = await fetch(
      `https://rent-verse.vercel.app/houses/${selectedHouse._id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedHouse),
      }
    );

    if (res.ok) {
      setMyHouses(
        myHouses.map((h) => (h._id === selectedHouse._id ? updatedHouse : h))
      );
      toast.success("House Updated Successfully");
      document.getElementById("update_modal").close();
      setSelectedHouse(null);
    } else {
      toast.error("Update Failed");
    }
  };

  // Delete house
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This house listing will be removed!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://rent-verse.vercel.app/houses/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire("Deleted!", "The house has been removed.", "success");
              setMyHouses(myHouses.filter((h) => h._id !== id));
            }
          });
      }
    });
  };

  return (
    <div className="p-5 min-h-[60vh]">
      <h2 className="text-2xl font-semibold mb-6 text-center text-primary">
        My Added Houses ({myHouses.length})
      </h2>

      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full border-collapse text-left bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">SL</th>
              <th className="p-3">House</th>
              <th className="p-3">Location</th>
              <th className="p-3">Price</th>
              <th className="p-3">Bedrooms</th>
              <th className="p-3">Update</th>
              <th className="p-3">Remove</th>
            </tr>
          </thead>

          <tbody>
            {myHouses.map((house, index) => (
              <tr key={house._id} className="border-b border-gray-300">
                <td className="p-3">{index + 1}</td>

                <td className="p-3 flex items-center gap-3">
                  <img
                    src={house.image}
                    alt={house.title}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <p className="font-medium">{house.title}</p>
                </td>

                <td className="p-3">{house.location}</td>
                <td className="p-3">{house.price_per_month} TK</td>
                <td className="p-3">{house.bedrooms}</td>

                <td className="p-3">
                  <button
                    onClick={() => openUpdateModal(house)}
                    className="border border-green-500 text-green-600 px-3 py-1 rounded hover:bg-green-100"
                  >
                    Update
                  </button>
                </td>

                <td className="p-3">
                  <button
                    onClick={() => handleDelete(house._id)}
                    className="border border-red-500 text-red-600 px-3 py-1 rounded hover:bg-red-100"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog id="update_modal" className="modal">
        <div className="modal-box max-w-lg">
          {selectedHouse && (
            <form onSubmit={handleUpdateSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                name="title"
                defaultValue={selectedHouse.title}
                className="input input-bordered w-full"
                placeholder="House Title"
              />
              <input
                type="text"
                name="image"
                defaultValue={selectedHouse.image}
                className="input input-bordered w-full"
                placeholder="Image URL"
              />
              <input
                type="text"
                name="location"
                defaultValue={selectedHouse.location}
                className="input input-bordered w-full"
                placeholder="Location"
              />
              <input
                type="number"
                name="price"
                defaultValue={selectedHouse.price_per_month}
                className="input input-bordered w-full"
                placeholder="Price per month"
              />
              <input
                type="number"
                name="bedrooms"
                defaultValue={selectedHouse.bedrooms}
                className="input input-bordered w-full"
                placeholder="Bedrooms"
              />
              <input
                type="number"
                name="bathrooms"
                defaultValue={selectedHouse.bathrooms}
                className="input input-bordered w-full"
                placeholder="Bathrooms"
              />
              <input
                type="number"
                name="size"
                defaultValue={selectedHouse.size_sqft}
                className="input input-bordered w-full"
                placeholder="Size (sqft)"
              />

              <textarea
                name="description"
                defaultValue={selectedHouse.description}
                className="input input-bordered w-full h-24"
                placeholder="Description"
              />

              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    document.getElementById("update_modal").close()
                  }
                >
                  Close
                </button>

                <input
                  type="submit"
                  value="Update"
                  className="btn btn-primary"
                />
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
};

export default ManageHouse;
