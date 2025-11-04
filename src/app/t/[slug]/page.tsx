export default function TopicPage({ params }: { params: { slug: string } }) {
  const topic = decodeURIComponent(params.slug).replace(/-/g, " ");
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 prose dark:prose-invert">
      <h1>{toTitleCase(topic)} resources</h1>
      <p>
        Curated information, tools, and references about {toTitleCase(topic)}. Explore related
        campaigns via the site navigation.
      </p>
    </div>
  );
}

function toTitleCase(s: string) {
  return s
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
