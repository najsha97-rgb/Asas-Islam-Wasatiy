// Interactive 5-Type Quiz for Risalah 2: Wasatiyyat al-Islam wa Samahatuh (Prof. Dr. Wahbah al-Zuhayli)
window.WASATIYYAH05_QUIZ_GROUPS = [
  {
    id: "g1",
    title: "Bahagian 1: Tiga Asas & Konsep Ummatan Wasaṭan",
    desc: "Bab 1 & Bab 2 — Tiga asas hubungan sosial Islam, makna bahasa, serta tafsiran para mufassir.",
    range: "Soalan 1 – 5"
  },
  {
    id: "g2",
    title: "Bahagian 2: Horizon Fitrah, Akidah, Ibadah & Keluarga (1–6)",
    desc: "Bab 3 (Bahagian A) — Fitrah insani, ikhtiar dalam sunnatullah, ibadah, kekeluargaan, sivil & jenayah.",
    range: "Soalan 6 – 10"
  },
  {
    id: "g3",
    title: "Bahagian 3: Niat, Antarabangsa, Ekonomi & Fiqh Peradaban (7–13)",
    desc: "Bab 3 (Bahagian B) — Sadd al-dharā’i‘, perdamaian vs keganasan, ekonomi pertengahan, syura & al-Fiqh al-Ḥaḍārī.",
    range: "Soalan 11 – 15"
  },
  {
    id: "g4",
    title: "Bahagian 4: Toleransi Islam (Samāḥah) & Dialog Konstruktif",
    desc: "Bab 4 & Bab 5 — Dalil kemudahan, 5 mekanisme toleransi, larangan paksaan, serta piagam dialog al-Quran.",
    range: "Soalan 16 – 20"
  }
];

