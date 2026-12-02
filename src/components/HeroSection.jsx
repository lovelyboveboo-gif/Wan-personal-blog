import manCat from "../assets/man-cat.jpg";

export function HeroSection() {
  return (
    <section className="flex flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:px-20 md:py-16">
      {/* ส่วนซ้าย: หัวข้อใหญ่ */}
      <div className="md:w-1/3 md:text-right">
        <h1 className="mb-4 text-4xl font-bold">
          Stay Informed,
          <br />
          Stay Inspired
        </h1>
        <p className="text-gray-500">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>

      {/* ===== ตรงกลาง: รูปภาพ ===== */}
      <img
        src={manCat}
        alt="Man with a cat on his shoulder"
        className="w-full md:w-1/3 h-[530px] object-cover rounded-xl shadow-lg"
      />

      {/* ส่วนขวา: ข้อมูลผู้เขียน */}
      <div className="md:w-1/3">
        <p className="text-sm text-gray-400">-Author</p>
          <h2 className="mb-3 text-xl font-bold">Thompson P.</h2>
        <p className="mb-3 text-gray-500">
          I am a pet enthusiast and freelance writer who specializes in animal
          behavior and care. With a deep love for cats, I enjoy sharing insights
          on feline companionship and wellness.
        </p>
        <p className="text-gray-500">
          When I'm not writing, I spend time volunteering at my local animal
          shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  );
}
