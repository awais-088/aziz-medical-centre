"use client";
import IslamicQuote from "./IslamicQuote";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  MapPin,
  Clock3,
  ShieldCheck,
  Activity,
  HeartPulse,
  Stethoscope,
  ScanLine,
  Waves,
  Microscope,
  Eye,
  Bone,
  CalendarDays,
  MessageCircle,
} from "lucide-react";

import MedicalHeroScene from "./MedicalHeroScene";
import styles from "./HomePage.module.css";

const clinic = {
  name: "Aziz Medical and Diagnostic Centre",
  address: "Daras Road, 20 Hassan Park, Baghbanpura, Lahore, 54000, Pakistan",
  phone: "03334343088",
  landline: "04236812664",
};

const doctors = [
  {
    name: "Dr. Saeed Ahmad Saeed",
    role: "Ultrasound & Diagnostic Services",
    initials: "SS",
    featured: true,
  },
  {
    name: "Dr. Sheiza Saeed",
    role: "Skin Specialist",
    initials: "SH",
  },
  {
    name: "Dr. Kyarish Saeed",
    role: "Medical Team",
    initials: "KS",
  },
  {
    name: "Dr. Zeeshan Saeed",
    role: "Medical Team",
    initials: "ZS",
  },
];

const services = [
  {
    name: "Ultrasound",
    icon: ScanLine,
    description: "Ultrasound diagnostic services.",
  },
  {
    name: "Doppler",
    icon: Waves,
    description: "Doppler examination services.",
  },
  {
    name: "TVS",
    icon: Activity,
    description: "Transvaginal ultrasound service.",
  },
  {
    name: "ECG",
    icon: HeartPulse,
    description: "Electrocardiography service.",
  },
  {
    name: "Laboratory Tests",
    icon: Microscope,
    description: "Laboratory testing services.",
  },
  {
    name: "Digital X-Ray",
    icon: ScanLine,
    description: "Digital X-ray imaging.",
  },
  { name: "Physiotherapy", icon: Bone, description: "Physiotherapy services." },
  { name: "Eye Checkup", icon: Eye, description: "Eye examination service." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].name);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientMessage, setPatientMessage] = useState("");

  const mapQuery = encodeURIComponent(clinic.address);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  function handleAppointment(event) {
    event.preventDefault();

    const message = [
      "Assalam-o-Alaikum!",
      "",
      "I would like to request an appointment.",
      `Clinic: ${clinic.name}`,
      `Doctor: ${selectedDoctor}`,
      `Patient Name: ${patientName}`,
      `Phone Number: ${patientPhone}`,
      `Message: ${patientMessage || "No additional message."}`,
      "",
      "Please contact me regarding appointment availability.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${clinic.phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <a href="#home" className={styles.brand} onClick={closeMenu}>
            <span className={styles.brandMark}>
              <Activity size={23} />
            </span>
            <span className={styles.brandText}>
              <strong>AZIZ MEDICAL</strong>
              <small>AND DIAGNOSTIC CENTRE</small>
            </span>
          </a>

          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav
            className={`${styles.navLinks} ${menuOpen ? styles.navOpen : ""}`}
          >
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Doctors", "#doctors"],
              ["Services", "#services"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a
              href="#appointment"
              className={styles.navButton}
              onClick={closeMenu}
            >
              Book Appointment <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroGlow} />
        <div className={styles.heroGrid} />

        <div className={styles.heroContainer}>
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            <motion.div className={styles.heroEyebrow} variants={fadeUp}>
              <span className={styles.pulseDot} />
              YOUR HEALTH, OUR PRIORITY
            </motion.div>

            <motion.h1 variants={fadeUp}>
              Better care.
              <br />
              <span>Better health.</span>
              <br />
              Better tomorrow.
            </motion.h1>

            <motion.p variants={fadeUp}>
              Welcome to Aziz Medical and Diagnostic Centre. We bring healthcare
              and diagnostic services together for you and your family.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <a href="#appointment" className={styles.primaryButton}>
                Book an Appointment <ArrowRight size={18} />
              </a>
              <a href="#services" className={styles.secondaryButton}>
                Explore Services
              </a>
            </motion.div>

            <motion.div className={styles.heroTrust} variants={fadeUp}>
              <span>
                <ShieldCheck size={17} /> Patient-focused care
              </span>
              <span>
                <Activity size={17} /> Diagnostic services
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <MedicalHeroScene />

            <div className={`${styles.floatingCard} ${styles.cardTop}`}>
              <span className={styles.floatingIcon}>
                <HeartPulse />
              </span>
              <span>
                <strong>Healthcare</strong>
                <small>Focused on you</small>
              </span>
            </div>

            <div className={`${styles.floatingCard} ${styles.cardBottom}`}>
              <span className={styles.floatingIcon}>
                <ScanLine />
              </span>
              <span>
                <strong>Diagnostics</strong>
                <small>Imaging services</small>
              </span>
            </div>
          </motion.div>
        </div>

        <div className={styles.heroBottom}>
          <span>AZIZ MEDICAL AND DIAGNOSTIC CENTRE</span>
          <span>HEALTHCARE · DIAGNOSTICS · CARE</span>
        </div>
      </section>
      <IslamicQuote />
      <section className={styles.infoStrip}>
        <div className={styles.infoItem}>
          <span>
            <MapPin />
          </span>
          <div>
            <strong>Visit Our Centre</strong>
            <small>Baghbanpura, Lahore</small>
          </div>
        </div>
        <div className={styles.infoItem}>
          <span>
            <Phone />
          </span>
          <div>
            <strong>Call Our Centre</strong>
            <small>{clinic.phone}</small>
          </div>
        </div>
        <div className={styles.infoItem}>
          <span>
            <CalendarDays />
          </span>
          <div>
            <strong>Appointment Requests</strong>
            <small>Contact us to arrange your visit</small>
          </div>
        </div>
      </section>

      <section className={styles.aboutSection} id="about">
        <motion.div
          className={styles.aboutVisual}
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.aboutVisualInner}>
            <div className={styles.aboutIcon}>
              <Stethoscope size={64} />
            </div>
            <span>CARE THAT MATTERS</span>
            <strong>Your health is important to us.</strong>
            <div className={styles.aboutDecoration} />
          </div>
        </motion.div>

        <motion.div
          className={styles.aboutContent}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.sectionEyebrow}>ABOUT OUR CENTRE</span>
          <h2>
            Healthcare with
            <span> care and commitment.</span>
          </h2>
          <p>
            Aziz Medical and Diagnostic Centre brings together a medical team
            and diagnostic services in one convenient location. Our goal is to
            make it easier for patients and families to connect with the
            healthcare services they need.
          </p>
          <a href="#doctors" className={styles.textLink}>
            Meet our medical team <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      <section className={styles.doctorsSection} id="doctors">
        <div className={styles.sectionHeading}>
          <span className={styles.sectionEyebrow}>OUR MEDICAL TEAM</span>
          <h2>Meet the doctors</h2>
          <p>
            Get to know the doctors associated with Aziz Medical and Diagnostic
            Centre.
          </p>
        </div>

        <div className={styles.doctorGrid}>
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              className={styles.doctorCard}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <div className={styles.doctorAvatar}>
                <span>{doctor.initials}</span>
                <div className={styles.avatarOrbit} />
              </div>
              <div className={styles.doctorDetails}>
                <span className={styles.doctorLabel}>
                  {doctor.featured ? "DIAGNOSTIC SERVICES" : "MEDICAL TEAM"}
                </span>
                <h3>{doctor.name}</h3>
                <p>{doctor.role}</p>
                <button
                  type="button"
                  className={styles.doctorButton}
                  onClick={() => {
                    setSelectedDoctor(doctor.name);
                    document.getElementById("appointment")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  Request appointment <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.servicesSection} id="services">
        <div className={styles.sectionHeading}>
          <span className={styles.sectionEyebrow}>WHAT WE OFFER</span>
          <h2>Our medical services</h2>
          <p>
            Explore the diagnostic and healthcare services listed for our
            centre.
          </p>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                className={styles.serviceCard}
                key={service.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -6 }}
              >
                <span className={styles.serviceIcon}>
                  <Icon size={25} />
                </span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className={styles.serviceArrow}>
                  <ArrowUpRight size={18} />
                </span>
              </motion.article>
            );
          })}
        </div>
        <p className={styles.disclaimer}>
          Please contact the centre to confirm service availability and
          appointment requirements.
        </p>
      </section>

      <section className={styles.appointmentSection} id="appointment">
        <div className={styles.appointmentIntro}>
          <span className={styles.sectionEyebrow}>APPOINTMENT REQUEST</span>
          <h2>
            Your health journey
            <span> starts here.</span>
          </h2>
          <p>
            Send an appointment request to our centre. Our team can contact you
            to discuss availability.
          </p>
          <div className={styles.appointmentNote}>
            <ShieldCheck size={20} />
            <span>Your details are prepared for a WhatsApp request.</span>
          </div>
        </div>

        <form className={styles.appointmentForm} onSubmit={handleAppointment}>
          <h3>Request an appointment</h3>
          <p>Enter your contact details below.</p>

          <label htmlFor="doctor">Choose a doctor</label>
          <select
            id="doctor"
            value={selectedDoctor}
            onChange={(event) => setSelectedDoctor(event.target.value)}
          >
            {doctors.map((doctor) => (
              <option key={doctor.name} value={doctor.name}>
                {doctor.name}
              </option>
            ))}
          </select>

          <label htmlFor="patientName">Patient name</label>
          <input
            id="patientName"
            value={patientName}
            onChange={(event) => setPatientName(event.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />

          <label htmlFor="patientPhone">Phone number</label>
          <input
            id="patientPhone"
            type="tel"
            value={patientPhone}
            onChange={(event) => setPatientPhone(event.target.value)}
            placeholder="+92 3XX XXXXXXX"
            autoComplete="tel"
            required
          />

          <label htmlFor="patientMessage">Additional message (optional)</label>
          <textarea
            id="patientMessage"
            rows={3}
            value={patientMessage}
            onChange={(event) => setPatientMessage(event.target.value)}
            placeholder="How can we help you?"
          />

          <button type="submit" className={styles.submitButton}>
            Send request on WhatsApp <ArrowUpRight size={18} />
          </button>
          <small className={styles.formDisclaimer}>
            This sends a request only. It does not confirm an appointment.
          </small>
        </form>
      </section>

      <section className={styles.locationSection} id="contact">
        <div className={styles.locationHeading}>
          <span className={styles.sectionEyebrow}>FIND OUR CENTRE</span>
          <h2>We are here to help.</h2>
          <p>{clinic.address}</p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            Get directions <ArrowUpRight size={18} />
          </a>
        </div>

        <div className={styles.mapFrame}>
          <iframe
            title="Aziz Medical and Diagnostic Centre location map"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <a href="#home" className={styles.brand}>
            <span className={styles.brandMark}>
              <Activity size={23} />
            </span>
            <span className={styles.brandText}>
              <strong>AZIZ MEDICAL</strong>
              <small>AND DIAGNOSTIC CENTRE</small>
            </span>
          </a>
          <p>Healthcare and diagnostic services for your family.</p>
          <a className={styles.footerCall} href={`tel:${clinic.phone}`}>
            <Phone size={17} /> {clinic.phone}
          </a>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Aziz Medical and Diagnostic Centre.</span>
          <span>Designed with care.</span>
        </div>
      </footer>

      <a
        href={`https://wa.me/${clinic.phone}`}
        target="_blank"
        rel="noreferrer"
        className={styles.whatsappFloat}
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </main>
  );
}
