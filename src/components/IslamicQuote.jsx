import { Sparkles } from "lucide-react";
import styles from "./IslamicQuote.module.css";

export default function IslamicQuote() {
  return (
    <section className={styles.quoteSection} aria-label="Quranic verse">
      <div className={styles.quotePattern} />

      <div className={styles.quoteContent}>
        <span className={styles.eyebrow}>
          <Sparkles size={15} />A MESSAGE OF FAITH AND HOPE
        </span>

        <div className={styles.ornament}>۞</div>

        <h2 lang="ar" dir="rtl" className={styles.arabic}>
          وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ
        </h2>

        <div className={styles.divider}>
          <span />
          <span className={styles.dividerDiamond}>✦</span>
          <span />
        </div>

        <p lang="ur" dir="rtl" className={styles.urdu}>
          اور جب میں بیمار ہوتا ہوں تو وہی مجھے شفا دیتا ہے۔
        </p>

        <span className={styles.reference}>SURAH ASH-SHUARA · VERSE 80</span>
      </div>
    </section>
  );
}
