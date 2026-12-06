import React from 'react';
import { 
  Info, 
  Activity, 
  Cpu, 
  HelpCircle, 
  Wrench, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Users
} from 'lucide-react';
import { NavView } from '../components/Sidebar';

interface AboutViewProps {
  onNavigate: (view: NavView) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 md:p-8 text-white border border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>Tentang Platform Digital</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Tentang <span className="text-orange-500">MESIN.KU</span>
          </h1>
          <p className="mt-2 text-sm md:text-base text-orange-300 font-semibold">
            “Asisten Cerdas Pengguna Mesin Industri”
          </p>
          <p className="mt-1 text-xs md:text-sm text-slate-300 leading-relaxed">
            Platform edukasi dan panduan interaktif yang dirancang untuk membantu pengguna pemula memahami cara kerja, memantau kondisi, dan mengoperasikan mesin di lingkungan pabrik secara mandiri dan aman.
          </p>
        </div>
      </div>

      {/* Apa Isi Website Ini? */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-base pb-2 border-b border-slate-100">
          <Info className="w-5 h-5 text-orange-600" />
          <h3>Apa Isi Website Ini?</h3>
        </div>

        <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
          <strong>MESIN.KU</strong> berisi kumpulan informasi, visualisasi mesin industri (seperti conveyor belt, pompa sentrifugal, motor 3-fasa, dan mesin pengemas otomatis), panduan operasional langkah-demi-langkah (SOP), deteksi pesan gangguan, serta modul pembelajaran mandiri otomatisasi pabrik.
        </p>

        <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
          Sistem ini merangkum data teknis otomasi industri yang biasanya rumit menjadi tampilan antarmuka yang <strong>sederhana, bersih, dan ramah bagi orang yang baru pertama kali mengenal mesin pabrik</strong>.
        </p>
      </div>

      {/* Kegunaan Utama Website untuk Pengguna */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="pb-2 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">
            Kegunaan Utama Website untuk Pengguna
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Fitur-fitur utama yang dapat Anda gunakan di dalam platform MESIN.KU:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. Monitoring */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between hover:border-orange-300 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                  <Activity className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  1. Memantau Kondisi Mesin
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Melihat temperatur operasional (°C), laju putaran (RPM), dan kestabilan getaran unit mesin. Pengguna dapat dengan mudah membedakan status mesin: <strong>Normal (Hijau)</strong>, <strong>Perlu Perhatian (Kuning)</strong>, dan <strong>Ada Gangguan (Merah)</strong>.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200">
              <button
                onClick={() => onNavigate('monitoring')}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Buka Pemantauan Mesin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 2. Komponen & Cara Kerja */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between hover:border-orange-300 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  2. Mengenal Komponen & Cara Kerja
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Menjelajahi bagian-bagian mesin secara interaktif melalui diagram hotspot bernomor. Dilengkapi penjelasan analogi sehari-hari (contoh: fungsi bearing, motor, impeller, sensor) dan alur alir proses <strong>Input → Proses → Output</strong>.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200">
              <button
                onClick={() => onNavigate('detail')}
                className="text-xs font-bold text-sky-600 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Lihat Detail & Komponen</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3. Panduan Operasi SOP */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between hover:border-orange-300 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  3. Panduan Pengoperasian (SOP)
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mengikuti panduan langkah-demi-langkah pengoperasian mesin (mulai dari persiapan, cek keselamatan K3, tombol panel, penyalaan, hingga prosedur shutdown yang benar) serta kuis evaluasi pemahaman mandiri.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200">
              <button
                onClick={() => onNavigate('operation')}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Buka Panduan SOP</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4. Gangguan & Bantuan Teknisi */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between hover:border-orange-300 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                  <Wrench className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  4. Penanganan Gangguan & Bantuan
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Membantu pengguna memahami arti pesan alarm mesin, mengetahui langkah pemeriksaan awal yang aman, dan memanggil teknisi siaga shift kerja dengan tiket permintaan instan.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-3">
              <button
                onClick={() => onNavigate('troubleshooting')}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Gangguan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-slate-300">·</span>
              <button
                onClick={() => onNavigate('technician')}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Bantuan Teknisi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Target Pengguna */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-base pb-2 border-b border-slate-100">
          <Users className="w-5 h-5 text-orange-600" />
          <h3>Untuk Siapa Website Ini Dirancang?</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-900">1. Operator Baru / Pemula</h4>
            <p className="text-xs text-slate-600 mt-1">
              Sebagai pedoman praktis memahami tombol, indikator lampu menara, dan batas keselamatan kerja di lantai produksi.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-900">2. Pelajar & Mahasiswa Teknik</h4>
            <p className="text-xs text-slate-600 mt-1">
              Media simulasi interaktif belajar otomasi pabrik, komponen elektromekanik, dan sensor industri secara visual.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-900">3. Pemagang / Magang Industri</h4>
            <p className="text-xs text-slate-600 mt-1">
              Panduan keselamatan kerja (K3) dan referensi cepat istilah teknis pabrik saat menghadapi kendala operasional.
            </p>
          </div>
        </div>
      </div>

      {/* Slogan Penutup */}
      <div className="p-5 bg-orange-50 border border-orange-200 rounded-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-orange-600 shrink-0" />
          <div>
            <div className="font-extrabold text-orange-950 text-sm">
              “Kenali Mesin, Pahami Cara Kerja, Utamakan Keselamatan.”
            </div>
            <div className="text-xs text-orange-800 mt-0.5">
              Belajar memahami mesin menjadi lebih mudah, terarah, dan aman bersama MESIN.KU.
            </div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('home')}
          className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          Masuk ke Dashboard
        </button>
      </div>
    </div>
  );
};
