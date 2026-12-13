import PostView from "@/components/PostView";
export const revalidate = 60;
export default function PostAr({ params }: { params: { slug: string } }) { return <PostView lang="ar" slug={params.slug} />; }
