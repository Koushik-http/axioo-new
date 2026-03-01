"use client"

import Image from "next/image"
import Link from "next/link"
import Header from "@/components/Header"

export default function About() {
  return (
    <>
      <Header />
      <div className="grid-overlay"></div>

      <div className="container mt-20">
        {/* About Hero Section */}
        <header style={{ marginTop: "120px", marginBottom: "80px" }} className="pt-20">
          <div className="geometric-accent-1"></div>
          <h1 className="hero-title">
            <span>ABOUT</span>
            <br />
            <span>AXIOO</span>
          </h1>
          <p className="hero-subtitle">
            Connecting exceptional founders with opportunities through the power of pitch-native discovery.
          </p>
        </header>

        {/* Main Content Section */}
        <section style={{ margin: "80px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Our Mission</div>
          <div style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }} className="md:gap-60 grid-cols-1 md:grid-cols-2">
            <div>
              <h2 style={{ fontSize: "35px", fontWeight: 800, marginBottom: "20px", fontFamily: "var(--font-syne)" }}>
                Discover Through Experience
              </h2>
              <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8, marginBottom: "20px" }}>
                There is more startup talent globally than today&apos;s systems can surface. With AI, anyone can create. With social media, anyone can reach people. At the same time, the world is only beginning to understand the power of social media: the right content, in the right format, can change everything.
              </p>
              <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8 }}>
                AXIOO is the first pitch-native platform that brings both worlds together, where Ideas are discovered the same way people discover today: by watching, scrolling, and engaging.
              </p>
            </div>
            <div style={{ position: "relative", height: "300px" }} className="md:h-500px">
              <Image
                src="/axioo-pitch-discovery-platform.jpg"
                alt="AXIOO Pitch Discovery Platform"
                fill
                className="project-image"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

{/* Three Pillars Section */}
<section
  style={{
    margin: "clamp(60px, 8vw, 120px) 0",
    padding: "clamp(40px, 6vw, 80px) 0",
    borderTop: "1px solid rgba(0,0,0,0.1)",
  }}
>
  <div className="section-label">Our Approach</div>

  <h2
    style={{
      fontSize: "clamp(28px, 5vw, 48px)",
      fontWeight: 800,
      margin: "40px 0 60px 0",
      fontFamily: "var(--font-syne)",
    }}
  >
    Three Core Pillars
  </h2>

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "clamp(30px, 4vw, 40px)",
    }}
  >
    {/* Pillar 1 */}
    <div
      style={{
        padding: "clamp(24px, 4vw, 40px)",
        borderLeft: "3px solid var(--accent)",
        background: "rgba(0,0,0,0.02)",
        transition: "0.3s ease",
      }}
    >
      <h3
        style={{
          fontSize: "clamp(18px, 3vw, 24px)",
          fontWeight: 700,
          marginBottom: "15px",
        }}
      >
        Discovery
      </h3>
      <p
        style={{
          fontSize: "clamp(14px, 2vw, 16px)",
          lineHeight: 1.6,
          opacity: 0.8,
        }}
      >
        A revolutionary platform where startups are discovered through
        engaging, authentic pitch content—the way audiences discover content
        today.
      </p>
    </div>

    {/* Pillar 2 */}
    <div
      style={{
        padding: "clamp(24px, 4vw, 40px)",
        borderLeft: "3px solid var(--accent)",
        background: "rgba(0,0,0,0.02)",
        transition: "0.3s ease",
      }}
    >
      <h3
        style={{
          fontSize: "clamp(18px, 3vw, 24px)",
          fontWeight: 700,
          marginBottom: "15px",
        }}
      >
        Connection
      </h3>
      <p
        style={{
          fontSize: "clamp(14px, 2vw, 16px)",
          lineHeight: 1.6,
          opacity: 0.8,
        }}
      >
        Direct pathways between exceptional founders and investors, mentors,
        and talent—breaking down barriers to opportunity.
      </p>
    </div>

    {/* Pillar 3 */}
    <div
      style={{
        padding: "clamp(24px, 4vw, 40px)",
        borderLeft: "3px solid var(--accent)",
        background: "rgba(0,0,0,0.02)",
        transition: "0.3s ease",
      }}
    >
      <h3
        style={{
          fontSize: "clamp(18px, 3vw, 24px)",
          fontWeight: 700,
          marginBottom: "15px",
        }}
      >
        Growth
      </h3>
      <p
        style={{
          fontSize: "clamp(14px, 2vw, 16px)",
          lineHeight: 1.6,
          opacity: 0.8,
        }}
      >
        Supporting founders through every stage of their journey, from first
        pitch to market leadership through strategic partnerships.
      </p>
    </div>
  </div>
</section>

        {/* Platform Features */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Platform Features</div>
          <div style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }} className="grid-cols-1 md:grid-cols-2 md:gap-60">
            <div>
              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>Pitch-First Interface</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                  Founders pitch in their native format—video, presentations, demos—reaching investors exactly as intended.
                </p>
              </div>
              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>Engagement Analytics</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                  Real-time insights into investor engagement, helping founders refine their pitch and message.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>Smart Matching</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.8 }}>
                  AI-powered recommendations connecting the right founders with the right opportunities and stakeholders.
                </p>
              </div>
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

        {/* Vision Section */}
        <section style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Our Vision</div>
          <div style={{ maxWidth: "900px" }}>
            <h2 style={{ fontSize: "35px", fontWeight: 800, marginBottom: "30px", fontFamily: "var(--font-syne)" }}>
              Reimagining Startup Discovery
            </h2>
            <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8, marginBottom: "20px" }}>
              We believe that exceptional founders exist everywhere, but opportunity is not equally distributed. Traditional fundraising systems favor those with existing networks and insider knowledge. AXIOO democratizes the discovery process.
            </p>
            <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8 }}>
              By leveraging social-first discovery patterns and pitch-native content, we create a fairer marketplace where founders compete on merit, vision, and execution—not connections. The future of startup funding is transparent, engaging, and accessible to all.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ margin: "80px 0 120px", padding: "60px 0", textAlign: "center" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "30px", fontFamily: "var(--font-syne)" }}>
            Ready to Join the Movement?
          </h2>
          <p style={{ fontSize: "18px", opacity: 0.8, marginBottom: "40px" }}>
            Whether you&apos;re a founder with a vision or an investor seeking the next big opportunity, AXIOO is your platform.
          </p>
          <Link href="/contact">
            <button style={{
              padding: "15px 40px",
              fontSize: "16px",
              fontWeight: 700,
              backgroundColor: "var(--accent)",
              color: "white",
              border: "none",
              cursor: "pointer",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}>
              Get Started
            </button>
          </Link>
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
