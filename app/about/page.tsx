import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "O nas | nawzajem" };

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "56px",
            alignItems: "center",
            paddingTop: "72px",
            paddingBottom: "96px",
          }}
        >
          <div style={{ flex: "1 1 480px", minWidth: "0" }}>
            <p
              style={{
                fontWeight: "600",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                fontSize: "14px",
                margin: "0 0 20px",
              }}
            >
              O nas
            </p>
            <h1 style={{ fontSize: "76px" }}>
              Wierzymy, że najciekawsze rozmowy są jeszcze przed nami
            </h1>
            <p
              style={{ fontSize: "21px", lineHeight: "1.5", margin: "28px 0 0", maxWidth: "560px" }}
            >
              nawzajem powstało z prostej obserwacji: znamy ludzi, których kochamy, a wciąż zadajemy
              im te same pytania.
            </p>
          </div>
          <div
            data-picture-slot=""
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              width: "100%",
              aspectRatio: "4 / 3",
              background: "var(--teal-500)",
              borderRadius: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
              color: "var(--ink)",
              boxSizing: "border-box",
            }}
          >
            Zdjęcie: zespół lub założyciele
          </div>
        </section>

        <section style={{ background: "var(--purple-700)", color: "#ffffff" }}>
          <div className="wrap" style={{ paddingTop: "88px", paddingBottom: "88px" }}>
            <h2 style={{ fontSize: "44px", maxWidth: "760px" }}>Nasza misja</h2>
            <p
              style={{ fontSize: "20px", lineHeight: "1.6", maxWidth: "780px", margin: "28px 0 0" }}
            >
              Pomagać ludziom mówić o tym, co naprawdę ważne, w atmosferze ciekawości i
              bezpieczeństwa. [OPIS MISJI OD ZAŁOŻYCIELA]
            </p>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "104px", paddingBottom: "104px" }}>
          <h2 style={{ fontSize: "44px", marginBottom: "56px" }}>Czym się kierujemy</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "36px",
                boxSizing: "border-box",
              }}
            >
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Ciekawość</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Pytamy, bo chcemy wiedzieć więcej, a nie po to, by kogoś ocenić.
              </p>
            </div>
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "36px",
                boxSizing: "border-box",
              }}
            >
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Uważność</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Każda odpowiedź jest dobra, także ta, która jest krótka albo milcząca.
              </p>
            </div>
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "0",
                border: "2px solid var(--ink)",
                borderRadius: "20px",
                padding: "36px",
                boxSizing: "border-box",
              }}
            >
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Bezpieczeństwo</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Każdy decyduje, na jakie pytania odpowiada i kiedy przechodzi dalej.
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "var(--red-500)" }}>
          <div className="wrap" style={{ paddingTop: "96px", paddingBottom: "96px" }}>
            <h2 style={{ fontSize: "44px", marginBottom: "56px" }}>Zespół</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  data-picture-slot=""
                  style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    background: "var(--surface-100)",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    boxSizing: "border-box",
                  }}
                >
                  Zdjęcie: osoba 1
                </div>
                <h3 style={{ fontSize: "24px", margin: "20px 0 6px" }}>[IMIĘ I NAZWISKO]</h3>
                <p style={{ margin: "0", fontSize: "16px" }}>[ROLA]</p>
              </div>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  data-picture-slot=""
                  style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    background: "var(--surface-100)",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    boxSizing: "border-box",
                  }}
                >
                  Zdjęcie: osoba 2
                </div>
                <h3 style={{ fontSize: "24px", margin: "20px 0 6px" }}>[IMIĘ I NAZWISKO]</h3>
                <p style={{ margin: "0", fontSize: "16px" }}>[ROLA]</p>
              </div>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  data-picture-slot=""
                  style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    background: "var(--surface-100)",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    boxSizing: "border-box",
                  }}
                >
                  Zdjęcie: osoba 3
                </div>
                <h3 style={{ fontSize: "24px", margin: "20px 0 6px" }}>[IMIĘ I NAZWISKO]</h3>
                <p style={{ margin: "0", fontSize: "16px" }}>[ROLA]</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="wrap"
          style={{
            paddingTop: "104px",
            paddingBottom: "104px",
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h2 style={{ fontSize: "48px", flex: "1 1 480px", minWidth: "0" }}>
            Chcesz porozmawiać o zestawie lub współpracy?
          </h2>
          <Link className="btn btn-main" href="/contact">
            Skontaktuj się
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
