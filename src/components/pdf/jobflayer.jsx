import React, { useMemo } from "react";
import {
  CheckCircle2,
  Phone,
  Globe,
  CalendarDays,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  GraduationCap,
  Award,
  Zap,
  ArrowRight,
  Mail,
  Target,
  Star,
  Layers,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import QRCode from "react-qr-code";

/**
 * ==========================================
 * MAGANGHUB PREMIUM JOB FLYER - ULTRA MODERN
 * ==========================================
 *
 * A highly detailed, print-ready A4 flyer component.
 * Designed to fit strictly within 794px x 1123px (96 DPI A4).
 *
 * FEATURES:
 * - Geometric "Tech-Forward" Aesthetic
 * - Dynamic Content Scaling
 * - Strict Footer Placement
 * - Modular Sub-components for maintainability
 * - Brand-aligned Colors (Orange/Navy/White)
 */

// --- 1. GLOBAL CONFIGURATION ---

const BRAND = {
  // Primary Palette
  PRIMARY: "#ff6b00", // MagangHub Signature Orange
  PRIMARY_DARK: "#c2410c", // Darker Orange for gradients/borders
  PRIMARY_LIGHT: "#fff7ed", // Background Tint

  // Secondary Palette (Professional)
  NAVY: "#0f172a", // Main Text / Headings
  NAVY_LIGHT: "#1e293b", // Lighter Navy
  SLATE: "#64748b", // Body Text
  SLATE_LIGHT: "#94a3b8", // Muted Text

  // Accents
  WHITE: "#ffffff",
  GRAY_BG: "#f8fafc",
  BORDER: "#e2e8f0",
  SUCCESS: "#10b981", // Green for success/benefits
  ACCENT_YELLOW: "#f59e0b", // Gold/Stars
};

const DIMENSIONS = {
  WIDTH: "794px",
  HEIGHT: "1123px",
  PADDING_X: "50px",
  PADDING_Y: "50px",
};

// --- 2. UTILITY HELPER FUNCTIONS ---

const formatDate = (dateString) => {
  if (!dateString) return "Immediate Start";
  try {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  } catch (e) {
    return dateString;
  }
};

const formatCurrency = (amount) => {
  if (!amount) return "Competitive";
  if (isNaN(amount) || amount === "Hidden") return "Best Offer";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumSignificantDigits: 3,
  }).format(amount);
};

const getTimeAgoRaw = (dateString, getTimeAgoFn) => {
  if (!dateString) return "Recently";
  return getTimeAgoFn(dateString);
};

// --- 3. DECORATIVE SUB-COMPONENTS ---

/**
 * Geometric background pattern to give an "Interactive" feel
 */
const TechBackground = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 0,
      overflow: "hidden",
      pointerEvents: "none",
    }}
  >
    {/* Dynamic Grid Background */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `radial-gradient(${BRAND.BORDER} 1px, transparent 1px)`,
        backgroundSize: "30px 30px",
        opacity: 0.4,
      }}
    ></div>

    {/* Top Right Orange Sphere */}
    <div
      style={{
        position: "absolute",
        top: "-150px",
        right: "-100px",
        width: "600px",
        height: "600px",
        background: `radial-gradient(circle, ${BRAND.PRIMARY}10 0%, transparent 70%)`,
        borderRadius: "50%",
      }}
    ></div>

    {/* Bottom Left Slate Sphere */}
    <div
      style={{
        position: "absolute",
        bottom: "-100px",
        left: "-200px",
        width: "500px",
        height: "500px",
        background: `radial-gradient(circle, ${BRAND.NAVY}06 0%, transparent 70%)`,
        borderRadius: "50%",
      }}
    ></div>

    {/* Abstract Line Decoration - Top Left */}
    <svg
      style={{ position: "absolute", top: "40px", left: "0", opacity: 0.1 }}
      width="200"
      height="400"
    >
      <path
        d="M0 0 L100 100 L0 200"
        fill="none"
        stroke={BRAND.PRIMARY}
        strokeWidth="2"
      />
      <path
        d="M-20 20 L80 120 L-20 220"
        fill="none"
        stroke={BRAND.PRIMARY}
        strokeWidth="2"
      />
    </svg>

    {/* Abstract Line Decoration - Bottom Right */}
    <div
      style={{
        position: "absolute",
        bottom: "15%",
        right: "0",
        width: "100px",
        height: "8px",
        background: BRAND.PRIMARY,
        opacity: 0.1,
        borderRadius: "4px 0 0 4px",
      }}
    ></div>
  </div>
);

