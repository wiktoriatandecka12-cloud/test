import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import FooterCompact from "@/components/FooterCompact";

export const metadata: Metadata = { title: "Usługi | nawzajem" };

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="wrap" style={{ paddingTop: "72px", paddingBottom: "72px" }}>
          <p
            style={{
              fontWeight: "600",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              fontSize: "14px",
              margin: "0 0 20px",
            }}
          >
            Usługi
          </p>
          <h1 style={{ fontSize: "76px", maxWidth: "900px" }}>
            Karty, pakiety i warsztaty dla lepszych rozmów
          </h1>
          <p style={{ fontSize: "21px", lineHeight: "1.5", margin: "28px 0 0", maxWidth: "640px" }}>
            Wybierz formę, która pasuje do Waszej relacji. Każda zaczyna się od pytania, które
            trudno zadać na co dzień.
          </p>
        </section>

        <section className="wrap" style={{ paddingBottom: "104px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
            <div
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "40px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "3 / 2",
                  background: "var(--red-500)",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  boxSizing: "border-box",
                }}
              >
                Zdjęcie: pudełko zestawu
              </div>
              <h2 style={{ fontSize: "32px" }}>Zestaw nawzajem</h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [LICZBA] kart z pytaniami do rozmów w parach, rodzinach i z przyjaciółmi.
              </p>
              <p
                style={{
                  margin: "auto 0 0",
                  fontFamily: "Archivo,system-ui,sans-serif",
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                [CENA] zł
              </p>
              <Link className="btn btn-main" href="/contact" style={{ textAlign: "center" }}>
                Zamów zestaw
              </Link>
            </div>
            <div
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "40px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                background: "var(--purple-700)",
                color: "#ffffff",
              }}
            >
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "3 / 2",
                  background: "var(--orange-400)",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  color: "var(--ink)",
                  boxSizing: "border-box",
                }}
              >
                Zdjęcie: para przy stole
              </div>
              <h2 style={{ fontSize: "32px" }}>Pakiet dla par</h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Zestaw plus dodatkowe karty na rocznicę, wspólne plany i trudniejsze tematy, które
                warto poruszyć razem.
              </p>
              <p
                style={{
                  margin: "auto 0 0",
                  fontFamily: "Archivo,system-ui,sans-serif",
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                [CENA] zł
              </p>
              <Link className="btn btn-main" href="/contact" style={{ textAlign: "center" }}>
                Wybierz pakiet
              </Link>
            </div>
            <div
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "40px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "3 / 2",
                  background: "var(--teal-500)",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  boxSizing: "border-box",
                }}
              >
                Zdjęcie: warsztat w zespole
              </div>
              <h2 style={{ fontSize: "32px" }}>Warsztaty dla zespołów</h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Poprowadzimy sesję dla zespołu, która buduje zaufanie i lepszą komunikację. Czas
                trwania i liczba osób do ustalenia.
              </p>
              <p
                style={{
                  margin: "auto 0 0",
                  fontFamily: "Archivo,system-ui,sans-serif",
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                Wycena indywidualna
              </p>
              <Link className="btn btn-ghost" href="/contact" style={{ textAlign: "center" }}>
                Zapytaj o warsztat
              </Link>
            </div>
          </div>
        </section>

        <section style={{ background: "var(--red-500)" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "96px",
              paddingBottom: "96px",
              display: "flex",
              flexWrap: "wrap",
              gap: "56px",
            }}
          >
            <div style={{ flex: "1 1 360px", minWidth: "0" }}>
              <h2 style={{ fontSize: "44px" }}>Co dostajesz w każdym zestawie</h2>
              <p style={{ fontSize: "18px", lineHeight: "1.55", margin: "24px 0 0" }}>
                Wszystko, czego potrzeba, żeby zacząć od razu, bez przygotowań.
              </p>
            </div>
            <ul
              style={{
                flex: "1 1 420px",
                minWidth: "0",
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                fontSize: "18px",
              }}
            >
              <li style={{ borderTop: "2px solid var(--ink)", paddingTop: "20px" }}>
                Karty z pytaniami w wersji dla par, rodzin lub przyjaciół
              </li>
              <li style={{ borderTop: "2px solid var(--ink)", paddingTop: "20px" }}>
                Krótka instrukcja i propozycje sposobów gry
              </li>
              <li style={{ borderTop: "2px solid var(--ink)", paddingTop: "20px" }}>
                Puste karty na własne pytania
              </li>
              <li style={{ borderTop: "2px solid var(--ink)", paddingTop: "20px" }}>
                Wsparcie e-mailowe po zakupie: [CZAS ODPOWIEDZI]
              </li>
            </ul>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "104px", paddingBottom: "104px" }}>
          <h2 style={{ fontSize: "44px", marginBottom: "48px" }}>Najczęściej pytacie o</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>
                Czy to nadaje się dla dzieci?
              </h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: zakres wiekowy zestawu]
              </p>
            </div>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>Ile osób może grać?</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: liczba osób w grze]
              </p>
            </div>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>
                Czy mogę zamówić zestaw na prezent?
              </h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: opakowanie na prezent i wysyłka]
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "var(--ink)", color: "var(--surface-100)" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "88px",
              paddingBottom: "88px",
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h2 style={{ fontSize: "48px", flex: "1 1 480px", minWidth: "0" }}>
              Nie wiecie, który zestaw wybrać?
            </h2>
            <Link className="btn btn-main" href="/contact">
              Napisz do nas
            </Link>
          </div>
        </section>
      </main>
      <FooterCompact />
    </>
  );
}
