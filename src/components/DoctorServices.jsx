"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  ScanLine,
  HeartPulse,
  Activity,
  Waves,
  Microscope,
  Bone,
  Eye,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import styles from "./DoctorServices.module.css";

const doctors = [
  {
    name: "Dr. Saeed Ahmad Saeed",
    role: "Ultrasound Specialist",
    roleUrdu: "الٹراساؤنڈ اسپیشلسٹ",
    qualifications: "MBBS, FTIDU (Tokyo), FRSS (Singapore)",
    qualificationsUrdu:
      "ایم بی بی ایس، ایف ٹی آئی ڈی یو (ٹوکیو)، ایف آر ایس ایس (سنگاپور)",
    initials: "SS",
    description:
      "Ultrasound and diagnostic specialist providing medical imaging services.",
    descriptionUrdu: "الٹراساؤنڈ اور تشخیصی امیجنگ کے ماہر۔",
    confirmed: true,
  },
  {
    name: "Dr. Sheiza Ahmad",
    role: "Skin Specialist",
    roleUrdu: "ماہرِ امراضِ جلد",
    qualifications: "MBBS, RMP, KSMC (Punjab), C-DERMA",
    qualificationsUrdu:
      "ایم بی بی ایس، آر ایم پی، کے ایس ایم سی (پنجاب)، سی ڈرما",
    initials: "SA",
    description:
      "Skin specialist providing consultation and care for skin-related conditions.",
    descriptionUrdu: "جلد کے امراض اور جلد کی نگہداشت کی ماہر۔",
    confirmed: true,
  },
  {
    name: "Dr. Kyarish Saeed",
    role: "Consultant Gynaecologist",
    roleUrdu: "کنسلٹنٹ گائناکالوجسٹ",
    qualifications: "BSc, MBBS, MCPS, MPH, RMP",
    qualificationsUrdu:
      "بی ایس سی، ایم بی بی ایس، ایم سی پی ایس، ایم پی ایچ، آر ایم پی",
    additionalSpecialty: "Cosmetic Gynaecology & Ultrasound Specialist",
    additionalSpecialtyUrdu: "کاسمیٹک گائناکالوجی اور الٹراساؤنڈ اسپیشلسٹ",
    initials: "KS",
    description:
      "Consultant gynaecologist with additional specialties in cosmetic gynaecology and ultrasound.",
    descriptionUrdu:
      "کنسلٹنٹ گائناکالوجسٹ، کاسمیٹک گائناکالوجی اور الٹراساؤنڈ کی ماہر۔",
    confirmed: true,
  },
  {
    name: "Dr. Zeeshan Saeed",
    role: "Radiologist & Ultrasound Specialist",
    roleUrdu: "ماہرِ ریڈیالوجی و الٹراساؤنڈ اسپیشلسٹ",
    qualifications: "MBBS, MCPS (Radiology), DMRD",
    qualificationsUrdu:
      "ایم بی بی ایس، ایم سی پی ایس (ریڈیالوجی)، ڈی ایم آر ڈی",
    initials: "ZS",
    description:
      "Radiologist and ultrasound specialist providing diagnostic imaging services.",
    descriptionUrdu:
      "ریڈیالوجی اور الٹراساؤنڈ کے ماہر، تشخیصی امیجنگ کی خدمات فراہم کرتے ہیں۔",
    confirmed: true,
  },
];

const services = [
  {
    name: "Ultrasound",
    urdu: "الٹراساؤنڈ",
    icon: ScanLine,
    description: "Ultrasound imaging services for diagnostic examination.",
    descriptionUrdu: "تشخیصی معائنے کے لیے الٹراساؤنڈ کی سہولت۔",
  },
  {
    name: "Colour Doppler",
    urdu: "کلر ڈوپلر",
    icon: Activity,
    description: "Doppler ultrasound examination to assess blood flow.",
    descriptionUrdu: "خون کے بہاؤ کا جائزہ لینے کے لیے ڈوپلر الٹراساؤنڈ۔",
  },
  {
    name: "Power Doppler",
    urdu: "پاور ڈوپلر",
    icon: Waves,
    description: "A Doppler imaging service available at the centre.",
    descriptionUrdu: "مرکز میں دستیاب ڈوپلر امیجنگ کی سہولت۔",
  },
  {
    name: "TVS",
    urdu: "ٹی وی ایس",
    icon: HeartPulse,
    description:
      "Transvaginal ultrasound examination. Ask the clinic about availability.",
    descriptionUrdu:
      "ٹرانس ویجائنل الٹراساؤنڈ کا معائنہ۔ دستیابی کے لیے کلینک سے رابطہ کریں۔",
  },
  {
    name: "ECG",
    urdu: "ای سی جی",
    icon: Activity,
    description:
      "Electrocardiography service for recording the heart's electrical activity.",
    descriptionUrdu: "دل کی برقی سرگرمی ریکارڈ کرنے کے لیے ای سی جی کی سہولت۔",
  },
  {
    name: "Laboratory Tests",
    urdu: "لیبارٹری کے ٹیسٹ",
    icon: Microscope,
    description:
      "Laboratory testing services. Contact the centre for available tests.",
    descriptionUrdu:
      "لیبارٹری ٹیسٹ کی سہولت۔ دستیاب ٹیسٹوں کی تفصیل کے لیے رابطہ کریں۔",
  },
  {
    name: "Digital X-Ray",
    urdu: "ڈیجیٹل ایکسرے",
    icon: ScanLine,
    description:
      "Digital X-ray imaging service. Confirm availability before visiting.",
    descriptionUrdu:
      "ڈیجیٹل ایکسرے کی سہولت۔ آنے سے پہلے دستیابی کی تصدیق کریں۔",
  },
  {
    name: "Physiotherapy",
    urdu: "فزیوتھراپی",
    icon: Bone,
    description:
      "Physiotherapy services. Contact the clinic for timings and details.",
    descriptionUrdu:
      "فزیوتھراپی کی سہولت۔ اوقات اور تفصیلات کے لیے کلینک سے رابطہ کریں۔",
  },
  {
    name: "Eye Check-up",
    urdu: "آنکھوں کا معائنہ",
    icon: Eye,
    description:
      "Eye examination service. Ask the clinic about appointment availability.",
    descriptionUrdu:
      "آنکھوں کے معائنے کی سہولت۔ وقت لینے کے لیے کلینک سے رابطہ کریں۔",
  },
];

