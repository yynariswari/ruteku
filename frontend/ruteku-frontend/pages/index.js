import { useState } from "react";
import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  const [query, setQuery] = useState("");
  const [routes, setRoutes] = useState([]);
  const [stasiunAsal, setStasiunAsal] = useState("");
  const [stasiunTujuan, setStasiunTujuan] = useState("");

  // Data dummy rute
  const dummyRoutes = [
    {
      id: 1,
      name: "TransJakarta Koridor 1",
      transport_type: "Bus",
      city: "Jakarta",
    },
    {
      id: 2,
      name: "Commuter Line Red",
      transport_type: "Kereta",
      city: "Jakarta",
    },
    { id: 3, name: "MRT Jakarta", transport_type: "MRT", city: "Jakarta" },
  ];

  // Fungsi mencari rute berdasarkan query
  const handleSearch = () => {
    if (!stasiunAsal || !stasiunTujuan) {
      alert("Silakan pilih stasiun asal dan tujuan!");
      return;
    }

    const results = dummyRoutes.filter((route) =>
      route.city.toLowerCase().includes(stasiunAsal.toLowerCase())
    );

    setRoutes(results);
  };

  return (
    <div>
      <Head>
        <title>RuteKu - Cari Rute Transportasi</title>
      </Head>

      <Header />

      <main style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {/* Bagian Kiri (Form Pencarian) */}
        <div
          style={{
            flex: "1",
            maxWidth: "33%",
            background: "#ffffff",
            padding: "20px",
            //borderRadius: "10px",
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
            border: "1px solid #ddd",
            height: "100%", // Menjaga tinggi tetap penuh
          }}
        >
          <h2
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              marginBottom: "15px",
              color: "#333",
              textAlign: "center",
            }}
          >
            🔍 Temukan rutemu!
          </h2>

          {/* Form Pencarian */}
          <div style={{ marginBottom: "10px" }}>
            <label
              style={{
                fontWeight: "bold",
                display: "block",
                marginBottom: "5px",
              }}
            >
              Stasiun Asal
            </label>
            <select
              value={stasiunAsal}
              onChange={(e) => setStasiunAsal(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                backgroundColor: "#f9f9f9",
              }}
            >
              <option value="">Pilih stasiun asal...</option>
              <option value="jakarta">Jakarta</option>
              <option value="bandung">Bandung</option>
            </select>
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label
              style={{
                fontWeight: "bold",
                display: "block",
                marginBottom: "5px",
              }}
            >
              Stasiun Tujuan
            </label>
            <select
              value={stasiunTujuan}
              onChange={(e) => setStasiunTujuan(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                backgroundColor: "#f9f9f9",
              }}
            >
              <option value="">Pilih stasiun tujuan...</option>
              <option value="surabaya">Surabaya</option>
              <option value="yogyakarta">Yogyakarta</option>
            </select>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center", // Pusatkan horizontal
              marginTop: "20px", // Tambahkan jarak atas jika perlu
            }}
          >
            <button
              onClick={handleSearch}
              style={{
                width: "70%",
                padding: "12px",
                borderRadius: "5px",
                backgroundColor: "#007bff",
                color: "white",
                fontWeight: "bold",
                border: "none",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
            >
              🔍 Cari Rute
            </button>
          </div>

          {/* Hasil Pencarian */}
          {routes.length > 0 && (
            <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
              {routes.map((route) => (
                <li
                  key={route.id}
                  style={{
                    background: "#f8f9fa",
                    padding: "10px",
                    margin: "5px auto",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() => (window.location.href = `/route/${route.id}`)}
                >
                  <span>
                    {route.name} - {route.transport_type} ({route.city})
                  </span>
                  <button
                    onClick={() =>
                      (window.location.href = `/route/${route.id}`)
                    }
                    style={{
                      padding: "8px 12px",
                      margin: "7px",
                      backgroundColor: "##ffc107",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "0.3s",
                      fontSize: "8px",
                      fontWeight: "bold",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "#e0a800")
                    } // Kuning lebih gelap saat hover
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "#ffc107")
                    }
                  >
                    DETAIL
                  </button>
                </li>
              ))}
            </ul>
          )}

          {routes.length === 0 && query && <p>Tidak ada hasil ditemukan.</p>}

          {/* Hasil Pencarian Rute */}
          {/*<div
            style={{
              marginTop: "20px",
              background: "#ffffff",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
              border: "1px solid #ddd",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              🎫 Hasil Pencarian Rute
            </h3>

            {[
              {
                asal: "Jakarta",
                tujuan: "Bandung",
                waktu: "08:00 - 10:30",
                status: "🚆 On Time",
              },
              {
                asal: "Surabaya",
                tujuan: "Yogyakarta",
                waktu: "09:15 - 12:00",
                status: "⏳ Delayed",
              },
              {
                asal: "Bandung",
                tujuan: "Semarang",
                waktu: "10:45 - 13:20",
                status: "✅ Arrived",
              },
            ].map((rute, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px",
                  marginBottom: "10px",
                  background: "#f8f9fa",
                  borderRadius: "5px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div>
                  <strong>
                    {rute.asal} ➝ {rute.tujuan}
                  </strong>
                  <p
                    style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}
                  >
                    ⏰ {rute.waktu}
                  </p>
                </div>
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "5px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    backgroundColor: rute.status.includes("Delayed")
                      ? "#ffc107"
                      : rute.status.includes("Arrived")
                      ? "#28a745"
                      : "#007bff",
                    color: "white",
                  }}
                >
                  {rute.status}
                </span>
              </div>
            ))}
          </div>*/}

          {/* Menu di Bawah Form Search */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)", // 3 kolom di baris pertama
              gap: "10px",
              marginTop: "50px",
              justifyContent: "center",
              justifyItems: "center",
            }}
          >
            {[
              { icon: "📍", text: "Pencarian Rute" },
              { icon: "🚆", text: "Informasi Real-Time" },
              { icon: "🔥", text: "Daftar Rute Populer" },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  background: "#f8f9fa",
                  padding: "15px",
                  //borderRadius: "8px",
                  width: "100px",
                  height: "110px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                  cursor: "pointer",
                  transition: "0.3s",
                  fontWeight: "bold",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
                onMouseOver={(e) => (e.target.style.background = "#e9ecef")}
                onMouseOut={(e) => (e.target.style.background = "#f8f9fa")}
              >
                <span style={{ fontSize: "25px", marginBottom: "5px" }}>
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            {[
              { icon: "⏰", text: "Jadwal Keberangkatan" },
              { icon: "🗺️", text: "Peta Stasiun / Rute" },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  background: "#f8f9fa",
                  padding: "15px",
                  //borderRadius: "8px",
                  width: "100px",
                  height: "110px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                  cursor: "pointer",
                  transition: "0.3s",
                  fontWeight: "bold",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
                onMouseOver={(e) => (e.target.style.background = "#e9ecef")}
                onMouseOut={(e) => (e.target.style.background = "#f8f9fa")}
              >
                <span style={{ fontSize: "25px", marginBottom: "5px" }}>
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          {/*end*/}
        </div>

        {/* Bagian Kanan (Peta Dummy) */}
        <div style={{ flex: "2", maxWidth: "66%", margin: 0, padding: 0 }}>
          <img
            src="/dummy-map.webp"
            alt="Peta Rute Dummy"
            style={{
              width: "100%",
              height: "100vh",
              objectFit: "cover",
              //borderRadius: "5px",
            }}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
