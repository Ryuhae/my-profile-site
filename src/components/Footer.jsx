export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-card/50 border-t border-tech-blue/20 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
        <p>© {currentYear} 서준영. All rights reserved.</p>
      </div>
    </footer>
  )
}
