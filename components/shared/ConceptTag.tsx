/* Every demo says plainly what it is and links back. */
export function ConceptTag() {
  return (
    // A full page load on purpose: each demo has its own root layout and styles.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/" className="concept-tag">
      Concept project · Back to portfolio
    </a>
  )
}
