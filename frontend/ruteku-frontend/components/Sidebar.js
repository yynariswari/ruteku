import Link from "next/link";
import {
  FiSearch,
  FiMapPin,
  FiClock,
  FiTrendingUp,
  FiNavigation,
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "250px",
        height: "100vh",
        position: "fixed",
        top: "0",
        left: "0",
        background: "#f8f9fa",
        padding: "20px",
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px", fontSize: "18px", color: "#333" }}>
        Menu Navigasi
      </h2>

      <nav style={{ width: "100%" }}>
        <ul style={{ listStyle: "none", padding: "0", width: "100%" }}>
          <SidebarItem
            href="/pencarian"
            icon={<FiSearch />}
            label="Pencarian Rute"
          />
          <SidebarItem
            href="/realtime"
            icon={<FiNavigation />}
            label="Informasi Realtime"
          />
          <SidebarItem
            href="/rute-populer"
            icon={<FiTrendingUp />}
            label="Daftar Rute Populer"
          />
          <SidebarItem
            href="/jadwal-terdekat"
            icon={<FiClock />}
            label="Jadwal Terdekat"
          />
          <SidebarItem
            href="/peta"
            icon={<FiMapPin />}
            label="Peta Stasiun / Rute"
          />
        </ul>
      </nav>
    </aside>
  );
}

// Komponen untuk item menu sidebar
function SidebarItem({ href, icon, label }) {
  return (
    <li
      style={{
        marginBottom: "15px",
        textAlign: "center",
      }}
    >
      <Link href={href} style={{ textDecoration: "none", color: "#333" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <img src={icon} alt={label} width="30" height="30" />
          <span style={{ marginTop: "5px", fontSize: "14px" }}>{label}</span>
        </div>
      </Link>
    </li>
  );
}
