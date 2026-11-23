import {
  Machine,
  MachineAlert,
  MachineOperationGuide,
  LearningModule,
  TechnicianRequest,
  MachineHistoryLog,
  SensorDataPoint,
} from '../types';

export const INITIAL_MACHINES: Machine[] = [
  {
    id: 'CVY-01',
    name: 'Conveyor Belt (Ban Berjalan)',
    type: 'Pemindah Barang',
    location: 'Lini A',
    status: 'normal',
    statusLabel: 'Normal',
    temperature: 42.5,
    temperatureMax: 70,
    speedOrRpm: 1.2,
    speedUnit: 'm/detik',
    vibration: 1.8,
    vibrationMax: 4.5,
    lastUpdated: '10 dtk lalu',
    attentionParameter: null,
    imageUrl: '/src/assets/images/conveyor_machine_1793277998042.jpg',
    summary: 'Sabuk berjalan otomatis untuk memindahkan kotak kemasan produk antar stasiun kerja.',
    mainFunction: 'Memindahkan barang secara otomatis agar pekerja tidak perlu mengangkat manual.',
    howItWorks: [
      'Motor memutar roda penggerak utama.',
      'Sabuk karet/plastik bergerak maju membawa kotak barang.',
      'Sensor mendeteksi barang yang lewat dan mengatur ritme.',
      'Barang sampai di ujung stasiun penimbangan.'
    ],
    components: [
      {
        id: 'c1',
        name: 'Motor Listrik',
        function: 'Memutar roda utama conveyor.',
        beginnerExplanation: 'Ibarat kayuhan sepeda yang memutar roda agar sabuk bergerak.',
        maintenanceTip: 'Pastikan suara putaran motor halus dan tidak berdengung keras.',
        safetyCaution: 'Jangan menyentuh poros besi yang berputar.',
        xPercent: 78,
        yPercent: 70
      },
      {
        id: 'c2',
        name: 'Roda Roller Penyangga',
        function: 'Menahan sabuk agar tetap rata saat membawa beban.',
        beginnerExplanation: 'Roda-roda kecil di bawah sabuk agar barang meluncur lancar.',
        maintenanceTip: 'Pastikan roller tidak macet terlilit tali atau debu.',
        safetyCaution: 'Awas titik jepit di antara sabuk dan roda. Jauhkan jari tangan.',
        xPercent: 50,
        yPercent: 55
      },
      {
        id: 'c3',
        name: 'Sabuk Berjalan (Belt)',
        function: 'Alas tempat meletakkan barang yang bergerak.',
        beginnerExplanation: 'Lantai berjalan tempat menaruh kardus produk.',
        maintenanceTip: 'Periksa sabuk agar tidak robek atau kendor.',
        safetyCaution: 'Dilarang menginjak atau menaiki sabuk berjalan.',
        xPercent: 40,
        yPercent: 45
      },
      {
        id: 'c4',
        name: 'Tombol Darurat (E-Stop)',
        function: 'Mematikan mesin seketika jika terjadi bahaya.',
        beginnerExplanation: 'Tombol merah jamur untuk stop darurat.',
        maintenanceTip: 'Tombol harus selalu bebas dijangkau tanpa terhalang barang.',
        safetyCaution: 'Hanya ditekan saat darurat keselamatan.',
        xPercent: 20,
        yPercent: 55
      },
      {
        id: 'c5',
        name: 'Sensor Barang (Mata Sensor)',
        function: 'Mendeteksi kotak yang lewat.',
        beginnerExplanation: 'Mata sensor yang menghitung apakah kardus sudah tiba.',
        maintenanceTip: 'Usap lensa sensor bila berdebu dengan kain kering.',
        safetyCaution: 'Jangan menggeser arah hadap sensor.',
        xPercent: 30,
        yPercent: 48
      }
    ],
    workflow: [
      { step: 1, name: 'Input', description: 'Kardus diletakkan di awal sabuk.', type: 'input' },
      { step: 2, name: 'Proses', description: 'Sabuk berjalan membawa kotak dengan kecepatan 1.2 m/s.', type: 'proses' },
      { step: 3, name: 'Output', description: 'Kotak tiba rapi di meja pengepakan.', type: 'output' }
    ],
    specifications: [
      { label: 'Daya Motor', value: '1.5 kW' },
      { label: 'Tegangan', value: '380V Listrik Pabrik' },
      { label: 'Beban Maks', value: '150 kg/meter' },
      { label: 'Panjang', value: '12.5 meter' }
    ]
  },
  {
    id: 'PMP-02',
    name: 'Pompa Sentrifugal Industri',
    type: 'Sirkulasi Air Pendingin',
    location: 'Ruang Utilitas',
    status: 'perhatian',
    statusLabel: 'Perlu Perhatian',
    temperature: 68.2,
    temperatureMax: 75,
    speedOrRpm: 1460,
    speedUnit: 'RPM',
    vibration: 3.9,
    vibrationMax: 4.5,
    pressure: 4.8,
    pressureMax: 6.0,
    lastUpdated: '25 dtk lalu',
    attentionParameter: 'Suhu agak hangat (68.2°C). Batas aman: 75°C.',
    imageUrl: '/src/assets/images/pump_machine_1793277999212.jpg',
    summary: 'Pompa yang mengalirkan air pendingin bertekanan tinggi untuk mendinginkan mesin cetak pabrik.',
    mainFunction: 'Menghisap air dan mendorongnya kencang ke pipa pendingin pipa pabrik.',
    howItWorks: [
      'Air masuk dari pipa hisap tengah.',
      'Kipas dalam (impeller) berputar kencang melempar air keluar.',
      'Tekanan air meningkat dan mengalir ke pipa pendingin pabrik.',
      'Sensor memantau suhu dan tekanan air tetap stabil.'
    ],
    components: [
      {
        id: 'p1',
        name: 'Rumah Keong (Casing)',
        function: 'Wadah tebal penampung semprotan air pompa.',
        beginnerExplanation: 'Cangkang besi tebal penahan tekanan air.',
        maintenanceTip: 'Periksa jika ada tetesan air di sambungan baut.',
        safetyCaution: 'Bodi bisa terasa panas, jangan dipegang tangan kosong.',
        xPercent: 42,
        yPercent: 62
      },
      {
        id: 'p2',
        name: 'Kipas Dalam (Impeller)',
        function: 'Piringan berbilah pemutar cairan.',
        beginnerExplanation: 'Kipas tersembunyi yang memutar air sekuat tenaga.',
        maintenanceTip: 'Hanya dibongkar oleh teknisi berkala.',
        safetyCaution: 'Jangan buka baut mesin saat pompa menyala.',
        xPercent: 38,
        yPercent: 55
      },
      {
        id: 'p3',
        name: 'Rumah Bantalan (Bearing)',
        function: 'Bantalan peluru licin penahan as putar.',
        beginnerExplanation: 'Bagian poros agar putaran mesin halus dan lancar.',
        maintenanceTip: 'Suhu bearing saat ini 68.2°C (sedikit hangat).',
        safetyCaution: 'Hindari menyentuh rumah bantalan karena hangat.',
        xPercent: 55,
        yPercent: 68
      },
      {
        id: 'p4',
        name: 'Pengukur Tekanan (Manometer)',
        function: 'Menampilkan tekanan dorong air dalam pipa.',
        beginnerExplanation: 'Jarum pengukur kekuatan dorongan air.',
        maintenanceTip: 'Jarum normal di angka 4.5 – 5.0 bar.',
        safetyCaution: 'Jika jarum menyentuh zona merah, beri tahu teknisi.',
        xPercent: 48,
        yPercent: 28
      },
      {
        id: 'p5',
        name: 'Motor Penggerak',
        function: 'Pemberi tenaga putar 1460 RPM.',
        beginnerExplanation: 'Mesin bertenaga listrik pemutar pompa.',
        maintenanceTip: 'Jaga kisi kipas belakang bebas dari debu tebal.',
        safetyCaution: 'Tegangan tinggi 380V. Jangan buka kotak kabel.',
        xPercent: 72,
        yPercent: 58
      }
    ],
    workflow: [
      { step: 1, name: 'Input', description: 'Air dingin masuk melalui pipa hisap.', type: 'input' },
      { step: 2, name: 'Proses', description: 'Kipas memutar air berkecepatan 1460 RPM.', type: 'proses' },
      { step: 3, name: 'Output', description: 'Air terdorong kuat (4.8 bar) mendinginkan mesin produksi.', type: 'output' }
    ],
    specifications: [
      { label: 'Debit Air', value: '45 m³/jam' },
      { label: 'Tekanan', value: '4.8 bar' },
      { label: 'Daya Motor', value: '5.5 kW' },
      { label: 'Suhu Aman', value: 'Maksimal 75°C' }
    ]
  },
  {
    id: 'MTR-03',
    name: 'Motor Listrik 3 Fasa',
    type: 'Penggerak Utama',
    location: 'Lini B',
    status: 'normal',
    statusLabel: 'Normal',
    temperature: 51.0,
    temperatureMax: 80,
    speedOrRpm: 1480,
    speedUnit: 'RPM',
    vibration: 1.2,
    vibrationMax: 3.5,
    lastUpdated: '1 mnt lalu',
    attentionParameter: null,
    imageUrl: '/src/assets/images/motor_machine_1793277999442.jpg',
    summary: 'Motor listrik bertenaga besar yang memutar mesin penggiling bahan baku di pabrik.',
    mainFunction: 'Mengubah daya listrik menjadi putaran mekanik bertenaga tinggi.',
    howItWorks: [
      'Listrik 3 fasa masuk mengalir ke kumparan tembaga dalam bodi motor.',
      'Terbentuk medan magnet putar di dalam motor.',
      'Poros besi terdorong berputar kencang 1480 RPM.',
      'Kopling menyalurkan tenaga putaran ke mesin penggiling.'
    ],
    components: [
      {
        id: 'm1',
        name: 'Sirip Pendingin Bodi',
        function: 'Membuang panas mesin ke udara bebas.',
        beginnerExplanation: 'Garis-garis besi agar motor tidak cepat panas.',
        maintenanceTip: 'Bersihkan kotoran di sela sirip secara berkala.',
        safetyCaution: 'Bodi motor hangat saat bekerja. Gunakan sarung tangan.',
        xPercent: 42,
        yPercent: 48
      },
      {
        id: 'm2',
        name: 'Kotak Terminal Kabel',
        function: 'Tempat masuknya kabel daya listrik 380V.',
        beginnerExplanation: 'Kotak pelindung kabel listrik bertegangan tinggi.',
        maintenanceTip: 'Tutup kotak harus selalu terkunci rapat.',
        safetyCaution: 'BAHAYA LISTRIK 400V! Hanya teknisi bersertifikat yang boleh membuka.',
        xPercent: 46,
        yPercent: 18
      },
      {
        id: 'm3',
        name: 'Kopling As (Coupling)',
        function: 'Menghubungkan as putar motor ke mesin kerja.',
        beginnerExplanation: 'Penyambung besi putar motor ke mesin.',
        maintenanceTip: 'Pastikan penutup pelindung kopling selalu terpasang.',
        safetyCaution: 'Awas putaran kencang. Dilarang mendekatkan tangan.',
        xPercent: 74,
        yPercent: 52
      },
      {
        id: 'm4',
        name: 'Pelat Nama (Spesifikasi)',
        function: 'Menampilkan data pabrik motor.',
        beginnerExplanation: 'Label spesifikasi motor (tegangan, RPM, daya).',
        maintenanceTip: 'Jaga pelat tetap bersih agar terbaca jelas.',
        safetyCaution: 'Jangan melebihi kapasitas arus yang tertulis.',
        xPercent: 32,
        yPercent: 50
      }
    ],
    workflow: [
      { step: 1, name: 'Input', description: 'Listrik 380V dialirkan ke motor.', type: 'input' },
      { step: 2, name: 'Proses', description: 'Kumparan menciptakan magnet putar 1480 RPM.', type: 'proses' },
      { step: 3, name: 'Output', description: 'Tenaga putaran menggerakkan mesin penggiling.', type: 'output' }
    ],
    specifications: [
      { label: 'Daya Motor', value: '7.5 kW (10 HP)' },
      { label: 'Kecepatan', value: '1480 RPM' },
      { label: 'Tegangan', value: '380V - 400V AC' },
      { label: 'Arus Listrik', value: '15.2 Ampere' }
    ]
  },
  {
    id: 'PKG-04',
    name: 'Mesin Pengemas Otomatis',
    type: 'Robot Pengepakan',
    location: 'Lini C',
    status: 'gangguan',
    statusLabel: 'Ada Gangguan',
    temperature: 58.4,
    temperatureMax: 70,
    speedOrRpm: 0,
    speedUnit: 'kotak/mnt',
    vibration: 2.1,
    vibrationMax: 4.0,
    lastUpdated: '1 mnt lalu',
    attentionParameter: 'Sensor terhalang potongan kardus. Mesin berhenti otomatis.',
    imageUrl: '/src/assets/images/packaging_machine_1793277999413.jpg',
    summary: 'Mesin otomatis yang melipat kardus, memasukkan produk, dan menyegel kotak pengiriman.',
    mainFunction: 'Mengemas kotak secara otomatis dengan kecepatan tinggi tanpa sentuhan tangan.',
    howItWorks: [
      'Tangan robot vakum mengambil lembaran kardus.',
      'Silinder melipat kardus menjadi bentuk kotak.',
      'Produk dimasukkan dan direkatkan segel perekat.',
      'Sensor memeriksa kode batang sebelum kotak dikirim.'
    ],
    components: [
      {
        id: 'pk1',
        name: 'Tangan Robot Pengisap (Vakum)',
        function: 'Mengangkat kardus dengan bantalan pengisap.',
        beginnerExplanation: 'Tangan robot berpenghisap untuk mengambil kardus.',
        maintenanceTip: 'Periksa kebersihan karet pengisap.',
        safetyCaution: 'Lengan bisa bergerak mendadak. Jangan masuk area kandang.',
        xPercent: 24,
        yPercent: 55
      },
      {
        id: 'pk2',
        name: 'Layar Sentuh Kontrol',
        function: 'Layar tombol perintah dan melihat status error.',
        beginnerExplanation: 'Layar monitor kontrol untuk melihat petunjuk mesin.',
        maintenanceTip: 'Tekan layar dengan jari secara lembut.',
        safetyCaution: 'Perhatikan pesan error berwarna merah di layar.',
        xPercent: 73,
        yPercent: 28
      },
      {
        id: 'pk3',
        name: 'Pintu Pengaman Kaca',
        function: 'Mencegah orang masuk ke area gerak robot.',
        beginnerExplanation: 'Pagar kaca pelindung agar operator aman.',
        maintenanceTip: 'Mesin otomatis mati jika pintu dibuka.',
        safetyCaution: 'Jangan buka pintu saat mesin masih menyala.',
        xPercent: 44,
        yPercent: 32
      },
      {
        id: 'pk4',
        name: 'Mata Sensor (Sedang Terhalang)',
        function: 'Mendeteksi kotak masuk.',
        beginnerExplanation: 'Sensor inframerah yang saat ini tertutup potongan debu karton.',
        maintenanceTip: 'Area sensor perlu dibersihkan teknisi.',
        safetyCaution: 'Pastikan mesin mati sebelum membersihkan area sensor.',
        xPercent: 62,
        yPercent: 65
      }
    ],
    workflow: [
      { step: 1, name: 'Input', description: 'Lembaran kardus ditarik dari rak simpan.', type: 'input' },
      { step: 2, name: 'Proses', description: 'Mesin melipat dan menyegel kotak otomatis.', type: 'proses' },
      { step: 3, name: 'Output', description: 'Kotak tersegel keluar ke palet pengiriman.', type: 'output' }
    ],
    specifications: [
      { label: 'Kecepatan', value: '45 kotak/menit' },
      { label: 'Angin Kompresor', value: '6.0 bar' },
      { label: 'Sistem Kontrol', value: 'PLC Layar Sentuh' },
      { label: 'Status Saat Ini', value: 'Berhenti Aman (Safety Stop)' }
    ]
  }
];

