import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3ede2",
        color: "#201f1b",
        fontFamily: "Fraunces, serif",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#a94f32",
            marginBottom: 24,
          }}
        >
          Celeiro Garden
        </p>
        <h1
          style={{
            fontSize: "clamp(5rem, 14vw, 10rem)",
            fontWeight: 300,
            lineHeight: 0.85,
            margin: "0 0 0.15em",
            letterSpacing: "-0.06em",
          }}
        >
          404
        </h1>
        <h2
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 450,
            margin: "0 0 1rem",
            color: "#19372b",
          }}
        >
          Página não encontrada.
        </h2>
        <p
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: 0.95,
            color: "#665e51",
            lineHeight: 1.7,
            margin: "0 0 2.5rem",
            maxWidth: 400,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Parece que a página que você procura foi movida ou removida. Que tal
          voltar para o início?
        </p>
        <button
          onClick={() => setLocation("/")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "14px 28px",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#fff",
            background: "#a94f32",
            border: "none",
            borderRadius: 28,
            cursor: "pointer",
            transition: "background 180ms ease",
          }}
        >
          Voltar ao Celeiro
        </button>
      </div>
    </div>
  );
}
