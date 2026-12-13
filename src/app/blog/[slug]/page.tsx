import PostView from "@/components/PostView";
export const revalidate = 60;
export default function Post({ params }: { params: { slug: string } }) { return <PostView lang="en" slug={params.slug} />; }