export const INITIAL_ALERTS: MachineAlert[] = [
  {
    id: 'ALT-101',
    machineId: 'PKG-04',
    machineName: 'Mesin Pengemas Otomatis',
    title: 'Sensor Terhalang (Error E-204)',
    priority: 'kritis',
    timestamp: '1 mnt lalu',
    meaning: 'Mata sensor tertutup potongan kardus atau debu, sehingga mesin berhenti demi keselamatan.',
    possibleCauses: [
      'Potongan serpihan karton menempel di depan kaca sensor.',
      'Kardus miring atau tersangkut di rel masuk.',
      'Dudukan sensor bergeser akibat getaran.'
    ],
    safeInitialChecks: [
      'Tekan tombol STOP di layar kontrol.',
      'Lihat dari luar kaca apakah ada kardus yang tersangkut.',
      'JANGAN memasukkan tangan ke dalam kandang robot saat mesin hidup.'
    ],
    recommendations: [
      'Panggil teknisi untuk membersihkan area sensor secara aman.',
      'Setelah bersih, lakukan tes ulang dengan bimbingan teknisi.'
    ],
    status: 'Aktif'
  },
  {
    id: 'ALT-102',
    machineId: 'PMP-02',
    machineName: 'Pompa Sentrifugal Industri',
    title: 'Suhu Agak Hangat (Peringatan W-08)',
    priority: 'sedang',
    timestamp: '15 mnt lalu',
    meaning: 'Suhu as putar pompa tercatat 68.2°C. Masih aman, tapi mendekati batas 75°C.',
    possibleCauses: [
      'Minyak pelumas bantalan mulai berkurang.',
      'Beban pompa sedang tinggi karena cuaca pabrik hangat.'
    ],
    safeInitialChecks: [
      'Cek jarum tekanan air, pastikan masih di angka 4.5 – 5.0 bar.',
      'Dengarkan suara mesin, apakah ada bunyi berderak kasar.',
      'JANGAN menyentuh pipa besi dengan tangan kosong.'
    ],
    recommendations: [
      'Pantau suhu setiap 15 menit di layar MESIN.KU.',
      'Beri tahu teknisi mekanik untuk menambah pelumas bearing.'
    ],
    status: 'Aktif'
  },
  {
    id: 'ALT-103',
    machineId: 'CVY-01',
    machineName: 'Conveyor Belt (Ban Berjalan)',
    title: 'Pembersihan Rutin Sensor',
    priority: 'info',
    timestamp: '2 jam lalu',
    meaning: 'Pengingat berkala untuk mengusap debu pada lensa sensor conveyor.',
    possibleCauses: [
      'Jadwal perawatan rutin setiap 100 jam kerja.'
    ],
    safeInitialChecks: [
      'Pastikan lampu kecil sensor menyala saat kardus lewat.'
    ],
    recommendations: [
      'Pembersihan sensor dilakukan saat jam istirahat produksi.'
    ],
    status: 'Terselesaikan'
  }
];

