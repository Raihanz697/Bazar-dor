

import Image from "next/image";

const Hero = () => {
  const date = new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
    timeZone: "Asia/Dhaka",
  });

  return (
    <section className="mx-auto my-6 max-w-6xl w-[95%]">
      <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-base-300 bg-base-100 p-6 md:flex-row md:p-10">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-green-700">{date}</p>
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            আজকের বাজারের দাম এক নজরে
          </h1>
          <p className="max-w-xl text-gray-600">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
            বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
          </p>
          <div className="pt-2">
            <a href="#সব-পণ্য" className="btn btn-success text-white">
              সব পণ্য দেখুন ↓
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <Image
            height={220}
            width={220}
            src="/bazar-hero.webp"
            alt="বাজার দর ব্যানার"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;