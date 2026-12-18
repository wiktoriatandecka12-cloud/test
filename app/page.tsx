import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "nawzajem: karty konwersacyjne" };

export default function HomePage() {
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
              Karty konwersacyjne
            </p>
            <h1 style={{ fontSize: "84px" }}>Czego jeszcze o sobie nie wiemy?</h1>
            <p
              style={{
                fontSize: "21px",
                lineHeight: "1.5",
                margin: "28px 0 36px",
                maxWidth: "560px",
              }}
            >
              Pytania, które pomagają naprawdę poznać partnera, rodzinę i przyjaciół, także tych, z
              którymi znasz się od lat.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link className="btn btn-main" href="/contact">
                Zamów zestaw
              </Link>
              <Link className="btn btn-ghost" href="/services">
                Zobacz usługi
              </Link>
            </div>
            <p style={{ margin: "32px 0 0", fontSize: "15px" }}>
              [LICZBA] pytań · gra dla [LICZBA]–[LICZBA] osób · wersja dla par i rodzin
            </p>
          </div>
          <div
            data-picture-slot=""
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              width: "100%",
              aspectRatio: "4 / 5",
              background: "var(--red-500)",
              borderRadius: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--ink)",
              fontWeight: "600",
              boxSizing: "border-box",
            }}
          >
            Zdjęcie: zestaw kart na stole
          </div>
        </section>

        <section style={{ background: "var(--purple-700)", color: "#ffffff" }}>
          <div
            className="wrap"
            style={{ paddingTop: "88px", paddingBottom: "88px", textAlign: "center" }}
          >
            <h2 style={{ fontSize: "52px", maxWidth: "880px", margin: "0 auto" }}>
              Można znać kogoś latami i wciąż go nie znać.
            </h2>
            <p
              style={{
                fontSize: "20px",
                lineHeight: "1.5",
                maxWidth: "640px",
                margin: "28px auto 0",
              }}
            >
              nawzajem zamienia codzienne rozmowy w szczere pytania. Bez presji, za to z
              ciekawością.
            </p>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "104px", paddingBottom: "104px" }}>
          <h2 style={{ fontSize: "44px", marginBottom: "56px" }}>Dla każdej relacji</h2>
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
              <div
                style={{
                  height: "8px",
                  width: "56px",
                  background: "var(--orange-400)",
                  borderRadius: "4px",
                  marginBottom: "28px",
                }}
              ></div>
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Dla par</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Pytania, które pokazują, co sprawia, że druga osoba czuje się najlepiej, także po
                latach razem.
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
              <div
                style={{
                  height: "8px",
                  width: "56px",
                  background: "var(--teal-500)",
                  borderRadius: "4px",
                  marginBottom: "28px",
                }}
              ></div>
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Dla rodziny</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Rozmowy przy stole, które wychodzą poza „jak minął dzień” i dają dzieciom i dorosłym
                okazję do słuchania.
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
              <div
                style={{
                  height: "8px",
                  width: "56px",
                  background: "var(--purple-700)",
                  borderRadius: "4px",
                  marginBottom: "28px",
                }}
              ></div>
              <h3 style={{ fontSize: "28px", marginBottom: "16px" }}>Dla przyjaciół</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                Wieczór, w którym nikt nie musi udawać. Pytania prowadzą, a Wy odkrywacie nowe
                rzeczy o sobie.
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "var(--red-500)" }}>
          <div className="wrap" style={{ paddingTop: "96px", paddingBottom: "96px" }}>
            <h2 style={{ fontSize: "44px", marginBottom: "56px" }}>Jak to działa</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  style={{
                    fontFamily: "Archivo,system-ui,sans-serif",
                    fontWeight: "800",
                    fontSize: "64px",
                  }}
                >
                  01
                </div>
                <h3 style={{ fontSize: "26px", margin: "16px 0 12px" }}>Wybierz zestaw</h3>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                  Wybierz wersję dla par, rodziny lub przyjaciół.
                </p>
              </div>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  style={{
                    fontFamily: "Archivo,system-ui,sans-serif",
                    fontWeight: "800",
                    fontSize: "64px",
                  }}
                >
                  02
                </div>
                <h3 style={{ fontSize: "26px", margin: "16px 0 12px" }}>Usiądźcie razem</h3>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                  Każdy wyciąga kartę i odpowiada szczerze, we własnym tempie.
                </p>
              </div>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <div
                  style={{
                    fontFamily: "Archivo,system-ui,sans-serif",
                    fontWeight: "800",
                    fontSize: "64px",
                  }}
                >
                  03
                </div>
                <h3 style={{ fontSize: "26px", margin: "16px 0 12px" }}>Odkrywajcie dalej</h3>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                  Pytania prowadzą do kolejnych, a rozmowa sama się pogłębia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section style={{ background: "var(--orange-400)" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "96px",
              paddingBottom: "96px",
              display: "flex",
              flexWrap: "wrap",
              gap: "48px",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ flex: "1 1 420px", minWidth: "0" }}>
              <h2 style={{ fontSize: "48px" }}>Dołącz do listy premierowej</h2>
              <p style={{ fontSize: "19px", lineHeight: "1.5", margin: "20px 0 0" }}>
                Dostaniesz zapowiedź premiery i [KOD RABATOWY] na pierwsze zamówienie.
              </p>
            </div>
            <form
              style={{
                flex: "1 1 420px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
              action="#"
            >
              <label htmlFor="lead-email" style={{ fontWeight: "600" }}>
                Adres e-mail
              </label>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <input
                  id="lead-email"
                  type="email"
                  placeholder="twoj@email.pl"
                  style={{
                    flex: "1 1 240px",
                    minWidth: "0",
                    padding: "16px 20px",
                    borderRadius: "999px",
                    border: "2px solid var(--ink)",
                    fontSize: "17px",
                    background: "var(--surface-100)",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  type="button"
                  className="btn"
                  style={{
                    background: "var(--ink)",
                    color: "var(--surface-100)",
                    border: "0",
                    cursor: "pointer",
                  }}
                >
                  Zapisz się
                </button>
              </div>
              <p style={{ fontSize: "14px", margin: "0" }}>
                Wyślemy tylko informacje o premierze. Bez spamu, wypiszesz się jednym kliknięciem.
              </p>
            </form>
          </div>
        </section>

        <section
          className="wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
            paddingTop: "104px",
            paddingBottom: "104px",
          }}
        >
          <div
            data-picture-slot=""
            style={{
              flex: "0 1 360px",
              width: "100%",
              aspectRatio: "1 / 1",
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
            Zdjęcie: klientka lub klient
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            <p
              style={{
                fontFamily: "Archivo,system-ui,sans-serif",
                fontSize: "36px",
                lineHeight: "1.25",
                fontWeight: "700",
                margin: "0",
              }}
            >
              „[CYTAT Z OPINII KLIENTA]”
            </p>
            <p style={{ margin: "24px 0 0", fontWeight: "600" }}>[IMIĘ], [MIASTO]</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