window.WASATIYYAH05_QUIZ = [
  // ================= GROUP 1 (Q1 - Q5) =================
  {
    id: "q05_1",
    group: "g1",
    type: "multi",
    question: "Pilih TIGA asas utama Islam dalam hubungan kemasyarakatan tempatan dan antarabangsa menurut Bab 1 risalah Dr. Wahbah al-Zuḥaylī:",
    options: [
      "Wasaṭiyyah Islam (keseimbangan dan kesederhanaan)",
      "Samāḥah Islam (kelapangan dan toleransi)",
      "Seruan Islam ke arah Dialog Konstruktif (al-Ḥiwār al-Bannā’)",
      "Pengasingan mutlak umat Islam daripada masyarakat antarabangsa"
    ],
    answer: [0, 1, 2],
    explanation: "Dalam pendahuluan (hlm. 2–3), pengarang menggariskan tiga asas utama hubungan Islam: Wasaṭiyyah Islam, Samāḥah Islam, dan seruan kepada dialog konstruktif.",
    refChap: 0,
    refSub: 0
  },
  {
    id: "q05_2",
    group: "g1",
    type: "single",
    question: "Menurut tafsir al-Kasyyāf oleh al-Zamakhsyarī (Bab 2), mengapakah pilihan terbaik (al-khiyār) dalam bahasa Arab dinamakan 'wasaṭ'?",
    options: [
      "Kerana bahagian hujung mudah terdedah kepada kerosakan sedangkan bahagian tengah sentiasa terpelihara",
      "Kerana ia bermaksud sikap berkecuali dan berdiam diri daripada kebenaran",
      "Kerana ia terhad kepada bangsa Arab di Semenanjung Tanah Arab sahaja",
      "Kerana bahagian pinggir sentiasa lebih kuat daripada pusat"
    ],
    answer: 0,
    explanation: "Al-Zamakhsyarī menjelaskan bahawa bahagian tepi atau hujung (al-aṭrāf) cepat didatangi kerosakan, manakala bahagian tengah (al-awsāṭ) sentiasa terlindung dan terpelihara.",
    refChap: 1,
    refSub: 0
  },
  {
    id: "q05_3",
    group: "g1",
    type: "match",
    question: "Padankan tokoh ulama dalam Bab 2 dengan huraian mereka mengenai makna al-wasaṭ:",
    pairs: [
      { left: "Imam al-Ṭabarī", right: "Pertengahan antara ghuluw kerahiban Nasrani dan kecuaian Yahudi" },
      { left: "Imam Fakhr al-Dīn al-Rāzī", right: "Al-‘Adl berdalilkan Surah al-Qalam: 28, hadis, syair & makna akal" },
      { left: "Al-Jawharī (al-Ṣiḥāḥ)", right: "Sesuatu yang seimbang di antara dua hujung yang baik dan buruk" },
      { left: "Al-Fīrūzābādī (al-Qāmūs)", right: "Awsaṭ al-syay’ bermaksud yang paling utama, terbaik, dan paling adil" }
    ],
    explanation: "Bab 2 menghimpunkan kesepakatan ahli tafsir dan ahli bahasa bahawa al-wasaṭ menggabungkan makna keadilan (al-‘adl) serta keunggulan terbaik (al-khiyār).",
    refChap: 1,
    refSub: 0
  },
  {
    id: "q05_4",
    group: "g1",
    type: "tf",
    question: "Kedudukan Makkah al-Mukarramah yang terletak di pusat tengah bumi turut disebut Dr. Wahbah al-Zuḥaylī sebagai antara tanda kesesuaian umat Islam memegang neraca keadilan sejagat.",
    answer: true,
    explanation: "Benar. Pada halaman 7 (Bab 2), pengarang menyebut keunggulan akidah, syariat, sejarah, dan kedudukan Makkah al-Mukarramah di pusat tengah bumi sebagai lambang peranan umat ini.",
    refChap: 1,
    refSub: 0
  },
  {
    id: "q05_5",
    group: "g1",
    type: "fill",
    question: "Lengkapkan gelaran bagi sifat Islam dalam menjaga keseimbangan hak jasad dan hak roh tanpa penindasan: dīn al-...",
    answers: ["fitrah", "fiṭrah", "al-fitrah", "al-fiṭrah"],
    displayAnswer: "al-Fiṭrah (dīn al-fiṭrah)",
    explanation: "Horizon pertama dalam Bab 3 menamakan Islam sebagai 'dīn al-fiṭrah' (agama fitrah) berasaskan Surah al-Rūm ayat 30.",
    refChap: 2,
    refSub: 0
  },

  // ================= GROUP 2 (Q6 - Q10) =================
  {
    id: "q05_6",
    group: "g2",
    type: "single",
    question: "Bagaimanakah pendirian pertengahan akidah Islam mengenai kebebasan ikhtiar manusia dan qadak-qadar menurut Bab 3 (Horizon ke-3)?",
    options: [
      "Manusia dipaksa secara mutlak zahir dan batin tanpa pilihan",
      "Manusia mencipta perbuatannya secara mutlak di luar kekuasaan Allah",
      "Manusia bebas memilih dalam lingkungan sistem alam sejagat (sunnatullah) dengan sebab dan taufik Allah",
      "Manusia tidak dipertanggungjawabkan ke atas amalannya di akhirat"
    ],
    answer: 2,
    explanation: "Pengarang menggambarkannya bagaikan penghuni taman luas yang bebas menikmati buah-buahan dan memilih tindakan di dalamnya, namun tetap berada dalam tembok sistem alam ciptaan Allah.",
    refChap: 2,
    refSub: 0
  },
  {
    id: "q05_7",
    group: "g2",
    type: "tf",
    question: "Islam melarang amalan kerahiban melampau yang membunuh naluri manusia dan sebaliknya memadukan usaha dunia sebagai jambatan menuju akhirat.",
    answer: true,
    explanation: "Benar. Horizon ke-2 Bab 3 memetik Surah al-Ḥadīd: 27 tentang larangan kerahiban yang diada-adakan serta Surah al-Qaṣaṣ: 77 tentang keseimbangan dunia dan akhirat.",
    refChap: 2,
    refSub: 0
  },
  {
    id: "q05_8",
    group: "g2",
    type: "single",
    question: "Apakah perumpamaan institusi keluarga Muslim dalam Horizon ke-5 Bab 3?",
    options: [
      "Ikatan sementara tanpa tanggungjawab undang-undang",
      "Sel pertama masyarakat dan perjanjian teguh (mīthāqan ghalīẓan) berasaskan kasih sayang",
      "Institusi yang melarang penceraian secara mutlak walaupun berlaku mudarat",
      "Perkongsian ekonomi yang menghapuskan peranan ibu bapa"
    ],
    answer: 1,
    explanation: "Islam membina keluarga sebagai sel pertama masyarakat yang berasaskan kerjasama, mawaddah, rahmah, dan mīthāqan ghalīẓan (al-Nisā’: 21).",
    refChap: 2,
    refSub: 1
  },
  {
    id: "q05_9",
    group: "g2",
    type: "single",
    question: "Apakah keistimewaan sistem hukuman jenayah bunuh dalam syariat Islam berbanding syariat terdahulu menurut Horizon ke-6?",
    options: [
      "Menetapkan hukuman qisas semata-mata tanpa ruang pemaafan",
      "Menetapkan kemaafan semata-mata tanpa hukuman pencegahan",
      "Memberikan pilihan seimbang antara keadilan qisas, bayaran diat, dan keutamaan kemaafan",
      "Menyerahkan tindakan balas dendam peribadi tanpa mahkamah"
    ],
    answer: 2,
    explanation: "Pengarang menjelaskan bahawa Yahudi menetapkan qisas sahaja manakala Nasrani menetapkan kemaafan sahaja, lalu Islam menggabungkan qisas, diat, dan kemaafan.",
    refChap: 2,
    refSub: 1
  },
  {
    id: "q05_10",
    group: "g2",
    type: "multi",
    question: "Pilih TIGA perkara yang dilarang dalam sistem kontrak muamalat sivil Islam (Horizon ke-6):",
    options: [
      "Riba dan ketidakpastian melampau (gharar)",
      "Perjudian dan penipuan (ghisy/tadlīs)",
      "Penganiayaan harga melampau (ghabn)",
      "Jual beli dan sewaan yang berlaku atas dasar kerelaan bersama"
    ],
    answer: [0, 1, 2],
    explanation: "Asas kontrak ialah keharusan (al-ibāḥah) atas dasar kerelaan bersama, kecuali apabila mengandungi unsur riba, gharar, judi, penipuan, atau ghabn.",
    refChap: 2,
    refSub: 1
  },

  // ================= GROUP 3 (Q11 - Q15) =================
  {
    id: "q05_11",
    group: "g3",
    type: "fill",
    question: "Lengkapkan istilah usul fiqh yang bermaksud 'menutup jalan atau helah yang membawa kepada kerosakan dan pelanggaran maqāṣid syariat': sadd al-...",
    answers: ["dzarai", "dharai", "dhara'i", "dharā’i‘", "dharāi‘", "zara'i"],
    displayAnswer: "Dharā’i‘ (Sadd al-Dharā’i‘)",
    explanation: "Dalam Horizon ke-7, pengarang menerangkan kaedah al-umūr bi maqāṣidihā dan prinsip sadd al-dharā’i‘ bagi menghalang helah kotor dalam akad.",
    refChap: 2,
    refSub: 2
  },
  {
    id: "q05_12",
    group: "g3",
    type: "single",
    question: "Apakah prinsip asal hubungan antarabangsa umat Islam dengan negara bukan Islam menurut Horizon ke-8?",
    options: [
      "Peperangan berterusan tanpa mengira perjanjian damai",
      "Perdamaian (al-silm), manakala perang hanya disyariatkan untuk menolak pencerobohan",
      "Penutupan sempadan secara total daripada kerjasama kemanusiaan",
      "Mengabaikan hak pertahanan terhadap penceroboh penjajah"
    ],
    answer: 1,
    explanation: "Dr. Wahbah menegaskan bahawa prinsip asal ialah perdamaian (al-silm), dan Islam membezakan dengan tegas antara keganasan haram dengan jihad sah membela tanah air terjajah.",
    refChap: 2,
    refSub: 2
  },
  {
    id: "q05_13",
    group: "g3",
    type: "match",
    question: "Padankan prinsip Horizon Ekonomi, Pemerintahan, Pendidikan & Peradaban (Bab 3) dengan maksudnya:",
    pairs: [
      { left: "Lā ḍarar wa lā ḍirār", right: "Larangan menyalahgunakan hak milik sehingga memudaratkan orang lain" },
      { left: "Taqyīd al-mubāḥ", right: "Kuasa pemerintah mengehadkan pemilikan demi maslahah umum" },
      { left: "Al-Ḥukm al-Ṣāliḥ", right: "Keadilan, kesaksamaan, syura, dan penolakan pemerintahan istibdād" },
      { left: "Al-Fiqh al-Ḥaḍārī", right: "Gabungan keaslian nas (aṣālah) dengan tuntutan zaman (mu‘āṣarah)" }
    ],
    explanation: "Keempat-empat prinsip ini merangkumkan Horizon ke-9 hingga ke-13 dalam membina tamadun Islam yang seimbang antara kebendaan dan kerohanian.",
    refChap: 2,
    refSub: 3
  },
  {
    id: "q05_14",
    group: "g3",
    type: "tf",
    question: "Menurut gagasan al-Fiqh al-Ḥaḍārī (Horizon ke-13), ulama boleh menghalalkan riba atau faedah bank konvensional demi menyesuaikan diri dengan sistem kewangan global.",
    answer: false,
    explanation: "Palsu. Pengarang menegaskan dengan jelas pada halaman 37 bahawa al-Fiqh al-Ḥaḍārī mencari alternatif syarie seperti pelaburan bersama (musyārakah), bukannya menghalalkan riba atau menggugurkan nas.",
    refChap: 2,
    refSub: 3
  },
  {
    id: "q05_15",
    group: "g3",
    type: "single",
    question: "Bagaimanakah sistem pendidikan Islam menyeimbangkan pembangunan insan menurut Horizon ke-11?",
    options: [
      "Menumpukan kemajuan teknologi dan ekonomi semata-mata",
      "Menyuburkan rohani, akal, ilmu, akhlak, dan jasmani secara bersepadu di atas asas iman",
      "Menyekat kebebasan berfikir pelajar secara mutlak",
      "Memisahkan sepenuhnya ilmu wahyu daripada nilai kemasyarakatan"
    ],
    answer: 1,
    explanation: "Pendidikan Islam menggabungkan penyucian jiwa (tazkiyah al-nafs) dengan pembangunan jasmani, akal, dan kesedaran sosial berteraskan akidah yang benar.",
    refChap: 2,
    refSub: 3
  },

  // ================= GROUP 4 (Q16 - Q20) =================
  {
    id: "q05_16",
    group: "g4",
    type: "single",
    question: "Siapakah tokoh usul fiqh yang dipetik dalam Bab 4 bagi membuktikan bahawa dalil pengangkatan kesempitan (raf‘ al-ḥaraj) mencapai darjat qat‘ī?",
    options: [
      "Imam al-Syāṭibī dalam kitab al-Muwāfaqāt",
      "Imam al-Ghazālī dalam al-Munqidh min al-Ḍalāl",
      "Ibn Khaldūn dalam al-Muqaddimah",
      "Thomas Arnold dalam The Preaching of Islam"
    ],
    answer: 0,
    explanation: "Pada halaman 39 (Bab 4), pengarang memetik Imam al-Syāṭibī (al-Muwāfaqāt 1/240) yang menyatakan dalil pengangkatan kesempitan dalam umat Islam mencapai tahap pasti (qat‘ī).",
    refChap: 3,
    refSub: 0
  },
  {
    id: "q05_17",
    group: "g4",
    type: "multi",
    question: "Pilih TIGA daripada lima mekanisme praktikal toleransi Islam (al-samāḥah) yang dihuraikan dalam Bab 4.2:",
    options: [
      "Memanfaatkan jambatan persamaan antara agama samawi menghadapi ateisme",
      "Menetapkan taklif syarak mengikut kadar kemampuan dan keupayaan insan",
      "Menolak fanatisme mazhab dan melarang paksaan dalam beragama",
      "Menggunakan kekerasan ketenteraan untuk memaksa orang bukan Islam memeluk Islam"
    ],
    answer: [0, 1, 2],
    explanation: "Lima mekanisme samāḥah dalam Bab 4.2 ialah: jambatan antara agama, taklif mengikut kemampuan, menolak fanatisme, melarang paksaan beragama, dan menentang ekstremisme di negara aman.",
    refChap: 3,
    refSub: 1
  },
  {
    id: "q05_18",
    group: "g4",
    type: "single",
    question: "Menurut Bab 4.2 (Perkara ke-5), siapakah pihak utama yang berperanan memulihkan pemikiran pelampau seperti contoh kejayaan di Mesir terhadap kelompok al-Takfīr wa al-Hijrah?",
    options: [
      "Para ulama dan pembimbing melalui dialog ilmiah, hujah al-Quran, dan pesanan nabawi",
      "Tindakan ketenteraan dan kekerasan politik semata-mata tanpa mendengar hujah",
      "Pengasingan media tanpa sebarang usaha penerangan",
      "Campur tangan kuasa asing"
    ],
    answer: 0,
    explanation: "Pengarang menegaskan peranan ulama dan pembimbing menggunakan dialog, syura, serta hujah ilmiah al-Quran dan sunnah untuk mencabut akar ekstremisme secara berkesan.",
    refChap: 3,
    refSub: 1
  },
  {
    id: "q05_19",
    group: "g4",
    type: "tf",
    question: "Dalam Bab 5, pengarang menegaskan bahawa Islam tidak menafikan pencapaian budaya dan pengalaman positif tamadun lain, sebaliknya membetulkan bahagian yang menyeleweng melalui dialog tenang.",
    answer: true,
    explanation: "Benar. Pada halaman 53, Dr. Wahbah menyatakan Islam tidak menafikan budaya dan ilmu bangsa lain, malah menghargai manfaatnya dan membimbing ke arah kebaikan tanpa paksaan.",
    refChap: 4,
    refSub: 0
  },
  {
    id: "q05_20",
    group: "g4",
    type: "single",
    question: "Manakah antara pasangan ayat al-Quran berikut yang dikemukakan pengarang dalam Bab 5 sebagai dua piagam dialog Islam?",
    options: [
      "Surah al-Naḥl: 125 (dialog umum berhikmah) dan Surah al-‘Ankabūt: 46 (adab dialog bersama Ahli Kitab)",
      "Surah al-Fīl: 1–5 dan Surah al-Masad: 1–5",
      "Surah al-Kāfirūn: 1–6 dan Surah al-Lahab: 1–5",
      "Surah al-Takāthur: 1–8 dan Surah al-‘Ādiyāt: 1–11"
    ],
    answer: 0,
    explanation: "Pada halaman 54, dua seruan al-Quran tentang dialog yang diketengahkan pengarang ialah Surah al-Naḥl ayat 125 dan Surah al-‘Ankabūt ayat 46.",
    refChap: 4,
    refSub: 0
  }
];
