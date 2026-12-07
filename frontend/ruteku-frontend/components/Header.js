import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import { FaBusAlt } from "react-icons/fa"; // Ikon bus yang lebih macho dan kuat

export default function Header() {
  return (
    <header
      style={{
        background: "#ffffff", // Warna putih
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)", // Tambah bayangan biar lebih elegan
      }}
    >
      {/* Logo dan Nama */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FaBusAlt size={28} color="#007bff" /> {/* Ikon bus yang lebih macho */}
        <h1 style={{ fontSize: "20px", fontWeight: "bold" }}>
          <Link href="/">RuteKu</Link>
        </h1>
      </div>

      {/* Navigasi */}
      <nav>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "20px",
            margin: "0",
            padding: "0",
            alignItems: "center",
          }}
        >
          <li>
            <Link href="/pencarian">Pencarian</Link>
          </li>
          <li>
            <Link href="/rute">Rute</Link>
          </li>
          <li>
            <Link href="/jadwal">Jadwal</Link>
          </li>
          <li>
            <Link href="/kontak">Kontak</Link>
          </li>

          {/* Ikon Search di Pojok Kanan */}
          <li style={{ cursor: "pointer" }}>
            <FiSearch size={20} />
          </li>
        </ul>
      </nav>
    </header>
  );
}
