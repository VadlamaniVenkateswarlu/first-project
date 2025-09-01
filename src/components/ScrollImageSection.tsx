import React from "react";

const ScrollImageSection = () => {
  const images = [
    {
      src: "https://www.google.com/chrome/static/images/v2/yours-take-over/theme-arches-2x.webp",
      alt: "Chrome feature 1",
    },
    {
      src: "https://i.ytimg.com/vi/Gw8Jfu0jjJw/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgQSgxMA8=&rs=AOn4CLAFYANbzecI0WngLOiVCf52GrE8JQ",
      alt: "Chrome feature 2",
    },
    {
      src: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202109/dark_mode_%281%29.jpg?size=690:388",
      alt: "Chrome feature 3",
    },
  ];

  return (
    <section className="relative bg-white py-10 lg:py-12">
      <div className="max-w-6xl mx-auto px-6 text-center mb-20 space-y-6">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Experience Chrome's<br />
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-4 py-2 rounded-full text-3xl lg:text-4xl mt-4">
            powerful features
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover what makes Chrome the world's most popular browser
        </p>
      </div>

      <div className="relative h-[300vh]">
        {images.map((image, index) => (
          <div
            key={index}
            className="sticky top-0 h-screen flex items-center justify-center"
            style={{
              zIndex: 10 + index,
            }}
          >
            <div className="w-full max-w-4xl px-4">
              <div className="relative group">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto rounded-2xl shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScrollImageSection;
