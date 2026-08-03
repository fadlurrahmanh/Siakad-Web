import React, { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, CalendarDays,
  UserCog, ClipboardList, FileCheck2, Search, ChevronRight,
  CircleUser, LogOut, Bell, TrendingUp, Wallet, CheckCircle2,
  Clock, PenLine
} from "lucide-react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
`;

const INK = "#1B2A4A";
const GOLD = "#B8892B";
const PAPER = "#F6F4EE";
const LINE = "#E4E0D4";
const SLATE = "#616B7A";
const GREEN = "#2F6B4F";
const RED = "#B5432F";

function Badge({ tone = "neutral", children }) {
  const tones = {
    neutral: "bg-[#EDEAE0] text-[#5B5340]",
    good: "bg-[#E7F0EA] text-[#2F6B4F]",
    warn: "bg-[#FBEFDF] text-[#9A6416]",
    bad: "bg-[#F6E7E3] text-[#B5432F]",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="relative bg-white border border-[#E4E0D4] rounded-xl p-5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: accent || GOLD }} />
      <div className="pl-2">
        <p className="text-xs uppercase tracking-wider text-[#8A8672] font-medium">{label}</p>
        <p className="mt-2 text-3xl font-semibold" style={{ fontFamily: "Fraunces, serif", color: INK }}>
          {value}
        </p>
        {sub && <p className="mt-1 text-xs text-[#8A8672]">{sub}</p>}
      </div>
    </div>
  );
}

function Card({ title, action, children, className = "" }) {
  return (
    <div className={`bg-white border border-[#E4E0D4] rounded-xl ${className}`}>
      {title && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E0D4]">
          <h3 className="text-sm font-semibold" style={{ color: INK }}>{title}</h3>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

const MENUS = {
  admin: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "mahasiswa", label: "Data Mahasiswa", icon: GraduationCap },
    { key: "dosen", label: "Data Dosen", icon: Users },
    { key: "matkul", label: "Mata Kuliah", icon: BookOpen },
    { key: "jadwal", label: "Jadwal", icon: CalendarDays },
    { key: "pengguna", label: "Pengguna", icon: UserCog },
  ],
  mahasiswa: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "krs", label: "KRS", icon: ClipboardList },
    { key: "jadwal", label: "Jadwal Kuliah", icon: CalendarDays },
    { key: "khs", label: "KHS / Transkrip", icon: FileCheck2 },
    { key: "profil", label: "Profil", icon: CircleUser },
  ],
  dosen: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "kelas", label: "Kelas Saya", icon: BookOpen },
    { key: "nilai", label: "Input Nilai", icon: PenLine },
    { key: "jadwal", label: "Jadwal Mengajar", icon: CalendarDays },
  ],
};

const ROLE_LABEL = { admin: "Administrator", mahasiswa: "Mahasiswa", dosen: "Dosen" };
const ROLE_NAME = { admin: "Budi Santoso", mahasiswa: "Ayu Lestari", dosen: "Dr. Rahmat Hidayat" };
const ROLE_SUB = {
  admin: "Bagian Akademik",
  mahasiswa: "NIM 21051039 · Teknik Informatika",
  dosen: "NIDN 0012038501 · Fakultas Teknik",
};

