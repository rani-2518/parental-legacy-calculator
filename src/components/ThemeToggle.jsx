export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label="Toggle dark and light mode">
      {theme === 'dark' ? '☾ Dark' : '☀ Light'}
    </button>
  )
}
