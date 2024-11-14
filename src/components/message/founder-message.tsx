import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/custome-tabs";

import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";
import { Quote, QuoteIcon, TextQuote } from "lucide-react";

const FounderMessage = () => {
  return (
    <section className="container p-2 lg:p-10">
      <Tabs
        defaultValue="founder"
        className="w-full lg:flex gap-5 shadow-lg rounded-xl lg:p-10"
      >
        <TabsList className="lg:flex flex-col h-full w-full lg:w-fit">
          <TabsTrigger value="founder" className="py-3">
            Founder’s Message
          </TabsTrigger>
          <TabsTrigger value="principal" className="py-3">
            Principal's Message
          </TabsTrigger>
          <TabsTrigger value="message" className="py-3">
            Academic Director
          </TabsTrigger>
          <TabsTrigger value="manager" className="py-3">
            Manager’s Message
          </TabsTrigger>
        </TabsList>
        <TabsContent value="founder" className="p-5 w-full">
          <div className="text-center">
            <Heading3 title="Founder’s Message" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16 mt-10">
            <Image
              alt="founders"
              src={"/assets/image/founders.png"}
              width={500}
              height={400}
              className="rounded w-36 h-40 object-cover"
            />

            <div className="bg-gray-200 px-5 lg:px-20 py-5 relative">
              <p className="max-w-xl text-[#3B2565] text-lg">
                “Our mission is to provide a caring, healthy, and challenging
                environment where children prepare to meet with confidence,
                imagination, and integrity the challenges of life.”
              </p>
              <p className="pt-5">
                Late Mr. N.N.D Bhatt - FOUNDER Beershiva Sr. Sec. School
              </p>
            </div>
          </div>
          <p className="mt-10 lg:px-10 text-lg">
            Educational Institutions are aplenty, all of which impart the
            learning, but it is our prayer that our students go out into the
            world with the strength, not only to reach and excel in their
            professional aspirations but also to remain beautiful human beings.
            A school is always a ‘world in miniature’ where one receives a
            ‘training for life,’ where effective, meaningful, and joyful
            learning takes place.
          </p>
          <p className="mt-10 lg:px-10 text-lg">
            It is here that we begin to learn our lessons of life – to accept
            challenges, face competition, defeat and failure, and rejoice at
            victory and triumph. Beershiva Sr. Sec. School is a symbol of
            progressive and quality education. Our motto, “Learn, Achieve and
            Inspire” captures the essence of our spirit. In our school, children
            gain an all-round education and achieve their potential not just in
            the academic field but also in the field of sports and creative
            arts. The children of the school evolve as well-rounded individuals
            who have honed their skills in the microcosm of the school and are
            equipped to lead and inspire in the microcosm of the world.
          </p>
        </TabsContent>
        <TabsContent value="principal" className="p-5 w-full">
          <div className="text-center">
            <Heading3 title="Principal's Message" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16 mt-10">
            <Image
              alt="founders"
              src={"/assets/image/principal.jpg"}
              width={500}
              height={400}
              className="rounded w-36 h-40 object-cover"
            />

            <div className="bg-gray-200 px-5 lg:px-20 py-5 relative">
              <p className="max-w-xl text-[#3B2565] text-lg">
                “A good education is a foundation for a better future”
              </p>
              <p className="pt-5">Mrs. Sangita Adhikari </p>
            </div>
          </div>
          <p className="mt-2 lg:px-10 text-lg">
            Education is an essential tool that imparts knowledge to improve
            one’s life. We at NNDM BEERSHIVA SR.SEC SCHOOL, RANIKHET aim to
            provide an environment that encourages the students to develop
            qualities of self-discipline, motivation, organisation and
            confidence. The school always tries its best to maintain the highest
            quality of academic standards. As the principal of the school, I
            feel honoured and privileged to be a part of such a prestigious
            institution.
          </p>
          <p className="mt-10 lg:px-10 text-lg">
            The COVID-19 pandemic has affected educational systems, leading to
            the closures of the schools, institutes and universities. During
            this pandemic the virtual platform has come to the rescue. Many
            schools have adapted the virtual way of learning. We believe that
            there should be no compromise with the studies of our students and
            for the same our school has been conducting online learning sessions
            for the students which has indeed benefited them.
          </p>
          <p className="mt-10 lg:px-10 text-lg">
            I want to express my sincere gratitude towards the Management and
            our respected Director for being extremely encouraging and
            supportive during such a difficult time. I would also like to thank
            the teachers who have been making a continuous effort in providing
            learning materials to the students through the virtual platform as
            “It’s the teacher that makes the difference, not the classroom”.
          </p>
          <p className="mt-10 lg:px-10 text-lg">
            I would like to thank all the parents who have reposed their faith
            in our school. We assure to do our best in the future.
          </p>
        </TabsContent>
        <TabsContent value="message" className="p-5 w-full">
          <div className="text-center">
            <Heading3 title="Message" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16 mt-10">
            <Image
              alt="founders"
              src={"/assets/image/deepika wilson.jpg"}
              width={500}
              height={400}
              className="rounded w-36 h-40 object-cover"
            />

            <div className="bg-gray-200 px-5 lg:px-20 py-5 relative">
              <p className="max-w-xl text-[#3B2565] text-lg">
                The words of Swami Vivekanad &quot Arise ! Awake ! And stop not
                till the goal is reached &quot acts as our watchword that always
                inspire our children through out their lives .
              </p>
            </div>
          </div>
          <p className="mt-2 lg:px-10 text-lg">
            We at Beershiva Senior Secondary School , believe to instill right
            values in it&aposs students so that they develop a holistic
            personality and are ready to take on the challanges head on , once
            they step out of the gates of the school .
          </p>
          <p className="mt-2 lg:px-10 text-lg">
            In the school , we create such an atmosphere , where each child
            experiences love, dignity and acceptance . The trust here is to
            blend the modern and traditional approach which is conducive for
            learners .
          </p>
          <p className="mt-2 lg:px-10 text-lg">
            In the ever changing world , we recognize the need of including
            contemporary trends of education and latest technology .
          </p>
          <p className="mt-2 lg:px-10 text-lg">
            The parents are the most strengthening power in moulding the future
            of our children . Their regular support helps us to do more and more
            . I pay my gratitude to them for their faith in us
          </p>
          <p className="mt-2 lg:px-10 text-lg">
            To conclude , I can only say , that with the help of the Almighty
            God , I will do every thing possible , to elevate this prestigious
            institution to greater heights.
          </p>
          <p className="mt-2 lg:px-10 text-lg font-semibold">Deepika Wilson</p>
        </TabsContent>
        <TabsContent value="manager" className="p-5 w-full">
          <div className="text-center">
            <Heading3 title="Manager’s Message" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16 mt-10">
            <Image
              alt="founders"
              src={"/assets/image/manager.jpeg"}
              width={500}
              height={400}
              className="rounded w-36 h-40 object-cover"
            />

            <div className="bg-gray-200 px-5 lg:px-20 py-5 relative">
              <p className="max-w-xl text-[#3B2565] text-lg">
                “By education, I mean the overall development of child-mind,
                body and soul.”
              </p>
              <p className="pt-5">
                Mr. Tilak Talwar, Management, Beershiva Group of Institutions -
                Haldwani, Almora, Ranikhet & Chaukhutia
              </p>
            </div>
          </div>
          <p className="mt-2 lg:px-10 text-lg">
            It is a matter of great pride that Beershiva Group of Institutions
            has been awarded Education Excellence Award 2019. Our Focus on
            learning is child centric and child oriented. In our curriculum, the
            student is given the primary focus and is involved in the learning
            process. We motivate them to follow the golden words of the great
            thinkers. &quot;Don&pos;t give up&quot; and implement it to make
            them humble citizens of Incredible India.
          </p>
          <p className="mt-2 lg:px-10 text-lg">
            Inspired by the quote given by the Father of Nation, &quot;I
            strongly believe that there should be an overall development of a
            child in addition to excellence in academics.&quot; Therefore, our
            sole motive is to sharpen up the inherent qualities of the child to
            the best.
          </p>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default FounderMessage;
