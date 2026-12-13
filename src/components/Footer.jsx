import logo from '../assets/raizes.png'
import lim from '../assets/limintso.png'
import { CONTACT } from '../config'
import { useLang } from '../i18n'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-logos">
          <img src={logo} alt="Raízes Agência Digital" className="f-raizes" />
          <img src={lim} alt="Limïntso Web-Convites" className="f-lim" />
        </div>
        <div className="footer-links">
          <a href={CONTACT.website} target="_blank" rel="noopener noreferrer">{CONTACT.websiteDisplay}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          <span>© {new Date().getFullYear()} {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  )
}
