import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Log to console for debugging; do not expose to user in production.
    console.error("[ErrorBoundary] Caught error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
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
          <div style={{ maxWidth: 480 }}>
            <h1
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 450,
                letterSpacing: "-0.02em",
                margin: "0 0 1rem",
              }}
            >
              Algo deu errado.
            </h1>
            <p
              style={{
                fontFamily: "Manrope, sans-serif",
                fontSize: "0.95rem",
                color: "#665e51",
                lineHeight: 1.7,
                margin: "0 0 2rem",
              }}
            >
              Pedimos desculpas pelo inconveniente. Por favor, tente
              recarregar a página.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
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
              }}
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
