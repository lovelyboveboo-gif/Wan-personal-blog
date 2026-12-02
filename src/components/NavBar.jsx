export function NavBar() {
    return (
      // flex = จัดของให้อยู่แถวเดียวกัน (ซ้ายไปขวา)
      // justify-between = ดันโลโก้ไปซ้ายสุด ดันปุ่มไปขวาสุด
      // p-4 = เว้นระยะขอบด้านใน
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-300 md:px-20">
  
        {/* โลโก้ */}
        <h1 className="text-2xl font-bold">hh.</h1>
  
        {/* กลุ่มปุ่ม */}
        <div className="flex gap-2">
          <button className="px-4 py-2 border rounded-full">Log in</button>
          <button className="px-4 py-2 bg-black text-white rounded-full">Sign up</button>
        </div>
  
      </nav>
    );
  }
  