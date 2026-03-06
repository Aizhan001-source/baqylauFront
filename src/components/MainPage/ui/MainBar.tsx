import Star from "../../../assets/Star.png";

export const MainBar = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-6 py-10 md:px-16 md:py-16 lg:items-start lg:px-32 lg:py-20">
      <span className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 text-center lg:text-left">
        Meet your <br />
        favorite new (old) <br />
        marketing channel.
      </span>

      <p className="text-sm md:text-base text-gray-600 py-4 text-center lg:text-left">
        Remarkable results. Easier than email. Postcard marketing <br className="hidden md:block"/>
        reinvented for modern ecommerce.
      </p>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-4 md:gap-7 w-full">
        <button className="px-6 py-2 text-sm md:text-base text-white bg-[#f07c48] border-2 border-slate-900 rounded-xl">
          Try it Risk-free
        </button>

        <div className="flex flex-col items-center md:items-start">
          <img src={Star} alt="Star" className="w-24 md:w-32 h-5"/>
          <span className="text-sm text-gray-900 mt-1">
            5.0 Shopify Rating
          </span>
        </div>
      </div>
    </div>
  );
};