function About() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">About</h1>
      <p className="text-gray-600 mb-4">
        This app demonstrates a modern React stack built with:
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li><strong>Vite</strong> – fast dev server and bundler</li>
        <li><strong>TypeScript</strong> – type safety</li>
        <li><strong>Tailwind CSS v4</strong> – utility-first styling</li>
        <li><strong>TanStack Query</strong> – data fetching and caching</li>
        <li><strong>React Router</strong> – client-side routing</li>
        <li><strong>react-hook-form + Zod</strong> – form validation</li>
        <li><strong>Bun</strong> – package manager and runtime</li>
      </ul>
    </div>
  )
}

export default About