export const INITIAL_OPERATION_GUIDES: Record<string, MachineOperationGuide> = {
  'CVY-01': {
    machineId: 'CVY-01',
    machineName: 'Conveyor Belt (Ban Berjalan)',
    steps: [
      {
        stepNumber: 1,
        title: 'Langkah 1: Persiapan',
        subtitle: 'Periksa fisik mesin sebelum dinyalakan',
        durationEst: '2 Menit',
        safetyNotice: 'Pakai sepatu safety dan rapikan pakaian longgar.',
        instructions: [
          'Lihat di sepanjang sabuk: pastikan tidak ada obeng atau kain tertinggal.',
          'Pastikan lantai di sekitar mesin bersih, tidak ada tumpahan oli licin.',
          'Pastikan pagar pelindung terpasang rapat.'
        ],
        beginnerExplanation: 'Seperti mengecek jalan sebelum menyetir: pastikan lintasan sabuk bersih dari benda yang bisa membuat macet.',
        whatToLookFor: 'Sabuk bersih, tidak ada retakan, dan barang tertata rapi.',
        avoidThis: 'Jangan menyalakan mesin jika ada alat kerja orang lain tertinggal di atas sabuk.'
      },
      {
        stepNumber: 2,
        title: 'Langkah 2: Cek Keselamatan',
        subtitle: 'Pastikan tombol darurat siap ditekan',
        durationEst: '1 Menit',
        safetyNotice: 'Tombol merah E-Stop adalah rem darurat penyelamat jiwa.',
        instructions: [
          'Cek tombol merah bulat Emergency Stop (E-Stop).',
          'Pastikan tombol tidak terkunci ke dalam (putar sedikit searah jarum jam bila terkunci).',
          'Pastikan tidak ada orang lain yang sedang memegang roda mesin.'
        ],
        beginnerExplanation: 'Pastikan tombol darurat tidak terhalang kardus agar bisa langsung ditekan jika ada bahaya.',
        whatToLookFor: 'Tombol merah terlihat jelas dan mudah dijangkau.',
        avoidThis: 'Dilarang menutup atau mengikat tombol darurat dengan tali atau lakban.'
      },
      {
        stepNumber: 3,
        title: 'Langkah 3: Kenali Tombol',
        subtitle: 'Pahami fungsi tombol panel kontrol',
        durationEst: '1 Menit',
        safetyNotice: 'Hanya sentuh tombol yang sudah Anda pahami.',
        instructions: [
          'Tombol Hijau [START]: Untuk menyalakan mesin.',
          'Tombol Merah [STOP]: Untuk mematikan mesin secara normal.',
          'Tombol Jamur Merah [E-STOP]: Hanya ditekan saat bahaya darurat.',
          'Lampu Hijau di tiang menandakan mesin siap jalan.'
        ],
        beginnerExplanation: 'Hijau untuk jalan, merah biasa untuk berhenti, dan jamur besar untuk rem darurat.',
        whatToLookFor: 'Tulisan tombol jelas dan tidak kotor.',
        avoidThis: 'Jangan menekan tombol hijau berkali-kali secara cepat.'
      },
      {
        stepNumber: 4,
        title: 'Langkah 4: Menyalakan Mesin',
        subtitle: 'Prosedur start-up yang aman',
        durationEst: '1 Menit',
        safetyNotice: 'Ucapkan peringatan lisan sebelum menyalakan mesin.',
        instructions: [
          'Beri tahu rekan di dekat mesin: "Conveyor akan dinyalakan!"',
          'Tekan tombol hijau [START] satu kali.',
          'Sabuk akan mulai berputar perlahan dan mulus.',
          'Amati selama 15 detik tanpa barang untuk memastikan putaran lancar.'
        ],
        beginnerExplanation: 'Beri aba-aba pada teman sekitar, lalu tekan tombol hijau sekali.',
        whatToLookFor: 'Sabuk berputar tenang di tengah rel tanpa melenceng.',
        avoidThis: 'Jangan langsung menumpuk kardus banyak di detik pertama mesin menyala.'
      },
      {
        stepNumber: 5,
        title: 'Langkah 5: Mengawasi Saat Jalan',
        subtitle: 'Pantau kelancaran kotak dan suara mesin',
        durationEst: 'Selama Bekerja',
        safetyNotice: 'Jaga jarak aman dari roda yang berputar.',
        instructions: [
          'Beri jarak antar kotak sekitar 10-15 cm agar tidak tabrakan.',
          'Periksa suhu di layar MESIN.KU (suhu normal 35°C - 55°C).',
          'Dengarkan suara: mesin normal bersuara dengung teratur.',
          'Jika timbul suara berdecit keras, bersiaplah menekan tombol STOP.'
        ],
        beginnerExplanation: 'Cukup amati dan dengarkan. Mesin sehat bersuara halus dan tidak panas menyengat.',
        whatToLookFor: 'Lampu hijau tetap menyala dan kotak mengalir teratur.',
        avoidThis: 'Jangan pernah mencoba mengambil kardus yang jatuh ke bawah sabuk saat mesin bergerak.'
      },
      {
        stepNumber: 6,
        title: 'Langkah 6: Mematikan Mesin',
        subtitle: 'Prosedur stop normal di akhir kerja',
        durationEst: '2 Menit',
        safetyNotice: 'Tunggu semua kotak keluar sebelum mematikan mesin.',
        instructions: [
          'Jangan taruh kotak baru.',
          'Tunggu sampai kotak terakhir selesai keluar dari sabuk.',
          'Tekan tombol merah [STOP].',
          'Tunggu sabuk berhenti total, lalu rapikan meja kerja.'
        ],
        beginnerExplanation: 'Kosongkan barang di atas sabuk, tekan STOP, lalu tunggu hingga benar-benar diam.',
        whatToLookFor: 'Sabuk kosong dan berhenti total.',
        avoidThis: 'Jangan mematikan mesin dengan tombol E-Stop jika bukan situasi darurat.'
      },
      {
        stepNumber: 7,
        title: 'Langkah 7: Kuis Singkat',
        subtitle: 'Uji pemahaman sederhana Anda',
        durationEst: '1 Menit',
        safetyNotice: 'Selesaikan 3 pertanyaan mudah ini untuk memastikan Anda paham.',
        instructions: [
          'Pilih jawaban yang benar.',
          'Lihat penjelasan singkatnya.',
          'Anda dapat mengulang kuis kapan saja.'
        ],
        beginnerExplanation: 'Kuis 1 menit untuk membuktikan kesiapan Anda mengoperasikan mesin.',
        whatToLookFor: 'Semua jawaban benar.',
        avoidThis: 'Jangan terburu-buru, baca pertanyaan dengan santai.'
      }
    ],
    quiz: [
      {
        question: 'Apa yang harus dilakukan sebelum menekan tombol START hijau?',
        options: [
          'Langsung menaruh kardus sebanyak-banyaknya.',
          'Cek kebersihan lintasan dan beri tahu rekan di sekitar mesin.',
          'Menutup mata dan menekan tombol.'
        ],
        correctIndex: 1,
        explanation: 'Selalu pastikan lintasan bersih dan beri tahu rekan kerja agar tidak ada tangan yang terjepit.'
      },
      {
        question: 'Kapan tombol merah jamur Emergency Stop ditekan?',
        options: [
          'Saat istirahat makan siang biasa.',
          'Hanya pada situasi darurat bahaya keselamatan.',
          'Untuk mempercepat putaran mesin.'
        ],
        correctIndex: 1,
        explanation: 'Tombol darurat hanya dipakai saat ada bahaya fatal atau kecelakaan mendesak.'
      },
      {
        question: 'Jika mesin mengeluarkan suara berderak keras yang tidak biasa, apa tindakan pemula yang benar?',
        options: [
          'Tekan tombol STOP normal dan laporkan ke teknisi.',
          'Membongkar sendiri baut mesin dengan obeng.',
          'Membiarkan saja sampai mati sendiri.'
        ],
        correctIndex: 0,
        explanation: 'Hentikan mesin dengan tombol STOP lalu panggil teknisi yang berwenang.'
      }
    ]
  }
};

