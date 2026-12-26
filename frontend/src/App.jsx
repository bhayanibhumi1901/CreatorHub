
import { useState, useEffect, useRef } from 'react'
import './App.css'
import emailjs from '@emailjs/browser'

const reelGroups = [
  {
    number: '01',
    title: 'PARTHHCLICKS',
    subtitle: 'CREATIVE & BRAND FILMS',
    instagram: 'https://www.instagram.com/parthhclicks/',
    reels: [
      { code: 'DNYATPRPF6h', label: 'CREATIVE FILM' },
      { code: 'Dg-FtnGO1nZ', label: 'BRAND STORY' },
      { code: 'DgplKLtOBeN', label: 'PHOTOGRAPHY' }
    ]
  },
  {
    number: '02',
    title: 'PLATESONPIXELS',
    subtitle: 'FOOD & RESTAURANT FILMS',
    instagram: 'https://www.instagram.com/platesonpixels/',
    reels: [
      { code: 'DdTHeBVuSrc', label: 'FOOD STORIES' },
      { code: 'DfhhtzvTk1g', label: 'FOOD PROMO' },
      { code: 'DgrdUz8xkUj', label: 'RESTAURANT FILM' }
    ]
  },
  {
    number: '03',
    title: 'DWARKA PROPERTY EXPLORE',
    subtitle: 'REAL ESTATE FILMS',
    instagram: 'https://www.instagram.com/dwarkapropertyexplore/',
    reels: [
      { code: 'DcA1wGLJPON', label: 'PROPERTY TOUR' },
      { code: 'DazZ5eAJ7CF', label: 'PROJECT FILM' },
      { code: 'DZCtcReipPv', label: 'PROPERTY STORY' }
    ]
  }
]

