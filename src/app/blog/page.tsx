import BlogList from "@/components/BlogList";
export const revalidate = 60;
export const metadata = { title: "Blog | Ahmed El-tayeb Yosof" };
export default function Blog() { return <BlogList lang="en" />; }
