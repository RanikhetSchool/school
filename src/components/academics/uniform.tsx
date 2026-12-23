import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";

const Uniform = () => {
  return (
    <section className="container p-5 lg:p-10">
      <Heading3 title="School Uniform" />
      <div className="lg:p-10">
        <p className="text-gray-600">
          Students must come to school in proper school uniform on all working
          days and school occasions as per the prescribed specifications.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full lg:max-w-4xl mx-auto my-10 text-[#3B2565] border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="border-2 border-[#3B2565] py-3 px-5"></th>
                <th className="border-2 border-[#3B2565] py-3 px-5 bg-gray-300">
                  Summer Uniform
                </th>
                <th className="border-2 border-[#3B2565] py-3 px-5 bg-gray-300">
                  Winter Uniform
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  <div className="flex justify-center items-center rounded-full p-5 bg-gray-300">
                    <img
                      src={"/assets/image/man (1).svg"}
                      alt="womenIcon"
                      width={150}
                      height={150}
                    />
                  </div>
                </td>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  Classes I to XII - White Shirt (Short sleeves), Blue Black
                  Pants and shorts for boys below 5&apos; height (up to Class
                  VIII), Plain Black Shoes and Blue Black Socks with school
                  colour stripes, school tie and belt, Blue Dastar for Sikh
                  boys.
                </td>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  Full-sleeve white shirt with school tie and belt, dark grey/blue-black
                  trousers, navy-blue school sweater/blazer with school crest,
                  plain black shoes, and winter socks. Please confirm seasonal
                  dates with the school office.
                </td>
              </tr>
              <tr>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  <div className="flex justify-center items-center rounded-full p-5 bg-gray-300">
                    <img
                      src={"/assets/image/man (2).svg"}
                      alt="womenIcon"
                      width={150}
                      height={150}
                    />
                  </div>
                </td>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  (Class I to X) - Blue Black divided skirt and white shirt,
                  school tie and belt, plain black shoes, and blue black
                  socks. Blue ribbon/hair band (1 inch wide). (Class XI and XII)
                  Blue black salwar, light blue striped kurta.
                </td>
                <td className="border-2 border-[#3B2565] py-3 px-5">
                  Full-sleeve white shirt (or winter kurta/salwar for Classes XI
                  &amp; XII) paired with navy-blue school sweater/blazer with
                  school crest, warm stockings/trousers, plain black shoes, and
                  school tie &amp; belt.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Uniform;
