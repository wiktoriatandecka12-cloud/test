import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div style={{ background: "var(--red-500)", height: "8px" }}></div>
      <nav
        className="wrap"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          paddingTop: "24px",
          paddingBottom: "24px",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "Archivo,system-ui,sans-serif",
            fontWeight: "800",
            fontSize: "26px",
            textDecoration: "none",
          }}
        >
          nawzajem
        </Link>
        <div
          style={{
            display: "flex",
            gap: "28px",
            alignItems: "center",
            flexWrap: "wrap",
            fontSize: "16px",
            fontWeight: "500",
          }}
        >
          <Link href="/">Start</Link>
          <Link href="/services">Usługi</Link>
          <Link href="/about">O nas</Link>
          <Link href="/contact">Kontakt</Link>
          <Link className="btn btn-main" href="/contact" style={{ padding: "12px 22px" }}>
            Zamów karty
          </Link>
        </div>
      </nav>
    </header>
  );
}
