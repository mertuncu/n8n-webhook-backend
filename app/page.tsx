export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f6f7f9",
        color: "#172033",
      }}
    >
      <section
        style={{
          width: "min(680px, calc(100% - 40px))",
          padding: "32px",
          borderRadius: "16px",
          background: "#ffffff",
          boxShadow: "0 10px 30px rgba(23, 32, 51, 0.08)",
        }}
      >
        <h1 style={{ marginTop: 0 }}>n8n Webhook API</h1>
        <p>API canlı ve kullanılabilir durumda.</p>
        <p>
          Verileri almak için:{" "}
          <code>/api/webhook/receive</code>
        </p>
        <p>
          n8n workflow&apos;unu tetiklemek için:{" "}
          <code>/api/webhook/trigger</code>
        </p>
      </section>
    </main>
  );
}