export default function DoctorServices({ onSelectDoctor }) {
  return (
    <>
      <section className={styles.doctorsSection} id="doctors">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            OUR MEDICAL TEAM · ہمارا طبی عملہ
          </span>
          <h2>Meet Our Doctors</h2>
          <p>ہمارے ڈاکٹروں سے واقف ہوں اور اپنی ضرورت کے مطابق رابطہ کریں۔</p>
        </div>

        <div className={styles.doctorGrid}>
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              className={styles.doctorCard}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -7 }}
            >
              <div className={styles.doctorPhoto}>
                <div className={styles.photoPlaceholder}>
                  <UserRound size={54} strokeWidth={1.2} />
                  <span>{doctor.initials}</span>
                </div>
                <span className={styles.photoCaption}>DOCTOR PROFILE</span>
              </div>

              <div className={styles.doctorInfo}>
                <span className={styles.doctorLabel}>AZIZ MEDICAL CENTRE</span>
                <h3>{doctor.name}</h3>
                <p className={styles.doctorRole}>{doctor.role}</p>
                <p className={styles.urduRole} lang="ur" dir="rtl">
                  {doctor.roleUrdu}
                </p>
                <div className={styles.qualificationBox}>
                  <span>QUALIFICATIONS</span>
                  <p>{doctor.qualifications}</p>
                  <p className={styles.qualificationUrdu} lang="ur" dir="rtl">
                    {doctor.qualificationsUrdu}
                  </p>
                </div>

                {doctor.additionalSpecialty && (
                  <div className={styles.additionalSpecialty}>
                    <strong>{doctor.additionalSpecialty}</strong>
                    <p lang="ur" dir="rtl">
                      {doctor.additionalSpecialtyUrdu}
                    </p>
                  </div>
                )}
                <p className={styles.doctorDescription}>{doctor.description}</p>
                <p className={styles.urduDescription} lang="ur" dir="rtl">
                  {doctor.descriptionUrdu}
                </p>

                {!doctor.confirmed && (
                  <small className={styles.pendingNote}>
                    Specialty details to be confirmed
                  </small>
                )}

                <button
                  type="button"
                  className={styles.doctorButton}
                  onClick={() => onSelectDoctor?.(doctor.name)}
                >
                  Request Appointment
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.servicesSection} id="services">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            OUR SERVICES · ہماری طبی سہولیات
          </span>
          <h2>Medical & Diagnostic Services</h2>
          <p lang="ur" dir="rtl">
            ہماری طبی اور تشخیصی سہولیات کی تفصیل ملاحظہ کریں۔
          </p>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.name}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.045 }}
                whileHover={{ y: -5 }}
              >
                <span className={styles.serviceIcon}>
                  <Icon size={25} />
                </span>

                <h3>{service.name}</h3>
                <h4 lang="ur" dir="rtl">
                  {service.urdu}
                </h4>
                <p>{service.description}</p>
                <p className={styles.serviceUrdu} lang="ur" dir="rtl">
                  {service.descriptionUrdu}
                </p>
              </motion.article>
            );
          })}
        </div>

        <p className={styles.serviceDisclaimer}>
          Please contact the clinic to confirm service availability and timings.
          <span lang="ur" dir="rtl">
            {" "}
            سہولت اور اوقات کی تصدیق کے لیے کلینک سے رابطہ کریں۔
          </span>
        </p>
      </section>
    </>
  );
}
