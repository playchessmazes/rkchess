import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy, Calendar, MapPin, Award, CheckCircle2,
  Clock, CreditCard, Utensils, AlertCircle, ShieldCheck, Medal
} from "lucide-react";
import RegistrationForm from "@/components/RegistrationForm";
import { getTournamentActiveSetting } from "@/utils/settings";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "3rd Open Chess Tournament - 2027 | RK Chess Academy",
  description:
    "Official registration portal for the 3rd Open Chess Tournament - 2027 organized by RK Chess Academy, Anantapuramu on 24-01-2027 at Afflatus Global School. Total cash prize ₹42,000/-, 64 Trophies & 50 Medals!",
  openGraph: {
    title: "3rd Open Chess Tournament - 2027 | RK Chess Academy",
    description:
      "Register online for the 3rd Open Chess Tournament - 2027 at Afflatus Global School, Anantapuramu. Cash prize pool ₹42,000/- + 64 Trophies, 50 Medals & free lunch for all participants.",
    images: ["/tmt-2027-poster.jpg"],
  },
};

const OPEN_CATEGORY_PRIZES = [
  { rank: "1st Prize", amount: "₹6,000 + Trophy" },
  { rank: "2nd Prize", amount: "₹3,500 + Trophy" },
  { rank: "3rd Prize", amount: "₹2,500 + Trophy" },
  { rank: "4th Prize", amount: "₹1,800 + Trophy" },
  { rank: "5th Prize", amount: "₹1,500 + Trophy" },
  { rank: "6th Prize", amount: "₹1,300 + Trophy" },
  { rank: "7th Prize", amount: "₹1,100 + Trophy" },
  { rank: "8th Prize", amount: "₹900 + Trophy" },
  { rank: "9th Prize", amount: "₹750 + Trophy" },
  { rank: "10th Prize", amount: "₹650 + Trophy" },
];

const AGE_CATEGORY_PRIZES = [
  { place: "1st Prize", prize: "₹900 + Trophy" },
  { place: "2nd Prize", prize: "₹600 + Trophy" },
  { place: "3rd Prize", prize: "₹500 + Trophy" },
  { place: "4th & 5th Place", prize: "Trophy" },
  { place: "6th to 10th Place", prize: "Medal" },
];

