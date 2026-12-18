export default function FooterCompact() {
  return (
    <footer
      style={{
        background: "var(--ink)",
        color: "var(--surface-100)",
        borderTop: "1px solid #333333",
      }}
    >
      <div
        className="wrap"
        style={{
          paddingTop: "40px",
          paddingBottom: "40px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "24px",
          fontSize: "15px",
        }}
      >
        <span
          style={{
            fontFamily: "Archivo,system-ui,sans-serif",
            fontWeight: "800",
            fontSize: "22px",
          }}
        >
          nawzajem
        </span>
        <span>[E-MAIL] · [TELEFON]</span>
      </div>
    </footer>
  );
}
