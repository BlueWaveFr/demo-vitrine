import Link from "next/link";
import { getPosts } from "@/lib/wordpress";

export const metadata = {
  title: "Blog",
  description: "Articles du blog - Demo WordPress Headless",
};

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getPosts>> = [];

  try {
    posts = await getPosts(20);
  } catch (error) {
    console.error("Error fetching posts:", error);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-gray-600">
          Articles geres dans WordPress, rendus via Next.js et GraphQL.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              {post.featuredImage && (
                <img
                  src={post.featuredImage.node.sourceUrl}
                  alt={post.featuredImage.node.altText || post.title}
                  className="w-full h-48 object-cover"
                />
              )}
              {!post.featuredImage && (
                <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-blue-400 text-4xl">BW</span>
                </div>
              )}
              <div className="p-5">
                <time className="text-xs text-gray-500">
                  {new Date(post.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                <h2 className="font-semibold text-gray-900 mt-2 mb-2 line-clamp-2">
                  {post.title}
                </h2>
                <div
                  className="text-sm text-gray-600 line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: post.excerpt }}
                />
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block mt-4 text-blue-600 text-sm font-medium hover:text-blue-700"
                >
                  Lire la suite &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun article</h3>
          <p className="text-gray-500 mb-4">
            Ajoutez des articles dans WordPress pour les voir apparaitre ici.
          </p>
          <a
            href="https://wp-api.bluewave.fr/wp-admin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Acceder a WordPress &rarr;
          </a>
        </div>
      )}
    </div>
  );
}
