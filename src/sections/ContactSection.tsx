

// const INPUT_FIELDS = ["Họ và tên", "Email của bạn"] as const;

// export function ContactSection() {
//   return (
//     <section id="contact" className="section">
//       <div className="container">
//         <div className="section-title">Contact Me</div>
//         <div className="section-divider" />
//         <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
//           {/* Contact info */}
//           <div>
//             <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: "40px", fontSize: "15px" }}>
//               Hãy liên hệ với tôi, tôi sẽ phản hồi trong vòng 24h!
//             </p>
//             {CONTACT_INFO.map((c) => (
//               <div
//                 key={c.label}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "16px",
//                   marginBottom: "20px",
//                   padding: "16px 20px",
//                   borderRadius: "12px",
//                   background: "rgba(255,255,255,0.03)",
//                   border: "1px solid rgba(255,255,255,0.07)",
//                 }}
//               >
//                 <span style={{ fontSize: "22px" }}>{c.icon}</span>
//                 <div>
//                   <div style={{ fontSize: "11px", color: "#fff", letterSpacing: "0.08em" }}>
//                     {c.label.toUpperCase()}
//                   </div>
//                   <div style={{ fontSize: "14px", color: "#fff", fontWeight: 500 }}>{c.value}</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Contact form */}
//           <div
//             style={{
//               padding: "36px",
//               borderRadius: "20px",
//               background: "rgba(255,255,255,0.03)",
//               border: "1px solid rgba(255,255,255,0.07)",
//             }}
//           >
//             {INPUT_FIELDS.map((placeholder) => (
//               <div key={placeholder} style={{ marginBottom: "16px" }}>
//                 <input
//                   type={placeholder === "Email của bạn" ? "email" : "text"}
//                   placeholder={placeholder}
//                   style={{
//                     width: "100%",
//                     padding: "14px 16px",
//                     borderRadius: "10px",
//                     background: "rgba(255,255,255,0.05)",
//                     border: "1px solid rgba(255,255,255,0.1)",
//                     color: "#e2e8f0",
//                     fontSize: "14px",
//                     fontFamily: "'Space Grotesk', sans-serif",
//                     outline: "none",
//                   }}
//                   onFocus={(e) => {
//                     (e.target as HTMLInputElement).style.borderColor = "rgba(0,229,255,0.5)";
//                     (e.target as HTMLInputElement).style.background = "rgba(0,229,255,0.05)";
//                   }}
//                   onBlur={(e) => {
//                     (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)";
//                     (e.target as HTMLInputElement).style.background = "rgba(255,255,255,0.05)";
//                   }}
//                 />
//               </div>
//             ))}
//             <div style={{ marginBottom: "16px" }}>
//               <textarea
//                 rows={5}
//                 placeholder="Nội dung tin nhắn..."
//                 style={{
//                   width: "100%",
//                   padding: "14px 16px",
//                   borderRadius: "10px",
//                   background: "rgba(255,255,255,0.05)",
//                   border: "1px solid rgba(255,255,255,0.1)",
//                   color: "#e2e8f0",
//                   fontSize: "14px",
//                   fontFamily: "'Space Grotesk', sans-serif",
//                   outline: "none",
//                   resize: "vertical",
//                 }}
//                 onFocus={(e) => {
//                   (e.target as HTMLTextAreaElement).style.borderColor = "rgba(0,229,255,0.5)";
//                   (e.target as HTMLTextAreaElement).style.background = "rgba(0,229,255,0.05)";
//                 }}
//                 onBlur={(e) => {
//                   (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,255,255,0.1)";
//                   (e.target as HTMLTextAreaElement).style.background = "rgba(255,255,255,0.05)";
//                 }}
//               />
//             </div>
//             <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
//               Gửi tin nhắn 
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
const CONTACT_INFO = [
  { icon: "📧", label: "Email", value: "phungthethang1607@gmail.com" },
  { icon: "📱", label: "Phone", value: "0347826929" },
  { icon: "📍", label: "Location", value: "Hà Nội, Việt Nam" },
];

const INPUT_FIELDS = ["Họ và tên", "Email của bạn"] as const;

export function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-title">Contact Me</div>
        <div className="section-divider" />
        <div className="contact-grid">
          {/* Contact info */}
          <div>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: "40px", fontSize: "15px" }}>
              Hãy liên hệ với tôi, tôi sẽ phản hồi trong vòng 24h!
            </p>
            {CONTACT_INFO.map((c) => (
              <div
                key={c.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <span style={{ fontSize: "22px", flexShrink: 0 }}>{c.icon}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "11px", color: "#64748b", letterSpacing: "0.08em", marginBottom: "2px" }}>
                    {c.label.toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#e2e8f0",
                      fontWeight: 500,
                      wordBreak: "break-word",
                    }}
                  >
                    {c.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div
            style={{
              padding: "32px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {INPUT_FIELDS.map((placeholder) => (
              <input
                key={placeholder}
                type={placeholder === "Email của bạn" ? "email" : "text"}
                placeholder={placeholder}
                className="footer-input"
              />
            ))}
            <textarea
              rows={5}
              placeholder="Nội dung tin nhắn..."
              className="footer-input"
              style={{ resize: "vertical" }}
            />
            <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Gửi tin nhắn
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: "60px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            textAlign: "center",
            color: "#64748b",
            fontSize: "13px",
          }}
        >
          Made with ❤ by @thethang · {new Date().getFullYear()}
        </div>
      </div>
    </section>
  );
}