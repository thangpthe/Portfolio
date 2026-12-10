import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "vi" | "en";

const COPY: Record<Language, Record<string, string>> = {
  vi: {
    "nav.home": "Trang chủ", "nav.about": "Giới thiệu", "nav.skills": "Kỹ năng", "nav.projects": "Dự án", "nav.contact": "Liên hệ",
    navigation: "ĐIỀU HƯỚNG", social: "MẠNG XÃ HỘI", developer: "DEVELOPER", available: "Sẵn sàng nhận việc",
    hello: "Xin chào, tôi là", intro: "Tôi xây dựng các ứng dụng web hiện đại với ReactJS, NextJS và NodeJS — cân bằng giữa nền tảng kỹ thuật vững chắc và trải nghiệm người dùng rõ ràng.",
    viewProjects: "Xem dự án", contactMe: "Liên hệ với tôi", experience: "Kinh nghiệm", completed: "Dự án đã hoàn thành",
    aboutEyebrow: "Giới thiệu", aboutTitle: "Một developer quan tâm đến cả chi tiết lẫn bức tranh lớn.", aboutLede: "Tìm hiểu thêm về cách tôi tiếp cận việc xây dựng sản phẩm web.",
    aboutRole: "Full-Stack Web Developer", aboutText1: "Tôi là một lập trình viên Full-Stack đam mê tạo ra những sản phẩm không chỉ hoạt động tốt mà còn có giao diện đẹp và trải nghiệm người dùng tuyệt vời.", aboutText2: "Tôi thích biến những bài toán phức tạp thành các luồng sử dụng đơn giản, dễ hiểu — từ giao diện React ở phía trước đến API và cơ sở dữ liệu ở phía sau.", discussCv: "Trao đổi về CV",
    projectsEyebrow: "Dự án tiêu biểu", projectsTitle: "Một vài sản phẩm tôi đã xây dựng.", projectsLede: "Từ thương mại điện tử đến mạng xã hội, mỗi dự án là một cơ hội để giải quyết bài toán thật bằng công nghệ phù hợp.", liveDemo: "Xem sản phẩm", github: "GitHub",
    frontend: "Frontend Development", backend: "Backend Development", database: "Database", stackEyebrow: "Công nghệ sử dụng", stackTitle: "Công cụ tôi dùng để biến ý tưởng thành sản phẩm.", stackLede: "Một stack thực tế, tập trung vào khả năng xây dựng trải nghiệm web nhanh, rõ ràng và dễ mở rộng.",
    contactEyebrow: "Kết nối", contactTitle: "Hãy cùng tạo ra điều gì đó hữu ích.", contactLede: "Bạn có một ý tưởng, một cơ hội hợp tác, hoặc chỉ muốn nói chuyện về sản phẩm? Mình rất vui được lắng nghe.",
    name: "Họ và tên", email: "Email", message: "Tin nhắn", sendEmail: "Gửi email", namePlaceholder: "Nguyễn Văn A", messagePlaceholder: "Bạn muốn trao đổi về điều gì?", location: "Địa điểm",
    footerCopy: "Full-Stack Developer đam mê xây dựng sản phẩm đẹp và trải nghiệm tốt.", madeWith: "Được xây dựng với sự tận tâm bởi",
  },
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects", "nav.contact": "Contact",
    navigation: "NAVIGATION", social: "SOCIAL", developer: "DEVELOPER", available: "Available for work",
    hello: "Hello, I'm", intro: "I build modern web applications with ReactJS, NextJS, and NodeJS — balancing solid engineering foundations with clear, thoughtful user experiences.",
    viewProjects: "View projects", contactMe: "Get in touch", experience: "Experience", completed: "Projects completed",
    aboutEyebrow: "About me", aboutTitle: "A developer who cares about both the details and the bigger picture.", aboutLede: "A little more about how I approach building web products.",
    aboutRole: "Full-Stack Web Developer", aboutText1: "I'm a Full-Stack developer who enjoys creating products that do more than work well — they should also feel clear, polished, and pleasant to use.", aboutText2: "I like turning complex problems into simple user flows, from React interfaces on the frontend to APIs and databases on the backend.", discussCv: "Discuss my CV",
   
    projectsEyebrow: "Selected work", projectsTitle: "A few products I've built.", projectsLede: "From e-commerce to social platforms, each project is an opportunity to solve a real problem with the right technology.", liveDemo: "Live demo", github: "GitHub",
    frontend: "Frontend Development", backend: "Backend Development", database: "Database", stackEyebrow: "Technology stack", stackTitle: "The tools I use to turn ideas into products.", stackLede: "A practical stack focused on building web experiences that are fast, clear, and easy to grow.",
    contactEyebrow: "Get in touch", contactTitle: "Let's create something useful together.", contactLede: "Have an idea, an opportunity, or just want to talk product? I'd be happy to hear from you.",
    name: "Full name", email: "Email", message: "Message", sendEmail: "Send email", namePlaceholder: "Jane Doe", messagePlaceholder: "What would you like to discuss?", location: "Location",
    footerCopy: "A Full-Stack Developer passionate about building beautiful products and thoughtful experiences.", madeWith: "Built with care by", formSuccess: "Thanks! Your message has been sent.", formError: "Something went wrong while sending your message. Please try again.", sending: "Sending...",
  },
} as const;

type CopyKey = keyof typeof COPY.en;
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; t: (key: CopyKey) => string } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("portfolio-language") as Language) || "en");
  useEffect(() => { localStorage.setItem("portfolio-language", language); }, [language]);
  const value = useMemo(() => ({ language, setLanguage, t: (key: CopyKey) => COPY[language][key] ?? COPY.en[key] }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
