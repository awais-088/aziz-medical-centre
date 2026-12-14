import { Clock3, Sun, Moon, CalendarDays } from "lucide-react";
import styles from "./ClinicHours.module.css";

const schedules = [
  {
    title: "Regular Days",
    titleUrdu: "عام دن",
    sessions: [
      {
        label: "Morning",
        labelUrdu: "صبح",
        time: "9:00 AM – 2:00 PM",
        icon: Sun,
      },
      {
        label: "Evening",
        labelUrdu: "شام",
        time: "6:00 PM – 10:00 PM",
        icon: Moon,
      },
    ],
  },
  {
    title: "Sunday",
    titleUrdu: "اتوار",
    sessions: [
      {
        label: "Morning",
        labelUrdu: "صبح",
        time: "10:00 AM – 2:00 PM",
        icon: Sun,
      },
      {
        label: "Evening",
        labelUrdu: "شام",
        time: "7:00 PM – 10:30 PM",
        icon: Moon,
      },
    ],
  },
];

export default function ClinicHours() {
  return (
    <section className={styles.section} id="clinic-hours">
      <div className={styles.heading}>
        <span className={styles.eyebrow}>
          <Clock3 size={15} />
          CLINIC SCHEDULE · اوقاتِ کار
        </span>
        <h2>Plan Your Visit</h2>
        <p lang="ur" dir="rtl">
          کلینک آنے سے پہلے ہمارے اوقاتِ کار ملاحظہ کریں۔
        </p>
      </div>

      <div className={styles.grid}>
        {schedules.map((schedule) => (
          <article className={styles.card} key={schedule.title}>
            <div className={styles.cardHeading}>
              <span className={styles.calendarIcon}>
                <CalendarDays size={21} />
              </span>
              <div>
                <h3>{schedule.title}</h3>
                <p lang="ur" dir="rtl">
                  {schedule.titleUrdu}
                </p>
              </div>
            </div>

            {schedule.sessions.map((session) => {
              const Icon = session.icon;

              return (
                <div className={styles.session} key={session.label}>
                  <span className={styles.sessionIcon}>
                    <Icon size={19} />
                  </span>
                  <div className={styles.sessionInfo}>
                    <span>
                      {session.label} · {session.labelUrdu}
                    </span>
                    <strong>{session.time}</strong>
                  </div>
                </div>
              );
            })}
          </article>
        ))}
      </div>

      <p className={styles.note}>
        Please contact the clinic to confirm availability before your visit.
        <span lang="ur" dir="rtl">
          آنے سے پہلے دستیابی کی تصدیق کے لیے کلینک سے رابطہ کریں۔
        </span>
      </p>
    </section>
  );
}
