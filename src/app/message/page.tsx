import type { Metadata } from "next";
import Banner from "@/components/banner";
import Branches from "@/components/branches";
import FounderMessage from "@/components/message/founder-message";
import Video from "@/components/video";
import { server_query_function } from "@/lib/graphql";
import React from "react";

export const metadata: Metadata = {
  title: "Leadership Messages",
  description:
    "Read messages from the Founder and school leadership at Beershiva Senior Secondary School, Chilianaula, Ranikhet.",
  alternates: { canonical: "/message" },
};

const page = async () => {
  const query = `
query MyQuery {
  messages {
    messages {
      whoseMessage
      quote
      authorName
      message {
        html
      }
      image {
        url
      }
    }
  }
}
`;

  const response = (await server_query_function(query)) as {
    messages: [
      {
        messages: {
          whoseMessage: string;
          quote: string;
          authorName: string;
          message: {
            html: string;
          };
          image: {
            url: string;
          };
        }[];
      }
    ];
  };

  return (
    <>
      <Banner
        title="Message"
        description="Beershiva - Ranikhet"
        source="/assets/image/message-banner.jpg"
      />
      <FounderMessage messages={response.messages[0].messages} />
      <Branches />
      <Video source="/assets/image/rnikhet.mp4" />
    </>
  );
};

export default page;
