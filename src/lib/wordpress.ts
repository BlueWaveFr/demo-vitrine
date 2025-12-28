const GRAPHQL_URL = process.env.WORDPRESS_GRAPHQL_URL || 'https://wp-api.bluewave.fr/graphql'

export async function fetchGraphQL<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  })

  const json = await res.json()

  if (json.errors) {
    console.error('GraphQL Errors:', json.errors)
    throw new Error('Failed to fetch GraphQL')
  }

  return json.data
}

// Types
export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  date: string
  featuredImage?: {
    node: {
      sourceUrl: string
      altText: string
    }
  }
  content: string
}

export interface Page {
  id: string
  slug: string
  title: string
  content: string
  featuredImage?: {
    node: {
      sourceUrl: string
      altText: string
    }
  }
}

// Queries
export async function getPosts(first = 10): Promise<Post[]> {
  const query = `
    query GetPosts($first: Int!) {
      posts(first: $first) {
        nodes {
          id
          slug
          title
          excerpt
          date
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `
  const data = await fetchGraphQL<{ posts: { nodes: Post[] } }>(query, { first })
  return data.posts.nodes
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const query = `
    query GetPost($slug: ID!) {
      post(id: $slug, idType: SLUG) {
        id
        slug
        title
        content
        date
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  `
  const data = await fetchGraphQL<{ post: Post | null }>(query, { slug })
  return data.post
}

export async function getPages(): Promise<Page[]> {
  const query = `
    query GetPages {
      pages(first: 100) {
        nodes {
          id
          slug
          title
          content
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `
  const data = await fetchGraphQL<{ pages: { nodes: Page[] } }>(query)
  return data.pages.nodes
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const query = `
    query GetPage($slug: ID!) {
      page(id: $slug, idType: URI) {
        id
        slug
        title
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  `
  const data = await fetchGraphQL<{ page: Page | null }>(query, { slug })
  return data.page
}

export async function getMenuItems(): Promise<{ label: string; url: string; path: string }[]> {
  const query = `
    query GetMenu {
      menus(where: {location: PRIMARY}) {
        nodes {
          menuItems {
            nodes {
              label
              url
              path
            }
          }
        }
      }
    }
  `
  try {
    const data = await fetchGraphQL<{ menus: { nodes: { menuItems: { nodes: { label: string; url: string; path: string }[] } }[] } }>(query)
    return data.menus.nodes[0]?.menuItems.nodes || []
  } catch {
    return []
  }
}

export async function getSiteInfo(): Promise<{ title: string; description: string }> {
  const query = `
    query GetSiteInfo {
      generalSettings {
        title
        description
      }
    }
  `
  const data = await fetchGraphQL<{ generalSettings: { title: string; description: string } }>(query)
  return data.generalSettings
}
