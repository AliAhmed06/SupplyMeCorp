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
        showCover={false}
        className="shadow-xl"
        ref={bookRef}
      >
        {/* First Page (Custom Layout) */}
        <div className="w-full h-full overflow-hidden">
          <HomePage router={router} />
        </div>

        {/* Remaining Pages (Original Images, manually listed) */}
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/book1.jpg"
            alt="Page 2"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/book2.jpg"
            alt="Page 3"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/book3.jpg"
            alt="Page 4"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/book4.jpg"
            alt="Page 5"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full h-full overflow-hidden">
          <img
            src="/images/flipbook/book5.jpg"
            alt="Page 6"
            className="w-full h-full object-contain"
          />
        </div>
      </HTMLFlipBook>
    </div>
  );
}
