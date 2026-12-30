import Image from "next/image";
import Link from "next/link";


const Hero = () => {

    const date = new Date().toLocaleDateString("bn-BD", {
        dateStyle: "full",
    });
    return (
        <div className="max-w-7xl mx-auto px-4 my-6">
            <div className="content-box flex flex-col items-center justify-between bg-base-100 border border-base-300 p-4 rounded-3xl
        md:flex-row">
                <div className="flex flex-col gap-2">
                    <p>{date}</p>
                    <h1 className="font-bold text-4xl">আজকের বাজারের দাম এক নজরে</h1>
                    <p className=" mt-2">চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন- <br /> সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।</p>
                    <Link href=''>
                        <button className=" btn btn-success">সব পণ্য দেখুন</button>
                    </Link>
                </div>
                {/*image */}
                <div >
                    <Image className=""
                        height={200}
                        width={200}
                        src="/bazar-hero.webp" alt='fruits' />
                </div>
            </div>
        </div>
    );
};

export default Hero;