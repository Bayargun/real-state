import { Bath, BedDouble, CarFront, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Hero() {
  return (
    <div className="relative w-full h-screen">
      <img
        src="https://res.cloudinary.com/dqd01lbfy/image/upload/v1760529466/real-state-hero-img_m5h73r.png"
        alt="Hero"
        className="w-full h-full object-cover"
      />
      <div className="absolute top-0 left-0 w-full px-10 py-10 flex justify-center items-center">
        <div className="w-[1400px] h-[24px] flex justify-between items-center">
          <p className="text-[16px] font-semibold text-white">
            O. Hishigjargal
          </p>
          <div className="w-[324px] h-[48px] flex items-center justify-center gap-2">
            <Phone className="w-[16px] h-[16px] text-white" />
            <p className="text-[16px] font-semibold text-white">+123455678</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-start px-20">
        <div className="flex flex-col gap-4 max-w-[600px]">
          <p className="font-medium text-lg text-white tracking-wide uppercase">
            Palm Springs, CA
          </p>
          <h1 className="text-5xl font-bold text-white leading-tight">
            Modern Real Estate Living
          </h1>
          <p className="text-white text-lg opacity-90">
            Discover luxurious homes and properties designed for comfort and
            elegance.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-1/2 h-[165px] bg-white flex justify-end px-[64px] py-[47px] rounded-tl-lg">
        <div className="w-[736px] h-[71px] flex gap-[24px] items-center justify-between">
          <div className="flex flex-col gap-3 items-center">
            <BedDouble className="w-[32px] h-[32px]" />
            <p className="text-[16px]">3 Bedrooms</p>
          </div>

          <Separator
            orientation="vertical"
            className="h-[60px] bg-gray-300 w-[1px]"
          />

          <div className="flex flex-col gap-3 items-center">
            <Bath className="w-[32px] h-[32px]" />
            <p className="text-[16px]">2 Bathrooms</p>
          </div>

          <Separator
            orientation="vertical"
            className="h-[60px] bg-gray-300 w-[1px]"
          />

          <div className="flex flex-col gap-3 items-center">
            <CarFront className="w-[32px] h-[32px]" />
            <p className="text-[16px]">1 Parking</p>
          </div>

          <Separator
            orientation="vertical"
            className="h-[60px] bg-gray-300 w-[1px]"
          />

          <div className="flex flex-col gap-3 items-center">
            <p className="text-[24px] font-semibold">₮4,750,000</p>
            <p className="text-[16px]">Selling price</p>
          </div>
        </div>
      </div>
    </div>
  );
}
