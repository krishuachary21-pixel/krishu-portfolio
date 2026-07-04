import { personalInfo } from './data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-400">
      <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
    </footer>
  )
}
