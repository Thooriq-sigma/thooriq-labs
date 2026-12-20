export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <p className="font-mono text-sm text-accent">{"// about"}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">About</h1>
      <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
        <p>
          I’m Thooriq, a Software Engineering student from Palembang, Indonesia.
          I build web apps with React and Next.js, and I’m currently digging
          into motion and animation on the web.
        </p>
        <p>
          Away from the browser, I tinker with Linux, networking, and computer
          hardware. I learn best by taking things apart, breaking them, and
          putting them back together a little better. I’m also curious about
          how a side project turns into a real product.
        </p>
        <p>
          THOORIQ LABS is where all of that ends up: finished projects,
          half-baked ideas, and whatever I’m figuring out this month.
        </p>
      </div>
    </main>
  );
}