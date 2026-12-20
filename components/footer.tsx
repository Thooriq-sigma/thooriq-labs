export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} Thooriq</span>
        <a
          href="https://github.com/Thooriq-sigma"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-fg"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}