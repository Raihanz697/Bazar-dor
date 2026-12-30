import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="w-full rounded-2xl border border-base-300 bg-base-100 p-8 shadow-sm">
        <p className="text-6xl" aria-hidden="true">
          🧺
        </p>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          পাতাটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          আপনি যে পণ্য বা পাতাটি খুঁজছেন সেটি সরানো হয়েছে বা কখনো ছিল না।
        </p>
        <Link
          href="/"
          className="btn mt-6 w-full rounded-xl bg-green-700 text-white hover:bg-green-800"
        >
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}