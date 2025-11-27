"use client";
import React, { useEffect, useState } from 'react';
import Navbar from '../Component/Navbar';
import Hero from '@/Component/Hero';
import HouseCard from '@/Component/HouseCard';
import WhyUs from '@/Component/WhyUs';


const Page = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://rent-verse.vercel.app/sorthouse');
        if (!res.ok) {
          throw new Error('Failed to fetch data');
        }
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      
      <Hero />
      <h3 className='text-3xl font-bold text-center mb-4 text-[#e94fe6]'>Houses</h3>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
              {data.map(house => (
        <HouseCard house={house} key={house._id} />
        
      ))}
      </div>
      <WhyUs></WhyUs>
      
     
    </div>
  );
};

export default Page;
