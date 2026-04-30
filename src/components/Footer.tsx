export function Footer() {
  return (
    <footer className="w-full border-t border-border py-8 mt-24">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-muted text-sm gap-4">
        <p>© {new Date().getFullYear()} PromptSmith AI. All rights reserved.</p>
        <p>Built as a Stage 2 Recruitment Project.</p>
      </div>
    </footer>
  );
}
