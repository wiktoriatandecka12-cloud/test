import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--surface-100)" }}>
      <div
        className="wrap"
        style={{
          paddingTop: "56px",
          paddingBottom: "56px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "32px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "Archivo,system-ui,sans-serif",
              fontWeight: "800",
              fontSize: "28px",
            }}
          >
            nawzajem
          </div>
          <p style={{ margin: "12px 0 0", fontSize: "15px" }}>
            Karty konwersacyjne do rozmów z ważnymi osobami.
          </p>
        </div>
        <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", fontSize: "16px" }}>
          <Link href="/services">Usługi</Link>
          <Link href="/about">O nas</Link>
          <Link href="/contact">Kontakt</Link>
        </div>
        <p style={{ margin: "0", fontSize: "15px" }}>[E-MAIL] · [TELEFON]</p>
      </div>
    </footer>
  );
}
