// @ts-nocheck
"use client";
import { client_query_function } from "@/lib/graphql";
import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { useWindowSize } from "react-use";

const Page = () => {
  console.log("hiiiii");
  const { width, height } = useWindowSize();

  const getPlayerDimensions = () => {
    if (width >= 1024) {
      return { width: 400, height: 220 };
    } else if (width >= 768) {
      return { width: 400, height: 200 };
    } else {
      return { width: 320, height: 180 };
    }
  };

  const query = `
query MyQuery {
  ranikhetVideoGalleries {
    haldwaniVideo {
      id
      url
    }
  }
}
  
  `;

  useEffect(() => {
    getVideos();
  }, []);

  const [videos, setVideos] = useState();

  async function getVideos() {
    const videos = await client_query_function(query);
    setVideos(videos?.ranikhetVideoGalleries[0]?.haldwaniVideo?.url);
    console.log(
      videos?.ranikhetVideoGalleries[0]?.haldwaniVideo?.url,
      "🟢🟢🟢🟢🟢"
    );
  }

  const { width: playerWidth, height: playerHeight } = getPlayerDimensions();

  return (
    <section className="bg-[#FAF8FD] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Video Gallery
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5570] mt-2.5">
            Watch highlights of school events, celebrations, and campus life.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {videos?.map((u, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-3 border border-[#F0ECF8] shadow-[0_10px_30px_-10px_rgba(43,30,84,0.08)] overflow-hidden flex justify-center"
            >
              <div style={{ width: playerWidth, height: playerHeight }} className="rounded-xl overflow-hidden">
                <ReactPlayer url={u} width="100%" height="100%" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;
