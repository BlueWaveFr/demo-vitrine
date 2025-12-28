import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getPosts } from "@/lib/wordpress";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts(100);
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article non trouve",
    };
  }

  return {
    title: post.title,
    description: post.excerpt?.replace(/<[^>]*>/g, "").slice(0, 160),
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Retour au blog
      </Link>

      {post.featuredImage && (
        <img
          src={post.featuredImage.node.sourceUrl}
          alt={post.featuredImage.node.altText || post.title}
          className="w-full h-64 md:h-96 object-cover rounded-xl mb-8"
        />
      )}

      <header className="mb-8">
        <time className="text-sm text-gray-500">
          {new Date(post.date).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
          {post.title}
        </h1>
      </header>

      <div
        className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-a:text-blue-600"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-12 pt-8 border-t">
        <div className="bg-blue-50 rounded-xl p-6 text-center">
          <h3 className="font-semibold text-gray-900 mb-2">
            Contenu charge depuis WordPress
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Cet article est stocke dans WordPress et affiche via l&apos;API GraphQL.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs">
            <span className="bg-white px-3 py-1 rounded-full text-gray-600">WordPress</span>
            <span className="bg-white px-3 py-1 rounded-full text-gray-600">WPGraphQL</span>
            <span className="bg-white px-3 py-1 rounded-full text-gray-600">Next.js</span>
            <span className="bg-white px-3 py-1 rounded-full text-gray-600">React Server Components</span>
          </div>
        </div>
      </div>
    </article>
  );
}
