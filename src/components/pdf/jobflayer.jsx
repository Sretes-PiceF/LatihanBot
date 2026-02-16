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
  TrendingUp,
  Cpu,
  MonitorCheck,
  MousePointer2,
  Share2,
  Info,
  Users,
  MessageSquare,
  ThumbsUp,
  BarChart3,
  Code2,
  Rocket,
} from "lucide-react";
import QRCode from "react-qr-code";

/**
 * =================================================================================================
 * MAGANGHUB PREMIUM JOB FLYER - ENTERPRISE EDITION
 * =================================================================================================
 *
 * @fileoverview
 * A highly sophisticated, print-ready A4 flyer component designed for dynamic PDF generation.
 * This component represents the pinnacle of modern job advertisement design, featuring a
 * "Futuristic Abstract" aesthetic that aligns perfectly with the MagangHub brand identity.
 *
 * @description
 * This file is architected to be extremely robust, maintainable, and visually stunning.
 * It strictly adheres to A4 dimensions (794px x 1123px at 96 DPI) to ensure pixel-perfect
 * printing and PDF export. It utilizes a component-based architecture with separated styling
 * logic to manage complexity and ensure scalability.
 *
 * The design philosophy centers around "Interactive Abstraction" - using geometric shapes,
 * layered gradients, and glassmorphism to create depth and engagement, even in a static format.
 *
 * @version 2.0.0
 * @author MagangHub AI Team
 * @license Proprietary
 *
 * =================================================================================================
 * TABLE OF CONTENTS
 * =================================================================================================
 * 1. Global Constants & Configuration
 * 2. Utility Helper Functions
 * 3. Style Definitions (The Design System)
 * 4. Vector Graphic Components (Backgrounds & Decor)
 * 5. Atomic UI Components (Badges, Cards, Items)
 * 6. Section Components (Header, Main, Footer)
 * 7. Root Component
 * =================================================================================================
 */

// =================================================================================================
// 1. GLOBAL CONSTANTS & CONFIGURATION
// =================================================================================================

/**
 * The core brand color palette for MagangHub.
 * These colors are used throughout the component to maintain brand consistency.
 */
const BRAND = {
  // Primary Palette - The core identity
  PRIMARY: "#ff6b00", // MagangHub Signature Orange - Keep it vibrant!
  PRIMARY_DARK: "#c2410c", // Darker Orange for gradients, borders, and text contrast
  PRIMARY_LIGHT: "#fff7ed", // Very light orange tint for backgrounds and subtle highlights

  // Secondary Palette - Professionalism and depth
  NAVY: "#0f172a", // Deep Navy/Black for main text and heavy headings
  NAVY_LIGHT: "#1e293b", // Lighter Navy for secondary elements and footer gradients
  NAVY_MUTED: "#334155", // Slate-ish Navy for icons and less critical text

  // Text Palette - Readability focused
  SLATE: "#64748b", // Standard body text color
  SLATE_LIGHT: "#94a3b8", // Muted text for metadata and labels

  // Neutral Palette - Structure and separation
  WHITE: "#ffffff", // Pure white for card backgrounds and text on dark backgrounds
  GRAY_BG: "#f8fafc", // Off-white/Gray for section backgrounds
  BORDER: "#e2e8f0", // Light gray for subtle borders

  // Semantic & Accent Palette - Meaning and visual flare
  SUCCESS: "#10b981", // Emerald green for benefits and positive indicators
  ACCENT_YELLOW: "#f59e0b", // Gold/Amber for stars, highlights, and gradients
  ACCENT_PURPLE: "#8b5cf6", // Subtle purple for depth in abstract shapes
  ACCENT_CYAN: "#06b6d4", // Cyan for tech/future vibes
};

/**
 * Standard A4 dimensional constants.
 * These are critical for the PDF generation engine to render correctly.
 */
const DIMENSIONS = {
  WIDTH: "794px", // A4 Width at 96 DPI
  HEIGHT: "1123px", // A4 Height at 96 DPI
  PADDING_X: "50px", // Standard horizontal padding
  PADDING_Y: "50px", // Standard vertical padding
};

// =================================================================================================
// 2. UTILITY HELPER FUNCTIONS
// =================================================================================================

/**
 * Formats a date string into a standard Indonesian locale date (e.g., "1 Januari 2023").
 * Handles invalid dates gracefully.
 *
 * @param {string} dateString - The ISO date string to format.
 * @returns {string} The formatted date string or a default "Immediate Start".
 */
const formatDate = (dateString) => {
  if (!dateString) return "Immediate Start";
  try {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  } catch (e) {
    console.warn("Invalid date provided to formatDate:", dateString);
    return dateString;
  }
};

