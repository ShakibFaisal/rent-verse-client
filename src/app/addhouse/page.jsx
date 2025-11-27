"use client";

import { useContext, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { AuthContext } from "@/provider/AuthContext";
import heroImg from "../../images/pic1.avif";
import { useRouter } from "next/navigation";

const AddHouse = () => {
  const router = useRouter();

  const { user } = useContext(AuthContext);
  useEffect(() => {
    
    if (!user) {
      router.push("/login");
    
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("You must be logged in to add a house.");
      return;
    }

    const houseData = {
      title: e.target.title.value,
      location: e.target.location.value,
      price_per_month: e.target.price_per_month.value,
      size_sqft: e.target.size_sqft.value,
      bedrooms: e.target.bedrooms.value,
      bathrooms: e.target.bathrooms.value,
      description: e.target.description.value,
      image: e.target.image.value,
      owner_name: user.displayName,
      owner_email: user.email,
      owner_photo: user.photoURL,
      status: "Available",
    };

    try {
      const res = await fetch("https://rent-verse.vercel.app/houses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(houseData),
      });
      if (!res.ok) throw new Error("Failed to add house");
      toast.success("House added successfully!");
      e.target.reset();
    } catch (err) {
      toast.error(err.message || "Error adding house");
    }
  };

  return (
    <div className="flex max-w-11/12 mx-auto mt-[100px] mb-8 p-8 bg-[#e0f7fa] rounded-2xl flex-col gap-5 md:flex-row items-center justify-center min-h-screen px-6 md:px-12">
      <div className="w-full md:w-1/2 mb-8 md:mb-0 relative h-[300px] md:h-[400px]">
        <Image
          src={heroImg}
          alt="Add House Illustration"
          className="rounded-xl shadow-lg"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="w-full md:w-1/2 bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-primary text-center mb-6">
          Add Your House
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="House Title"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Location"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Price per Month</label>
          <input
            type="number"
            name="price_per_month"
            placeholder="Price per Month"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Size (sqft)</label>
          <input
            type="number"
            name="size_sqft"
            placeholder="Size in sqft"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Bedrooms</label>
          <input
            type="number"
            name="bedrooms"
            placeholder="Number of Bedrooms"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Bathrooms</label>
          <input
            type="number"
            name="bathrooms"
            placeholder="Number of Bathrooms"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Description"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <label>Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          <button
            type="submit"
            className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-[#00bcd4] transition"
          >
            Add House
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddHouse;
