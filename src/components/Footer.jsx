import { BriefcaseBusiness, GitBranch, Mail } from "lucide-react";

export function Footer() {
  return (
    // justify-between = ดัน Get in touch ไปซ้ายสุด ดัน Home page ไปขวาสุด
    <footer className="flex items-center justify-between bg-[#EFEEEB] px-6 py-10 md:px-20">
      {/* ===== ซ้าย: Get in touch + ไอคอน ===== */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-700">Get in touch</span>

        <div className="flex gap-2">
          {/* LinkedIn (lucide-react ไม่มีไอคอนแบรนด์ เลยใช้กระเป๋าทำงานแทน) */}
          <a href="#" className="rounded-full bg-[#43403B] p-1.5 text-white">
            <BriefcaseBusiness size={14} />
          </a>

          {/* GitHub (ใช้ไอคอนกิ่งของ Git แทน) */}
          <a href="#" className="rounded-full bg-[#43403B] p-1.5 text-white">
            <GitBranch size={14} />
          </a>

          {/* Google / Gmail (ใช้ไอคอนจดหมายแทน) */}
          <a href="#" className="rounded-full bg-[#43403B] p-1.5 text-white">
            <Mail size={14} />
          </a>
        </div>
      </div>

      {/* ===== ขวา: ลิงก์กลับหน้าแรก ===== */}
      <a href="/" className="text-sm font-medium underline">
        Home page
      </a>
    </footer>
  );
}
