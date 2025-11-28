"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { Code, Briefcase, Mail, Github, Linkedin, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center py-20">
          <div className="relative mb-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
              NGK
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-gray-900"></div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Ngô Gia Kiệt
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Full-stack Developer & Designer
          </p>

          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-8">
            <MapPin className="w-4 h-4" />
            <span>Đại học Nha Trang • Lớp 64CNTT3</span>
          </div>

          <div className="flex gap-4">
            <a href="#contact" className="px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-xl">
              Liên hệ
            </a>
            <a href="#projects" className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full hover:shadow-lg transition border border-gray-200 dark:border-gray-700">
              Xem dự án
            </a>
          </div>
        </section>

        {/* About Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600" />
            Về tôi
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Chào mừng đến với portfolio của tôi! Tôi là sinh viên năm 4 ngành Công nghệ Thông tin
              tại Đại học Nha Trang, đam mê phát triển web và tạo ra những sản phẩm có giá trị.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Với kinh nghiệm làm việc với React, Next.js, TypeScript và các công nghệ web hiện đại,
              tôi luôn tìm kiếm cơ hội để học hỏi và phát triển kỹ năng của mình.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Kỹ năng</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
              { name: "Backend", skills: ["Node.js", "Express", "MongoDB", "PostgreSQL"] },
              { name: "Tools", skills: ["Git", "Docker", "VS Code", "Figma"] }
            ].map((category, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{category.name}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-indigo-600" />
            Dự án nổi bật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "E-commerce Platform",
                desc: "Nền tảng thương mại điện tử với tích hợp thanh toán và quản lý kho hàng",
                tech: ["Next.js", "Stripe", "MongoDB"]
              },
              {
                title: "Task Management App",
                desc: "Ứng dụng quản lý công việc theo nhóm với real-time collaboration",
                tech: ["React", "Socket.io", "Node.js"]
              },
              {
                title: "Weather Dashboard",
                desc: "Dashboard hiển thị thời tiết với data visualization và forecast",
                tech: ["React", "Chart.js", "API"]
              },
              {
                title: "Portfolio Website",
                desc: "Website portfolio cá nhân với thiết kế hiện đại và responsive",
                tech: ["Next.js", "Tailwind", "Framer"]
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition hover:-translate-y-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <Mail className="w-8 h-8 text-indigo-600" />
            Liên hệ
          </h2>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 shadow-xl text-white">
            <p className="text-lg mb-6">
              Bạn có dự án thú vị hoặc muốn hợp tác? Hãy liên hệ với tôi!
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:kiet.ng.64cntt@ntu.edu.vn" className="flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-full hover:shadow-lg transition">
                <Mail className="w-5 h-5" />
                Email
              </a>
              <a href="https://github.com/bapk04?tab=repositories" className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition">
                <Github className="w-5 h-5" />
                GitHub
              </a>
              <a href="https://linkedin.com" className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}