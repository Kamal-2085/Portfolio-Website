import React from "react";
const portfolio = () => {
  const cardItems = [
    {
      id: 1,
      logo: "/html.png",
      name: "HTML&CSS",
      live_preview: "https://kamal-2085.github.io/Amazon-Web-Page/",
      source_code: "https://github.com/Kamal-2085/Amazon-Web-Page",
      description:
        "Amazon-inspired responsive webpage built using pure HTML and CSS, focusing on layout, styling, and UI structure.",
    },
    {
      id: 2,
      logo: "/tailwind.webp",
      name: "Tailwind CSS",
      live_preview: "https://celebrated-cajeta-6e038a.netlify.app/",
      source_code: "https://github.com/Kamal-2085/Tailwind-CSS",
      description:
        "A responsive landing page created with Tailwind CSS, showcasing modern design principles and utility-first styling.",
    },
    {
      id: 3,
      logo: "/express.png",
      name: "Express.js",
    },
    {
      id: 4,
      logo: "/javascript.png",
      name: "JavaScript",
      live_preview: "https://kamal-2085.github.io/myntra-clone/",
      source_code: "https://github.com/Kamal-2085/myntra-clone",
      description:
        "A Myntra-inspired e-commerce frontend built using HTML, CSS, and JavaScript with dynamic product listing and cart functionality.",
    },
    {
      id: 5,
      logo: "/mongodb.jpg",
      name: "MongoDB",
    },
    {
      id: 6,
      logo: "/reactjs.png",
      name: "React.js",
      live_preview:
        "https://agent-695a7856e61b2d433--fanciful-churros-15761f.netlify.app/",
      source_code: "https://github.com/Kamal-2085/Weather-React",
      description:
        "A weather app built with React.js that fetches real-time weather data from an API, featuring dynamic UI updates based on user input.",
    },
  ];
  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">PortFolio</h1>
        <span className="underline font-semibold">Featured Projects</span>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 my-5">
          {cardItems.map((item) => (
            <div
              className="md:w-80 md:h-80 border-2 rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
              key={item.id}
            >
              <img
                src={item.logo}
                alt={item.name}
                className="w-30 h-30 p-1 rounded-full border-2"
              />
              <div className="px-2 font-bold text-xl mb-2">{item.name}</div>
              <p className="px-2 text-gray-700">{item.description}</p>
              <div />
              <div className="flex justify-between mb-1">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
                  <a href={item.live_preview} target="_blank">
                    Live Preview
                  </a>
                </button>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                  <a href={item.source_code} target="_blank">
                    Source Code
                  </a>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default portfolio;