function AdminDashboard() {
  const rows = [
    { nama: "Siti Nurhaliza", nim: "22051012", prodi: "Sistem Informasi", sks: 21, status: "Disetujui" },
    { nama: "Fajar Ramadhan", nim: "22051045", prodi: "Teknik Informatika", sks: 18, status: "Menunggu" },
    { nama: "Dewi Anggraini", nim: "21051077", prodi: "Teknik Elektro", sks: 20, status: "Disetujui" },
    { nama: "Muhammad Iqbal", nim: "23051003", prodi: "Sistem Informasi", sks: 16, status: "Ditolak" },
  ];
  const toneFor = (s) => (s === "Disetujui" ? "good" : s === "Menunggu" ? "warn" : "bad");
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Mahasiswa" value="3.842" sub="Aktif semester ini" />
        <StatCard label="Total Dosen" value="216" sub="Tetap & luar biasa" accent={INK} />
        <StatCard label="Mata Kuliah Aktif" value="128" sub="Semester Ganjil 2026/2027" />
        <StatCard label="Kelas Berjalan" value="342" sub="Seluruh program studi" accent={GREEN} />
      </div>

      <Card title="Pengajuan KRS Terbaru" action={<button className="text-xs font-medium flex items-center gap-1" style={{ color: GOLD }}>Lihat semua <ChevronRight size={14} /></button>}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-[#8A8672] border-b border-[#E4E0D4]">
              <th className="pb-2 font-medium">Nama</th>
              <th className="pb-2 font-medium">NIM</th>
              <th className="pb-2 font-medium">Prodi</th>
              <th className="pb-2 font-medium">SKS</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.nim} className="border-b border-[#F0EDE3] last:border-0">
                <td className="py-3 font-medium" style={{ color: INK }}>{r.nama}</td>
                <td className="py-3 font-mono text-xs text-[#5B6472]">{r.nim}</td>
                <td className="py-3 text-[#5B6472]">{r.prodi}</td>
                <td className="py-3 text-[#5B6472]">{r.sks}</td>
                <td className="py-3"><Badge tone={toneFor(r.status)}>{r.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminMahasiswa() {
  const data = [
    { nama: "Siti Nurhaliza", nim: "22051012", prodi: "Sistem Informasi", semester: 5, status: "Aktif" },
    { nama: "Fajar Ramadhan", nim: "22051045", prodi: "Teknik Informatika", semester: 5, status: "Aktif" },
    { nama: "Dewi Anggraini", nim: "21051077", prodi: "Teknik Elektro", semester: 7, status: "Cuti" },
    { nama: "Bagas Wicaksono", nim: "20051019", prodi: "Teknik Informatika", semester: 9, status: "Aktif" },
  ];
  return (
    <Card title="Data Mahasiswa">
      <div className="flex items-center gap-2 mb-4 border border-[#E4E0D4] rounded-lg px-3 py-2 max-w-sm">
        <Search size={16} className="text-[#8A8672]" />
        <input placeholder="Cari nama atau NIM..." className="text-sm outline-none w-full placeholder:text-[#8A8672]" />
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-[#8A8672] border-b border-[#E4E0D4]">
            <th className="pb-2 font-medium">Nama</th>
            <th className="pb-2 font-medium">NIM</th>
            <th className="pb-2 font-medium">Prodi</th>
            <th className="pb-2 font-medium">Semester</th>
            <th className="pb-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.nim} className="border-b border-[#F0EDE3] last:border-0">
              <td className="py-3 font-medium" style={{ color: INK }}>{r.nama}</td>
              <td className="py-3 font-mono text-xs text-[#5B6472]">{r.nim}</td>
              <td className="py-3 text-[#5B6472]">{r.prodi}</td>
              <td className="py-3 text-[#5B6472]">{r.semester}</td>
              <td className="py-3"><Badge tone={r.status === "Aktif" ? "good" : "warn"}>{r.status}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function Placeholder({ label }) {
  return (
    <Card>
      <div className="py-16 text-center text-[#8A8672]">
        <p className="text-sm">Halaman <span className="font-medium" style={{ color: INK }}>{label}</span> — belum dirancang pada prototipe ini.</p>
      </div>
    </Card>
  );
}

function MahasiswaDashboard() {
  const jadwal = [
    { mk: "Basis Data Lanjut", jam: "08:00 – 09:40", ruang: "R. 2.3", dosen: "Dr. Rahmat Hidayat" },
    { mk: "Pemrograman Web", jam: "10:00 – 11:40", ruang: "Lab. 1", dosen: "Nita Kusuma, M.Kom" },
    { mk: "Etika Profesi", jam: "13:00 – 14:40", ruang: "R. 1.1", dosen: "Drs. Hendra Wijaya" },
  ];
  const presensi = [
    { mk: "Basis Data Lanjut", hadir: 12, total: 14 },
    { mk: "Pemrograman Web", hadir: 13, total: 14 },
    { mk: "Etika Profesi", hadir: 10, total: 14 },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="IPK" value="3.67" sub="Kumulatif" />
        <StatCard label="SKS Lulus" value="98" sub="dari 144 SKS" accent={INK} />
        <StatCard label="SKS Semester Ini" value="21" sub="7 mata kuliah" accent={GREEN} />
        <StatCard label="Status Pembayaran" value="Lunas" sub="Semester Ganjil 2026/2027" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card title="Jadwal Hari Ini" className="lg:col-span-3">
          <div className="space-y-3">
            {jadwal.map((j) => (
              <div key={j.mk} className="flex items-center justify-between border-b border-[#F0EDE3] last:border-0 pb-3 last:pb-0">
                <div>
                  <p className="font-medium text-sm" style={{ color: INK }}>{j.mk}</p>
                  <p className="text-xs text-[#8A8672] mt-0.5">{j.dosen} · {j.ruang}</p>
                </div>
                <span className="text-xs font-mono text-[#5B6472] flex items-center gap-1"><Clock size={12} />{j.jam}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Progres Presensi" className="lg:col-span-2">
          <div className="space-y-4">
            {presensi.map((p) => {
              const pct = Math.round((p.hadir / p.total) * 100);
              return (
                <div key={p.mk}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium" style={{ color: INK }}>{p.mk}</span>
                    <span className="text-[#8A8672]">{p.hadir}/{p.total}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EDEAE0] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct < 75 ? RED : GOLD }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

function MahasiswaKRS() {
  const items = [
    { mk: "Basis Data Lanjut", kode: "IF3204", sks: 3, dosen: "Dr. Rahmat Hidayat", jadwal: "Senin 08:00" },
    { mk: "Pemrograman Web", kode: "IF3211", sks: 3, dosen: "Nita Kusuma, M.Kom", jadwal: "Senin 10:00" },
    { mk: "Etika Profesi", kode: "UM2002", sks: 2, dosen: "Drs. Hendra Wijaya", jadwal: "Senin 13:00" },
    { mk: "Jaringan Komputer", kode: "IF3208", sks: 3, dosen: "Yusuf Prasetyo, M.T.", jadwal: "Selasa 08:00" },
    { mk: "Kecerdasan Buatan", kode: "IF3401", sks: 3, dosen: "Dr. Rahmat Hidayat", jadwal: "Rabu 10:00" },
    { mk: "Manajemen Proyek TI", kode: "IF3502", sks: 3, dosen: "Nita Kusuma, M.Kom", jadwal: "Kamis 13:00" },
    { mk: "Kerja Praktik", kode: "IF3900", sks: 4, dosen: "Tim Pembimbing", jadwal: "Fleksibel" },
  ];
  const totalSks = items.reduce((a, b) => a + b.sks, 0);
  return (
    <Card title="Kartu Rencana Studi — Semester Ganjil 2026/2027">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-[#8A8672] border-b border-[#E4E0D4]">
            <th className="pb-2 font-medium">Kode</th>
            <th className="pb-2 font-medium">Mata Kuliah</th>
            <th className="pb-2 font-medium">SKS</th>
            <th className="pb-2 font-medium">Dosen</th>
            <th className="pb-2 font-medium">Jadwal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.kode} className="border-b border-[#F0EDE3]">
              <td className="py-3 font-mono text-xs text-[#5B6472]">{r.kode}</td>
              <td className="py-3 font-medium" style={{ color: INK }}>{r.mk}</td>
              <td className="py-3 text-[#5B6472]">{r.sks}</td>
              <td className="py-3 text-[#5B6472]">{r.dosen}</td>
              <td className="py-3 text-[#5B6472]">{r.jadwal}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2} className="pt-4 text-sm font-semibold" style={{ color: INK }}>Total SKS Diambil</td>
            <td className="pt-4 text-sm font-semibold" style={{ color: GOLD, fontFamily: "Fraunces, serif" }}>{totalSks}</td>
            <td colSpan={2}></td>
          </tr>
        </tfoot>
      </table>
    </Card>
  );
}

function DosenDashboard() {
  const kelas = [
    { mk: "Basis Data Lanjut", kelas: "IF-5A", mhs: 38, jadwal: "Senin 08:00" },
    { mk: "Kecerdasan Buatan", kelas: "IF-5B", mhs: 34, jadwal: "Rabu 10:00" },
    { mk: "Metodologi Penelitian", kelas: "IF-7A", mhs: 29, jadwal: "Kamis 13:00" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Kelas Diampu" value="3" sub="Semester Ganjil 2026/2027" />
        <StatCard label="Total Mahasiswa" value="101" sub="Seluruh kelas" accent={INK} />
        <StatCard label="Menunggu Nilai" value="34" sub="Kecerdasan Buatan · IF-5B" accent={RED} />
        <StatCard label="Jadwal Hari Ini" value="1 Kelas" sub="Basis Data Lanjut, 08:00" accent={GREEN} />
      </div>

      <Card title="Kelas yang Diampu" action={<button className="text-xs font-medium flex items-center gap-1" style={{ color: GOLD }}>Lihat semua <ChevronRight size={14} /></button>}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-[#8A8672] border-b border-[#E4E0D4]">
              <th className="pb-2 font-medium">Mata Kuliah</th>
              <th className="pb-2 font-medium">Kelas</th>
              <th className="pb-2 font-medium">Jumlah Mahasiswa</th>
              <th className="pb-2 font-medium">Jadwal</th>
            </tr>
          </thead>
          <tbody>
            {kelas.map((r) => (
              <tr key={r.kelas} className="border-b border-[#F0EDE3] last:border-0">
                <td className="py-3 font-medium" style={{ color: INK }}>{r.mk}</td>
                <td className="py-3 font-mono text-xs text-[#5B6472]">{r.kelas}</td>
                <td className="py-3 text-[#5B6472]">{r.mhs}</td>
                <td className="py-3 text-[#5B6472]">{r.jadwal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function DosenNilai() {
  const mhs = [
    { nama: "Siti Nurhaliza", nim: "22051012", tugas: "88", uts: "80", uas: "" },
    { nama: "Fajar Ramadhan", nim: "22051045", tugas: "75", uts: "70", uas: "" },
    { nama: "Dewi Anggraini", nim: "21051077", tugas: "92", uts: "85", uas: "" },
    { nama: "Bagas Wicaksono", nim: "20051019", tugas: "68", uts: "72", uas: "" },
  ];
  return (
    <Card title="Input Nilai — Kecerdasan Buatan · IF-5B" action={
      <button className="text-xs font-medium px-3 py-1.5 rounded-lg text-white flex items-center gap-1" style={{ background: INK }}>
        <CheckCircle2 size={14} /> Simpan Nilai
      </button>
    }>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-[#8A8672] border-b border-[#E4E0D4]">
            <th className="pb-2 font-medium">Nama</th>
            <th className="pb-2 font-medium">NIM</th>
            <th className="pb-2 font-medium">Tugas</th>
            <th className="pb-2 font-medium">UTS</th>
            <th className="pb-2 font-medium">UAS</th>
          </tr>
        </thead>
        <tbody>
          {mhs.map((r) => (
            <tr key={r.nim} className="border-b border-[#F0EDE3] last:border-0">
              <td className="py-2.5 font-medium" style={{ color: INK }}>{r.nama}</td>
              <td className="py-2.5 font-mono text-xs text-[#5B6472]">{r.nim}</td>
              <td className="py-2.5 text-[#5B6472]">{r.tugas}</td>
              <td className="py-2.5 text-[#5B6472]">{r.uts}</td>
              <td className="py-2.5">
                <input placeholder="—" className="w-16 border border-[#E4E0D4] rounded-md px-2 py-1 text-sm outline-none focus:border-[#B8892B]" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

const PAGES = {
  admin: { dashboard: AdminDashboard, mahasiswa: AdminMahasiswa },
  mahasiswa: { dashboard: MahasiswaDashboard, krs: MahasiswaKRS },
  dosen: { dashboard: DosenDashboard, nilai: DosenNilai },
};

export default function SiakadPrototype() {
  const [role, setRole] = useState("admin");
  const [page, setPage] = useState("dashboard");

  const menu = MENUS[role];
  const Page = PAGES[role][page] || (() => <Placeholder label={menu.find((m) => m.key === page)?.label || page} />);

  const switchRole = (r) => {
    setRole(r);
    setPage("dashboard");
  };

  return (
    <div className="min-h-screen w-full" style={{ background: PAPER, fontFamily: "Inter, sans-serif" }}>
      <style>{FONTS}</style>

      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b" style={{ borderColor: LINE, background: "#FFFFFF" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md flex items-center justify-center text-white text-sm font-semibold" style={{ background: INK, fontFamily: "Fraunces, serif" }}>
            S
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight" style={{ color: INK, fontFamily: "Fraunces, serif" }}>SIAKAD</p>
            <p className="text-[11px] text-[#8A8672] leading-tight">Universitas Nusantara Bakti</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 bg-[#F0EDE3] p-1 rounded-lg">
          {Object.keys(MENUS).map((r) => (
            <button
              key={r}
              onClick={() => switchRole(r)}
              className="px-3 py-1.5 text-xs font-medium rounded-md transition-colors"
              style={role === r ? { background: INK, color: "#fff" } : { color: "#5B6472" }}
            >
              {ROLE_LABEL[r]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Bell size={18} className="text-[#5B6472]" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ background: GOLD }}>
              {ROLE_NAME[role].split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-medium leading-tight" style={{ color: INK }}>{ROLE_NAME[role]}</p>
              <p className="text-[11px] text-[#8A8672] leading-tight">{ROLE_SUB[role]}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-56 shrink-0 border-r min-h-[calc(100vh-57px)] px-3 py-5" style={{ borderColor: LINE, background: "#FFFFFF" }}>
          <p className="px-3 mb-2 text-[10px] uppercase tracking-wider text-[#8A8672] font-medium">Menu {ROLE_LABEL[role]}</p>
          <nav className="space-y-1">
            {menu.map((m) => {
              const Icon = m.icon;
              const active = page === m.key;
              return (
                <button
                  key={m.key}
                  onClick={() => setPage(m.key)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors"
                  style={active ? { background: "#F2ECDD", color: INK, fontWeight: 600 } : { color: "#5B6472" }}
                >
                  <Icon size={16} style={active ? { color: GOLD } : {}} />
                  {m.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 px-3">
            <button className="w-full flex items-center gap-2.5 text-sm text-[#8A8672] hover:text-[#B5432F] transition-colors">
              <LogOut size={16} /> Keluar
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 sm:p-8 max-w-6xl">
          <div className="mb-6">
            <p className="text-xs text-[#8A8672] flex items-center gap-1">
              <TrendingUp size={12} /> {ROLE_LABEL[role]} · {menu.find((m) => m.key === page)?.label}
            </p>
            <h1 className="text-2xl font-semibold mt-1" style={{ color: INK, fontFamily: "Fraunces, serif" }}>
              {page === "dashboard" ? `Selamat datang, ${ROLE_NAME[role].split(" ")[0]}` : menu.find((m) => m.key === page)?.label}
            </h1>
          </div>
          <Page />
        </main>
      </div>
    </div>
  );
}
