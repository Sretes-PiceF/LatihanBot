import React, { forwardRef } from "react";

const ResumePDFTemplate = forwardRef(
  ({ data, userRoles = [], formatDate }, ref) => {
    if (!data) return null;

    return (
      <div
        ref={ref}
        style={{
          display: "none", // Tetap none agar tidak muncul di UI, hanya untuk di-capture PDF
          width: "180mm",
          backgroundColor: "#ffffff",
          fontFamily: "'Helvetica', Arial, sans-serif",
          color: "#333",
          padding: "10mm", // Tambahan padding agar hasil cetak tidak terpotong
        }}
      >
        {/* 1. HEADER SECTION */}
        <div
          className="pdf-section"
          style={{
            paddingBottom: "15px",
            borderBottom: "3px solid #ea580c",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: "26pt",
                  fontWeight: "bold",
                  margin: 0,
                  color: "#111",
                }}
              >
                {data.name?.toUpperCase() || "NAME"}
              </h1>
              <p
                style={{
                  fontSize: "14pt",
                  color: "#ea580c",
                  fontWeight: "bold",
                  margin: "5px 0",
                }}
              >
                {data.role_display || data.headline}
              </p>
              <div
                style={{ fontSize: "9pt", color: "#666", marginTop: "10px" }}
              >
                <span>
                  📍 {data.district ? `${data.district}, ` : ""}
                  {data.city}
                </span>
                <span style={{ margin: "0 8px" }}>|</span>
                <span>✉️ {data.email || "N/A"}</span>
                {data.portfolio_url && (
                  <>
                    <span style={{ margin: "0 8px" }}>|</span>
                    <span>🔗 {data.portfolio_url}</span>
                  </>
                )}
              </div>
            </div>
            {data.avatar && (
              <img
                id="pdf-avatar"
                src={data.avatar}
                alt="Profile"
                style={{
                  width: "30mm",
                  height: "30mm",
                  borderRadius: "8px",
                  objectFit: "cover",
                  border: "1px solid #eee",
                }}
              />
            )}
          </div>
        </div>

        {/* 2. SUMMARY (About) */}
        {data.about && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Summary</h2>
            <p style={styles.bodyText}>{data.about}</p>
          </div>
        )}

        {/* 3. INTERNSHIP ACTIVITY */}
        {userRoles.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Internship & Organization</h2>
            {userRoles.map((roleItem, i) => (
              <div key={i} style={{ marginBottom: "10px", padding: "5px 0" }}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                    {roleItem.orgName}
                  </span>
                  <span style={{ fontSize: "9pt", color: "#666" }}>
                    {formatDate(roleItem.joined_at)} -{" "}
                    {roleItem.ended_at
                      ? formatDate(roleItem.ended_at)
                      : "Present"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. EXPERIENCE */}
        {data.experience?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: "bold",
                    fontSize: "11pt",
                  }}
                >
                  <span>{exp.title}</span>
                  <span style={{ color: "#666", fontSize: "9pt" }}>
                    {exp.period}
                  </span>
                </div>
                <div
                  style={{
                    color: "#444",
                    fontSize: "10pt",
                    fontWeight: "bold",
                  }}
                >
                  {exp.organization} {exp.location && `| ${exp.location}`}
                </div>
                <p
                  style={{
                    fontSize: "9.5pt",
                    color: "#555",
                    marginTop: "4px",
                    lineHeight: "1.4",
                  }}
                >
                  • {exp.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 5. TECHNICAL SKILLS */}
        {data.skills?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Technical Skills</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {data.skills.map((s, i) => (
                <span key={i} style={styles.skillBadge}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 6. LANGUAGES */}
        {data.languages?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Languages</h2>
            {data.languages.map((lang, i) => (
              <div key={i} style={styles.listItem}>
                <span style={{ fontWeight: "bold" }}>{lang.name}</span>
                <span style={{ color: "#666" }}>{lang.level}</span>
              </div>
            ))}
          </div>
        )}

        {/* 7. LICENSES & CERTIFICATIONS */}
        {data.licenses?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Licenses & Certifications</h2>
            {data.licenses.map((lic, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                  {lic.title}
                </div>
                <div style={{ fontSize: "9pt", color: "#555" }}>
                  {lic.provider}{" "}
                  {lic.credentialId && `| ID: ${lic.credentialId}`}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 8. EDUCATION */}
        {data.education?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: "bold",
                    fontSize: "11pt",
                  }}
                >
                  <span>{edu.school}</span>
                  <span style={{ color: "#ea580c", fontSize: "10pt" }}>
                    {edu.year}
                  </span>
                </div>
                <div style={{ fontSize: "10pt" }}>{edu.degree}</div>
                {edu.details && (
                  <p
                    style={{ fontSize: "9pt", color: "#777", marginTop: "2px" }}
                  >
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 9. HONORS & AWARDS */}
        {data.honors_awards?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Honors & Awards</h2>
            {data.honors_awards.map((award, i) => (
              <div key={i} style={styles.awardCard}>
                <div style={{ fontWeight: "bold", fontSize: "10pt" }}>
                  {award.title}
                </div>
                <div style={{ fontSize: "9pt", color: "#666" }}>
                  {award.issuer} • {award.date}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 10. VOLUNTEERING */}
        {data.volunteering?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Volunteering</h2>
            {data.volunteering.map((vol, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                  {vol.role}
                </div>
                <div style={{ fontSize: "9pt", color: "#555" }}>
                  {vol.organization} | {vol.period}
                </div>
                <p style={{ fontSize: "9pt", color: "#666", margin: "2px 0" }}>
                  {vol.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 11. PORTFOLIO / PROJECTS */}
        {data.portfolio?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2 style={styles.sectionTitle}>Portfolio / Projects</h2>
            {data.portfolio.map((proj, i) => (
              <div key={i} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "11pt",
                    color: "#111",
                  }}
                >
                  {proj.title}
                </div>
                <p
                  style={{ fontSize: "9.5pt", color: "#555", margin: "3px 0" }}
                >
                  {proj.desc}
                </p>
                {proj.tools && (
                  <div
                    style={{
                      fontSize: "8.5pt",
                      color: "#ea580c",
                      fontWeight: "bold",
                    }}
                  >
                    Tools: {proj.tools.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* FOOTER SECTION */}
        <div
          className="pdf-section"
          style={{
            marginTop: "40px",
            borderTop: "1px solid #eee",
            paddingTop: "10px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "8pt", color: "#999" }}>
            Generated via TalentNet Profile -{" "}
            {new Date().toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
    );
  },
);

// Styles Helper untuk merapikan kode
const styles = {
  sectionTitle: {
    fontSize: "12pt",
    fontWeight: "bold",
    color: "#ea580c",
    borderBottom: "1px solid #eee",
    paddingBottom: "3px",
    marginBottom: "10px",
    textTransform: "uppercase",
  },
  bodyText: {
    fontSize: "10pt",
    lineHeight: "1.5",
    textAlign: "justify",
    margin: 0,
  },
  skillBadge: {
    fontSize: "8.5pt",
    padding: "3px 10px",
    backgroundColor: "#f3f4f6",
    borderRadius: "4px",
    border: "1px solid #e5e7eb",
  },
  listItem: {
    fontSize: "10pt",
    marginBottom: "5px",
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px dotted #ddd",
    paddingBottom: "2px",
  },
  awardCard: {
    marginBottom: "8px",
    padding: "8px",
    borderLeft: "3px solid #f59e0b",
    backgroundColor: "#fffbeb",
  },
};

ResumePDFTemplate.displayName = "ResumePDFTemplate";

export default ResumePDFTemplate;
