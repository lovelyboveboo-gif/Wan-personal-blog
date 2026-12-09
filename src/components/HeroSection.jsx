import manCat from "../assets/man-cat.jpg";

export function HeroSection() {
  return (
    <section className="flex flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:gap-14 md:px-20 md:py-16">
      {/* ส่วนซ้าย: หัวข้อใหญ่ */}
      <div className="md:flex-1 md:text-right">
        {/* leading-tight = บรรทัดชิดกัน เหมาะกับหัวข้อตัวใหญ่ */}
        <h1 className="mb-6 text-5xl font-semibold leading-tight text-[#26231E]">
          Stay
          <br />
          Informed,
          <br />
          Stay Inspired
        </h1>
        {/* max-w-sm = จำกัดความกว้างให้ตัดบรรทัดเอง, md:ml-auto = ดันกล่องข้อความไปชิดขวา */}
        <p className="max-w-sm leading-relaxed text-[#75716B] md:ml-auto">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>

      {/* ===== ตรงกลาง: รูปภาพ ===== */}
      <img
        src={manCat}
        alt="Man with a cat on his shoulder"
        className="h-[470px] w-full rounded-2xl object-cover md:h-[530px] md:w-[386px] md:shrink-0"
      />

      {/* ส่วนขวา: ข้อมูลผู้เขียน */}
      {/* max-w-sm = จำกัดความกว้างข้อความ ให้ตัดบรรทัดสั้นลงเหมือนในแบบ */}
      <div className="md:flex-1">
        <div className="max-w-sm">
          <p className="mb-1 text-sm text-[#75716B]">-Author</p>
          <h2 className="mb-3 text-2xl font-semibold text-[#43403B]">
            Thompson P.
          </h2>
          {/* leading-relaxed = เพิ่มระยะห่างระหว่างบรรทัด, mb-6 = เว้นช่องว่างก่อนย่อหน้าถัดไป */}
          <p className="mb-6 leading-relaxed text-[#75716B]">
            I am a pet enthusiast and freelance writer who specializes in animal
            behavior and care. With a deep love for cats, I enjoy sharing
            insights on feline companionship and wellness.
          </p>
          <p className="leading-relaxed text-[#75716B]">
            When I'm not writing, I spend time volunteering at my local animal
            shelter, helping cats find loving homes.
          </p>
        </div>
      </div>
    </section>
  );
}
