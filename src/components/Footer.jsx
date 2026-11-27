import { personalInfo } from '../data/personalInfo'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-identity">
          <p>{personalInfo.name}</p>
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
        </div>
        <p>&copy; {currentYear} All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
