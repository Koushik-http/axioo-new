"use client"

import Header from "@/components/Header"

export default function Contact() {
  return (
    <>
      <Header />
      <div className="grid-overlay"></div>

      <div className="container mt-20">
        {/* Contact Hero Section */}
        <header style={{ marginTop: "120px", marginBottom: "80px" }} className="pt-20">
          <div className="geometric-accent-1"></div>
          <h1 className="hero-title">
            <span>GET IN</span>
            <span>  TOUCH</span>
          </h1>
          <p className="hero-subtitle">
            We&apos;re always excited to hear from founders, investors, and partners. Reach out—let&apos;s build something great together.
          </p>
        </header>

       {/* Contact Options Section */}
<section style={{ margin: "80px 0", padding: "80px 0" }}>
  <div className="section-label">Ways to Connect</div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "1fr",
      gap: "40px",
      marginTop: "60px",
    }}
  >
    {/* Email */}
    <div style={{ padding: "40px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>
        General Inquiries
      </h3>
      <p style={{ fontSize: "14px", opacity: 0.6, marginBottom: "20px" }}>
        For general questions and information
      </p>
      <a
        href="mailto:hello@axioo.com"
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--accent)",
          textDecoration: "none",
        }}
      >
        hello@axioo.com
      </a>
    </div>

    {/* Founders */}
    <div style={{ padding: "40px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>
        For Founders
      </h3>
      <p style={{ fontSize: "14px", opacity: 0.6, marginBottom: "20px" }}>
        Ready to pitch? Let&apos;s talk
      </p>
      <a
        href="mailto:founders@axioo.com"
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--accent)",
          textDecoration: "none",
        }}
      >
        founders@axioo.com
      </a>
    </div>

    {/* Investors */}
    <div style={{ padding: "40px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>
        For Investors
      </h3>
      <p style={{ fontSize: "14px", opacity: 0.6, marginBottom: "20px" }}>
        Discover investment opportunities
      </p>
      <a
        href="mailto:invest@axioo.com"
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--accent)",
          textDecoration: "none",
        }}
      >
        invest@axioo.com
      </a>
    </div>
  </div>
