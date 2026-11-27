import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Award, BadgeCheck, CalendarDays, Download, ExternalLink, FileText } from 'lucide-react'
import { certificates } from '../data/certificates'
import { getSafeExternalUrl } from '../utils/projectLinks'

function getCertificateFileUrl(value) {
  if (typeof value !== 'string' || !value.startsWith('/certificates/')) return ''

  const url = new URL(value, window.location.origin)
  return url.origin === window.location.origin && url.pathname.startsWith('/certificates/')
    ? url.pathname
    : ''
}

async function verifyPdfFile(fileUrl) {
  const response = await fetch(fileUrl, {
    headers: { Range: 'bytes=0-4' },
  })

  if (!response.ok) return false

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/pdf')) return false

  const bytes = new Uint8Array(await response.arrayBuffer())
  return bytes.length >= 5 && String.fromCharCode(...bytes.slice(0, 5)) === '%PDF-'
}

function CertificatePreview({ certificate, fileStatus, fileUrl }) {
  if (fileStatus === 'available') {
    return (
      <iframe
        src={fileUrl}
        title={`${certificate.title} PDF preview`}
        loading="lazy"
      />
    )
  }

  const previewMessage = {
    checking: 'Checking certificate PDF…',
    error: 'Certificate file could not be verified',
    missing: 'Certificate Coming Soon',
  }[fileStatus]

  return (
    <div className={`certificate-preview-empty certificate-preview-${fileStatus}`}>
      <span className="certificate-file-icon"><FileText size={27} strokeWidth={1.6} /></span>
      <strong>{previewMessage}</strong>
      {fileStatus !== 'checking' && (
        <span>
          {fileStatus === 'error'
            ? 'Check the file path and try again.'
            : 'The original PDF has not been added yet.'}
        </span>
      )}
    </div>
  )
}

function CertificateActions({ fileStatus, fileUrl, statusId }) {
  if (fileStatus !== 'available') {
    return (
      <div className="certificate-actions">
        <button
          className="button certificate-action certificate-coming-soon"
          type="button"
          disabled
          aria-describedby={statusId}
        >
          {fileStatus === 'checking' ? 'Checking certificate…' : 'Certificate Coming Soon'}
        </button>
      </div>
    )
  }

  const fileName = fileUrl.split('/').pop()

  return (
    <div className="certificate-actions">
      <a
        className="button certificate-action"
        href={fileUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Certificate <ExternalLink size={15} />
      </a>
      <a
        className="button button-secondary certificate-action"
        href={fileUrl}
        download={fileName}
      >
        Download Certificate <Download size={15} />
      </a>
    </div>
  )
}

function CertificateCard({ certificate, index, reduceMotion }) {
  const [fileCheck, setFileCheck] = useState(null)
  const fileUrl = getCertificateFileUrl(certificate.fileUrl)
  const statusKey = `${certificate.fileAvailable}:${fileUrl}`
  const statusId = `certificate-status-${certificate.id}`
  const verificationUrl = getSafeExternalUrl(certificate.verificationUrl)
  const fileStatus = !certificate.fileAvailable || !fileUrl
    ? 'missing'
    : fileCheck?.key === statusKey
      ? fileCheck.status
      : 'checking'

  useEffect(() => {
    let active = true

    if (!certificate.fileAvailable || !fileUrl) return undefined

    verifyPdfFile(fileUrl)
      .then((isValidPdf) => {
        if (active) {
          setFileCheck({
            key: statusKey,
            status: isValidPdf ? 'available' : 'missing',
          })
        }
      })
      .catch(() => {
        if (active) setFileCheck({ key: statusKey, status: 'error' })
      })

    return () => {
      active = false
    }
  }, [certificate.fileAvailable, fileUrl, statusKey])

  const availabilityMessage = fileStatus === 'error'
    ? 'Could not verify this certificate file. Check the PDF path and reload.'
    : fileStatus === 'missing'
      ? 'Add the real PDF under public/certificates and set fileAvailable to true to enable viewing and downloading.'
      : 'Verifying the certificate file.'

  return (
    <motion.article
      className="certificate-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.07 }}
    >
      <div className="certificate-preview">
        <CertificatePreview certificate={certificate} fileStatus={fileStatus} fileUrl={fileUrl} />
        <span className="certificate-preview-mark" aria-hidden="true"><Award size={17} /></span>
      </div>
      <div className="certificate-card-content">
        <div className="certificate-card-heading">
          <div className="certificate-title-group">
            <p className="certificate-kicker">Certificate</p>
            <h3>{certificate.title}</h3>
          </div>
          <span className={`certificate-issuer${certificate.issuer === 'Add Later' ? ' certificate-issuer-pending' : ''}`}>
            {certificate.issuer}
          </span>
        </div>

        <p className="certificate-description">{certificate.description}</p>

        {(certificate.issueDate || verificationUrl) && (
          <div className="certificate-meta">
            {certificate.issueDate && (
              <span><CalendarDays size={14} /> Issued {certificate.issueDate}</span>
            )}
            {verificationUrl && (
              <a href={verificationUrl} target="_blank" rel="noopener noreferrer">
                <BadgeCheck size={14} /> Verify certificate
              </a>
            )}
          </div>
        )}

        {fileStatus !== 'available' && (
          <p className="certificate-availability-note" id={statusId} role="status" aria-live="polite">
            {availabilityMessage}
          </p>
        )}
        <CertificateActions
          fileStatus={fileStatus}
          fileUrl={fileUrl}
          statusId={statusId}
        />
      </div>
    </motion.article>
  )
}

function Certifications() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="certifications-section" id="certificates" aria-labelledby="certifications-heading">
      <div className="container">
        <div className="certifications-heading">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Learning milestones</p>
            <h2 id="certifications-heading">Certificates, <span>earned along the way.</span></h2>
          </div>
          <p className="certifications-intro">
            View or download certificates issued by Infosys. Add more original certificate PDFs as they become available.
          </p>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <CertificateCard
              certificate={certificate}
              index={index}
              key={certificate.id}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