/**
 * Section Heading with stylized indicator
 */
const SectionHeader = ({ icon: Icon, title, subtitle }) => (
  <div style={{ marginBottom: "20px" }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "6px",
      }}
    >
      <div
        style={{
          backgroundColor: BRAND.PRIMARY_LIGHT,
          padding: "6px",
          borderRadius: "8px",
          color: BRAND.PRIMARY,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {Icon && <Icon size={18} strokeWidth={2.5} />}
      </div>
      <h3
        style={{
          fontSize: "16px",
          fontWeight: "800",
          color: BRAND.NAVY,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          margin: 0,
        }}
      >
        {title}
      </h3>
    </div>
    {subtitle && (
      <div
        style={{
          height: "2px",
          width: "100%",
          background: `linear-gradient(90deg, ${BRAND.BORDER} 0%, transparent 100%)`,
          marginTop: "4px",
        }}
      >
        <div
          style={{
            height: "100%",
            width: "40px",
            backgroundColor: BRAND.PRIMARY,
          }}
        ></div>
      </div>
    )}
  </div>
);

/**
 * A stylized card for grid items
 */
const InfoCard = ({ icon: Icon, label, value, highlight = false }) => (
  <div
    style={{
      backgroundColor: highlight ? BRAND.PRIMARY : BRAND.WHITE,
      padding: "16px",
      borderRadius: "12px",
      border: highlight ? "none" : `1px solid ${BRAND.BORDER}`,
      boxShadow: highlight
        ? "0 10px 20px -5px rgba(255, 107, 0, 0.4)"
        : "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "8px",
      }}
    >
      <div
        style={{
          color: highlight ? BRAND.WHITE : BRAND.PRIMARY,
          opacity: highlight ? 0.9 : 1,
        }}
      >
        {Icon && <Icon size={20} />}
      </div>
      {highlight && (
        <Sparkles size={14} color="white" style={{ opacity: 0.6 }} />
      )}
    </div>
    <div>
      <p
        style={{
          fontSize: "10px",
          fontWeight: "700",
          color: highlight ? "rgba(255,255,255,0.8)" : BRAND.SLATE_LIGHT,
          textTransform: "uppercase",
          marginBottom: "2px",
          letterSpacing: "0.5px",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: "14px",
          fontWeight: "700",
          color: highlight ? BRAND.WHITE : BRAND.NAVY,
          lineHeight: "1.2",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {value}
      </p>
    </div>
  </div>
);

/**
 * Responsibility List Item
 */
const ResponsibilityItem = ({ text }) => (
  <li
    style={{
      display: "flex",
      alignItems: "flex-start",
      marginBottom: "10px",
      fontSize: "13px",
      color: BRAND.SLATE,
      lineHeight: "1.6",
      position: "relative",
      paddingLeft: "2px",
    }}
  >
    <div
      style={{
        width: "6px",
        minWidth: "6px",
        height: "6px",
        borderRadius: "50%",
        backgroundColor: BRAND.PRIMARY,
        marginTop: "7px",
        marginRight: "12px",
        boxShadow: `0 0 0 2px ${BRAND.PRIMARY_LIGHT}`,
      }}
    ></div>
    <span>{text}</span>
  </li>
);

/**
 * Benefit Tag
 */
const BenefitTag = ({ text }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      backgroundColor: BRAND.WHITE,
      border: `1px solid ${BRAND.BORDER}`,
      padding: "8px 12px",
      borderRadius: "8px",
      marginBottom: "8px",
    }}
  >
    <div
      style={{
        backgroundColor: "#ecfdf5",
        borderRadius: "50%",
        padding: "2px",
        marginRight: "10px",
        display: "flex",
      }}
    >
      <CheckCircle2 size={12} color={BRAND.SUCCESS} />
    </div>
    <span style={{ fontSize: "12px", fontWeight: "600", color: BRAND.NAVY }}>
      {text}
    </span>
  </div>
);

// --- 4. MAIN LAYOUT COMPONENTS ---

const HeaderSection = ({ job, logoUrl }) => (
  <header
    style={{
      position: "relative",
      zIndex: 10,
      padding: "50px 50px 20px 50px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    }}
  >
    {/* Left: Branding & Title */}
    <div style={{ flex: 1, paddingRight: "40px" }}>
      {/* Top Badge Row */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <div
          style={{
            padding: "6px 14px",
            backgroundColor: BRAND.NAVY,
            color: BRAND.WHITE,
            borderRadius: "4px",
            fontSize: "10px",
            fontWeight: "800",
            textTransform: "uppercase",
            letterSpacing: "1px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              backgroundColor: BRAND.SUCCESS,
              borderRadius: "50%",
            }}
          ></span>
          We Are Hiring
        </div>

        {/* Category Moved Here */}
        <div
          style={{
            padding: "6px 14px",
            backgroundColor: BRAND.PRIMARY_LIGHT,
            color: BRAND.PRIMARY_DARK,
            border: `1px solid ${BRAND.PRIMARY}20`,
            borderRadius: "4px",
            fontSize: "10px",
            fontWeight: "700",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <Layers size={12} />
          {job.category || "General"}
        </div>
      </div>

      <h1
        style={{
          fontSize: "42px", // Slightly reduced to ensure fit
          fontWeight: "900",
          color: BRAND.NAVY,
          lineHeight: "1.0",
          marginBottom: "12px",
          letterSpacing: "-1.5px",
        }}
      >
        {job.title}
      </h1>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: "18px",
          fontWeight: "500",
          color: BRAND.SLATE,
        }}
      >
        <Building2 size={20} color={BRAND.PRIMARY} />
        <span>at</span>
        <span
          style={{
            fontWeight: "700",
            color: BRAND.NAVY,
            borderBottom: `2px solid ${BRAND.PRIMARY_LIGHT}`,
          }}
        >
          {job.company_name}
        </span>
      </div>
    </div>

    {/* Right: Enlarged Logo */}
    <div
      style={{
        width: "160px",
        height: "160px",
        backgroundColor: BRAND.WHITE,
        borderRadius: "24px",
        boxShadow: "0 20px 40px -10px rgba(0,0,0,0.08)",
        border: `1px solid ${BRAND.BORDER}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Logo Glow Effect */}
      <div
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "4px",
          background: `linear-gradient(90deg, ${BRAND.PRIMARY}, ${BRAND.ACCENT_YELLOW})`,
        }}
      ></div>

      <img
        src={logoUrl}
        alt="Company Logo"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.05))",
        }}
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
    </div>
  </header>
);

const StatsGrid = ({ job, createdAt }) => (
  <section
    style={{
      padding: "0 50px",
      marginBottom: "30px",
      position: "relative",
      zIndex: 10,
    }}
  >
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: "15px",
      }}
    >
      <InfoCard
        highlight={true}
        icon={DollarSign}
        label="Salary / Stipend"
        value={formatCurrency(job.stipend)}
      />
      <InfoCard icon={MapPin} label="Location" value={job.work_location} />
      <InfoCard icon={Briefcase} label="Type" value={job.job_type} />
      <InfoCard icon={Clock} label="Posted" value={createdAt} />
    </div>
  </section>
);

const MainContent = ({ job, currentUrl }) => {
  // Generate benefits purely for display if missing
  const displayBenefits =
    job.benefits && job.benefits.length > 0
      ? job.benefits
      : [
          "Professional Mentorship",
          "Flexible Working Hours",
          "Networking Opportunities",
          "Certificate of Completion",
        ];

  return (
    <div
      style={{
        flex: 1, // Takes remaining space
        display: "grid",
        gridTemplateColumns: "1.6fr 0.8fr",
        gap: "40px",
        padding: "0 50px 20px 50px",
        overflow: "hidden", // Prevent spillover
      }}
    >
      {/* LEFT COLUMN */}
      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
        {/* Description */}
        <div>
          <SectionHeader icon={Zap} title="About The Role" subtitle={true} />
          <div
            style={{
              fontSize: "13.5px",
              lineHeight: "1.6",
              color: BRAND.SLATE,
              textAlign: "justify",
              fontWeight: "400",
              whiteSpace: "pre-line", // Preserve paragraphs
            }}
          >
            {job.description || "No description provided."}
          </div>
        </div>

        {/* Responsibilities */}
        {job.responsibilities && job.responsibilities.length > 0 && (
          <div style={{ flex: 1 }}>
            {" "}
            {/* Allow this to grow slightly */}
            <SectionHeader
              icon={Target}
              title="Responsibilities"
              subtitle={true}
            />
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {job.responsibilities.slice(0, 8).map((req, i) => (
                <ResponsibilityItem key={i} text={req} />
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
        {/* Requirements Card */}
        <div
          style={{
            backgroundColor: BRAND.NAVY,
            borderRadius: "16px",
            padding: "24px",
            color: BRAND.WHITE,
            boxShadow: "0 20px 30px -10px rgba(15, 23, 42, 0.4)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "80px",
              height: "80px",
              background: BRAND.PRIMARY,
              opacity: 0.2,
              borderRadius: "50%",
            }}
          ></div>

          <h3
            style={{
              fontSize: "14px",
              fontWeight: "800",
              textTransform: "uppercase",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Award size={16} color={BRAND.PRIMARY} />
            Requirements
          </h3>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {(job.requirements || ["Specifics not listed"])
              .slice(0, 6)
              .map((req, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      minWidth: "4px",
                      height: "4px",
                      background: BRAND.ACCENT_YELLOW,
                      borderRadius: "50%",
                      marginTop: "6px",
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#cbd5e1",
                      lineHeight: "1.4",
                    }}
                  >
                    {req}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Benefits */}
        <div>
          <h3
            style={{
              fontSize: "12px",
              fontWeight: "800",
              color: BRAND.SLATE_LIGHT,
              textTransform: "uppercase",
              marginBottom: "10px",
              letterSpacing: "1px",
            }}
          >
            Benefits
          </h3>
          {displayBenefits.slice(0, 3).map((b, i) => (
            <BenefitTag key={i} text={b} />
          ))}
        </div>

        {/* QR Code Card - REVISED */}
        <div
          style={{
            marginTop: "auto", // Push to bottom of this column
            backgroundColor: BRAND.WHITE,
            border: `1px solid ${BRAND.BORDER}`,
            borderRadius: "16px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            // Subtle background pattern for QR area
            backgroundImage: "radial-gradient(#f1f5f9 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%) translateY(-50%)",
              backgroundColor: BRAND.PRIMARY,
              color: BRAND.WHITE,
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "10px",
              fontWeight: "800",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 10px rgba(234, 88, 12, 0.4)",
            }}
          >
            Scan To Apply
          </div>

          {/* Adjusted Margin and Padding for tighter look */}
          <div
            style={{
              padding: "10px",
              backgroundColor: BRAND.WHITE,
              borderRadius: "12px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              marginTop: "10px",
              marginBottom: "10px",
              border: `1px solid ${BRAND.GRAY_200}`,
            }}
          >
            <QRCode
              value={currentUrl || "https://maganghub.id"}
              size={110} // Slightly larger/adjusted
              fgColor={BRAND.NAVY}
            />
          </div>

          <p
            style={{
              fontSize: "10px",
              color: BRAND.SLATE,
              textAlign: "center",
              lineHeight: "1.4",
              maxWidth: "180px",
            }}
          >
            Visit <strong>talentnet.id</strong> for more details.
          </p>
        </div>
      </div>
    </div>
  );
};

const FooterSection = () => (
  <footer
    style={{
      marginTop: "auto", // Crucial for sticking to bottom
      height: "60px", // Fixed height to prevent cutoff
      backgroundColor: BRAND.NAVY,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 50px",
      position: "relative",
      zIndex: 50,
      overflow: "hidden", // Ensure detailed decor doesn't spill
    }}
  >
    {/* Background Decor in Footer */}
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        width: "40%",
        background: `linear-gradient(90deg, transparent, ${BRAND.NAVY_LIGHT})`,
        skewX: "-20deg",
        transformOrigin: "bottom right",
      }}
    ></div>

    {/* Left: Brand Mark */}
    <div
      style={{ display: "flex", alignItems: "center", gap: "10px", zIndex: 1 }}
    >
      <div
        style={{
          width: "30px",
          height: "30px",
          backgroundColor: BRAND.PRIMARY,
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Globe size={18} color={BRAND.WHITE} />
      </div>
      <div>
        <span
          style={{
            color: BRAND.WHITE,
            fontWeight: "800",
            fontSize: "16px",
            letterSpacing: "-0.5px",
          }}
        >
          MAGANGHUB
        </span>
        <span
          style={{ color: BRAND.PRIMARY, fontWeight: "800", fontSize: "16px" }}
        >
          .ID
        </span>
      </div>
    </div>

    {/* Right: Contact Only (No Socials) */}
    <div
      style={{
        display: "flex",
        gap: "25px",
        alignItems: "center",
        zIndex: 1,
        color: "rgba(255,255,255,0.7)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "11px",
          fontWeight: "600",
        }}
      >
        <Globe size={12} color={BRAND.PRIMARY} />
        www.maganghub.id
      </div>
      <div
        style={{
          width: "1px",
          height: "14px",
          backgroundColor: "rgba(255,255,255,0.2)",
        }}
      ></div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "11px",
          fontWeight: "600",
        }}
      >
        <Mail size={12} color={BRAND.PRIMARY} />
        hello@maganghub.id
      </div>
    </div>
  </footer>
);

// --- 5. ROOT COMPONENT ---

const JobFlyerPDF = ({ job, pdfRef, getLogoUrl, currentUrl, getTimeAgo }) => {
  // Memoize logo to prevent flickering re-renders
  const logoUrl = useMemo(() => getLogoUrl(job), [job, getLogoUrl]);

  // Memoize time string
  const timeString = useMemo(
    () => getTimeAgoRaw(job?.posted_at, getTimeAgo),
    [job, getTimeAgo],
  );

  if (!job) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: "-9999px",
        top: 0,
        // We use the exact A4 width
        width: DIMENSIONS.WIDTH,
      }}
    >
      <div
        ref={pdfRef}
        style={{
          width: DIMENSIONS.WIDTH,
          height: DIMENSIONS.HEIGHT,
          backgroundColor: BRAND.WHITE,
          fontFamily: "'Inter', sans-serif",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden", // Strict overflow hidden for PDF safety
        }}
      >
        {/* --- 1. Background Layer --- */}
        <TechBackground />

        {/* --- 2. Top Header --- */}
        <HeaderSection job={job} logoUrl={logoUrl} />

        {/* --- 3. Stats Bar --- */}
        <StatsGrid job={job} createdAt={timeString} />

        {/* --- 4. Main Content Area (Flexible Height) --- */}
        <MainContent job={job} currentUrl={currentUrl} />

        {/* --- 5. Footer (Stick to Bottom) --- */}
        <FooterSection />

        {/* Bottom Color Bar Strip */}
        <div
          style={{
            height: "8px",
            width: "100%",
            background: `repeating-linear-gradient(45deg, ${BRAND.PRIMARY}, ${BRAND.PRIMARY} 10px, ${BRAND.ACCENT_YELLOW} 10px, ${BRAND.ACCENT_YELLOW} 20px)`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default JobFlyerPDF;
