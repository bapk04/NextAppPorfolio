import { Heart, Github, Linkedin, Mail, MapPin, Phone, Send, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const socialLinks = [
        {
            icon: Github,
            href: "https://github.com",
            label: "GitHub",
            color: "hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900"
        },
        {
            icon: Linkedin,
            href: "https://linkedin.com",
            label: "LinkedIn",
            color: "hover:bg-blue-600 hover:text-white"
        },
        {
            icon: Mail,
            href: "mailto:kietngo@example.com",
            label: "Email",
            color: "hover:bg-red-500 hover:text-white"
        },
        {
            icon: Send,
            href: "https://t.me",
            label: "Telegram",
            color: "hover:bg-blue-500 hover:text-white"
        }
    ];

    const quickLinks = [
        { href: "/", label: "Trang chủ" },
        { href: "/about", label: "Về tôi" },
        { href: "/Docs", label: "Blog" },
        { href: "#contact", label: "Liên hệ" }
    ];

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-900 text-white overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
            </div>

            <div className="relative mx-auto max-w-6xl px-6 py-16">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg text-xl">
                                NGK
                            </div>
                            <div>
                                <h3 className="font-bold text-xl">Ngô Gia Kiệt</h3>
                                <p className="text-sm text-gray-300">Full-stack Developer</p>
                            </div>
                        </div>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Sinh viên Công nghệ Thông tin đam mê phát triển web và tạo ra những sản phẩm
                            có giá trị. Luôn học hỏi và sẵn sàng cho những thử thách mới.
                        </p>
                        <div className="space-y-2 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-indigo-400" />
                                <span>Nha Trang, Khánh Hòa, Việt Nam</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-indigo-400" />
                                <span>+84 935 769 306</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-indigo-400" />
                                <span>kiet.ng.64cntt@ntu.edu.vn</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
                            Liên kết nhanh
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
                            Newsletter
                        </h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Đăng ký để nhận bài viết mới và tips lập trình
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email của bạn"
                                className="flex-1 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                                aria-label="Subscribe"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Social Links */}
                <div className="mb-12">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group relative w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 ${social.color}`}
                                    aria-label={social.label}
                                >
                                    <Icon className="w-5 h-5 relative z-10" />
                                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {social.label}
                                    </span>
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <p>© {new Date().getFullYear()} Ngô Gia Kiệt.</p>
                        <p className="flex items-center gap-1">
                            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> in Nha Trang
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white transition">Privacy</a>
                        <a href="#" className="hover:text-white transition">Terms</a>
                        <button
                            onClick={scrollToTop}
                            className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-200 group"
                            aria-label="Back to top"
                        >
                            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Tech Stack Badge */}
                <div className="mt-8 text-center">
                    <p className="text-xs text-gray-400">
                        Built with Next.js 16, React, TypeScript & Tailwind CSS
                    </p>
                </div>
            </div>

            {/* Bottom Gradient Line */}
            <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        </footer>
    );
}