export const INITIAL_LEARNING_MODULES: LearningModule[] = [
  {
    id: 'MOD-01',
    title: 'Dasar Otomatisasi Pabrik',
    category: 'Konsep Otomasi',
    readTime: '3 menit',
    level: 'Pemula',
    summary: 'Mengenal bagaimana sensor, komputer mesin (PLC), dan motor bekerja sama secara otomatis.',
    safetyHighlight: 'Mesin otomatis bergerak sendiri saat sensor terpicu. Jaga jarak aman.',
    sections: [
      {
        heading: '3 Bagian Utama Mesin Otomatis',
        body: '1. Sensor (Mata/Kulit): Merasakan barang, suhu, atau tekanan.\n2. PLC (Otak): Komputer kecil yang memutuskan apa yang harus dilakukan.\n3. Motor & Silinder (Otot): Menggerakkan sabuk atau mengangkat barang secara fisik.',
        keyPoints: [
          'Sensor memberi tahu kondisi saat ini.',
          'PLC berpikir dan memberi perintah.',
          'Motor bergerak menjalankan perintah.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Komponen yang berfungsi seperti "mata" untuk mendeteksi barang adalah:',
        options: ['Motor penggerak', 'Sensor mesin', 'Kabel listrik'],
        correctIndex: 1,
        explanation: 'Sensor bertugas mendeteksi kehadiran barang, suhu, dan tekanan.'
      }
    ]
  },
  {
    id: 'MOD-02',
    title: '4 Mesin Pabrik yang Sering Ditemui',
    category: 'Mekanik & Mesin',
    readTime: '3 menit',
    level: 'Pemula',
    summary: 'Mengenal Conveyor Belt, Pompa Air, Motor Listrik, dan Mesin Pengemas Kardus.',
    safetyHighlight: 'Kenali titik bahaya jepit pada setiap jenis mesin sebelum mendekat.',
    sections: [
      {
        heading: 'Fungsi Singkat 4 Mesin',
        body: '• Conveyor Belt: Sabuk berjalan pengangkut barang.\n• Pompa: Pendorong air pendingin pipa pabrik.\n• Motor Listrik: Sumber tenaga putaran utama.\n• Mesin Pengemas: Robot pelipat dan penyegel kotak otomatis.'
      }
    ],
    quiz: [
      {
        question: 'Mesin yang berfungsi utama mengalirkan air pendingin pipa adalah:',
        options: ['Pompa', 'Conveyor', 'Kotak Kardus'],
        correctIndex: 0,
        explanation: 'Pompa menghisap dan mendorong air pendingin ke seluruh mesin pabrik.'
      }
    ]
  },
  {
    id: 'MOD-03',
    title: 'Komponen Penting Mesin',
    category: 'Komponen Mesin',
    readTime: '3 menit',
    level: 'Pemula',
    summary: 'Memahami bantalan (bearing), roda gigi (gearbox), dan sambungan poros.',
    safetyHighlight: 'Bantalan yang kekurangan pelumas akan terasa panas dan bersuara kasar.',
    sections: [
      {
        heading: 'Komponen Utama yang Wajib Dikenal',
        body: '• Bearing: Bantalan peluru agar as besi berputar mulus tanpa macet.\n• Gearbox: Pengatur kecepatan agar putaran motor tidak terlalu kencang.\n• Kopling: Besi penyambung antara motor dan mesin kerja.'
      }
    ],
    quiz: [
      {
        question: 'Fungsi utama bearing (bantalan peluru) adalah:',
        options: ['Membuat putaran as besi licin dan lancar', 'Mewarnai sabuk mesin', 'Memutar musik pabrik'],
        correctIndex: 0,
        explanation: 'Bearing menahan gesekan logam agar poros mesin berputar lancar tanpa terbakar.'
      }
    ]
  },
  {
    id: 'MOD-04',
    title: 'Arti Warna Lampu Tiang (Andon Light)',
    category: 'Indikator & Visual',
    readTime: '2 menit',
    level: 'Pemula',
    summary: 'Pedoman mudah membaca lampu tiang seperti lampu lalu lintas pabrik.',
    safetyHighlight: 'Lampu merah berkedip = Ada bahaya/mesin macet. Jangan mendekat sembarangan.',
    sections: [
      {
        heading: 'Standar 3 Warna Lampu Tiang',
        body: '• HIJAU: Mesin bekerja lancar dan normal.\n• KUNING: Perhatian! Ada bahan hampir habis atau suhu agak hangat.\n• MERAH: Gangguan atau tombol darurat ditekan. Mesin berhenti.'
      }
    ],
    quiz: [
      {
        question: 'Jika lampu tiang mesin menyala KUNING, artinya:',
        options: ['Mesin aman 100% tanpa perlu dicek', 'Perlu perhatian sebelum terjadi gangguan', 'Mesin terbakar'],
        correctIndex: 1,
        explanation: 'Kuning adalah sinyal peringatan dini agar operator bersiap mengecek.'
      }
    ]
  },
  {
    id: 'MOD-05',
    title: 'Cara Membaca Tombol Panel Kontrol',
    category: 'Kendali & Panel',
    readTime: '2 menit',
    level: 'Pemula',
    summary: 'Panduan tombol fisik: Start hijau, Stop merah, dan Jamur E-Stop.',
    safetyHighlight: 'Jangan pernah menekan tombol jika Anda tidak tahu fungsinya.',
    sections: [
      {
        heading: 'Tombol Dasar Panel',
        body: '• START (Hijau): Mulai jalan.\n• STOP (Merah/Hitam): Berhenti normal.\n• E-STOP (Jamur Merah Besar): Berhenti darurat seketika.'
      }
    ],
    quiz: [
      {
        question: 'Tombol apa yang dipakai untuk mematikan mesin saat jam kerja selesai secara biasa?',
        options: ['Tombol Hijau Start', 'Tombol Merah Stop Biasa', 'Tombol Jamur Darurat'],
        correctIndex: 1,
        explanation: 'Gunakan tombol STOP biasa untuk mematikan mesin saat kondisi kerja normal.'
      }
    ]
  },
  {
    id: 'MOD-06',
    title: 'Kamus Istilah Pabrik untuk Pemula',
    category: 'Glosarium & Istilah',
    readTime: '3 menit',
    level: 'Pemula',
    summary: 'Istilah populer pabrik dijelaskan dengan bahasa sehari-hari: PLC, Inverter, Pneumatik.',
    safetyHighlight: 'Tahu istilah pabrik membuat komunikasi dengan teknisi menjadi lebih cepat dan tepat.',
    sections: [
      {
        heading: 'Istilah Populer',
        body: '• PLC: Komputer pengendali mesin pabrik.\n• Inverter / VFD: Alat pengatur laju kecepatan motor.\n• Pneumatik: Tenaga angin kompresor untuk mendorong piston.\n• E-Stop: Emergency Stop (Tombol darurat).'
      }
    ],
    quiz: [
      {
        question: 'Istilah untuk komputer kecil pengendali mesin otomatis adalah:',
        options: ['PLC', 'Kipas', 'Kabel USB'],
        correctIndex: 0,
        explanation: 'PLC (Programmable Logic Controller) adalah komputer industri pengendali mesin.'
      }
    ]
  },
  {
    id: 'MOD-07',
    title: 'Aturan Keselamatan K3 Wajib',
    category: 'Keselamatan Kerja (K3)',
    readTime: '3 menit',
    level: 'Pemula',
    summary: 'Alat Pelindung Diri (APD) dan aturan emas agar selalu selamat di pabrik.',
    safetyHighlight: 'ATURAN EMAS: Dilarang memasukkan jari atau tangan ke bagian mesin yang berputar!',
    sections: [
      {
        heading: '3 Aturan Wajib Keselamatan',
        body: '1. Selalu pakai sepatu safety dan pakaian kerja yang rapi (tidak longgar/berumbai).\n2. Jauhkan tangan dari sabuk atau roda yang sedang berputar.\n3. Jangan menyentuh kabel listrik bertegangan tinggi.'
      }
    ],
    quiz: [
      {
        question: 'Mengapa dilarang memakai baju dengan tali berumbai di dekat mesin berputar?',
        options: ['Bisa tersangkut dan tergulung masuk ke dalam mesin', 'Agar terlihat keren', 'Tidak ada alasan'],
        correctIndex: 0,
        explanation: 'Tali yang terurai sangat berbahaya karena bisa terseret masuk ke putaran poros mesin.'
      }
    ]
  },
  {
    id: 'MOD-08',
    title: '3 Langkah Saat Alarm Mesin Berbunyi',
    category: 'Penanganan Masalah',
    readTime: '2 menit',
    level: 'Pemula',
    summary: 'STOP - LIHAT - LAPOR: Cara tenang menghadapi alarm tanpa panik.',
    safetyHighlight: 'Jangan sok tahu membongkar mesin sendiri. Selalu lapor ke teknisi.',
    sections: [
      {
        heading: 'Langkah Aman Saat Alarm Bunyi',
        body: '1. STOP: Hentikan kerja dan mundur ke area aman.\n2. LIHAT: Baca pesan di layar MESIN.KU (contoh: Suhu Tinggi atau Sensor Macet).\n3. LAPOR: Beri tahu teknisi atau supervisor shift.'
      }
    ],
    quiz: [
      {
        question: 'Urutan tindakan yang benar saat alarm berbunyi keras adalah:',
        options: ['Langsung memukul mesin', 'STOP -> LIHAT pesan -> LAPOR teknisi', 'Lari pulang'],
        correctIndex: 1,
        explanation: 'Prinsip STOP, LIHAT pesan error, lalu LAPOR ke teknisi adalah langkah teraman.'
      }
    ]
  }
];

export const INITIAL_TECHNICIANS = [
  {
    id: 'tech-1',
    name: 'Budi Santoso',
    role: 'Teknisi Listrik & Sensor',
    specialty: 'PLC & Kelistrikan',
    shift: 'Pagi (07:00 - 15:30)',
    radioChannel: 'Radio Ch. 04',
    phoneExt: 'Ext. 301',
    status: 'Siaga'
  },
  {
    id: 'tech-2',
    name: 'Siti Rahmawati',
    role: 'Teknisi Mekanik & Pompa',
    specialty: 'Pompa & Bearing',
    shift: 'Pagi (07:00 - 15:30)',
    radioChannel: 'Radio Ch. 06',
    phoneExt: 'Ext. 305',
    status: 'Siaga'
  },
  {
    id: 'tech-3',
    name: 'Dedi Kurniawan',
    role: 'Teknisi Robot & Kemasan',
    specialty: 'Robotik & Angin Pneumatik',
    shift: 'Pagi (07:00 - 15:30)',
    radioChannel: 'Radio Ch. 08',
    phoneExt: 'Ext. 312',
    status: 'Sedang di Lini C'
  }
];

export const INITIAL_REQUESTS: TechnicianRequest[] = [
  {
    id: 'REQ-201',
    ticketCode: 'TCK-081',
    machineId: 'PKG-04',
    machineName: 'Mesin Pengemas Otomatis',
    category: 'Sensor & Kelistrikan',
    urgency: 'Mendesak',
    description: 'Sensor terhalang potongan kardus. Mesin berhenti otomatis.',
    reporterName: 'Andi (Operator)',
    shift: 'Shift 1 Pagi',
    status: 'Diproses',
    timestamp: '15 mnt lalu',
    assignedTechnician: 'Dedi Kurniawan',
    notes: 'Teknisi sedang membersihkan debu sensor di Lini C.'
  },
  {
    id: 'REQ-202',
    ticketCode: 'TCK-079',
    machineId: 'PMP-02',
    machineName: 'Pompa Sentrifugal Industri',
    category: 'Suhu & Pelumasan',
    urgency: 'Sedang',
    description: 'Suhu bearing 68.2°C (agak hangat). Perlu tambah pelumas.',
    reporterName: 'Sistem MESIN.KU',
    shift: 'Shift 1 Pagi',
    status: 'Menunggu',
    timestamp: '25 mnt lalu',
    assignedTechnician: 'Siti Rahmawati',
    notes: 'Jadwal cek pelumas pukul 13:00 WIB.'
  },
  {
    id: 'REQ-203',
    ticketCode: 'TCK-072',
    machineId: 'CVY-01',
    machineName: 'Conveyor Belt (Ban Berjalan)',
    category: 'Perawatan Rutin',
    urgency: 'Rendah',
    description: 'Cek kekencangan sabuk 100 jam kerja.',
    reporterName: 'Hendra',
    shift: 'Kemarin',
    status: 'Selesai',
    timestamp: 'Kemarin',
    assignedTechnician: 'Budi Santoso',
    notes: 'Sabuk sudah disetel kencang. Selesai normal.'
  }
];

export const INITIAL_HISTORY_LOGS: MachineHistoryLog[] = [
  {
    id: 'LOG-501',
    timestamp: 'Hari ini, 12:44',
    machineId: 'PKG-04',
    machineName: 'Mesin Pengemas Otomatis',
    prevStatus: 'normal',
    newStatus: 'gangguan',
    eventTitle: 'Sensor Terhalang (E-204)',
    recordedAction: 'Mesin berhenti aman otomatis. Tiket bantuan dibuat.',
    followUpStatus: 'Ditangani Teknisi Dedi'
  },
  {
    id: 'LOG-502',
    timestamp: 'Hari ini, 12:31',
    machineId: 'PMP-02',
    machineName: 'Pompa Sentrifugal Industri',
    prevStatus: 'normal',
    newStatus: 'perhatian',
    eventTitle: 'Suhu Bearing Naik ke 68.2°C',
    recordedAction: 'Sistem memberi sinyal kuning peringatan dini.',
    followUpStatus: 'Menunggu Pelumasan'
  },
  {
    id: 'LOG-503',
    timestamp: 'Hari ini, 07:00',
    machineId: 'CVY-01',
    machineName: 'Conveyor Belt (Ban Berjalan)',
    prevStatus: 'normal',
    newStatus: 'normal',
    eventTitle: 'Cek Pagi Sebelum Kerja',
    recordedAction: 'Tombol darurat dites dan sabuk berputar lancar.',
    followUpStatus: 'Normal Selesai'
  }
];

export const TELEMETRY_SIMULATION_SERIES: Record<string, SensorDataPoint[]> = {
  'CVY-01': [
    { time: '08:00', temperature: 38, vibration: 1.4, speed: 1.2 },
    { time: '09:00', temperature: 40, vibration: 1.5, speed: 1.2 },
    { time: '10:00', temperature: 41, vibration: 1.6, speed: 1.2 },
    { time: '11:00', temperature: 42, vibration: 1.7, speed: 1.2 },
    { time: '12:00', temperature: 42.5, vibration: 1.8, speed: 1.2 }
  ],
  'PMP-02': [
    { time: '08:00', temperature: 52, vibration: 2.1, speed: 1450 },
    { time: '09:00', temperature: 58, vibration: 2.6, speed: 1455 },
    { time: '10:00', temperature: 63, vibration: 3.1, speed: 1460 },
    { time: '11:00', temperature: 66, vibration: 3.5, speed: 1460 },
    { time: '12:00', temperature: 68.2, vibration: 3.9, speed: 1460 }
  ],
  'MTR-03': [
    { time: '08:00', temperature: 46, vibration: 1.0, speed: 1480 },
    { time: '09:00', temperature: 48, vibration: 1.1, speed: 1480 },
    { time: '10:00', temperature: 50, vibration: 1.1, speed: 1480 },
    { time: '11:00', temperature: 50.8, vibration: 1.2, speed: 1480 },
    { time: '12:00', temperature: 51.0, vibration: 1.2, speed: 1480 }
  ],
  'PKG-04': [
    { time: '08:00', temperature: 45, vibration: 1.6, speed: 45 },
    { time: '09:00', temperature: 50, vibration: 1.7, speed: 45 },
    { time: '10:00', temperature: 55, vibration: 1.9, speed: 45 },
    { time: '11:00', temperature: 58, vibration: 2.0, speed: 45 },
    { time: '12:00', temperature: 58.4, vibration: 2.1, speed: 0 }
  ]
};
