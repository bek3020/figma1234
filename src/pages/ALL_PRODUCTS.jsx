import axios from "axios";
import React, { useEffect, useState } from "react";
import Card1 from "../assets/img/image 1.png";
import Card2 from "../assets/img/image 2 copy.png";
import Card3 from "../assets/img/image 3.png";

const ALL_PRODUCTS = () => {
  const [behuz, setBehruz] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setBehruz(res.data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <h1>LOADING...</h1>;
  const images = [Card1, Card2, Card3];
  return (
    <>
      <h1 className="font-semibold text-[36px] leading-[54px] tracking-[-0.05em]">
        Our products.
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {behuz.slice(0, 9).map((item, index) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 shadow hover:shadow-xl transition bg-white"
          >
            <img
              src={images[index % images.length]}
              alt={item.title}
              className=" flex justify-center items-center object-cover rounded-lg mb-4"
            />

            <h2 className="font-semibold text-lg mb-1">{item.title}</h2>

            <p className="text-gray-600 text-sm mb-3">
              {item.description.slice(0, 60)}...
            </p>

            <div className="font-bold text-xl text-green-600">
              ${item.price}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ALL_PRODUCTS;