function ReelSlider({ group }) {
  const [active, setActive] = useState(0)
  const touchStart = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(current => (current + 1) % group.reels.length)
    }, 2000)

    return () => clearInterval(timer)
  }, [group.reels.length])

  const next = () => {
    setActive(current => (current + 1) % group.reels.length)
  }

  const previous = () => {
    setActive(current =>
      (current - 1 + group.reels.length) % group.reels.length
    )
  }

  return (
    <div
      className="reel-group"
      onTouchStart={e => {
        touchStart.current = e.touches[0].clientX
      }}
      onTouchEnd={e => {
        const difference =
          touchStart.current - e.changedTouches[0].clientX

        if (difference > 45) next()
        if (difference < -45) previous()
      }}
    >
      <div className="reel-heading">
        <div className="reel-heading-main">
          <span className="reel-number">{group.number}</span>

          <div className="reel-heading-copy">
            <h3>{group.title}</h3>
            <span className="reel-subtitle">
              {group.subtitle}
            </span>
          </div>
        </div>

        <div className="reel-controls">
          <button onClick={previous} aria-label="Previous reel">
            ←
          </button>
          <button onClick={next} aria-label="Next reel">
            →
          </button>
        </div>
      </div>

      <div className="reel-stage">
        {group.reels.map((reel, index) => {
          const position =
            (index - active + group.reels.length) %
            group.reels.length

          let positionClass = 'reel-hidden'

          if (position === 0) positionClass = 'reel-active'
          if (position === 1) positionClass = 'reel-right'
          if (position === group.reels.length - 1) {
            positionClass = 'reel-left'
          }

          return (
            <article
              key={reel.code}
              className={`animated-reel-card ${positionClass}`}
              onClick={() => setActive(index)}
            >
              <div className="reel-frame">
                <iframe
                  src={`https://www.instagram.com/reel/${reel.code}/embed/`}
                  title={`${group.title} ${reel.label}`}
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="animated-reel-caption">
                <span>{reel.label}</span>

                <a
                  href={`https://www.instagram.com/reel/${reel.code}/`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                >
                  WATCH REEL ↗
                </a>
              </div>
            </article>
          )
        })}
      </div>

      <div className="reel-pagination">
        {group.reels.map((reel, index) => (
          <button
            key={reel.code}
            className={active === index ? 'current' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show reel ${index + 1}`}
          />
        ))}
      </div>

      <a
        className="reel-profile-link"
        href={group.instagram}
        target="_blank"
        rel="noreferrer"
      >
        VIEW INSTAGRAM PROFILE ↗
      </a>
    </div>
  )
}

function ProcessSection() {
  const [started, setStarted] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: '01',
      title: 'Enquiry Received',
      description: 'Tell us about your brand and project requirements.'
    },
    {
      number: '02',
      title: 'Planning',
      description: 'We discuss your ideas, concept and shoot details.'
    },
    {
      number: '03',
      title: 'Shoot Day',
      description: 'Our creative team captures your story.'
    },
    {
      number: '04',
      title: 'Editing',
      description: 'We edit, colour grade and perfect every frame.'
    },
    {
      number: '05',
      title: 'Final Delivery',
      description: 'Your finished reel or video is ready to shine.'
    }
  ]

  return (
    <section
      className={`process-section ${started ? 'process-started' : ''}`}
      id="process"
      ref={sectionRef}
    >
      <div className="section-label">
        <span>07 / OUR CREATIVE PROCESS</span>
        <span>FROM IDEA TO FINAL DELIVERY</span>
      </div>

      <h2>
        Our Creative
        <br />
        <span>Process.</span>
      </h2>

      <p className="process-description">
        Every great story has a process. Here's how we bring
        your vision to life.
      </p>

      <div className="process-timeline">
        <div className="process-track">
          <div className="process-progress"></div>
        </div>

        {steps.map((step, index) => (
          <div className="process-step" key={step.number}>
            <div className="process-number">
              <span>{step.number}</span>
              <span className="process-check">✓</span>
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    phone: '',
    city: '',
    service: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  
const handleSubmit = async (e) => {
  e.preventDefault()

  if (sending) return

  setSending(true)
  setFormStatus('Sending your enquiry...')

  try {
    const response = await emailjs.send(
      'service_ak5d0pf',
      'template_a53j3kp',
      {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        phone: formData.phone,
        city: formData.city,
        service: formData.service,
        message: formData.message
      },
      'zsUeiC20vFzs3TIZS'
    )

    console.log('EmailJS SUCCESS:', response)

    setFormStatus('Your enquiry has been sent successfully!')

    setFormData({
      customer_name: '',
      customer_email: '',
      phone: '',
      city: '',
      service: '',
      message: ''
    })

  } catch (error) {
    console.error('EmailJS ERROR:', error)
    setFormStatus(`Email failed: ${error.text || error.message || 'Unknown error'}`)
  } finally {
    setSending(false)
  }
}


 
const handleWhatsApp = () => {
  const message = `NEW CUSTOMER ENQUIRY

Name: ${formData.customer_name}
Email: ${formData.customer_email}
Phone: ${formData.phone}
City: ${formData.city}
Service: ${formData.service}

Project Details:
${formData.message}`

  const whatsappURL = `https://wa.me/919998125087?text=${encodeURIComponent(message)}`

  window.open(whatsappURL, '_blank', 'noopener,noreferrer')
}
  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          PARTHH<span>CLICKS</span>
        </a>

        <div className="nav-links">
          <a href="#about">About Us</a>
          <a href="#brands">Our Brands</a>
          <a href="#reels">Reels</a>
          <a href="#collaborations">Collaborations</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

{/* HERO */}
<section className="hero-section" id="home">

  <div className="hero-top">
    <span>INDEPENDENT CREATIVE STUDIO · DWARKA, INDIA</span>
    <span>VISUAL STORIES / EST. 2026</span>
  </div>

  <div className="hero-content">

    <div className="hero-heading">
      <p className="small-label">WE CREATE. YOU GET NOTICED.</p>

      <h1>
        Turning
        <br />
        moments into
        <br />
        <span>stories.</span>
      </h1>

      <p className="hero-description">
        We create visual experiences for brands,
        businesses and places worth talking about.
      </p>

      <a href="#contact" className="primary-button">
        Explore Our Work ↗
      </a>

      <div className="hero-extra">
        <span>CREATIVE THINKING.</span>
        <span>REAL STORIES.</span>
        <span>LASTING IMPACT.</span>
      </div>
    </div>

    <div className="hero-visual">

      <div className="hero-background-text">STORIES</div>

      <div className="hero-image">
        <img
          src="/images/profile photo1.jpg"
          alt="Temple photography"
        />

        <div className="image-caption">
          <span>01 / THE ART OF STORYTELLING</span>
          <span>DWARKA, INDIA</span>
        </div>
      </div>

      <div className="floating-photo">
        <img
          src="/images/sunset-moon.jpg"
          alt="Sunset and moon"
        />
      </div>

      <div className="hero-side-note">
        CAPTURING MOMENTS · CREATING STORIES
      </div>

      <div className="hero-stamp">P<br />C.</div>

    </div>
  </div>

  <div className="hero-ticker">
    <div className="hero-ticker-track">
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i}>
          VISUAL STORYTELLING <b>✳</b>
          CREATIVE DIRECTION <b>✳</b>
          BRAND EXPERIENCES <b>✳</b>
          STORIES THAT CONNECT <b>✳</b>
        </span>
      ))}
    </div>
  </div>

</section>


      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="section-label">
          <span>01 / WHO WE ARE</span>
          <span>OUR CREATIVE WORLD</span>
        </div>

        <h2>
          Not just creating content.
          <br />
          Creating <span>connections.</span>
        </h2>

        <div className="about-bottom">
          <p>
            From the first frame to the final edit, we help
            businesses turn their identity into visual stories
            that connect with people and make them remember.
          </p>

          <a href="#contact">LET'S CREATE SOMETHING</a>
        </div>

        {/* OUR TEAM */}
        <div className="team-section">
          <div className="team-heading">
            <span>THE PEOPLE BEHIND THE STORIES</span>
            <h3>Meet our <span>team.</span></h3>
          </div>

          <div className="team-grid">
            <div className="team-member">
              <div className="team-photo">
                <img src="/images/pp.jpeg" alt="Team member 1" />
              </div>
              <h4>Parth Panchmatiya </h4>
              <p>Creative Director</p>
            </div>

            <h2 className="team-tagline">
              THE PEOPLE BEHIND THE LENS
            </h2>

            <div className="team-member">
              <div className="team-photo">
                <img src="/images/pj.jpeg" alt="Team member 2" />
              </div>
              <h4>Parth Jataniya</h4>
              <p>Creative Team</p>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands-section" id="brands">
        <div className="section-label">
          <span>02 / OUR IDENTITIES</span>
          <span>THREE WORLDS. ONE CREATIVE VISION.</span>
        </div>

        <h2>
          Different passions.
          <br />
          One creative family.
        </h2>

        <div className="brand-grid">
          <a
            className="brand-card brand-main"
            href="https://www.instagram.com/parthhclicks/"
            target="_blank"
            rel="noreferrer"
          >
            <span>01 / MAIN CREATIVE BRAND</span>
            <h3>parthhclicks</h3>
            <p>Influence. Create. Inspire.</p>
            <span className="brand-arrow">↗</span>
          </a>

          <a
            className="brand-card brand-food"
            href="https://www.instagram.com/platesonpixels/"
            target="_blank"
            rel="noreferrer"
          >
            <span>02 / FOOD & EXPERIENCES</span>
            <h3>platesonpixels</h3>
            <p>Every plate has a story.</p>
            <span className="brand-arrow">↗</span>
          </a>

          <a
            className="brand-card brand-property"
            href="https://www.instagram.com/dwarkapropertyexplore/"
            target="_blank"
            rel="noreferrer"
          >
            <span>03 / REAL ESTATE</span>
            <h3>Dwarka Property Explore</h3>
            <p>Discover spaces. Find possibilities.</p>
            <span className="brand-arrow">↗</span>
          </a>
        </div>
      </section>

      {/* REELS */}
      <section className="reels-section" id="reels">
        <div className="reels-top">
          <span>04 / OUR REEL PORTFOLIO</span>
          <span>CREATED WITH PURPOSE. MADE TO BE SEEN.</span>
        </div>

        <div className="reels-intro">
          <p>BEHIND EVERY FRAME, A STORY.</p>
          <h2>
            Stories in <span>motion.</span>
          </h2>
        </div>

        {reelGroups.map(group => (
          <ReelSlider
            key={group.number}
            group={group}
          />
        ))}

        <div className="reels-bottom">
          <span>PARTHHCLICKS. / VISUAL STORYTELLING</span>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      
      {/* COLLABORATIONS */}
      <section className="collab-section" id="collaborations">
        <div className="section-label">
          <span>04 / OUR COLLABORATIONS</span>
          <span>BUILT ON CREATIVE PARTNERSHIPS</span>
        </div>

        <h2>
          Good stories are
          <br />
          <span>made together.</span>
        </h2>

        <p className="collab-description">
          Every collaboration is an opportunity to create
          something memorable. Meet the brands we've worked with.
        </p>

        <div className="collab-grid">
          <div className="collab-logo">
            <img src="/images/brands/gujarattourism.jpg" alt="Gujarat Tourism" />
            <p>Gujarat Tourism</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/ministryoftourism.jpg" alt="Ministry of Tourism" />
            <p>Ministry of Tourism</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/haldiram.jpg" alt="Haldiram's" />
            <p>Haldiram's</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/swiggy.jpg" alt="Swiggy" />
            <p>Swiggy</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/ministryofculture.jpg" alt="Ministry of Culture" />
            <p>Ministry of Culture</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/honest.jpg" alt="Honest" />
            <p>Honest</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/ira.jpg" alt="IRA Hotels" />
            <p>IRA Hotels</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/leelas.jpg" alt="The Leela" />
            <p>The Lilla's Hotel</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/oppo.jpg" alt="OPPO" />
            <p>OPPO</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/prideellite.jpg" alt="Pride Elite" />
            <p>Pride Elite</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/sou.jpg" alt="Statue of Unity" />
            <p>Statue of Unity</p>
          </div>

          <div className="collab-logo">
            <img src="/images/brands/fest.jpg" alt="Creators Fest" />
            <p>Creators Fest</p>
          </div>
        </div>
      </section>

            
            {/* WHAT WE OFFER */}
      <section className="services-section" id="services">
        <div className="section-label">
          <span>05 / WHAT WE OFFER</span>
          <span>CREATIVE SERVICES FOR EVERY STORY</span>
        </div>

        <h2>
          Ideas into
          <br />
          <span>visual experiences.</span>
        </h2>

        <p className="services-description">
          From mouth-watering food films to stunning property
          showcases, we create content that helps brands get noticed.
        </p>

        <div className="services-grid">

          <div className="service-card">
            <span>01</span>
            <h3>Food & Restaurant Promotion</h3>
            <p>
              Creative food photography, restaurant reels and
              visual content that makes every experience memorable.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

          <div className="service-card">
            <span>02</span>
            <h3>Real Estate Promotion</h3>
            <p>
              Property walkthroughs, project showcases and
              engaging videos that bring spaces to life.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

          <div className="service-card">
            <span>03</span>
            <h3>Hotel & Hospitality</h3>
            <p>
              Cinematic hotel films, destination experiences
              and content that showcases the stay.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

          <div className="service-card">
            <span>04</span>
            <h3>Brand Promotion</h3>
            <p>
              Brand collaborations, promotional reels and
              storytelling that connects businesses with people.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

          <div className="service-card">
            <span>05</span>
            <h3>Travel & Tourism</h3>
            <p>
              Destination films, travel stories and visual
              experiences that inspire people to explore.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

          <div className="service-card">
            <span>06</span>
            <h3>Custom Creative Projects</h3>
            <p>
              Have a unique idea? Let's create something
              original that brings your vision to life.
            </p>
            <a href="#contact">LET'S CREATE ↗</a>
          </div>

        </div>
      </section>

            {/* CREATIVE PROCESS */}
      <ProcessSection />

            {/* FAQ SECTION */}
      <section className="faq-section" id="faq">
        <div className="section-label">
          <span>06 / FREQUENTLY ASKED QUESTIONS</span>
          <span>GOOD TO KNOW BEFORE WE CREATE</span>
        </div>

        <h2>
          Got questions?
          <br />
          <span>We've got answers.</span>
        </h2>

        <div className="faq-list">

          <details className="faq-item">
            <summary>What services does ParthhClicks offer?</summary>
            <p>
              We create promotional reels, food photography,
              restaurant videos, real estate showcases, hotel
              promotions, brand collaborations and travel content.
            </p>
          </details>

          <details className="faq-item">
            <summary>How can I collaborate with ParthhClicks?</summary>
            <p>
              Simply fill out our contact form with your details
              and project requirements. You can also contact us
              directly through WhatsApp.
            </p>
          </details>

          <details className="faq-item">
            <summary>Do you work with businesses outside Dwarka?</summary>
            <p>
              Yes! Get in touch with your location and project
              details so we can discuss the possibilities.
            </p>
          </details>

          <details className="faq-item">
            <summary>How can I get pricing for a project?</summary>
            <p>
              Every project is different. Share your requirements
              with us and our team will discuss the suitable
              options and pricing.
            </p>
          </details>

          <details className="faq-item">
            <summary>How do I book a promotional shoot?</summary>
            <p>
              Send us an enquiry through our contact form or
              WhatsApp. We'll connect with you to discuss your
              shoot requirements.
            </p>
          </details>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-section" id="contact">
        <div className="section-label">
          <span>05 / GET IN TOUCH</span>
          <span>LET'S CREATE SOMETHING MEMORABLE</span>
        </div>

        <h2>
          Tell us about
          <br />
          your <span>project.</span>
        </h2>

        <p>
          Have a business, property, restaurant or brand to promote?
          Share your requirements with us.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="customer_name"
            placeholder="Your Full Name"
            value={formData.customer_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="customer_email"
            placeholder="Your Email Address"
            value={formData.customer_email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="Your City / Town"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Select a Service</option>
            <option value="Food">Food & Restaurant Promotion</option>
            <option value="Real Estate">Real Estate Promotion</option>
            <option value="Hotels">Hotel & Hospitality Promotion</option>
            <option value="Brand Promotion">Brand Promotion</option>
            <option value="Other">Other</option>
          </select>

          <textarea
            name="message"
            placeholder="Tell us about your project..."
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
          />


          <button
            type="submit"
            className="primary-button"
            disabled={sending}
          >
            {sending ? 'Sending...' : 'Send Enquiry on Email ↗'}
          </button>

          <p className="form-status">{formStatus}</p>

          <button
            type="button"
            className="primary-button"
            onClick={handleWhatsApp}
          >
            Send Enquiry on WhatsApp ↗
          </button>
        </form>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          PARTH<span>CLICKSS.</span>
        </a>

        <p>Visual stories. Real connections.</p>

        <span>
          © 2026 PARTHHCLICKS. ALL RIGHTS RESERVED.
        </span>
      </footer>

    </div>
  )
}

export default App
