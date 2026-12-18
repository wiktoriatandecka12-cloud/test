import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Kontakt | nawzajem" };

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="wrap" style={{ paddingTop: "72px", paddingBottom: "48px" }}>
          <p
            style={{
              fontWeight: "600",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              fontSize: "14px",
              margin: "0 0 20px",
            }}
          >
            Kontakt
          </p>
          <h1 style={{ fontSize: "76px", maxWidth: "880px" }}>
            Napisz, a odpowiemy w ciągu [CZAS ODPOWIEDZI]
          </h1>
        </section>

        <section
          className="wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            paddingBottom: "104px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              flex: "1 1 380px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>E-mail</h2>
              <p style={{ margin: "0", fontSize: "18px" }}>[E-MAIL]</p>
            </div>
            <div>
              <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>Telefon</h2>
              <p style={{ margin: "0", fontSize: "18px" }}>[TELEFON]</p>
            </div>
            <div>
              <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>Godziny kontaktu</h2>
              <p style={{ margin: "0", fontSize: "18px" }}>[GODZINY]</p>
            </div>
            <div
              data-picture-slot=""
              style={{
                width: "100%",
                aspectRatio: "16 / 9",
                background: "var(--red-500)",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "600",
                boxSizing: "border-box",
              }}
            >
              Zdjęcie: zestaw kart w dłoniach
            </div>
          </div>

          <form
            action="#"
            style={{
              flex: "1 1 460px",
              minWidth: "0",
              border: "2px solid var(--ink)",
              borderRadius: "20px",
              padding: "40px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              background: "#ffffff",
            }}
          >
            <h2 style={{ fontSize: "32px" }}>Wyślij wiadomość</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="c-name" style={{ fontWeight: "600" }}>
                Imię
              </label>
              <input
                id="c-name"
                className="field"
                type="text"
                autoComplete="given-name"
                placeholder="Jak mamy się do Ciebie zwracać?"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="c-email" style={{ fontWeight: "600" }}>
                E-mail
              </label>
              <input
                id="c-email"
                className="field"
                type="email"
                autoComplete="email"
                placeholder="twoj@email.pl"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="c-topic" style={{ fontWeight: "600" }}>
                Temat
              </label>
              <select id="c-topic" className="field">
                <option>Zamówienie zestawu</option>
                <option>Pakiet dla par</option>
                <option>Warsztaty dla zespołów</option>
                <option>Współpraca lub sprzedaż hurtowa</option>
                <option>Inne</option>
              </select>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="c-msg" style={{ fontWeight: "600" }}>
                Wiadomość
              </label>
              <textarea
                id="c-msg"
                className="field"
                rows={5}
                placeholder="Napisz, czego szukasz i dla kogo będzie zestaw."
              ></textarea>
            </div>
            <label
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "flex-start",
                fontSize: "15px",
                lineHeight: "1.5",
              }}
            >
              <input type="checkbox" style={{ marginTop: "4px", width: "18px", height: "18px" }} />
              <span>
                Zgadzam się na kontakt w sprawie mojego zapytania. [LINK DO POLITYKI PRYWATNOŚCI]
              </span>
            </label>
            <button
              type="button"
              className="btn btn-main"
              style={{ border: "0", cursor: "pointer", width: "100%" }}
            >
              Wyślij zapytanie
            </button>
          </form>
        </section>

        <section style={{ background: "var(--red-500)" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "88px",
              paddingBottom: "88px",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
            }}
          >
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>Ile trwa dostawa?</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: czas dostawy]
              </p>
            </div>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>Czy mogę zwrócić zestaw?</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: zasady zwrotu]
              </p>
            </div>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>Czy oferujecie fakturę?</h3>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55" }}>
                [ODPOWIEDŹ: faktury i dane do faktury]
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
