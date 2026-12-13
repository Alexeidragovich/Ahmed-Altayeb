export type Lang = "en" | "ar";
export const pick = (l: Lang, en?: string | null, ar?: string | null) => (l === "ar" && ar ? ar : en) ?? "";
const en = {
  nav: { about: "About", projects: "Projects", tools: "Tools", blog: "Blog", contact: "Contact", toggle: "عربي", menu: "Menu" },
  hero: { work: "View my work", cv: "Download CV", contact: "Contact me", tagline: "I don't just find bugs. I document them, report them responsibly, and help fix them." },
  about: { title: "About", story: [
    "I'm a self-taught developer from Omdurman, Sudan. I started with Flask and Python, building small web apps, and kept asking the same question: how would someone break this?",
    "That question pulled me into web security, penetration testing, and secure coding. Today I build full-stack apps and test them the way an attacker would, then write down what I found so the fix is clear.",
    "When I find something on a live system, I stay in scope, touch no user data, look for the owner's security contact, and keep a written record. Reporting well matters as much as finding."] },
  projects: { title: "Projects", none: "No projects loaded. Check your Supabase keys and run supabase/schema.sql.", report: "Read the report", code: "Code", live: "Live", conf: "confidential" },
  tools: "Skills & tools",
  contact: { title: "Contact", name: "Name", email: "Email", message: "Message", send: "Send message", sending: "Sending", ok: "Message sent. I'll reply soon.", err: "Message not sent. Try again or email me directly.", emailBtn: "Email", whatsapp: "WhatsApp" },
  blog: { title: "Blog", back: "Back to portfolio", all: "All posts", none: "No posts yet." },
  footer: { blog: "Blog", security: "Security", text: "Built securely. No trackers. No cookies." },
  defaults: { name: "Ahmed El-tayeb Yosof", location: "Omdurman, Sudan", title: "Penetration Tester | Full-Stack Developer | Ethical Hacker" },
};
const ar: typeof en = {
  nav: { about: "نبذة", projects: "المشاريع", tools: "الأدوات", blog: "المدونة", contact: "تواصل", toggle: "EN", menu: "القائمة" },
  hero: { work: "شاهد أعمالي", cv: "تحميل السيرة الذاتية", contact: "تواصل معي", tagline: "أنا لا أكتفي باكتشاف الثغرات. أوثّقها، وأبلّغ عنها بمسؤولية، وأساعد في إصلاحها." },
  about: { title: "نبذة عني", story: [
    "أنا مطوّر ذاتي التعلّم من أم درمان في السودان. بدأت بـ Flask وPython وبناء تطبيقات ويب صغيرة، وظللت أسأل نفس السؤال: كيف يمكن لأحدهم اختراق هذا؟",
    "قادني هذا السؤال إلى أمن الويب واختبار الاختراق والبرمجة الآمنة. اليوم أبني تطبيقات متكاملة وأختبرها كما يفعل المهاجم، ثم أدوّن ما وجدته ليكون الإصلاح واضحًا.",
    "عندما أجد ثغرة في نظام حقيقي، ألتزم بالنطاق ولا ألمس بيانات المستخدمين، وأبحث عن جهة الاتصال الأمنية للمالك، وأحتفظ بسجل مكتوب. جودة التبليغ لا تقل أهمية عن اكتشاف الثغرة."] },
  projects: { title: "المشاريع", none: "لم يتم تحميل المشاريع. تحقق من مفاتيح Supabase وشغّل supabase/schema.sql.", report: "اقرأ التقرير", code: "الكود", live: "المعاينة", conf: "سري" },
  tools: "المهارات والأدوات",
  contact: { title: "تواصل معي", name: "الاسم", email: "البريد الإلكتروني", message: "الرسالة", send: "إرسال الرسالة", sending: "جارٍ الإرسال", ok: "تم إرسال الرسالة. سأرد قريبًا.", err: "تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلني مباشرة.", emailBtn: "البريد", whatsapp: "واتساب" },
  blog: { title: "المدونة", back: "العودة إلى الموقع", all: "كل المقالات", none: "لا توجد مقالات بعد." },
  footer: { blog: "المدونة", security: "الأمان", text: "مبني بأمان. بدون متتبّعات. بدون كوكيز." },
  defaults: { name: "أحمد الطيب يوسف", location: "أم درمان، السودان", title: "مختبِر اختراق | مطوّر ويب متكامل | هاكر أخلاقي" },
};
export const T = { en, ar };
