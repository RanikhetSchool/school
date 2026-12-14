"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { server_query_function } from "@/lib/graphql";
import { ListRestart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [filteredImages, setFilteredImages] = useState<ImageGallery[]>([]);
  const query = `query MyQuery {
  imageGalleries (first: 100) {
    heading
    id
    banner {
      url
    }
  }
}`;

  useEffect(() => {
    images();
  }, []);

  interface ImageGallery {
    heading: string;
    id: string;
    banner: {
      url: string;
    };
  }

  interface QueryResponse {
    imageGalleries: ImageGallery[];
  }

  async function images() {
    const result = (await server_query_function(query)) as QueryResponse;
    console.log(result);
    setFilteredImages(result.imageGalleries);
  }

  return (
    <div>
      <div className="container mx-auto p-4">
        <div className="flex gap-2 mb-4">
          <Input
            type="text"
            placeholder="Search from here..."
            className="w-full p-2 border rounded-lg"
            onChange={(e) => {
              const searchTerm = e.target.value.toLowerCase().trim();
              if (!searchTerm) {
                images();
                return;
              }
              const searchResults = filteredImages.filter((item) => {
                const heading = item.heading.toLowerCase();
                return (
                  heading.includes(searchTerm) ||
                  heading.startsWith(searchTerm) ||
                  heading.split(" ").some((word) => word === searchTerm)
                );
              });
              setFilteredImages(searchResults);
            }}
          />
          <Button
            onClick={() => images()} // Reset search
          >
            Reset Filter <ListRestart size={20} className="ml-2" />
          </Button>
        </div>
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...filteredImages].reverse().map((item) => (
            <Link href={`/image-gallery/${item?.id}`} key={item?.id}>
              <div className="bg-white rounded-2xl border border-[#F0ECF8] shadow-[0_10px_30px_-10px_rgba(43,30,84,0.08)] overflow-hidden hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={item?.banner.url}
                    alt={item?.heading}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex items-center">
                  <h2 className="text-base font-extrabold text-[#2B1E54] group-hover:text-[#F15A5A] transition-colors line-clamp-2">
                    {item?.heading}
                  </h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