</section>
        {/* Social Media Section */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Follow Us</div>
          <h2 style={{ fontSize: "42px", fontWeight: 800, marginBottom: "60px", marginTop: "40px", fontFamily: "var(--font-syne)" }}>
            Stay Connected
          </h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "40px" }} className="grid-cols-1 md:grid-cols-2">
            {/* Social Links */}
            <div>
              <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "30px" }}>Social Platforms</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "20px" }}>
                  <a href="https://linkedin.com/company/axioo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "18px", fontWeight: 700, color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    LinkedIn
                    <span style={{ fontSize: "14px", opacity: 0.6 }}>→</span>
                  </a>
                </li>
                <li style={{ marginBottom: "20px" }}>
                  <a href="https://twitter.com/axioo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "18px", fontWeight: 700, color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    Twitter / X
                    <span style={{ fontSize: "14px", opacity: 0.6 }}>→</span>
                  </a>
                </li>
                <li style={{ marginBottom: "20px" }}>
                  <a href="https://crunchbase.com/organization/axioo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "18px", fontWeight: 700, color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    Crunchbase
                    <span style={{ fontSize: "14px", opacity: 0.6 }}>→</span>
                  </a>
                </li>
                <li style={{ marginBottom: "20px" }}>
                  <a href="https://instagram.com/axioo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "18px", fontWeight: 700, color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    Instagram
                    <span style={{ fontSize: "14px", opacity: 0.6 }}>→</span>
                  </a>
                </li>
                <li>
                  <a href="https://github.com/axioo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "18px", fontWeight: 700, color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    GitHub
                    <span style={{ fontSize: "14px", opacity: 0.6 }}>→</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Form Info */}
            <div>
              <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "30px" }}>Alternative Methods</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "20px" }}>
                  <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "5px" }}>Phone</h4>
                  <a href="tel:+1-555-0123" style={{ fontSize: "16px", color: "var(--accent)", textDecoration: "none" }}>
                    +1 (555) 0123
                  </a>
                </li>
                <li style={{ marginBottom: "20px" }}>
                  <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "5px" }}>Office Address</h4>
                  <p style={{ fontSize: "16px", opacity: 0.8 }}>
                    San Francisco, CA<br />
                    New York, NY<br />
                    London, UK
                  </p>
                </li>
                <li>
                  <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "5px" }}>Hours</h4>
                  <p style={{ fontSize: "16px", opacity: 0.8 }}>
                    Monday - Friday: 9AM - 6PM PT<br />
                    We respond within 24 hours
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Partnership Section */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Partnerships</div>
          <h2 style={{ fontSize: "42px", fontWeight: 800, marginBottom: "30px", marginTop: "40px", fontFamily: "var(--font-syne)" }}>
            Let&apos;s Build Together
          </h2>
          <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8, marginBottom: "40px", maxWidth: "800px" }}>
            We&apos;re always interested in strategic partnerships with investors, mentors, companies, and organizations that share our vision of democratizing startup discovery.
          </p>
          <a href="mailto:partnerships@axioo.com" style={{ display: "inline-block", padding: "15px 40px", fontSize: "16px", fontWeight: 700, backgroundColor: "var(--accent)", color: "white", border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px", textDecoration: "none" }}>
            Explore Partnerships
          </a>
        </section>

        {/* FAQ Section */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">FAQ</div>
          <h2 style={{ fontSize: "42px", fontWeight: 800, marginBottom: "60px", marginTop: "40px", fontFamily: "var(--font-syne)" }}>
            Common Questions
          </h2>
          
          <div style={{ maxWidth: "900px" }}>
            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>How do I pitch on AXIOO?</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                Sign up as a founder, complete your profile, and upload your pitch content. Our platform accepts videos, presentations, and demo links. You can customize how investors discover your company.
              </p>
            </div>

            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>Is there a cost to use AXIOO?</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                AXIOO is free for founders. We believe startup discovery should be accessible to everyone. Our premium services are optional and designed to amplify your pitch reach.
              </p>
            </div>

            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>How does investor discovery work?</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                Investors can browse, search, and engage with pitches like they discover content on social media. They can filter by industry, stage, and location. Our smart matching algorithms also recommend companies aligned with their interests.
              </p>
            </div>

            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>Can I request a demo?</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                Absolutely! Email us at <a href="mailto:hello@axioo.com" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 700 }}>hello@axioo.com</a> or use our contact form above. We&apos;ll schedule a personalized walkthrough.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "15px" }}>What industries do you focus on?</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                We support startups across all industries. AXIOO is particularly strong in tech, fintech, sustainability, healthtech, and enterprise software. If you have a vision and execution, we want to see it.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ margin: "80px 0 120px", padding: "60px 0", textAlign: "center", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "30px", fontFamily: "var(--font-syne)" }}>
            Ready to Connect?
          </h2>
          <p style={{ fontSize: "18px", opacity: 0.8, marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
            Whether you&apos;re a founder with a brilliant idea, an investor seeking opportunities, or a partner interested in collaboration, we&apos;re here to help.
          </p>
          <a href="mailto:hello@axioo.com" style={{ display: "inline-block", padding: "15px 40px", fontSize: "16px", fontWeight: 700, backgroundColor: "var(--accent)", color: "white", border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px", textDecoration: "none" }}>
            Send Us a Message
          </a>
        </section>

        {/* Footer */}
        <footer>
          <div className="footer-grid">
            <div>
              <a href="mailto:hello@axioo.com" className="footer-cta">
                LET&apos;S CONNECT
              </a>
            </div>
            <div>
              <ul className="social-list">
                <li>
                  <a href="https://linkedin.com/company/axioo">LinkedIn</a>
                </li>
                <li>
                  <a href="https://twitter.com/axioo">Twitter</a>
                </li>
                <li>
                  <a href="https://crunchbase.com/organization/axioo">Crunchbase</a>
                </li>
              </ul>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "12px", opacity: 0.6 }}>
                GLOBAL PLATFORM
                <br />
                EST. 2024
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Background Accents */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            width: "2px",
            height: "80vh",
            background: "rgba(0,0,0,0.05)",
          }}
        ></div>
      </div>
    </>
  )
}
