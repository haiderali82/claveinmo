export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="navbar__logo">
          <span className="navbar__logo-mark">C</span>
          ClaveInmo
        </div>
        <p>One system for real estate agencies. Content, leads, websites and dashboard — together.</p>
        <div className="footer__links">
          <a href="#how-it-works">How it works</a>
          <a href="#platform">Platform</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <span className="footer__copy">© {new Date().getFullYear()} ClaveInmo. All rights reserved.</span>
      </div>
    </footer>
  )
}
