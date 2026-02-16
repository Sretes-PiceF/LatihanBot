import React from "react";
import { CheckCircle2, Phone, Globe, CalendarDays } from "lucide-react";
import QRCode from "react-qr-code";

const JobFlyerPDF = ({ job, pdfRef, getLogoUrl, currentUrl, getTimeAgo }) => {
  if (!job) return null;

  // Warna Brand Profesional
  const BRAND = {
    NAVY: "#0f172a", // Navy sangat gelap (Mewah)
    ORANGE: "#ea580c", // Orange profesional
    BLUE: "#3b82f6",
    SLATE: "#475569",
    WHITE: "#ffffff",
    LIGHT_BG: "#f8fafc",
  };

  return (
    <div
      style={{
        position: "absolute",
        left: "-9999px",
        top: 0,
        width: "794px", // Lebar A4 96DPI
      }}
    >
      <div
        ref={pdfRef}
        style={{
          width: "794px",
          height: "1123px", // Tinggi A4 96DPI
          backgroundColor: BRAND.WHITE,
          fontFamily: "'Inter', sans-serif",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          color: BRAND.NAVY,
        }}
      >
        {/* --- HEADER SECTION --- */}
        <div
          style={{
            backgroundColor: BRAND.NAVY,
            padding: "60px 50px 80px 50px",
            position: "relative",
          }}
        >
          {/* Dekorasi Abstract */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "300px",
              height: "300px",
              backgroundColor: BRAND.ORANGE,
              opacity: 0.1,
              borderRadius: "0 0 0 100%",
            }}
          ></div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: BRAND.ORANGE,
                  color: BRAND.WHITE,
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  letterSpacing: "2px",
                  marginBottom: "15px",
                  textTransform: "uppercase",
                }}
              >
                We Are Hiring
              </div>
              <h1
                style={{
                  color: BRAND.WHITE,
                  fontSize: "52px",
                  fontWeight: "900",
                  lineHeight: "1",
                  margin: "0 0 10px 0",
                  letterSpacing: "-2px",
                }}
              >
                {job.title}
              </h1>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "3px",
                    backgroundColor: BRAND.ORANGE,
                  }}
                ></div>
                <span
                  style={{
                    color: "#94a3b8",
                    fontSize: "22px",
                    fontWeight: "300",
                  }}
                >
                  {job.company_name}
                </span>
              </div>
            </div>

            {/* Logo Wrapper */}
            <div
              style={{
                backgroundColor: BRAND.WHITE,
                padding: "15px",
                borderRadius: "15px",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.3)",
              }}
            >
              <img
                id="pdf-logo-img"
                src={getLogoUrl(job)}
                alt="Logo"
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>
        </div>

        {/* --- INFO BAR (MELAYANG) --- */}
        <div
          style={{
            padding: "0 50px",
            marginTop: "-40px",
            position: "relative",
            zIndex: 20,
          }}
        >
          <div
            style={{
              backgroundColor: BRAND.WHITE,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              borderRadius: "12px",
              boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
              border: "1px solid #e2e8f0",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                borderRight: "1px solid #f1f5f9",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: BRAND.SLATE,
                  textTransform: "uppercase",
                  margin: "0 0 5px 0",
                }}
              >
                Salary / Stipend
              </p>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: BRAND.ORANGE,
                  margin: 0,
                }}
              >
                {job.stipend || "Not Disclosed"}
              </p>
            </div>
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                borderRight: "1px solid #f1f5f9",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: BRAND.SLATE,
                  textTransform: "uppercase",
                  margin: "0 0 5px 0",
                }}
              >
                Location
              </p>
              <p style={{ fontSize: "16px", fontWeight: "bold", margin: 0 }}>
                {job.work_location}
              </p>
            </div>
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                backgroundColor: "#fff7ed",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: BRAND.ORANGE,
                  textTransform: "uppercase",
                  margin: "0 0 5px 0",
                }}
              >
                Category
              </p>
              <p style={{ fontSize: "16px", fontWeight: "bold", margin: 0 }}>
                {job.category}
              </p>
            </div>
          </div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <div
          style={{
            padding: "50px",
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: "40px",
            flex: 1,
          }}
        >
          {/* Left Column */}
          <div>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "900",
                textTransform: "uppercase",
                marginBottom: "15px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div
                style={{
                  width: "4px",
                  height: "20px",
                  backgroundColor: BRAND.ORANGE,
                }}
              ></div>
              Job Description
            </h3>
            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.6",
                color: BRAND.SLATE,
                marginBottom: "30px",
                textAlign: "justify",
              }}
            >
              {job.description}
            </p>

            {job.responsibilities?.length > 0 && (
              <>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "900",
                    textTransform: "uppercase",
                    marginBottom: "15px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      width: "4px",
                      height: "20px",
                      backgroundColor: BRAND.ORANGE,
                    }}
                  ></div>
                  Responsibilities
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {job.responsibilities.slice(0, 5).map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "10px",
                        fontSize: "13px",
                        color: BRAND.SLATE,
                      }}
                    >
                      <span style={{ color: BRAND.ORANGE }}>•</span> {item}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right Column */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "30px" }}
          >
            <div
              style={{
                backgroundColor: BRAND.LIGHT_BG,
                padding: "25px",
                borderRadius: "15px",
                border: "1px solid #e2e8f0",
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  textTransform: "uppercase",
                  marginBottom: "15px",
                  color: BRAND.NAVY,
                }}
              >
                Requirements
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {(job.requirements?.slice(0, 5) || []).map((req, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "flex-start",
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color="#22c55e"
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: BRAND.SLATE,
                      }}
                    >
                      {req}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                textAlign: "center",
                padding: "20px",
                backgroundColor: BRAND.NAVY,
                borderRadius: "15px",
                color: BRAND.WHITE,
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  letterSpacing: "2px",
                  marginBottom: "15px",
                  textTransform: "uppercase",
                }}
              >
                Apply via QR Code
              </p>
              <div
                style={{
                  backgroundColor: BRAND.WHITE,
                  padding: "10px",
                  borderRadius: "10px",
                  display: "inline-block",
                  marginBottom: "15px",
                }}
              >
                <QRCode
                  value={currentUrl || "https://talentnet.id"}
                  size={120}
                />
              </div>
              <p style={{ fontSize: "11px", opacity: 0.7 }}>
                Scan this to view more details and submit your application.
              </p>
            </div>
          </div>
        </div>

        {/* --- TIMELINE --- */}
        <div style={{ padding: "0 50px 40px 50px" }}>
          <div
            style={{
              backgroundColor: BRAND.ORANGE,
              borderRadius: "10px",
              padding: "20px",
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              color: BRAND.WHITE,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  margin: 0,
                  opacity: 0.8,
                }}
              >
                Hiring Date
              </p>
              <p style={{ fontSize: "14px", fontWeight: "bold", margin: 0 }}>
                {getTimeAgo(job.posted_at)}
              </p>
            </div>
            <div
              style={{
                width: "1px",
                height: "30px",
                backgroundColor: BRAND.WHITE,
                opacity: 0.3,
              }}
            ></div>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  margin: 0,
                  opacity: 0.8,
                }}
              >
                Location Type
              </p>
              <p style={{ fontSize: "14px", fontWeight: "bold", margin: 0 }}>
                {job.location_type}
              </p>
            </div>
            <div
              style={{
                width: "1px",
                height: "30px",
                backgroundColor: BRAND.WHITE,
                opacity: 0.3,
              }}
            ></div>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  margin: 0,
                  opacity: 0.8,
                }}
              >
                Job Type
              </p>
              <p style={{ fontSize: "14px", fontWeight: "bold", margin: 0 }}>
                Full-time Internship
              </p>
            </div>
          </div>
        </div>

        {/* --- FOOTER --- */}
        <div
          style={{
            padding: "20px 50px",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "12px",
                color: BRAND.SLATE,
                fontWeight: "bold",
              }}
            >
              <Globe size={14} color={BRAND.BLUE} /> talentnet.id
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "12px",
                color: BRAND.SLATE,
                fontWeight: "bold",
              }}
            >
              <Phone size={14} color="#22c55e" /> +62 812-3456-7890
            </div>
          </div>
          <div
            style={{ fontSize: "14px", fontWeight: "900", color: BRAND.NAVY }}
          >
            TALENTNET<span style={{ color: BRAND.ORANGE }}>.ID</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobFlyerPDF;
