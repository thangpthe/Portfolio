const PERSONAL_INFO = [
  { label: "Tên", value: "Phùng Thế Thăng" },
  { label: "Email", value: "phungthethang1607@gmail.com" },
  { label: "Phone", value: "0347826929" },
  { label: "Location", value: "Hà Nội, Việt Nam" },
];

export function AboutSection() {
  return (
    <section id="about" className="section" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="container">
        <div className="section-title">About Me</div>
        <div className="section-divider" />
        <div className="grid-2" style={{ alignItems: "center", gap: "60px" }}>
          {/* Avatar card */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "300px" }}>
              <div
                style={{
                  width: "300px",
                  height: "300px",
                  borderRadius: "24px",
                  background: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))",
                  border: "1px solid rgba(0,229,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "100px",
                  animation: "float 4s ease-in-out infinite",
                }}
              >
                👨‍💻
              </div>
              {/* Decorative rings */}
              <div
                style={{
                  position: "absolute",
                  top: "-16px",
                  right: "-16px",
                  width: "80px",
                  height: "80px",
                  border: "2px dashed rgba(0,229,255,0.3)",
                  borderRadius: "50%",
                  animation: "spin-slow 8s linear infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "-12px",
                  left: "-12px",
                  width: "50px",
                  height: "50px",
                  background: "rgba(124,58,237,0.3)",
                  borderRadius: "12px",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(124,58,237,0.4)",
                }}
              />
            </div>
          </div>

          {/* Text content */}
          <div>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: 700,
                marginBottom: "16px",
                background: "linear-gradient(135deg, #f1f5f9, #94a3b8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Full-Stack Web Developer
            </h3>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: "16px", fontSize: "15px" }}>
              Tôi là một lập trình viên Full-Stack đam mê tạo ra những sản phẩm không chỉ hoạt động tốt mà còn có giao diện đẹp và trải nghiệm người dùng tuyệt vời.
            </p>
            

            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "32px" }}
            >
              {PERSONAL_INFO.map((info) => (
                <div key={info.label}>
                  <div style={{ fontSize: "11px", color: "#475569", letterSpacing: "0.08em", marginBottom: "4px" }}>
                    {info.label.toUpperCase()}
                  </div>
                  <div style={{ fontSize: "14px", color: "#e2e8f0", fontWeight: 500 }}>{info.value}</div>
                </div>
              ))}
            </div>

            <a href="#" className="btn-primary" style={{ display: "inline-flex" }} download>
              ↓ Tải CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
