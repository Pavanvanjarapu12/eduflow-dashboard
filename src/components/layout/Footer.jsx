export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
          © {new Date().getFullYear()} EduFlow Academy. All data stored locally in your browser.
        </p>
      </div>
    </footer>
  );
}