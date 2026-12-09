// การ์ดบทความ 1 ใบ
// รับข้อมูลผ่าน props เพื่อให้ใช้ Component เดียวกันแสดงบทความที่ต่างกันได้
// imagePosition (ไม่บังคับ) = ตำแหน่งที่จะตัดรูป ถ้าไม่ส่งมาจะใช้ "object-center" (ตัดจากตรงกลาง)
function BlogCard({ image, category, title, description, author, date, imagePosition = "object-center" }) {
  return (
    <div className="flex flex-col gap-4">
      {/* ===== รูปปกบทความ ===== */}
      <a href="#" className="relative h-[212px] sm:h-[360px]">
        <img className={`w-full h-full object-cover rounded-md ${imagePosition}`} src={image} alt={title} />
      </a>

      <div className="flex flex-col">
        {/* ===== ป้ายหมวดหมู่ ===== */}
        <div className="flex">
          <span className="bg-green-200 rounded-full px-3 py-1 text-sm font-semibold text-green-600 mb-2">
            {category}
          </span>
        </div>

        {/* ===== ชื่อบทความ (line-clamp-2 = แสดงไม่เกิน 2 บรรทัด) ===== */}
        <a href="#">
          <h2 className="text-start font-bold text-xl mb-2 line-clamp-2 hover:underline">
            {title}
          </h2>
        </a>

        {/* ===== คำอธิบายย่อ (line-clamp-3 = แสดงไม่เกิน 3 บรรทัด) ===== */}
        <p className="text-muted-foreground text-sm mb-4 flex-grow line-clamp-3">
          {description}
        </p>

        {/* ===== ผู้เขียน + วันที่ ===== */}
        <div className="flex items-center text-sm">
          <img
            className="w-8 h-8 rounded-full mr-2"
            src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
            alt={author}
          />
          <span>{author}</span>
          <span className="mx-2 text-gray-300">|</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
