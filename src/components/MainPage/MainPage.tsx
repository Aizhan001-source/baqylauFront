import { NavBar } from "../../components/MainPage/ui/NavBar";
import { MainBar } from "../../components/MainPage/ui/MainBar";
import { PainBar } from "../../components/MainPage/ui/PainBar";
import { SectionBar } from "../../components/MainPage/ui/SectionBar";

export const MainPage = () => {
  return (
    <div className="w-full">
      <div className="min-h-screen bg-[#E0F8F2] flex flex-col items-center text-center">
        <NavBar />

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-between gap-10 lg:gap-20 px-4 sm:px-6 lg:px-16 py-8 lg:py-16">
          <MainBar />
          <div className="hidden lg:flex">
            <PainBar />
          </div>
        </div>
      </div>

      <div className="min-h-screen flex items-center justify-center bg-white px-4 sm:px-6 lg:px-16 py-8 lg:py-16">
        <SectionBar />
      </div>
    </div>
  );
};