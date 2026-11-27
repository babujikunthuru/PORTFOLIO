import { Download } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

function ResumeDownload({ compact = false }) {
  const className = compact
    ? 'button button-secondary resume-download-hero'
    : 'button resume-download-button'

  if (personalInfo.resumeUrl) {
    return (
      <a className={className} href={personalInfo.resumeUrl} download="Babuji-Resume.pdf">
        Download Resume <Download size={16} />
      </a>
    )
  }

  return (
    <div className={`resume-download-group${compact ? ' resume-download-group-hero' : ''}`}>
      <button
        className={`${className} resume-download-unavailable`}
        type="button"
        disabled
        title={`Add the resume file at public${personalInfo.resumePath} to enable this download.`}
      >
        Download Resume <Download size={16} />
      </button>
      {!compact && (
        <p className="resume-unavailable-note">
          Resume file not added yet. Add <code>{personalInfo.resumePath}</code> to enable the download.
        </p>
      )}
    </div>
  )
}

export default ResumeDownload