export default async function TournamentPage() {
  const isTournamentActive = await getTournamentActiveSetting();

  if (isTournamentActive !== true) {
    return (
      <div className={styles.page}>
        {/* Header Nav */}
        <header className={styles.header}>
          <div className="container">
            <div className={styles.navContent}>
              <Link href="/" className={styles.logoWrapper}>
                <Image
                  src="/logo.jpeg"
                  alt="RK Chess Academy Logo"
                  width={50}
                  height={50}
                  className={styles.logoImage}
                  priority
                  unoptimized
                />
                <span className={styles.logoText}>RK CHESS ACADEMY</span>
              </Link>

              <nav className={styles.navLinks}>
                <Link href="/">Home</Link>
                <Link href="/#about">About</Link>
                <Link href="/#gallery">Gallery</Link>
                <Link href="/#contact">Contact</Link>
              </nav>
            </div>
          </div>
        </header>

        <div className="container">
          <div className={styles.closedContainer}>
            <div className={styles.closedIcon}>
              <Trophy size={44} />
            </div>
            <span style={{
              display: "inline-block",
              background: "rgba(225, 29, 72, 0.1)",
              color: "var(--brand-red)",
              fontWeight: 800,
              fontSize: "0.85rem",
              padding: "0.4rem 1.2rem",
              borderRadius: "9999px",
              marginBottom: "1rem",
              letterSpacing: "1px"
            }}>
              🚀 UPCOMING EVENT
            </span>
            <h1 className={styles.closedTitle}>Next Tournament Coming Soon!</h1>
            <p className={styles.closedDesc}>
              RK Chess Academy is preparing for our next Grand Open Chess Tournament. Dates, prize announcements, and online registration will open soon!
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="https://wa.me/919700793197"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.homeBtn}
                style={{ background: "#15803d" }}
              >
                WhatsApp for Queries
              </a>
              <Link href="/" className={styles.homeBtn}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>

      {/* Header Nav */}
      <header className={styles.header}>
        <div className="container">
          <div className={styles.navContent}>
            <Link href="/" className={styles.logoWrapper}>
              <Image
                src="/logo.jpeg"
                alt="RK Chess Academy Logo"
                width={50}
                height={50}
                className={styles.logoImage}
                priority
                unoptimized
              />
              <span className={styles.logoText}>RK CHESS ACADEMY</span>
            </Link>

            <nav className={styles.navLinks}>
              <Link href="/">Home</Link>
              <Link href="/#about">About</Link>
              <Link href="/#gallery">Gallery</Link>
              <Link href="/#contact">Contact</Link>
              <Link href="/tournament" className={styles.navActive}>Tournament</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>Anantapuramu Official Chess Event</div>
            <h1 className={styles.heroTitle}>
              3rd OPEN CHESS <span className={styles.highlightGold}>TOURNAMENT - 2027</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Organized by <strong>RK Chess Academy, Anantapuramu</strong>. Total cash prize pool of{" "}
              <strong>₹42,000/-</strong>, <strong>64 Trophies</strong> &amp; <strong>50 Medals</strong>!
            </p>
            <div className={styles.heroMeta}>
              <div className={styles.metaPill}>
                <Calendar size={18} /> 24-01-2027 (SUNDAY)
              </div>
              <div className={styles.metaPill}>
                <MapPin size={18} /> AFFLATUS GLOBAL SCHOOL, ANANTAPURAMU
              </div>
              <div className={styles.metaPill}>
                <CreditCard size={18} /> ENTRY FEE: ₹500/-
              </div>
            </div>

            <div className={styles.heroActions}>
              <a href="#register-form" className={styles.heroRegisterBtn}>
                ✍️ REGISTER PLAYER NOW (₹500/-)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Stats Bar */}
      <div className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}><Trophy /></div>
              <div className={styles.statValue}>₹42,000/-</div>
              <div className={styles.statLabel}>Total Cash Prizes</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}><Award /></div>
              <div className={styles.statValue}>64 Trophies &amp; 50 Medals</div>
              <div className={styles.statLabel}>Open, Age Categories &amp; 6th–10th</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}><Utensils /></div>
              <div className={styles.statValue}>Free Lunch</div>
              <div className={styles.statLabel}>Provided For All Participants</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}><CheckCircle2 /></div>
              <div className={styles.statValue}>Certificates</div>
              <div className={styles.statLabel}>For All Participants</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Flyer Info & Registration Form */}
      <main className={`container ${styles.mainContainer}`}>
        <div className={styles.contentGrid}>

          {/* Left Column: Tournament Details */}
          <div className={styles.detailsCol}>

            {/* GRAND CASH PRIZE HIGHLIGHT BANNER */}
            <div className={styles.prizeBanner}>
              <div className={styles.prizeBannerBadge}>✨ OFFICIAL 2027 PRIZE POOL ✨</div>
              <h2 className={styles.prizeBannerTitle}>
                GRAND TOTAL CASH PRIZE: <span className={styles.prizeGoldText}>₹42,000/-</span>
              </h2>
              <p className={styles.prizeBannerSub}>
                🏆 <strong>64 TROPHIES</strong> &bull; 🥇 <strong>50 MEDALS (6th–10th)</strong> &bull; 📜 CERTIFICATES &bull; 🍱 LUNCH FOR ALL
              </p>

              <div className={styles.topPrizesRow}>
                <div className={styles.topPrizeBox}>
                  <span className={styles.topPrizeRank}>🥇 Open Category</span>
                  <span className={styles.topPrizeAmount}>₹20,000/-</span>
                  <span className={styles.topPrizeSub}>1st Prize: ₹6,000 + Trophy</span>
                </div>
                <div className={styles.topPrizeBox}>
                  <span className={styles.topPrizeRank}>🥈 Age Categories</span>
                  <span className={styles.topPrizeAmount}>₹20,000/-</span>
                  <span className={styles.topPrizeSub}>Boys &amp; Girls Separate</span>
                </div>
                <div className={styles.topPrizeBox}>
                  <span className={styles.topPrizeRank}>🏅 Special Award</span>
                  <span className={styles.topPrizeAmount}>₹2,000/-</span>
                  <span className={styles.topPrizeSub}>AGS &amp; RK Academy</span>
                </div>
              </div>
            </div>

            {/* Official Tournament Poster */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <Trophy size={22} className={styles.cardTitleIcon} />
                Official Tournament Brochure
              </h3>
              <div className={styles.posterWrapper}>
                <Image
                  src="/tmt-2027-poster.jpg"
                  alt="RK Chess Academy 3rd Open Chess Tournament 2027 Official Poster"
                  width={900}
                  height={1280}
                  className={styles.posterImg}
                  unoptimized
                />
              </div>
            </div>

            {/* Age Categories */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <Trophy size={22} className={styles.cardTitleIcon} />
                Age Categories (Boys &amp; Girls Separate)
              </h3>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.25rem" }}>
                Players compete in separate Boys &amp; Girls categories based on the 2027 FIDE birth-year calendar:
              </p>
              <div className={styles.categoryGrid}>
                <div className={styles.categoryPill}>Under 7</div>
                <div className={styles.categoryPill}>Under 9</div>
                <div className={styles.categoryPill}>Under 11</div>
                <div className={styles.categoryPill}>Under 13</div>
                <div className={styles.categoryPill}>Under 15</div>
                <div className={`${styles.categoryPill} ${styles.categoryOpen}`}>Open Category</div>
              </div>
            </div>

            {/* Open Category Cash Prizes */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <Award size={22} className={styles.cardTitleIcon} />
                Open Category Cash Prizes (Total ₹20,000/-)
              </h3>
              <div className={styles.tableWrapper}>
                <table className={styles.prizeTable}>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Prize Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OPEN_CATEGORY_PRIZES.map((row) => (
                      <tr key={row.rank}>
                        <td>{row.rank}</td>
                        <td>{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category Prizes */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <Medal size={22} className={styles.cardTitleIcon} />
                Age Category Prize List (Total ₹20,000/-)
              </h3>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.75rem", fontSize: "0.92rem" }}>
                Applicable separately for <strong>Boys &amp; Girls</strong> in <strong>U7, U9, U11, U13, and U15</strong>:
              </p>
              <div className={styles.tableWrapper}>
                <table className={styles.prizeTable}>
                  <thead>
                    <tr>
                      <th>Position</th>
                      <th>Prize (Each Category)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AGE_CATEGORY_PRIZES.map((row) => (
                      <tr key={row.place}>
                        <td>{row.place}</td>
                        <td>{row.prize}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Special Awards */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <Award size={22} className={styles.cardTitleIcon} />
                Special Awards (Total Cash Prize: ₹2,000/-)
              </h3>
              <div className={styles.specialTrophiesList}>
                <div className={styles.specialItem}>
                  <span>AGS School Winner (Afflatus Global School)</span>
                  <span className={styles.specialPrice}>Cash Prize + Trophy</span>
                </div>
                <div className={styles.specialItem}>
                  <span>RK Chess Academy Winner</span>
                  <span className={styles.specialPrice}>Cash Prize + Trophy</span>
                </div>
              </div>
            </div>

            {/* Important Rules */}
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <ShieldCheck size={22} className={styles.cardTitleIcon} />
                Important Tournament Information
              </h3>
              <div className={styles.rulesList}>
                <div className={styles.ruleItem}>
                  <Calendar size={18} />
                  <span><strong>Tournament Date:</strong> 24-01-2027 (Sunday).</span>
                </div>
                <div className={styles.ruleItem}>
                  <MapPin size={18} />
                  <span><strong>Venue:</strong> Afflatus Global School, Anantapuramu.</span>
                </div>
                <div className={styles.ruleItem}>
                  <CheckCircle2 size={18} />
                  <span><strong>Equipment:</strong> All players must bring their own Chess Boards / Sets.</span>
                </div>
                <div className={styles.ruleItem}>
                  <Clock size={18} />
                  <span><strong>Schedule:</strong> Reporting Time is 9:00 AM. First Round starts at 10:00 AM.</span>
                </div>
                <div className={styles.ruleItem}>
                  <AlertCircle size={18} />
                  <span><strong>Registration &amp; Queries:</strong> Online registration mandatory. WhatsApp / PhonePe: <strong>9700793197</strong>.</span>
                </div>
                <div className={styles.ruleItem}>
                  <ShieldCheck size={18} />
                  <span><strong>Fair Play:</strong> Fair play will be strictly enforced. Decisions of the Chief Arbiter are final.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Player Registration Form */}
          <div id="register-form" className={styles.registerCol}>
            <div className={styles.registerCard}>
              <div className={styles.registerCardHeader}>
                <span className={styles.registerHeaderBadge}>Online Entry &bull; ₹500/-</span>
                <h3 className={styles.registerHeaderTitle}>Player Registration Form</h3>
                <p className={styles.registerHeaderSub}>
                  3rd Open Chess Tournament - 2027 &bull; 24-01-2027 &bull; Afflatus Global School
                </p>
              </div>
              <div className={styles.registerCardBody}>
                <RegistrationForm />
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer style={{ background: "#090e17", color: "white", padding: "2.5rem 0", textAlign: "center", borderTop: "4px solid var(--brand-red)" }}>
        <div className="container">
          <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
            &copy; {new Date().getFullYear()} RK Chess Academy, Anantapuramu. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
