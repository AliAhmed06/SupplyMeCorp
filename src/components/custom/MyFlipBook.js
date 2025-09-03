"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useRef } from "react";

const HTMLFlipBook = dynamic(() => import("react-pageflip"), { ssr: false });

// This is the component for your new first page
const HomePage = ({ router }) => (
  <div className="p-4 w-full h-full flex flex-col items-center justify-center ">
    <div className="grid grid-cols-2 gap-4">
      <div
        onClick={() => router.push("/products22")}
        className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <img
          src="/images/flipbook/book2.jpg"
          alt="Page 1"
          className="w-full h-full object-cover"
        />
      </div>
      <div
        onClick={() => router.push("/products22")}
        className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <img
          src="/images/flipbook/book3.jpg"
          alt="Page 2"
          className="w-full h-full object-cover"
        />
      </div>
      <div
        onClick={() => router.push("/products22")}
        className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <img
          src="/images/flipbook/book4.jpg"
          alt="Page 3"
          className="w-full h-full object-cover"
        />
      </div>
      <div
        onClick={() => router.push("/products22")}
        className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <img
          src="/images/flipbook/book5.jpg"
          alt="Page 4"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
);

export default function MyFlipBook() {
  const bookRef = useRef(null);
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fad59a] p-4 ">
      <HTMLFlipBook
        width={350}
        height={500}
        size="stretch"
        minWidth={315}
        maxWidth={1000}
        minHeight={400}
        maxHeight={1536}
        maxShadowOpacity={0.5}
        showCover={true}
        className="shadow-xl"
        ref={bookRef}
      >
        {/* First Page (Custom Layout) */}
        {/* <div className="w-full h-full overflow-hidden">
          <HomePage router={router} />
        </div> */}

        {/* Remaining Pages (Original Images, manually listed) */}
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/1.png"
            alt="Page 2"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/2.png"
            alt="Page 3"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/3.png"
            alt="Page 4"
            className="w-full h-full object-contain"
          />
        </div>
        {/* Page with Image Map (4.jpeg) */}
        <div className="relative w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/4.jpeg"
            alt="Page 5"
            useMap="#page4map"
            className=" object-contain"
          />

          <map name="page4map">
            <area
              target="_blank"
              alt="page4_img1"
              title="page4_img1"
              href="#link1"
              coords="200,116,14,36"
              shape="rect"
            />
            <area
              target="_blank"
              alt="page4_img2"
              title="page4_img2"
              href="#link2"
              coords="205,34,393,114"
              shape="rect"
            />
            <area
              target="_blank"
              alt="page4_img3"
              title="page4_img3"
              href="#link3"
              coords="16,121,204,173"
              shape="rect"
            />
            <area
              target="_blank"
              alt="page4_img4"
              title="page4_img4"
              href="#link4"
              coords="210,121,395,178"
              shape="rect"
            />
            <area
              alt="page4_img5"
              title="page4_img5"
              href="#link5"
              coords="15,180,211,248"
              shape="rect"
            />
            <area
              alt="page4_img6"
              title="page4_img6"
              href="#link6"
              coords="218,182,394,245"
              shape="rect"
            />
            <area
              alt="page4_img7"
              title="page4_img7"
              href="#link7"
              coords="15,249,215,334"
              shape="rect"
            />
            <area
              alt="page4_img8"
              title="page4_img8"
              href="#link8"
              coords="221,252,395,336"
              shape="rect"
            />
            <area
              alt="page4_img9"
              title="page4_img9"
              href="#link9"
              coords="16,350,196,433"
              shape="rect"
            />
            <area
              alt="page4_img10"
              title="page4_img10"
              href="#link10"
              coords="139,439,292,499"
              shape="rect"
            />
            <area
              alt="page4_img11"
              title="page4_img11"
              href="#link11"
              coords="205,349,390,436"
              shape="rect"
            />
          </map>
        </div>

        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/5.png"
            alt="Page 6"
            className="w-full h-full object-contain"
          />
        </div>
      </HTMLFlipBook>
    </div>
  );
}
