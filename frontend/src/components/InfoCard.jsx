export default function InfoCard({ title, content }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "16px",
      boxShadow: "2px 2px 5px rgba(0,0,0,0.05)",
      transition: "0.2s"
    }}>
      <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "8px" }}>{title}</h3>
      <p style={{ fontSize: "14px" }}>{content}</p>
    </div>
  );
}
