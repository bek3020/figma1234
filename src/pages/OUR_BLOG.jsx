import React from "react";
// Agar Card12 va Card13 sizning rasmga mos fayllaringiz bo'lsa, ularni ishlating.
// Agar yo'q bo'lsa, ularni to'g'ri rasm yo'llari bilan almashtiring.
import Card12 from "../assets/img/img12.png"; // Yashil fonli spana rasm
import Card13 from "../assets/img/img13.png"; // O'ngdagi katta ayol va qulupnay rasm

const OUR_BLOG = () => {
  return (
    <>
      <section className="p-8 sm:p-12 md:p-16 bg-white">
        <header className="flex justify-between items-center mb-8">
          <h2
            className="text-4xl font-extrabold text-gray-800"
            style={{ color: "#13285e" }}
          >
            Our blog.
          </h2>
          <a
            href="#"
            className="text-sm font-medium py-2 px-4 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition duration-300"
            style={{ color: "#567a90" }}
          >
            Go to our blog
          </a>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-2">
          <div
            className="col-span-1 md:col-span-2 row-span-1 rounded-xl overflow-hidden shadow-lg"
            style={{ backgroundColor: "#e9f1f0" }}
          >
            <div className="flex flex-col md:flex-row h-full">
              <div className="p-6 md:w-1/2 flex flex-col justify-start">
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <span className="mr-2 text-base">🕔</span>
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#66789b" }}
                  >
                    12.09.2021
                  </span>
                </div>
                <h3
                  className="text-2xl font-extrabold mb-2"
                  style={{ color: "#13285e" }}
                >
                  How to plant spinach correctly in winter
                </h3>
                <p
                  className="text-base text-gray-600 mb-6"
                  style={{ color: "#567a90" }}
                >
                  In most areas, successive sowing can be done from early spring
                  until early winter, but more often during hotter months...
                </p>
                <a
                  href="#"
                  className="inline-block py-2.5 px-6 rounded-lg text-sm font-semibold bg-white transition duration-300 hover:bg-gray-50"
                  style={{ color: "#005dff" }}
                >
                  Read
                </a>
              </div>
              <div className="md:w-1/2 h-48 md:h-auto">
                <img
                  src={Card12}
                  alt="Spinach"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            className="col-span-1 md:col-span-2 md:row-span-2 rounded-xl overflow-hidden shadow-lg"
            style={{ backgroundColor: "#f3f6f9" }}
          >
            <div className="flex flex-col h-full">
              <div className="p-6 order-2 flex-grow">
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <span className="mr-2 text-base">🕔</span>
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#66789b" }}
                  >
                    12.09.2021
                  </span>
                </div>
                <h3
                  className="text-2xl font-extrabold mb-2"
                  style={{ color: "#13285e" }}
                >
                  How to plant spinach correctly in winter
                </h3>
                <p
                  className="text-base text-gray-600 mb-6"
                  style={{ color: "#567a90" }}
                >
                  In most areas, successive sowing can be done from early spring
                  until early winter, but more often during hotter months...
                </p>
                <a
                  href="#"
                  className="inline-block py-2.5 px-6 rounded-lg text-sm font-semibold bg-white transition duration-300 hover:bg-gray-50"
                  style={{ color: "#005dff" }}
                >
                  Read
                </a>
              </div>
              <div className="w-full h-auto relative order-1 md:h-[60%] lg:h-[70%]">
                <img
                  src={Card13}
                  alt="Woman with Strawberries"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            className="col-span-1 rounded-xl overflow-hidden p-6 shadow-lg relative h-full"
            style={{ backgroundColor: "#f3f6f9" }}
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <span className="mr-2 text-base">🕔</span>
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#66789b" }}
                  >
                    12.09.2021
                  </span>
                </div>
                <h3
                  className="text-xl font-extrabold mb-2"
                  style={{ color: "#13285e" }}
                >
                  How to plant spinach correctly in winter
                </h3>
              </div>

              <div
                className="absolute left-0 right-0 bottom-0 overflow-hidden"
                style={{
                  height: "50%",
                  borderBottomLeftRadius: "12px",
                  borderBottomRightRadius: "12px",
                }}
              >
                <div
                  className="absolute w-full h-full"
                  style={{
                    backgroundImage: `url('https://via.placeholder.com/400x400/e9efff/333?text=Strawberries+Field+1')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    clipPath: "circle(120% at 50% 180%)",
                  }}
                />
              </div>
              <div className="relative z-10 mt-4">
                <a
                  href="#"
                  className="inline-block py-2.5 px-6 rounded-lg text-sm font-semibold bg-white transition duration-300 hover:bg-gray-50"
                  style={{ color: "#005dff" }}
                >
                  Read
                </a>
              </div>
            </div>
          </div>
          <div
            className="col-span-1 rounded-xl overflow-hidden p-6 shadow-lg relative h-full"
            style={{ backgroundColor: "#f3f6f9" }}
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <span className="mr-2 text-base">🕔</span>
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#66789b" }}
                  >
                    12.09.2021
                  </span>
                </div>
                <h3
                  className="text-xl font-extrabold mb-2"
                  style={{ color: "#13285e" }}
                >
                  How to plant spinach correctly in winter
                </h3>
              </div>
              <div
                className="absolute left-0 right-0 bottom-0 overflow-hidden"
                style={{
                  height: "50%",
                  borderBottomLeftRadius: "12px",
                  borderBottomRightRadius: "12px",
                }}
              >
                <div
                  className="absolute w-full h-full"
                  style={{
                    backgroundImage: `url('https://via.placeholder.com/400x400/e9efff/333?text=Strawberries+Field+2')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    clipPath: "circle(120% at 50% 180%)",
                  }}
                />
              </div>

              <div className="relative z-10 mt-4">
                <a
                  href="#"
                  className="inline-block py-2.5 px-6 rounded-lg text-sm font-semibold bg-white transition duration-300 hover:bg-gray-50"
                  style={{ color: "#005dff" }}
                >
                  Read
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OUR_BLOG;
