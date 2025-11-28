"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { GraduationCap, Code2, Trophy, Target, BookOpen, Lightbulb, Users, Award } from "lucide-react";

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
            <Header />

            <main className="mx-auto max-w-4xl px-6 py-16">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block mb-6">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl">
                            NGK
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Ngô Gia Kiệt
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
                        Full-stack Developer | Technology Enthusiast
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                        Sinh viên Công nghệ Thông tin - Đại học Nha Trang
                    </p>
                </div>

                {/* Story */}
                <section className="mb-16">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="w-8 h-8 text-indigo-600" />
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                                Câu chuyện của tôi
                            </h2>
                        </div>
                        <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                            <p>
                                Xin chào! Tôi là <strong className="text-indigo-600 dark:text-indigo-400">Ngô Gia Kiệt</strong>,
                                sinh viên năm 4 ngành Công nghệ Thông tin tại <strong>Đại học Nha Trang</strong>, lớp <strong>64CNTT3</strong>.
                            </p>
                            <p>
                                Hành trình lập trình của tôi bắt đầu từ năm nhất đại học, khi lần đầu tiên tôi viết dòng code
                                <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm mx-1">console.log(&ldquo;Hello World!&ldquo;)</code>.
                                Từ đó, niềm đam mê với công nghệ web và phát triển phần mềm ngày càng lớn dần.
                            </p>
                            <p>
                                Tôi tin rằng <strong>công nghệ có thể thay đổi cuộc sống</strong> và tạo ra giá trị thực sự cho
                                cộng đồng. Với mỗi dự án, tôi không chỉ viết code mà còn giải quyết vấn đề và tạo trải nghiệm tốt
                                cho người dùng.
                            </p>
                            <p>
                                Ngoài coding, tôi thích khám phá các công nghệ mới, đọc tech blogs, và tham gia các
                                community events. Mục tiêu của tôi là trở thành một <strong>Software Engineer</strong> có khả năng
                                giải quyết các bài toán phức tạp và đóng góp cho sự phát triển của ngành công nghệ Việt Nam.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Education & Experience */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <GraduationCap className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Học vấn & Kinh nghiệm
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {/* Education */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition border-l-4 border-indigo-500">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-xl bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center flex-shrink-0">
                                    <GraduationCap className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Đại học Nha Trang
                                        </h3>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">2022 - 2026</span>
                                    </div>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-3">
                                        Cử nhân Công nghệ Thông tin
                                    </p>
                                    <div className="space-y-2 text-gray-600 dark:text-gray-400">
                                        <p>📚 <strong>Lớp:</strong> 64CNTT3 - Chuyên ngành Phát triển Phần mềm</p>
                                        <p>🎯 <strong>GPA:</strong> 3.5/4.0</p>
                                        <p>🏆 <strong>Thành tích:</strong> Sinh viên xuất sắc năm học 2023-2024</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Experience 1 */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition border-l-4 border-purple-500">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                                    <Code2 className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Frontend Developer Intern
                                        </h3>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">Hè 2024</span>
                                    </div>
                                    <p className="text-purple-600 dark:text-purple-400 font-medium mb-3">
                                        TechViet Startup • Nha Trang
                                    </p>
                                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                        <li>• Phát triển giao diện web responsive với React & Next.js</li>
                                        <li>• Tích hợp RESTful API và xử lý state management với Redux</li>
                                        <li>• Làm việc nhóm theo phương pháp Agile/Scrum</li>
                                        <li>• Cải thiện performance trang web lên 40% qua code optimization</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Experience 2 */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition border-l-4 border-green-500">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-xl bg-green-100 dark:bg-green-900 flex items-center justify-center flex-shrink-0">
                                    <Users className="w-7 h-7 text-green-600 dark:text-green-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Team Leader - Dự án Capstone
                                        </h3>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">2024</span>
                                    </div>
                                    <p className="text-green-600 dark:text-green-400 font-medium mb-3">
                                        Đại học Nha Trang
                                    </p>
                                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                        <li>• Dẫn dắt team 5 người phát triển hệ thống quản lý thư viện thông minh</li>
                                        <li>• Áp dụng MERN stack (MongoDB, Express, React, Node.js)</li>
                                        <li>• Thiết kế database schema và RESTful API architecture</li>
                                        <li>• Đạt điểm A+ cho dự án với đầy đủ tính năng và documentation</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Achievements */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <Trophy className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Thành tích & Chứng chỉ
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                icon: "🥈",
                                title: "Giải Nhì Hackathon ĐH Nha Trang 2023",
                                desc: "Dự án 'Smart Library' - Hệ thống quản lý thư viện thông minh với AI recommendation"
                            },
                            {
                                icon: "🏆",
                                title: "Top 10 Code Challenge VN 2024",
                                desc: "Cuộc thi thuật toán và cấu trúc dữ liệu cấp quốc gia"
                            },
                            {
                                icon: "📜",
                                title: "Next.js Certified Developer",
                                desc: "Vercel Official Certification - Advanced Level"
                            },
                            {
                                icon: "⚛️",
                                title: "React Professional Certificate",
                                desc: "Meta Front-End Developer Certificate trên Coursera"
                            },
                            {
                                icon: "🌟",
                                title: "Sinh viên 5 tốt cấp trường",
                                desc: "Năm học 2023-2024 - Đại học Nha Trang"
                            },
                            {
                                icon: "💻",
                                title: "5+ Open Source Contributions",
                                desc: "Đóng góp cho các dự án React, Next.js trên GitHub"
                            }
                        ].map((achievement, idx) => (
                            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition hover:-translate-y-1">
                                <div className="flex items-start gap-3">
                                    <span className="text-4xl">{achievement.icon}</span>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                                            {achievement.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {achievement.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Skills Progress */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <Lightbulb className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Kỹ năng chuyên môn
                        </h2>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
                        <div className="space-y-6">
                            {[
                                { skill: "JavaScript / TypeScript", level: 90 },
                                { skill: "React & Next.js", level: 85 },
                                { skill: "Node.js & Express", level: 80 },
                                { skill: "HTML & CSS / Tailwind", level: 90 },
                                { skill: "MongoDB & PostgreSQL", level: 75 },
                                { skill: "Git & GitHub", level: 85 }
                            ].map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-medium text-gray-900 dark:text-white">{item.skill}</span>
                                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{item.level}%</span>
                                    </div>
                                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
                                            style={{ width: `${item.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Goals */}
                <section className="mb-16">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 shadow-xl text-white">
                        <div className="flex items-start gap-4 mb-6">
                            <Target className="w-10 h-10 flex-shrink-0" />
                            <div>
                                <h2 className="text-3xl font-bold mb-2">Mục tiêu nghề nghiệp</h2>
                                <p className="text-white/90">Những điều tôi đang hướng tới trong tương lai</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition">
                                <div className="text-3xl mb-3">🎯</div>
                                <h3 className="font-semibold text-lg mb-2">Ngắn hạn (2025-2026)</h3>
                                <ul className="space-y-1 text-sm text-white/90">
                                    <li>• Tốt nghiệp Đại học với GPA cao</li>
                                    <li>• Trở thành Full-stack Developer</li>
                                    <li>• Hoàn thành 3+ dự án cá nhân</li>
                                </ul>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition">
                                <div className="text-3xl mb-3">🚀</div>
                                <h3 className="font-semibold text-lg mb-2">Dài hạn (2026-2028)</h3>
                                <ul className="space-y-1 text-sm text-white/90">
                                    <li>• Làm việc tại công ty công nghệ lớn</li>
                                    <li>• Chuyên sâu về Cloud & DevOps</li>
                                    <li>• Đóng góp cho Open Source</li>
                                </ul>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition">
                                <div className="text-3xl mb-3">🌱</div>
                                <h3 className="font-semibold text-lg mb-2">Học tập</h3>
                                <ul className="space-y-1 text-sm text-white/90">
                                    <li>• Học Machine Learning cơ bản</li>
                                    <li>• Nâng cao kỹ năng System Design</li>
                                    <li>• Cải thiện English communication</li>
                                </ul>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition">
                                <div className="text-3xl mb-3">💡</div>
                                <h3 className="font-semibold text-lg mb-2">Cống hiến</h3>
                                <ul className="space-y-1 text-sm text-white/90">
                                    <li>• Viết blog chia sẻ kiến thức</li>
                                    <li>• Mentor sinh viên năm dưới</li>
                                    <li>• Xây dựng tech community</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl text-center">
                        <Award className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            Cùng kết nối và hợp tác!
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                            Tôi luôn mở lòng với những cơ hội mới, dự án thú vị và những người cùng đam mê công nghệ.
                            Hãy liên hệ nếu bạn muốn cùng tạo ra điều gì đó tuyệt vời!
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a href="mailto:kiet.ng.64cntt@ntu.edu.vn" className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-xl">
                                📧 Gửi Email
                            </a>
                            <a href="https://linkedin.com" className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-full hover:shadow-lg transition">
                                💼 LinkedIn
                            </a>
                            <a href="https://github.com/bapk04?tab=repositories" className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-full hover:shadow-lg transition">
                                💻 GitHub
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}