/**
 * Formats a numeric value into an Indonesian Rupiah currency string.
 * Handles "Hidden" or non-numeric inputs intelligently.
 *
 * @param {number|string} amount - The amount to format.
 * @returns {string} The formatted currency string (e.g., "Rp 5.000.000") or "Competitve".
 */
const formatCurrency = (amount) => {
  if (!amount) return "Competitive";
  if (amount === "Hidden") return "Best Offer";

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount)) return "Competitive";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumSignificantDigits: 3,
  }).format(numAmount);
};

/**
 * A wrapper for time-ago functionality.
 * Allows passing an external calculation function (e.g., from date-fns) or using a basic fallback.
 *
 * @param {string} dateString - The date string to process.
 * @param {function} getTimeAgoFn - The external function to calculate time ago.
 * @returns {string} The relative time string or "Recently".
 */
const getTimeAgoRaw = (dateString, getTimeAgoFn) => {
  if (!dateString) return "Recently";
  try {
    return getTimeAgoFn(dateString);
  } catch (error) {
    return "Recently";
  }
};

/**
 * Capitalizes the first letter of each word in a string.
 * Useful for formatting job types or categories.
 *
 * @param {string} str - The string to format.
 * @returns {string} The capitalized string.
 */
const capitalizeWords = (str) => {
  if (!str) return "";
  return str.replace(/\b\w/g, (l) => l.toUpperCase());
};

/**
 * Determines the complexity level of the job based on requirements.
 * Used to display a "difficulty" indicator if desired (not fully implemented in UI but available).
 *
 * @param {string[]} requirements - Array of requirement strings.
 * @returns {string} "Entry", "Mid", "Senior" based on length.
 */
const getJobLevel = (requirements) => {
  if (!requirements || requirements.length < 3) return "Entry Level";
  if (requirements.length < 6) return "Mid LeveL";
  return "Senior Level";
};

// =================================================================================================
// 3. STYLE DEFINITIONS (THE DESIGN SYSTEM)
// =================================================================================================

/**
 * A massive, organized object containing styling rules for the entire component.
 * Segregating styles keeps the JSX clean and makes global design tweaks easier.
 *
 * Structure:
 * - root: Top-level container styles
 * - background: Styles for the abstract background layer
 * - header: Styles for the top section (badges, title, logo)
 * - stats: Styles for the grid of statistic cards
 * - main: Styles for the two-column layout
 * - contents: Styles for generic and specific content cards
 * - qr: Styles for the QR code section
 * - footer: Styles for the bottom section
 */
