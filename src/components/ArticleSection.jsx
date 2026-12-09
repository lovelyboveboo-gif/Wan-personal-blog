import { ChevronDown, Search } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "../data/blogPosts";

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

      {/* ===== รายการบทความ =====
          CSS Grid: มือถือ 1 คอลัมน์ (grid-cols-1), จอใหญ่ 2 คอลัมน์ (md:grid-cols-2)
          ดึงข้อมูลแต่ละบทความจาก blogPosts ด้วย index [0]-[5] แล้วส่งเข้า BlogCard ผ่าน props
          blogPosts[i] && (...) = แสดงการ์ดเฉพาะเมื่อมีบทความนั้นจริง ถ้าไม่มีจะไม่แสดง (กันหน้าจอขาว) */}
      <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 px-6 md:grid-cols-2 md:px-0">
        {blogPosts[0] && (
          <BlogCard
            image={blogPosts[0].image}
            category={blogPosts[0].category}
            title={blogPosts[0].title}
            description={blogPosts[0].description}
            author={blogPosts[0].author}
            date={blogPosts[0].date}
          />
        )}
        {blogPosts[1] && (
          <BlogCard
            image={blogPosts[1].image}
            category={blogPosts[1].category}
            title={blogPosts[1].title}
            description={blogPosts[1].description}
            author={blogPosts[1].author}
            date={blogPosts[1].date}
          />
        )}
        {blogPosts[2] && (
          <BlogCard
            image={blogPosts[2].image}
            category={blogPosts[2].category}
            title={blogPosts[2].title}
            description={blogPosts[2].description}
            author={blogPosts[2].author}
            date={blogPosts[2].date}
          />
        )}
        {blogPosts[3] && (
          <BlogCard
            image={blogPosts[3].image}
            category={blogPosts[3].category}
            title={blogPosts[3].title}
            description={blogPosts[3].description}
            author={blogPosts[3].author}
            date={blogPosts[3].date}
            imagePosition="object-bottom" // รูปนี้แมวอยู่ล่างสุดของภาพ เลยให้ตัดรูปชิดด้านล่าง
          />
        )}
        {blogPosts[4] && (
          <BlogCard
            image={blogPosts[4].image}
            category={blogPosts[4].category}
            title={blogPosts[4].title}
            description={blogPosts[4].description}
            author={blogPosts[4].author}
            date={blogPosts[4].date}
          />
        )}
        {blogPosts[5] && (
          <BlogCard
            image={blogPosts[5].image}
            category={blogPosts[5].category}
            title={blogPosts[5].title}
            description={blogPosts[5].description}
            author={blogPosts[5].author}
            date={blogPosts[5].date}
          />
        )}
      </div>
    </section>
  );
}

export default ArticleSection;
