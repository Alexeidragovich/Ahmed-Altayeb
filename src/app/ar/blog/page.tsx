import BlogList from "@/components/BlogList";
export const revalidate = 60;
export const metadata = { title: "المدونة | أحمد الطيب يوسف" };
export default function BlogAr() { return <BlogList lang="ar" />; }
