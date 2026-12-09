import { ChevronDown, Search } from "lucide-react";

// รายชื่อหมวดหมู่ เก็บเป็น array แล้วใช้ .map() สร้างปุ่ม/ตัวเลือก จะได้ไม่ต้องเขียนซ้ำหลายรอบ
const categories = ["Highlight", "Cat", "Inspiration", "General"];

function ArticleSection() {
  return (
    <section className="py-10 md:px-20">
      {/* ===== หัวข้อ ===== */}
      <h2 className="mb-6 px-6 text-xl font-bold md:px-0">Latest articles</h2>

      {/* ===== แถบค้นหา =====
          มือถือ: เต็มความกว้างจอ เรียงบนลงล่าง (flex-col)
          จอใหญ่ (md:): ขอบมน เรียงซ้ายไปขวา แล้วดันช่องค้นหาไปขวาสุด (justify-between) */}
      <div className="flex flex-col gap-4 bg-[#EFEEEB] px-6 py-4 md:flex-row md:items-center md:justify-between md:rounded-2xl md:px-4">
        {/* ----- ปุ่มหมวดหมู่ (แสดงเฉพาะจอใหญ่) -----
            hidden = ซ่อนบนมือถือ, md:flex = แสดงเมื่อจอใหญ่ */}
        <div className="hidden gap-2 md:flex">
          {categories.map((category) => (
            <button
              key={category}
              className={
                category === "Highlight"
                  ? "rounded-lg bg-[#DAD6D1] px-4 py-3 text-sm font-medium text-[#43403B]" // ปุ่มที่ถูกเลือก
                  : "rounded-lg px-4 py-3 text-sm font-medium text-[#75716B]" // ปุ่มปกติ
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* ----- ช่องค้นหา + ไอคอนแว่นขยาย (แสดงทุกขนาดจอ) ----- */}
        <div className="relative md:w-80">
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-lg border border-[#DAD6D1] bg-white py-3 pl-4 pr-10 text-sm outline-none focus:border-[#75716B]"
          />
          {/* absolute = วางไอคอนทับไว้ด้านขวาของช่อง input */}
          <Search
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#75716B]"
          />
        </div>

        {/* ----- Dropdown เลือกหมวดหมู่ (แสดงเฉพาะมือถือ) -----
            md:hidden = ซ่อนเมื่อจอใหญ่ */}
        <div className="md:hidden">
          <label htmlFor="category" className="mb-1 block text-[#75716B]">
            Category
          </label>
          <div className="relative">
            {/* appearance-none = ปิดลูกศรเดิมของเบราว์เซอร์ แล้วใช้ไอคอน ChevronDown แทน */}
            <select
              id="category"
              defaultValue="Highlight"
              className="w-full appearance-none rounded-lg border border-[#DAD6D1] bg-white py-3 pl-4 pr-10 text-sm text-[#75716B] outline-none focus:border-[#75716B]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#75716B]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;
