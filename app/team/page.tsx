"use client"

import Image from "next/image"
import Header from "@/components/Header"
import { useState, useEffect } from "react"

export default function Team() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <>
      <Header />
      <div className="grid-overlay"></div>

      <div className="container mt-20">
        {/* Team Hero Section */}
        <header style={{ marginTop: "120px", marginBottom: "80px" }} className="pt-20">
          <div className="geometric-accent-1"></div>
          <h1 className="hero-title">
            <span>OUR</span>
            <br />
            <span>TEAM</span>
          </h1>
          <p className="hero-subtitle">
            Exceptional leaders driving the future of pitch-native discovery and startup investment.
          </p>
        </header>

      {/* Team Members Section */}
<section
  style={{
    margin: "clamp(60px, 8vw, 80px) 0",
    padding: "clamp(40px, 6vw, 80px) 0",
  }}
>
  <div className="section-label">Leadership Team</div>

  {/* Founder 1 */}
  <div
    style={{
      marginTop: "60px",
      marginBottom: "120px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "clamp(30px, 5vw, 60px)",
      alignItems: "center",
    }}
  >
    {/* Image */}
    <div style={{ flex: 1, width: "100%" }}>
      <Image
        src="/axioo-K-prabhat-srinivas.jpg"
        alt="K. Prabhat Srinivas - Founder"
        width={800}
        height={1000}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: "10px",
          objectFit: "cover",
        }}
        unoptimized
      />
    </div>

    {/* Content */}
    <div style={{ flex: 1 }}>
      <h2
        style={{
          fontSize: "clamp(26px, 4vw, 42px)",
          fontWeight: 800,
          marginBottom: "10px",
          fontFamily: "var(--font-syne)",
        }}
      >
        K. Prabhat Srinivas
      </h2>

      <p
        style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          fontWeight: 700,
          color: "var(--accent)",
          marginBottom: "30px",
        }}
      >
        Founder & CEO
      </p>

      <p style={{ fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.8, opacity: 0.8 }}>
        Prabhat is a seasoned entrepreneur and innovator with deep expertise in building scalable platforms...
      </p>

      <div style={{ marginTop: "30px" }}>
        <a
          href="https://www.linkedin.com/in/prabhathsrinivas/"
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--accent)",
            textDecoration: "none",
            borderBottom: "2px solid var(--accent)",
            paddingBottom: "5px",
          }}
        >
          LinkedIn
        </a>
      </div>
    </div>
  </div>

  {/* Founder 2 */}
  <div
    style={{
      marginBottom: "80px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row-reverse",
      gap: "clamp(30px, 5vw, 60px)",
      alignItems: "center",
    }}
  >
    {/* Image */}
    <div style={{ flex: 1, width: "100%" }}>
      <Image
        src="/axioo-sanjeevani-choudhary.jpg"
        alt="Sanjeevani Choudhary - Co-Founder"
        width={800}
        height={1000}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: "10px",
          objectFit: "cover",
        }}
        unoptimized
      />
    </div>

    {/* Content */}
    <div style={{ flex: 1 }}>
      <h2
        style={{
          fontSize: "clamp(26px, 4vw, 42px)",
          fontWeight: 800,
          marginBottom: "10px",
          fontFamily: "var(--font-syne)",
        }}
      >
        Sanjeevani Choudhary
      </h2>

      <p
        style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          fontWeight: 700,
          color: "var(--accent)",
          marginBottom: "30px",
        }}
      >
        Co-Founder & Chief Product Officer
      </p>

      <p style={{ fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.8, opacity: 0.8 }}>
        Sanjeevani brings a unique blend of product design expertise...
      </p>

      <div style={{ marginTop: "30px" }}>
        <a
          href="https://www.linkedin.com/in/sanjeevani-choudhary-2b19554a/"
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--accent)",
            textDecoration: "none",
            borderBottom: "2px solid var(--accent)",
            paddingBottom: "5px",
          }}
        >
          LinkedIn
        </a>
      </div>
    </div>
  </div>
</section>
{/* Advisory Board Section */}
<section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
  <div className="section-label">Our Strength</div>
  <h2 style={{ fontSize: "48px", fontWeight: 800, marginBottom: "60px", marginTop: "40px", fontFamily: "var(--font-syne)" }}>
    Built on Expertise
  </h2>

  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px" }}>
    
    <div style={{ padding: "40px", borderLeft: "2px solid var(--accent)" }}>
      <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "15px" }}>
        Venture Capital
      </h3>
      <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
        Combined 30+ years of venture capital experience across early-stage through growth investments.
      </p>
    </div>

    <div style={{ padding: "40px", borderLeft: "2px solid var(--accent)" }}>
      <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "15px" }}>
        Product Innovation
      </h3>
      <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
        Proven track record of designing and scaling platforms with millions of active users globally.
      </p>
    </div>

    <div style={{ padding: "40px", borderLeft: "2px solid var(--accent)" }}>
      <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "15px" }}>
        Founder Success
      </h3>
      <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
        Hands-on experience building and exiting companies, understanding founder challenges intimately.
      </p>
    </div>

  </div>
</section>
        {/* Culture Section */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Our Culture</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }} className="grid-cols-1 md:grid-cols-2 md:gap-40">
            <div>
              <h2 style={{ fontSize: "42px", fontWeight: 800, marginBottom: "30px", fontFamily: "var(--font-syne)" }}>
                Building Together
              </h2>
              <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8, marginBottom: "20px" }}>
                At AXIOO, we believe that exceptional products are built by diverse, passionate teams. We value creativity, integrity, and a relentless focus on user impact.
              </p>
              <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8, marginBottom: "20px" }}>
                Our culture celebrates bold ideas, calculated risk-taking, and the belief that anyone can change the world with the right platform and support.
              </p>
              <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8 }}>
                We&apos;re hiring exceptional talent. If you&apos;re passionate about changing how startups are discovered and funded, we&apos;d love to hear from you.
              </p>
            </div>
            <div style={{ position: "relative", height: "300px" }} className="md:h-500px">
              <Image
                src="/axioo-team-collaboration.jpg"
                alt="AXIOO Team Collaboration"
                fill
                className="project-image"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ margin: "80px 0 120px", padding: "60px 0", textAlign: "center" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "30px", fontFamily: "var(--font-syne)" }}>
            Join the AXIOO Team
          </h2>
          <p style={{ fontSize: "18px", opacity: 0.8, marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
            We&apos;re building the future of startup investment. If you&apos;re ready to make an impact, check out our open positions.
          </p>
          <a href="/contact" style={{ display: "inline-block", padding: "15px 40px", fontSize: "16px", fontWeight: 700, backgroundColor: "var(--accent)", color: "white", border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px", textDecoration: "none" }}>
            Get in Touch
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
                  <a href="#">LinkedIn</a>
                </li>
                <li>
                  <a href="#">Twitter</a>
                </li>
                <li>
                  <a href="#">Crunchbase</a>
                </li>
              </ul>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "12px", opacity: 0.6 }}>
                GLOBAL TEAM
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
