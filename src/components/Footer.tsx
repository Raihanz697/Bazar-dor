export default function Footer() {
  return (
    <footer className="mt-12 border-t border-base-300 bg-base-100">
      <div className="mx-auto flex max-w-6xl w-[95%] flex-col items-center justify-between gap-2 py-6 text-center text-sm text-gray-600 md:flex-row">
        <p className="font-medium text-gray-800">
          বাজার দর — প্রয়োজনীয় পণ্যের দাম এক নজরে।
        </p>
        <p>সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।</p>
      </div>
    </footer>
  );
}