const STYLES = {
  // --- Root Layout ---
  root: {
    container: {
      position: "absolute",
      left: "-9999px", // Hide from view until generated
      top: 0,
      width: DIMENSIONS.WIDTH,
    },
    page: {
      width: DIMENSIONS.WIDTH,
      height: DIMENSIONS.HEIGHT,
      backgroundColor: BRAND.WHITE,
      fontFamily: "'Inter', sans-serif",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden", // CRITICAL: Prevents content spillover in PDF
    },
  },

  // --- Background Layer ---
  background: {
    wrapper: {
      position: "absolute",
      inset: 0,
      zIndex: 0,
      pointerEvents: "none",
      overflow: "hidden",
    },
    gridPattern: {
      position: "absolute",
      inset: 0,
      opacity: 0.4,
      backgroundImage: `radial-gradient(${BRAND.BORDER} 1px, transparent 1px)`,
      backgroundSize: "24px 24px",
    },
    topDecoration: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, ${BRAND.PRIMARY}, ${BRAND.ACCENT_YELLOW}, ${BRAND.PRIMARY})`,
      zIndex: 100, // On top of everything
    },
    bottomDecoration: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "8px",
      background: `repeating-linear-gradient(45deg, ${BRAND.PRIMARY}, ${BRAND.PRIMARY} 10px, ${BRAND.ACCENT_YELLOW} 10px, ${BRAND.ACCENT_YELLOW} 20px)`,
      zIndex: 90,
    },
  },

  // --- Header Section ---
  header: {
    container: {
      position: "relative",
      zIndex: 10,
      padding: "50px 50px 20px 50px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    contentColumn: {
      flex: 1,
      paddingRight: "40px",
    },
    badgeRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "20px",
    },
    hiringBadge: {
      padding: "8px 16px",
      backgroundColor: BRAND.NAVY,
      color: BRAND.WHITE,
      borderRadius: "30px", // Pill shape
      fontSize: "10px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      boxShadow: "0 4px 12px rgba(15, 23, 42, 0.2)",
    },
    categoryBadge: {
      padding: "8px 16px",
      backgroundColor: BRAND.WHITE,
      border: `1px solid ${BRAND.BORDER}`,
      color: BRAND.NAVY,
      borderRadius: "30px",
      fontSize: "10px",
      fontWeight: "700",
      textTransform: "uppercase",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    },
    title: {
      fontSize: "46px",
      fontWeight: "900",
      color: BRAND.NAVY,
      lineHeight: "0.95",
      marginBottom: "16px",
      letterSpacing: "-1.5px",
    },
    companyRow: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "18px",
      fontWeight: "500",
      color: BRAND.SLATE,
    },
    companyIconBox: {
      backgroundColor: BRAND.PRIMARY_LIGHT,
      padding: "8px",
      borderRadius: "8px",
      color: BRAND.PRIMARY,
    },
    companyName: {
      fontWeight: "800",
      color: BRAND.NAVY,
      position: "relative",
      zIndex: 1,
      fontSize: "20px",
    },
    companyUnderline: {
      position: "absolute",
      bottom: "2px",
      left: 0,
      width: "100%",
      height: "8px",
      backgroundColor: BRAND.PRIMARY_LIGHT,
      zIndex: -1,
      transform: "rotate(-1deg)",
    },
    logoContainer: {
      width: "160px",
      height: "160px",
      backgroundColor: "rgba(255,255,255,0.85)", // Glass effect
      backdropFilter: "blur(12px)",
      borderRadius: "30px",
      boxShadow:
        "0 20px 40px -10px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.6) inset", // Inner glow + shadow
      border: `1px solid ${BRAND.BORDER}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      position: "relative",
    },
    logoImage: {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.05))",
    },
    logoGlow: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "1px",
      background: "linear-gradient(90deg, transparent, white, transparent)",
      opacity: 0.8,
    },
  },

  // --- Stats Grid Section ---
  stats: {
    container: {
      padding: "0 50px",
      marginBottom: "30px",
      position: "relative",
      zIndex: 10,
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr",
      gap: "15px",
    },
    card: (highlight) => ({
      backgroundColor: highlight ? BRAND.PRIMARY : BRAND.WHITE,
      padding: "16px",
      borderRadius: "16px",
      border: highlight ? "none" : `1px solid ${BRAND.BORDER}`,
      boxShadow: highlight
        ? "0 10px 25px -5px rgba(255, 107, 0, 0.4)"
        : "0 4px 15px -1px rgba(0, 0, 0, 0.03)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      position: "relative",
      overflow: "hidden",
      height: "100%",
      minHeight: "100px", // Slightly taller
    }),
    cardBgDecor: (highlight) => ({
      position: "absolute",
      right: "-10px",
      top: "-10px",
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      backgroundColor: highlight ? "rgba(255,255,255,0.1)" : BRAND.GRAY_BG,
      zIndex: 0,
    }),
    cardIconBox: (highlight) => ({
      color: highlight ? BRAND.WHITE : BRAND.PRIMARY,
      backgroundColor: highlight
        ? "rgba(255,255,255,0.2)"
        : BRAND.PRIMARY_LIGHT,
      padding: "8px",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      marginBottom: "12px",
    }),
    cardLabel: (highlight) => ({
      fontSize: "10px",
      fontWeight: "800",
      color: highlight ? "rgba(255,255,255,0.9)" : BRAND.SLATE_LIGHT,
      textTransform: "uppercase",
      marginBottom: "4px",
      letterSpacing: "0.5px",
    }),
    cardValue: (highlight) => ({
      fontSize: "15px",
      fontWeight: "800",
      color: highlight ? BRAND.WHITE : BRAND.NAVY,
      lineHeight: "1.2",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    }),
  },

  // --- Main Content Area ---
  main: {
    container: {
      flex: 1, // Fill remaining vertical space
      display: "grid",
      gridTemplateColumns: "1.6fr 0.8fr", // ~66% / 33% split
      gap: "40px",
      padding: "0 50px 20px 50px",
      overflow: "hidden",
    },
    leftColumn: {
      display: "flex",
      flexDirection: "column",
      gap: "35px",
    },
    rightColumn: {
      display: "flex",
      flexDirection: "column",
      gap: "25px",
    },
    divider: (width = "40px") => ({
      height: "3px",
      width: width,
      borderRadius: "2px",
      background: `linear-gradient(90deg, ${BRAND.PRIMARY}, ${BRAND.ACCENT_YELLOW})`,
      marginTop: "6px",
    }),
  },

  // --- generic & specific Content Styles ---
  contents: {
    sectionTitleContainer: {
      marginBottom: "15px",
    },
    sectionTitle: {
      fontSize: "16px",
      fontWeight: "800",
      color: BRAND.NAVY,
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      margin: 0,
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    sectionIconBox: {
      background: `linear-gradient(135deg, ${BRAND.PRIMARY} 0%, ${BRAND.ACCENT_YELLOW} 100%)`,
      padding: "8px",
      borderRadius: "10px",
      color: BRAND.WHITE,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 10px rgba(255, 107, 0, 0.2)",
      marginRight: "4px",
    },

    // Description Box Styles
    descriptionBox: {
      marginTop: "10px",
      fontSize: "13.5px",
      lineHeight: "1.8", // Increased for readability
      color: BRAND.SLATE,
      textAlign: "justify",
      fontWeight: "400",
      whiteSpace: "pre-line",
      background: "rgba(255,255,255,0.7)", // Semi-transparent
      padding: "24px",
      borderRadius: "20px",
      border: `1px solid ${BRAND.BORDER}`,
      boxShadow: "0 4px 20px -5px rgba(0,0,0,0.03)",
    },

    // Responsibility List Styles
    responsibilityList: {
      listStyle: "none",
      padding: 0,
      margin: "15px 0 0 0",
    },
    responsibilityItem: {
      display: "flex",
      alignItems: "flex-start",
      marginBottom: "14px",
      fontSize: "13.5px",
      color: BRAND.SLATE,
      lineHeight: "1.6",
      position: "relative",
      paddingLeft: "4px",
    },
    responsibilityDot: {
      width: "8px",
      minWidth: "8px",
      height: "8px",
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${BRAND.PRIMARY}, ${BRAND.ACCENT_YELLOW})`,
      marginTop: "8px",
      marginRight: "16px",
      boxShadow: `0 0 0 3px ${BRAND.PRIMARY_LIGHT}`,
    },

    // Requirements Card (Dark Theme)
    reqCard: {
      container: {
        backgroundColor: BRAND.NAVY,
        borderRadius: "24px",
        padding: "28px",
        color: BRAND.WHITE,
        boxShadow: "0 20px 40px -10px rgba(15, 23, 42, 0.4)",
        position: "relative",
        overflow: "hidden",
      },
      bgDecor: {
        position: "absolute",
        top: "-50px",
        right: "-50px",
        width: "180px",
        height: "180px",
        background:
          "radial-gradient(circle, rgba(255,107,0,0.25) 0%, transparent 70%)",
        borderRadius: "50%",
        pointerEvents: "none",
      },
      title: {
        fontSize: "15px",
        fontWeight: "800",
        textTransform: "uppercase",
        marginBottom: "20px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        position: "relative",
        zIndex: 1,
      },
      listContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        position: "relative",
        zIndex: 1,
      },
      itemRow: {
        display: "flex",
        gap: "12px",
        alignItems: "flex-start",
      },
      dot: {
        minWidth: "6px",
        height: "6px",
        background: BRAND.ACCENT_YELLOW,
        borderRadius: "50%",
        marginTop: "7px",
        boxShadow: "0 0 8px rgba(245, 158, 11, 0.6)",
      },
      text: {
        fontSize: "13px",
        color: "#e2e8f0",
        lineHeight: "1.5",
        fontWeight: "500",
      },
    },

    // Benefits Section
    benefitsSection: {
      paddingLeft: "4px",
    },
    benefitsTitle: {
      fontSize: "12px",
      marginBottom: "12px",
      color: BRAND.SLATE_LIGHT,
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontWeight: "800",
      textTransform: "uppercase",
    },
    benefitItem: {
      display: "flex",
      alignItems: "center",
      backgroundColor: BRAND.WHITE,
      border: `1px solid ${BRAND.BORDER}`,
      padding: "12px 16px",
      borderRadius: "14px",
      marginBottom: "10px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.02)",
      transition: "transform 0.2s",
    },
    benefitIconBox: {
      borderRadius: "50%",
      padding: "6px",
      marginRight: "12px",
      display: "flex",
      boxShadow: `0 0 0 2px ${BRAND.SUCCESS}20`, // transparent success color
    },
    benefitText: {
      fontSize: "12px",
      fontWeight: "700",
      color: BRAND.NAVY,
    },
  },

  // --- QR Code Section ---
  qr: {
    container: {
      marginTop: "auto",
      backgroundColor: BRAND.WHITE,
      border: `1px solid ${BRAND.BORDER}`,
      borderRadius: "24px",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
      boxShadow: "0 10px 30px -5px rgba(0,0,0,0.05)",
    },
    floatingBadge: {
      position: "absolute",
      top: "-14px",
      background: `linear-gradient(90deg, ${BRAND.PRIMARY}, ${BRAND.PRIMARY_DARK})`,
      color: BRAND.WHITE,
      padding: "6px 20px",
      borderRadius: "30px",
      fontSize: "11px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      boxShadow: "0 6px 15px rgba(234, 88, 12, 0.4)",
    },
    codeWrapper: {
      padding: "10px",
      border: `2px solid ${BRAND.NAVY}`, // Solid NAVY border as requested
      borderRadius: "16px",
      marginTop: "16px",
      marginBottom: "14px",
      backgroundColor: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    },
    footerText: {
      fontSize: "11px",
      color: BRAND.SLATE,
      textAlign: "center",
      fontWeight: "600",
    },
  },

  // --- Footer Section ---
  footer: {
    container: {
      marginTop: "auto",
      height: "60px", // Strict fixed height
      backgroundColor: BRAND.NAVY,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 50px",
      position: "relative",
      zIndex: 50,
      overflow: "hidden",
    },
    decor: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      width: "400px",
      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05))",
      transform: "skewX(-30deg) translateX(80px)",
    },
    brandContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      zIndex: 1,
    },
    brandText: {
      color: BRAND.WHITE,
      fontWeight: "900",
      fontSize: "16px",
      letterSpacing: "1px",
    },
    contactRow: {
      display: "flex",
      gap: "30px",
      alignItems: "center",
      zIndex: 1,
      color: "rgba(255,255,255,0.8)",
    },
    contactItem: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "11px",
      fontWeight: "600",
    },
    divider: {
      width: "4px",
      height: "4px",
      backgroundColor: BRAND.PRIMARY,
      borderRadius: "50%",
    },
  },
};

// =================================================================================================
// 4. VECTOR GRAPHIC COMPONENTS (BACKGROUNDS & DECOR)
// =================================================================================================

/**
 * Top Wave SVG Decoration.
 * Creates an organic, flowing shape at the top of the flyer.
 */
const TopWaveDecoration = () => (
  <svg
    viewBox="0 0 1440 320"
    style={STYLES.background.topDecoration} // reuse positioning if needed, but here it's SVG
  >
    <defs>
      <linearGradient id="waveGradientTop" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={BRAND.PRIMARY} />
        <stop offset="100%" stopColor={BRAND.ACCENT_YELLOW} />
      </linearGradient>
    </defs>
    {/* Container override style for positioning relative to parent div */}
    <style>
      {`
            .top-wave-svg {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: auto;
                z-index: 0;
                opacity: 0.1;
                transform: scaleY(0.7) translateY(-50px);
            }
          `}
    </style>
    <path
      className="top-wave-svg"
      fill="url(#waveGradientTop)"
      fillOpacity="1"
      d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
    ></path>
  </svg>
);

/**
 * Bottom Wave SVG Decoration.
 * Creates a counter-balance flow at the bottom right.
 */
const BottomWaveDecoration = () => (
  <div
    style={{
      position: "absolute",
      bottom: 0,
      right: 0,
      width: "100%",
      height: "300px",
      zIndex: 0,
      opacity: 0.05,
      transform: "scaleX(-1)",
      pointerEvents: "none",
    }}
  >
    <svg viewBox="0 0 1440 320" width="100%" height="100%">
      <path
        fill={BRAND.NAVY}
        fillOpacity="1"
        d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
  </div>
);

/**
 * A decorative cluster of circles.
 * Adds geometric complexity to the background.
 */
const CircleCluster = ({
  top,
  right,
  bottom,
  left,
  color = BRAND.PRIMARY,
  opacity = 0.1,
  scale = 1,
  rotation = 0,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      right,
      bottom,
      left,
      width: "200px",
      height: "200px",
      transform: `scale(${scale}) rotate(${rotation}deg)`,
      zIndex: 0,
      pointerEvents: "none",
    }}
  >
    {/* Main Circle */}
    <div
      style={{
        position: "absolute",
        top: "0",
        left: "0",
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: color,
        opacity: opacity,
      }}
    ></div>

    {/* Outlined Circle */}
    <div
      style={{
        position: "absolute",
        top: "40px",
        left: "60px",
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        border: `2px solid ${color}`,
        opacity: opacity * 1.5,
      }}
    ></div>

    {/* Small Dot */}
    <div
      style={{
        position: "absolute",
        top: "-20px",
        left: "80px",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: color,
        opacity: opacity * 0.5,
      }}
    ></div>
  </div>
);

/**
 * Floating Dots Pattern.
 * Adds subtle texture across the canvas.
 */
const FloatingDots = () => {
  const dots = [
    { top: "10%", left: "5%", size: 6, opacity: 0.2 },
    { top: "15%", left: "90%", size: 8, opacity: 0.15 },
    { top: "45%", left: "8%", size: 4, opacity: 0.2 },
    { top: "60%", left: "92%", size: 6, opacity: 0.1 },
    { top: "85%", left: "12%", size: 5, opacity: 0.2 },
    { top: "30%", left: "88%", size: 3, opacity: 0.3 },
    { top: "70%", left: "4%", size: 7, opacity: 0.1 },
    { top: "50%", left: "50%", size: 4, opacity: 0.05 },
  ];

  return (
    <>
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: d.top,
            left: d.left,
            width: `${d.size}px`,
            height: `${d.size}px`,
            backgroundColor: BRAND.PRIMARY,
            borderRadius: "50%",
            opacity: d.opacity,
            zIndex: 0,
          }}
        ></div>
      ))}
    </>
  );
};

// =================================================================================================
// 5. ATOMIC UI COMPONENTS
// =================================================================================================

/**
 * A reusable badge component used for "We are hiring" and Category.
 */
const Badge = ({ children, style, icon: Icon }) => (
  <div style={style}>
    {Icon && <Icon size={12} strokeWidth={3} />}
    {children}
  </div>
);

/**
 * A stylized icon container for section headers.
 */
const SectionIconContainer = ({ children }) => (
  <div style={STYLES.contents.sectionIconBox}>{children}</div>
);

/**
 * A standard section header.
 */
const SectionHeader = ({ icon: Icon, title, subtitle = true }) => (
  <div style={STYLES.contents.sectionTitleContainer}>
    <div style={STYLES.contents.sectionTitle}>
      <SectionIconContainer>
        {Icon && <Icon size={16} strokeWidth={2.5} />}
      </SectionIconContainer>
      <span>{title}</span>
    </div>

    {subtitle && <div style={STYLES.main.divider("60px")}></div>}
  </div>
);

/**
 * A detailed statistic card.
 */
const StatCard = ({ icon: Icon, label, value, highlight = false }) => (
  <div style={STYLES.stats.card(highlight)}>
    {/* Background Decor */}
    <div style={STYLES.stats.cardBgDecor(highlight)}></div>

    <div style={{ position: "relative", zIndex: 1 }}>
      <div style={STYLES.stats.cardIconBox(highlight)}>
        {Icon && <Icon size={18} strokeWidth={2.5} />}
      </div>

      <p style={STYLES.stats.cardLabel(highlight)}>{label}</p>
      <p style={STYLES.stats.cardValue(highlight)}>{value}</p>
    </div>
  </div>
);

/**
 * An item in the responsibility list.
 */
const ResponsibilityListItem = ({ text }) => (
  <li style={STYLES.contents.responsibilityItem}>
    <div style={STYLES.contents.responsibilityDot}></div>
    <span>{text}</span>
  </li>
);

/**
 * A compact item in the requirements card (dark mode).
 */
const RequirementItem = ({ text }) => (
  <div style={STYLES.contents.reqCard.itemRow}>
    <div style={STYLES.contents.reqCard.dot}></div>
    <span style={STYLES.contents.reqCard.text}>{text}</span>
  </div>
);

/**
 * A pill-shaped item for benefits.
 */
const BenefitListItem = ({ text }) => (
  <div style={STYLES.contents.benefitItem}>
    <div style={STYLES.contents.benefitIconBox}>
      <CheckCircle2 size={12} color={BRAND.SUCCESS} strokeWidth={3} />
    </div>
    <span style={STYLES.contents.benefitText}>{text}</span>
  </div>
);

// =================================================================================================
// 6. COMPOUND COMPONENT SECTIONS
// =================================================================================================

/**
 * The full Header Section.
 */
const HeaderSection = ({ job, logoUrl }) => {
  return (
    <header style={STYLES.header.container}>
      {/* Left Column: Text & Badges */}
      <div style={STYLES.header.contentColumn}>
        {/* Badge Row */}
        <div style={STYLES.header.badgeRow}>
          <Badge style={STYLES.header.hiringBadge}>
            <span
              style={{
                width: "6px",
                height: "6px",
                backgroundColor: BRAND.SUCCESS,
                borderRadius: "50%",
              }}
            ></span>
            We Are Hiring
          </Badge>

          <Badge style={STYLES.header.categoryBadge} icon={Layers}>
            {job.category || "General"}
          </Badge>
        </div>

        {/* Main Title */}
        <h1 style={STYLES.header.title}>{job.title}</h1>

        {/* Company & Location Subtext */}
        <div style={STYLES.header.companyRow}>
          <div style={STYLES.header.companyIconBox}>
            <Building2 size={24} color={BRAND.PRIMARY} strokeWidth={2} />
          </div>
          <span>at</span>
          <span style={STYLES.header.companyName}>
            {job.company_name}
            <div style={STYLES.header.companyUnderline}></div>
          </span>
        </div>
      </div>

      {/* Right Column: Logo Box */}
      <div style={STYLES.header.logoContainer}>
        {/* Internal Logo Shine/Glow */}
        <div style={STYLES.header.logoGlow}></div>

        <img
          src={logoUrl}
          alt={`${job.company_name} logo`}
          style={STYLES.header.logoImage}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>
    </header>
  );
};

/**
 * The Key Statistics Grid Section.
 */
const StatsSection = ({ job, createdAt }) => (
  <section style={STYLES.stats.container}>
    <div style={STYLES.stats.grid}>
      <StatCard
        highlight
        icon={DollarSign}
        label="Salary / Stipend"
        value={formatCurrency(job.stipend)}
      />
      <StatCard
        icon={MapPin}
        label="Location"
        value={job.work_location || "Remote / On-site"}
      />
      <StatCard
        icon={Briefcase}
        label="Job Type"
        value={capitalizeWords(job.job_type)}
      />
      <StatCard icon={Clock} label="Posted" value={createdAt} />
    </div>
  </section>
);

/**
 * The Central Content Area (Two Columns).
 */
const MainContentArea = ({ job, currentUrl, displayBenefits }) => (
  <main style={STYLES.main.container}>
    {/* === LEFT COLUMN === */}
    <div style={STYLES.main.leftColumn}>
      {/* 1. About / Description */}
      <article>
        <SectionHeader icon={Zap} title="About The Role" />
        <div style={STYLES.contents.descriptionBox}>
          {job.description ||
            "No specific description provided for this role. Please refer to the company website for more details regarding this position."}
        </div>
      </article>

      {/* 2. Responsibilities */}
      {job.responsibilities && job.responsibilities.length > 0 && (
        <article style={{ flex: 1 }}>
          <SectionHeader icon={Target} title="Key Responsibilities" />
          <ul style={STYLES.contents.responsibilityList}>
            {job.responsibilities.slice(0, 10).map((res, idx) => (
              <ResponsibilityListItem key={idx} text={res} />
            ))}
          </ul>
        </article>
      )}
    </div>

    {/* === RIGHT COLUMN === */}
    <div style={STYLES.main.rightColumn}>
      {/* 1. Requirements Card (Dark) */}
      <div style={STYLES.contents.reqCard.container}>
        {/* Decorative Overlay */}
        <div style={STYLES.contents.reqCard.bgDecor}></div>

        <h3 style={STYLES.contents.reqCard.title}>
          <Award size={18} color={BRAND.PRIMARY} />
          Requirements
        </h3>

        {/* Requirements List */}
        <div style={STYLES.contents.reqCard.listContainer}>
          {(job.requirements || ["Check website for details."])
            .slice(0, 8)
            .map((req, idx) => (
              <RequirementItem key={idx} text={req} />
            ))}
        </div>
      </div>

      {/* 2. Benefits List */}
      <div style={STYLES.contents.benefitsSection}>
        <h3 style={STYLES.contents.benefitsTitle}>
          <Sparkles
            size={14}
            color={BRAND.ACCENT_YELLOW}
            fill={BRAND.ACCENT_YELLOW}
          />
          BENEFITS & PERKS
        </h3>
        {displayBenefits.slice(0, 4).map((benefit, idx) => (
          <BenefitListItem key={idx} text={benefit} />
        ))}
      </div>

      {/* 3. QR Code Section */}
      <div style={STYLES.qr.container}>
        <div style={STYLES.qr.floatingBadge}>Scan To Apply</div>

        <div style={STYLES.qr.codeWrapper}>
          <QRCode
            value={currentUrl || "https://maganghub.id"}
            size={120}
            fgColor={BRAND.NAVY}
            viewBox={`0 0 256 256`}
          />
        </div>

        <p style={STYLES.qr.footerText}>
          Apply at <span style={{ color: BRAND.PRIMARY }}>talentnet.id</span>
        </p>
      </div>
    </div>
  </main>
);

/**
 * The Footer Section.
 */
const FooterSection = () => (
  <footer style={STYLES.footer.container}>
    {/* Background slanted decoration */}
    <div style={STYLES.footer.decor}></div>

    {/* Brand */}
    <div style={STYLES.footer.brandContainer}>
      {/* Small icon */}
      <div
        style={{
          width: "24px",
          height: "24px",
          background: BRAND.PRIMARY,
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Globe size={14} color="white" />
      </div>
      <span style={STYLES.footer.brandText}>MAGANGHUB AGENT</span>
    </div>

    {/* Contact Information */}
    <div style={STYLES.footer.contactRow}>
      <div style={STYLES.footer.contactItem}>
        <Globe size={12} color={BRAND.PRIMARY} />
        www.maganghub.id
      </div>

      <div style={STYLES.footer.divider}></div>

      <div style={STYLES.footer.contactItem}>
        <Mail size={12} color={BRAND.PRIMARY} />
        hello@maganghub.id
      </div>
    </div>
  </footer>
);

// =================================================================================================
// 7. ROOT COMPONENT
// =================================================================================================

/**
 * The main container for the Job Flyer PDF.
 * Validates props, manages data formatting, and orchestrates the layout.
 *
 * @component
 * @example
 * <JobFlyerPDF
 *   job={jobData}
 *   pdfRef={ref}
 *   getLogoUrl={fn}
 *   currentUrl="https://..."
 *   getTimeAgo={fn}
 * />
 */
const JobFlyerPDF = ({ job, pdfRef, getLogoUrl, currentUrl, getTimeAgo }) => {
  // -- 1. Data Preparation & Memoization --

  // Validate job existence - Defensive coding
  if (!job) {
    console.error("JobFlyerPDF: No job data provided.");
    return null;
  }

  // Memoize the logo URL to safely handle changes
  const logoUrl = useMemo(() => {
    try {
      return getLogoUrl(job);
    } catch {
      return "/placeholder-logo.png";
    }
  }, [job, getLogoUrl]);

  // Handle detailed time string generation
  const timeString = useMemo(
    () => getTimeAgoRaw(job?.posted_at, getTimeAgo),
    [job, getTimeAgo],
  );

  // Ensure benefits array exists with defaults
  const displayBenefits = useMemo(() => {
    if (Array.isArray(job?.benefits) && job.benefits.length > 0) {
      return job.benefits;
    }
    return [
      "Professional Mentorship Program",
      "Official Certificate of Completion",
      "Exclusive Networking Opportunities",
      "Flexible Working Arrangement",
      "Skill Development Workshops",
    ];
  }, [job]);

  // -- 2. Render --

  return (
    <div style={STYLES.root.container}>
      <div ref={pdfRef} style={STYLES.root.page}>
        {/* === LAYER 1: BACKGROUND & DECORATION === */}
        <div style={STYLES.background.wrapper}>
          {/* Base Grid Pattern */}
          <div style={STYLES.background.gridPattern}></div>

          {/* SVG Wave Vectors */}
          {/* These are absolutely positioned via styles */}
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%" }}>
            <TopWaveDecoration />
          </div>

          <BottomWaveDecoration />

          {/* Abstract Shapes */}
          <CircleCluster
            top="-50px"
            right="-50px"
            color={BRAND.PRIMARY}
            scale={1.5}
            opacity={0.08}
          />
          <CircleCluster
            bottom="100px"
            left="-50px"
            color={BRAND.NAVY}
            scale={2}
            opacity={0.05}
            rotation={45}
          />
          <CircleCluster
            top="40%"
            right="10%"
            color={BRAND.ACCENT_PURPLE}
            scale={0.8}
            opacity={0.05}
            rotation={90}
          />

          {/* Particle Texture */}
          <FloatingDots />
        </div>

        {/* === LAYER 2: CONTENT STACK === */}

        {/* 1. Header Section */}
        <HeaderSection job={job} logoUrl={logoUrl} />

        {/* 2. Key Stats Grid */}
        <StatsSection job={job} createdAt={timeString} />

        {/* 3. Main Content Columns */}
        <MainContentArea
          job={job}
          currentUrl={currentUrl}
          displayBenefits={displayBenefits}
        />

        {/* 4. Footer */}
        <FooterSection />

        {/* === LAYER 3: OVERLAYS === */}
        {/* Top Gradient Line */}
        <div style={STYLES.background.topDecoration}></div>
        {/* Bottom Abstract Line */}
        <div style={STYLES.background.bottomDecoration}></div>
      </div>
    </div>
  );
};

export default JobFlyerPDF;
