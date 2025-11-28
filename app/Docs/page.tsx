"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Calendar, Clock, Tag } from "lucide-react";

export default function Docs() {
    const blogPosts = [
        {
            title: "Bắt đầu với Next.js 14: App Router và Server Components",
            excerpt: "Tìm hiểu về những tính năng mới nhất của Next.js 14, cách sử dụng App Router hiệu quả và tối ưu hóa performance với Server Components.",
            date: "15 Tháng 11, 2024",
            readTime: "8 phút đọc",
            tags: ["Next.js", "React", "Web Dev"]
        },
        {
            title: "Tailwind CSS: Tips và Tricks để code nhanh hơn",
            excerpt: "Những mẹo nhỏ giúp bạn sử dụng Tailwind CSS một cách hiệu quả, từ custom config đến các utility classes ít người biết.",
            date: "8 Tháng 11, 2024",
            readTime: "6 phút đọc",
            tags: ["CSS", "Tailwind", "Frontend"]
        },
        {
            title: "TypeScript trong dự án React: Nên hay không?",
            excerpt: "Phân tích ưu nhược điểm của việc sử dụng TypeScript trong React projects, kèm theo best practices và common patterns.",
            date: "1 Tháng 11, 2024",
            readTime: "10 phút đọc",
            tags: ["TypeScript", "React", "JavaScript"]
        },
        {
            title: "Xây dựng REST API với Node.js và Express",
            excerpt: "Hướng dẫn chi tiết cách xây dựng một RESTful API hoàn chỉnh, từ setup project đến authentication và error handling.",
            date: "25 Tháng 10, 2024",
            readTime: "12 phút đọc",
            tags: ["Node.js", "Express", "Backend"]
        },
        {
            title: "Git & GitHub: Workflow cho team nhỏ",
            excerpt: "Chia sẻ kinh nghiệm về cách tổ chức Git workflow hiệu quả cho nhóm 3-5 người, từ branching strategy đến code review.",
            date: "18 Tháng 10, 2024",
            readTime: "7 phút đọc",
            tags: ["Git", "GitHub", "DevOps"]
        },
        {
            title: "Responsive Design: Mobile-first hay Desktop-first?",
            excerpt: "So sánh hai cách tiếp cận phổ biến trong responsive design và khi nào nên sử dụng cách nào.",
            date: "10 Tháng 10, 2024",
            readTime: "5 phút đọc",
            tags: ["CSS", "Responsive", "UI/UX"]
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
            <Header />

            <main className="mx-auto max-w-5xl px-6 py-16">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Blog & Bài viết
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        Chia sẻ kiến thức, kinh nghiệm và những điều tôi học được
                    </p>
                </div>

                {/* Featured Post */}
                <section className="mb-16">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 md:p-12 shadow-2xl text-white">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                                ⭐ Nổi bật
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            {blogPosts[0].title}
                        </h2>
                        <p className="text-lg text-white/90 mb-6">
                            {blogPosts[0].excerpt}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-white/80 mb-6">
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {blogPosts[0].date}
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {blogPosts[0].readTime}
                            </span>
                        </div>
                        <button className="px-6 py-3 bg-white text-indigo-600 rounded-full font-medium hover:shadow-lg transition">
                            Đọc bài viết
                        </button>
                    </div>
                </section>

                {/* All Posts */}
                <section>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                        Tất cả bài viết
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogPosts.slice(1).map((post, idx) => (
                            <article
                                key={idx}
                                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition hover:-translate-y-1 cursor-pointer group"
                            >
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                    {post.excerpt}
                                </p>

                                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-500 mb-4">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {post.readTime}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Newsletter CTA */}
                <section className="mt-16">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-indigo-100 dark:border-indigo-900">
                        <div className="text-center max-w-2xl mx-auto">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                📬 Nhận bài viết mới qua email
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Đăng ký để không bỏ lỡ những bài viết mới nhất về lập trình và công nghệ
                            </p>
                            <div className="flex gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Email của bạn"
                                    className="flex-1 px-4 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                <button className="px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition whitespace-nowrap">
                                    Đăng ký
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}