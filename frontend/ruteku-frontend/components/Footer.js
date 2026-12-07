export default function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "15px",
        background: "#e0f2ff",
        color: "#003366",
        marginTop: "20px",
      }}
    >
      <p>© {new Date().getFullYear()} RuteKu. Semua Hak Dilindungi.</p>
      {/* Logo Teknologi */}
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <img src="/React-icon.svg" alt="React.js" width="40" />
        <img src="/Nextjs-logo.svg" alt="Next.js" width="40" />
        <img src="/Node.js_logo.svg" alt="Node.js" width="40" />
        <img src="/MySQL_logo.svg" alt="MySQL" width="40" />
      </div>
    </footer>
  );
}
