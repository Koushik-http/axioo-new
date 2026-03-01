//page.tsx
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Header from "@/components/Header"

export default function Page() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleNavClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === "A" && target.getAttribute("href")?.startsWith("#")) {
        e.preventDefault()
        const id = target.getAttribute("href")?.slice(1)
        const element = document.getElementById(id || "")
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    }

    document.addEventListener("click", handleNavClick)

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth > 768) {
        const amount = 10
        const x = (e.clientX / window.innerWidth - 0.5) * amount
        const y = (e.clientY / window.innerHeight - 0.5) * amount

        document.querySelectorAll(".project-image").forEach((img) => {
          if ((img as HTMLElement).parentElement?.matches(":hover")) {
            ;(img as HTMLElement).style.transform = `scale(1.1) translate(${x}px, ${y}px)`
          }
        })
      }
    }

    document.addEventListener("mousemove", handleMouseMove)

    // Add distortion class to titles on hover for more glitchy feel
    const titles = document.querySelectorAll(".project-title")
    titles.forEach((title) => {
      const handleEnter = () => title.classList.add("distort-active")
      const handleLeave = () => title.classList.remove("distort-active")

      title.addEventListener("mouseenter", handleEnter)
      title.addEventListener("mouseleave", handleLeave)
    })

    return () => {
      window.removeEventListener("resize", checkMobile)
      document.removeEventListener("click", handleNavClick)
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <>
      <Header />
      <div className="grid-overlay"></div>

      <div className="container mt-20">
        {/* Hero Section */}
        <header
          style={{ marginTop: "120px", marginBottom: "80px" }}
          className="pt-20 relative"
        >
          <div className="geometric-accent-1"></div>

          <h1 className="hero-title">
            <span>AXIOO</span>
          </h1>

          <p className="hero-subtitle">
            The first pitch-native platform where ideas are discovered the way people
            discover today: by watching, scrolling, and engaging.
          </p>
        </header>

        {/* Portfolio Section */}
        <main className="portfolio-section" id="portfolio">
          <div className="diagonal-grid responsive-grid">
            {/* Project 1 */}
            <a href="#techvision" className="project-card" id="techvision">
              <div className="project-image-wrapper project-image-default">
                <Image
                  src="/axioo-tech-startup-innovation-office.jpg"
                  alt="TechVision AI - Innovation Office"
                  className="project-image"
                  width={1200}
                  height={600}
                  style={{ width: "100%", height: "100%" }}
                  unoptimized
                />
              </div>
              <div className="project-info">
                <span className="project-category">FOUNDERS</span>
                <h2 className="project-title" data-text="FOUNDERS Pitch Your idea like Content">
                  FOUNDERS
                  Pitch Your idea like Content
                </h2>
              </div>
              <div className="line-accent" style={{ width: "100%", height: "1px", top: 0, left: "-50px" }}></div>
            </a>

            {/* Project 2 */}
            <a href="#finpay" className="project-card" id="finpay">
              <div className="project-image-wrapper project-image-md">
                <Image
                  src="/axioo-fintech-digital-payment.jpg"
                  alt="FinPay - Digital Payment Platform"
                  className="project-image"
                  width={1200}
                  height={450}
                  style={{ width: "100%", height: "100%" }}
                  unoptimized
                />
              </div>
              <div className="project-info">
                <span className="project-category">PUBLIC</span>
                <h2 className="project-title" data-text="PUBLIC Validate through engagement">
                  PUBLIC
Validate through engagement

                </h2>
              </div>
            </a>

            {/* Project 3 */}
            <a href="#greentech" className="project-card" id="greentech">
              <div className="project-image-wrapper project-image-lg">
                <Image
                  src="/axioo-sustainable-green-tech.jpg"
                  alt="GreenTech Solutions - Sustainable Energy"
                  className="project-image"
                  width={1200}
                  height={700}
                  style={{ width: "100%", height: "100%" }}
                  unoptimized
                />
              </div>
              <div className="project-info">
                <span className="project-category">Sustainability / 2023</span>
                <h2 className="project-title" data-text="INVESTORSSwipe to discover what's actually working">
                  INVESTORS
Swipe to discover what's actually working
                </h2>
              </div>
            </a>

            {/* Project 4 */}
            <a href="#marketplace" className="project-card" id="marketplace">
              <div className="project-image-wrapper project-image-sm">
                <Image
                  src="/axioo-ecommerce-marketplace.jpg"
                  alt="Marketplace Pro - E-Commerce Platform"
                  className="project-image"
                  width={1200}
                  height={500}
                  style={{ width: "100%", height: "100%" }}
                  unoptimized
                />
              </div>
              <div className="project-info">
                <span className="project-category">Marketing </span>
                <h2 className="project-title" data-text="MARKETPLACE">
                  MARKETPLACE
                </h2>
              </div>
              <div
                className="line-accent"
                style={{ width: "200px", height: "1px", bottom: "-20px", right: "-40px", transform: "rotate(-45deg)" }}
              ></div>
            </a>
          </div>
        </main>

        {/* Investment Thesis Section */}
        <section id="thesis" style={{ margin: "120px 0", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <div className="section-label">Investment Thesis</div>
          <div style={{ marginTop: "40px", maxWidth: "800px" }}>
            <h2 style={{ fontSize: "40px", fontWeight: 800, marginBottom: "20px", fontFamily: "var(--font-syne)" }}>
              OUR
              STRATEGY
            </h2>
            <p style={{ fontSize: "18px", lineHeight: 1.8, opacity: 0.8 }}>
              Axioo invests in transformative companies at critical inflection points. We partner with exceptional founders
              building solutions in emerging technologies and sustainable systems. Our approach combines strategic capital,
              operational expertise, and global networks to accelerate value creation and sustainable growth.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact">
          <div className="footer-grid">
            <div>
              <a href="mailto:invest@axioo.com" className="footer-cta">
                LET&apos;S PARTNER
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
                GLOBAL OFFICES
                <br />
                EST. 2020
              </p>
            </div>
          </div>
          <div
            style={{
              marginTop: "60px",
              paddingTop: "30px",
              borderTop: "1px solid rgba(0,0,0,0.1)",
              textAlign: "center",
              fontSize: "12px",
              opacity: 0.5,
            }}
          >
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
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: "100vw",
            height: "1px",
            background: "rgba(0,0,0,0.05)",
          }}
        ></div>
      </div>
    </>
  )
}
