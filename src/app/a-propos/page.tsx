export const metadata = {
  title: "A propos",
  description: "A propos de cette demonstration WordPress Headless",
};

export default function AProposPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">A propos</h1>

      <div className="prose prose-lg max-w-none">
        <p className="lead text-xl text-gray-600 mb-8">
          Cette demonstration illustre les capacites d&apos;une architecture WordPress Headless
          couplee a un frontend Next.js moderne.
        </p>

        <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Architecture technique</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Backend (CMS)</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>WordPress comme CMS headless</li>
                <li>WPGraphQL pour l&apos;API</li>
                <li>Gestion du contenu simplifiee</li>
                <li>Media library integree</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Frontend</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>Next.js 15 (App Router)</li>
                <li>React Server Components</li>
                <li>Tailwind CSS</li>
                <li>TypeScript</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Avantages cles</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl mb-2">&#9889;</div>
              <h3 className="font-medium text-gray-900 mb-1">Performance</h3>
              <p className="text-sm text-gray-600">
                Rendu statique, cache optimise, Core Web Vitals excellents.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl mb-2">&#128274;</div>
              <h3 className="font-medium text-gray-900 mb-1">Securite</h3>
              <p className="text-sm text-gray-600">
                WordPress non accessible publiquement, API securisee.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl mb-2">&#127912;</div>
              <h3 className="font-medium text-gray-900 mb-1">Liberte</h3>
              <p className="text-sm text-gray-600">
                Design 100% personnalisable, aucune contrainte de theme.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 text-white rounded-xl p-8">
          <h2 className="text-xl font-semibold mb-4">Realise par Bluewave</h2>
          <p className="text-gray-300 mb-4">
            Bluewave est une agence digitale specialisee en developpement web,
            SEO technique et solutions sur-mesure.
          </p>
          <a
            href="https://bluewave.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Decouvrir Bluewave
          </a>
        </div>
      </div>
    </div>
  );
}
