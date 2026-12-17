import { Link } from "react-router-dom";
import Pastor from "../assets/pictures/Pastor.png"

const Hero = () => {
  return (
    <>
      <div className="relative flex flex-col items-center mx-auto lg:flex-row-reverse lg:max-w-5xl lg:mt-12 xl:max-w-6xl">
        <div className="w-full h-64 lg:w-1/2 lg:h-auto">
          <img
            className="h-full w-full object-cover"
            src={Pastor}
            alt="Winding mountain road"
          />
        </div>

        <div className="max-w-lg bg-white md:max-w-2xl md:z-10 md:shadow-lg md:absolute md:top-0 md:mt-48 lg:w-3/5 lg:left-0 lg:mt-20 lg:ml-20 xl:mt-24 xl:ml-12">
          <div className="flex flex-col p-12 md:px-16">
            <h2 className="text-2xl font-medium uppercase text-[#0100CA] lg:text-4xl">
              You are at the right place!
            </h2>
            <p className="mt-4">
              Welcome to AFM in Zimbabwe Dunamis Revival Centre (DRC)
              church where you will experience how we worship 
              and live for the Lord. Our goal is to live a
              life that Christ died for and follow our purpose on earth 
              according to God’s plan.
            </p>

            <div className="mt-8">
              <Link
                to={"/about"}
                className="inline-block w-full text-center text-lg font-medium text-gray-100 bg-[#0100CA] border-solid border-2 border-gray-600 py-4 px-10 hover:bg-green-800 hover:shadow-md md:w-48"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
