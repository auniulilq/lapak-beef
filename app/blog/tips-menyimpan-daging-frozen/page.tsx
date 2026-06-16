// app/blog/tips-menyimpan-daging-frozen/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Tips Menyimpan Daging Frozen Agar Awet dan Fresh | Lapak Beef",
  description:
    "Panduan lengkap menyimpan daging frozen agar tetap segar dan berkualitas. Pelajari suhu ideal, teknik thawing, dan cara menghindari freezer burn.",
  keywords: [
    "tips menyimpan daging frozen",
    "cara simpan frozen food",
    "thawing daging",
    "freezer burn",
    "penyimpanan daging",
    "daging awet",
    "suhu freezer ideal",
  ],
  openGraph: {
    title: "Tips Menyimpan Daging Frozen Agar Awet dan Fresh",
    description: "Panduan lengkap menyimpan daging frozen agar tetap segar dan berkualitas.",
    type: "article",
    images: ["/images/tips-frozen.jpg"],
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Tips Menyimpan Daging Frozen Agar Awet dan Fresh",
    description: "Panduan lengkap menyimpan daging frozen agar tetap segar dan berkualitas.",
    image: "/images/tips-frozen.jpg",
    datePublished: "2026-06-01",
    dateModified: "2026-06-01",
    author: {
      "@type": "Organization",
      name: "Lapak Beef",
      url: "https://lapakbeef.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Lapak Beef",
      logo: {
        "@type": "ImageObject",
        url: "https://lapakbeef.com/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://lapakbeef.com/blog/tips-menyimpan-daging-frozen",
    },
  };

  const relatedArticles = [
  {
    title: "Cara BBQ di Rumah Anti Gagal",
    href: "/blog/cara-bbq-di-rumah",
    image: "/artikel/bbq.png",
    excerpt: "Panduan lengkap BBQ di rumah untuk pemula.",
  },
  {
    title: "Perbedaan Saikoro dan Wagyu",
    href: "/blog/perbedaan-saikoro-dan-wagyu",
    image: "/artikel/wagyu.png",
    excerpt: "Kenali perbedaan kedua daging premium ini.",
  },
  {
  title: "Resep Shabu-Shabu Rumahan",
  href: "/blog/resep-shabu-shabu",
  image: "/artikel/shabu.png",
  excerpt: "Resep shabu-shabu rumahan yang mudah dan praktis.",
},
];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-red-600 transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-red-600 transition-colors">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">
            Tips Menyimpan Daging Frozen
          </span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-gray-900">
            Tips Menyimpan{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Daging Frozen
            </span>{" "}
            Agar Awet
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Penyimpanan yang tepat menjaga kualitas, rasa, dan nutrisi daging.
            Pelajari teknik penyimpanan daging frozen yang benar agar tetap
            fresh, awet, dan bebas freezer burn!
          </p>
        </header>
        {/* Quick Info Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border-2 border-blue-200">
            <div className="text-3xl mb-2">🌡️</div>
            <div className="font-bold text-gray-900 mb-1">Suhu Ideal</div>
            <div className="text-2xl font-black text-blue-600">-18°C</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border-2 border-purple-200">
            <div className="text-3xl mb-2">⏰</div>
            <div className="font-bold text-gray-900 mb-1">Masa Simpan</div>
            <div className="text-2xl font-black text-purple-600">6 Bulan</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border-2 border-green-200">
            <div className="text-3xl mb-2">✓</div>
            <div className="font-bold text-gray-900 mb-1">Kualitas</div>
            <div className="text-2xl font-black text-green-600">Premium</div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="bg-gradient-to-br from-gray-50 to-red-50 rounded-2xl p-6 md:p-8 mb-12 border border-gray-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
            Daftar Isi
          </h2>
          <ul className="space-y-2">
            <li>
              <a
                href="#intro"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">01</span>
                Kenapa Harus Disimpan dengan Benar?
              </a>
            </li>
            <li>
              <a
                href="#suhu"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">02</span>
                Suhu Penyimpanan Ideal
              </a>
            </li>
            <li>
              <a
                href="#packaging"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">03</span>
                Teknik Packaging yang Benar
              </a>
            </li>
            <li>
              <a
                href="#shelf-life"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">04</span>
                Shelf Life Berbagai Jenis Daging
              </a>
            </li>
            <li>
              <a
                href="#thawing"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">05</span>
                Cara Thawing yang Tepat
              </a>
            </li>
            <li>
              <a
                href="#tips"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">06</span>
                Tips Tambahan
              </a>
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {/* Intro */}
          <section id="intro" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                1
              </span>
              Kenapa Harus Disimpan dengan Benar?
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Daging frozen adalah investasi untuk kesehatan dan kualitas masakan Anda. 
              Penyimpanan yang salah bisa menyebabkan:
            </p>

            <div className="grid md:grid-cols-2 gap-4 my-8">
              <div className="bg-red-50 rounded-xl p-5 border border-red-200">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-red-900">
                  <span className="text-xl">❌</span>
                  Dampak Penyimpanan Salah
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• <strong>Freezer burn</strong> - daging kering dan berubah warna</li>
                  <li>• <strong>Bakteri berkembang</strong> - risiko keracunan makanan</li>
                  <li>• <strong>Hilang nutrisi</strong> - vitamin dan protein rusak</li>
                  <li>• <strong>Rasa tidak enak</strong> - bau dan tekstur berubah</li>
                  <li>• <strong>Pemborosan</strong> - daging jadi tidak layak konsumsi</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-green-900">
                  <span className="text-xl">✅</span>
                  Manfaat Penyimpanan Benar
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• <strong>Daging awet</strong> - bisa disimpan hingga 6 bulan</li>
                  <li>• <strong>Nutrisi terjaga</strong> - vitamin dan mineral utuh</li>
                  <li>• <strong>Rasa optimal</strong> - tetap lezat seperti baru</li>
                  <li>• <strong>Aman dikonsumsi</strong> - bebas bakteri berbahaya</li>
                  <li>• <strong>Hemat uang</strong> - tidak ada daging terbuang</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-yellow-900">💡 Fakta:</strong> Daging yang 
                disimpan dengan benar pada suhu -18°C bisa bertahan hingga 6 bulan 
                tanpa kehilangan kualitas signifikan. Tapi banyak orang yang salah 
                menyimpan sehingga daging rusak dalam hitungan minggu!
              </p>
            </div>
          </section>

          {/* Suhu */}
          <section id="suhu" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </span>
              Suhu Penyimpanan Ideal
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Suhu freezer adalah faktor paling kritis dalam penyimpanan daging. 
              Berikut panduan suhu untuk berbagai jenis daging:
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full bg-white rounded-2xl overflow-hidden shadow-lg">
                <thead className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Jenis Daging</th>
                    <th className="px-6 py-4 text-left font-bold">Suhu Ideal</th>
                    <th className="px-6 py-4 text-left font-bold">Masa Simpan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Beef Slice</td>
                    <td className="px-6 py-4">-18°C</td>
                    <td className="px-6 py-4">3-4 bulan</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Saikoro Beef</td>
                    <td className="px-6 py-4">-18°C</td>
                    <td className="px-6 py-4">4-6 bulan</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Daging Utuh (Steak)</td>
                    <td className="px-6 py-4">-18°C</td>
                    <td className="px-6 py-4">6-12 bulan</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Daging Giling</td>
                    <td className="px-6 py-4">-18°C</td>
                    <td className="px-6 py-4">3-4 bulan</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Daging Marinasi</td>
                    <td className="px-6 py-4">-18°C</td>
                    <td className="px-6 py-4">2-3 bulan</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-blue-900">🌡️ Pro Tip:</strong> Gunakan 
                termometer freezer untuk memastikan suhu stabil di -18°C. 
                Fluktuasi suhu (sering buka-tutup freezer) bisa memperpendek 
                masa simpan daging hingga 30%!
              </p>
            </div>
          </section>

          {/* Packaging */}
          <section id="packaging" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </span>
              Teknik Packaging yang Benar
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Packaging adalah garis pertahanan pertama melawan freezer burn 
              dan kontaminasi. Berikut cara packaging yang optimal:
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-white rounded-2xl p-6 border-2 border-red-100 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    📦
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">1. Vacuum Seal (Terbaik)</h4>
                    <p className="text-gray-600 mb-3">
                      Menghilangkan 99% udara, mencegah freezer burn, dan 
                      mempertahankan kualitas terbaik. Investasi vacuum sealer 
                      sangat worth it untuk penggemar daging.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Paling Awet</span>
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Anti Freezer Burn</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-orange-100 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-yellow-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    🔒
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">2. Ziplock Bag + Straw Trick</h4>
                    <p className="text-gray-600 mb-3">
                      Masukkan daging ke ziplock, sisakan celah kecil untuk sedotan. 
                      Sedot udara sebanyak mungkin melalui sedotan, lalu tutup rapat. 
                      Alternatif murah meriah yang cukup efektif.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold">Murah</span>
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold">Cukup Efektif</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-blue-100 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    🥡
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">3. Wadah Kedap Udara</h4>
                    <p className="text-gray-600 mb-3">
                      Gunakan container plastik food-grade dengan tutup rapat. 
                      Cocok untuk daging marinasi atau yang sudah di-portion. 
                      Pastikan ada ruang kosong minimal 2cm untuk ekspansi saat beku.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">Reusable</span>
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">Eco-Friendly</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-red-900">⚠️ Hindari:</strong> Membungkus 
                daging hanya dengan plastik wrap biasa atau aluminium foil tanpa 
                wadah. Udara masih bisa masuk dan menyebabkan freezer burn dalam 
                hitungan minggu!
              </p>
            </div>
          </section>

          {/* Shelf Life */}
          <section id="shelf-life" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                4
              </span>
              Shelf Life Berbagai Jenis Daging
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Setiap jenis daging memiliki masa simpan yang berbeda. Berikut panduan lengkapnya:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-green-900">
                  <span className="text-3xl">✅</span>
                  Daging Segar (Raw)
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex justify-between items-center pb-2 border-b border-green-200">
                    <span>Beef Steak Utuh</span>
                    <span className="font-bold text-green-600">6-12 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-green-200">
                    <span>Saikoro Beef</span>
                    <span className="font-bold text-green-600">4-6 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-green-200">
                    <span>Beef Slice</span>
                    <span className="font-bold text-green-600">3-4 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-green-200">
                    <span>Daging Giling</span>
                    <span className="font-bold text-green-600">3-4 bulan</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Daging Marinasi</span>
                    <span className="font-bold text-green-600">2-3 bulan</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border-2 border-orange-200">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-orange-900">
                  <span className="text-3xl">🍳</span>
                  Daging Matang (Cooked)
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex justify-between items-center pb-2 border-b border-orange-200">
                    <span>Steak Matang</span>
                    <span className="font-bold text-orange-600">2-3 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-orange-200">
                    <span>Rendang</span>
                    <span className="font-bold text-orange-600">2-3 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-orange-200">
                    <span>Semur</span>
                    <span className="font-bold text-orange-600">2-3 bulan</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-orange-200">
                    <span>Empal Gepuk</span>
                    <span className="font-bold text-orange-600">2-3 bulan</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>BBQ Leftover</span>
                    <span className="font-bold text-orange-600">1-2 bulan</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-yellow-900">⏰ Penting:</strong> Shelf life 
                di atas berlaku untuk daging yang disimpan dengan packaging yang benar 
                pada suhu -18°C stabil. Jika suhu fluktuatif, kurangi 30-50% dari masa 
                simpan tersebut.
              </p>
            </div>
          </section>

          {/* Thawing */}
          <section id="thawing" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                5
              </span>
              Cara Thawing yang Tepat
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Thawing (mencairkan) daging adalah proses krusial. Cara yang salah 
              bisa merusak tekstur dan memicu pertumbuhan bakteri. Berikut 3 metode thawing:
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Metode Kulkas (Terbaik)</h4>
                  <p className="text-gray-700 mb-3">
                    Pindahkan daging dari freezer ke kulkas bawah (chiller) 
                    <strong> 6-8 jam sebelum dimasak</strong>. Metode ini paling aman 
                    karena suhu tetap dingin dan bakteri tidak berkembang.
                  </p>
                  <div className="bg-green-50 rounded-lg p-3 text-sm">
                    <strong>Waktu:</strong> 6-8 jam | <strong>Keamanan:</strong> ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Metode Air Dingin (Cepat)</h4>
                  <p className="text-gray-700 mb-3">
                    Rendam kemasan daging (masih tertutup rapat) dalam <strong>air dingin</strong> 
                    (bukan air panas!). Ganti air setiap 30 menit. Daging 500g akan cair dalam 
                    30-60 menit.
                  </p>
                  <div className="bg-blue-50 rounded-lg p-3 text-sm">
                    <strong>Waktu:</strong> 30-60 menit | <strong>Keamanan:</strong> ⭐⭐⭐⭐
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Metode Microwave (Darurat)</h4>
                  <p className="text-gray-700 mb-3">
                    Gunakan mode defrost microwave. <strong>Langsung masak</strong> setelah 
                    thawing karena sebagian daging mungkin sudah mulai matang. Tidak 
                    direkomendasikan untuk daging premium.
                  </p>
                  <div className="bg-orange-50 rounded-lg p-3 text-sm">
                    <strong>Waktu:</strong> 5-10 menit | <strong>Keamanan:</strong> ⭐⭐
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl mt-8">
              <p className="text-gray-700 mb-2">
                <strong className="text-red-900">❌ JANGAN PERNAH:</strong>
              </p>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Thawing di suhu ruangan (meja dapur)</li>
                <li>• Menggunakan air panas</li>
                <li>• Membekukan kembali daging yang sudah thawing</li>
                <li>• Membiarkan daging thawing lebih dari 2 jam</li>
              </ul>
            </div>
          </section>

          {/* Tips */}
          <section id="tips" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                6
              </span>
              Tips Tambahan
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🏷️</span>
                  Label Tanggal
                </h4>
                <p className="text-gray-700">
                  Selalu tulis tanggal penyimpanan di kemasan. Gunakan metode 
                  <strong> FIFO</strong> (First In First Out) - konsumsi yang 
                  paling lama disimpan terlebih dahulu.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">📏</span>
                  Portion Daging
                </h4>
                <p className="text-gray-700">
                  Bagi daging dalam porsi sekali masak sebelum dibekukan. 
                  Ini memudahkan thawing dan mencegah pemborosan.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🔄</span>
                  Jangan Re-Freeze
                </h4>
                <p className="text-gray-700">
                  Setelah daging dicairkan, jangan dibekukan kembali. 
                  Kecuali jika sudah dimasak terlebih dahulu.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">👃</span>
                  Cek Sebelum Pakai
                </h4>
                <p className="text-gray-700">
                  Periksa warna, bau, dan tekstur sebelum digunakan. 
                  Jika ada yang mencurigakan, buang saja!
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🧊</span>
                  Freezer Penuh = Lebih Baik
                </h4>
                <p className="text-gray-700">
                  Freezer yang penuh lebih efisien dan menjaga suhu lebih stabil. 
                  Tapi jangan terlalu sesak, sisakan ruang sirkulasi udara.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  Flash Freeze
                </h4>
                <p className="text-gray-700">
                  Bekukan daging secepat mungkin untuk mencegah kristal es besar 
                  yang merusak tekstur. Letakkan di bagian paling dingin freezer.
                </p>
              </div>
            </div>

            {/* Signs of Bad Meat */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6 md:p-8 border-2 border-red-200 mt-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-red-900">
                <span className="text-2xl">🚨</span>
                Tanda Daging Sudah Tidak Layak
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Berubah warna menjadi abu-abu/coklat</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Bau tidak sedap atau asam</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Lendir di permukaan</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Freezer burn parah (bercak putih)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Tekstur lembek tidak normal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-gray-700">Lebih dari 6 bulan di freezer</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* FAQ */}
        <section className="mt-16 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="space-y-4">
            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Apakah daging yang sudah dicairkan bisa dibekukan lagi?</span>
                <svg
                  className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <strong>Tidak direkomendasikan!</strong> Kecuali jika daging sudah 
                dimasak terlebih dahulu. Membekukan ulang daging mentah yang sudah 
                thawing bisa memicu pertumbuhan bakteri dan merusak tekstur secara signifikan.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Berapa lama daging bisa bertahan di freezer?</span>
                <svg
                  className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Tergantung jenisnya: Beef slice (3-4 bulan), Saikoro beef (4-6 bulan), 
                Daging utuh (6-12 bulan), Daging giling (3-4 bulan). Pastikan suhu 
                freezer stabil di -18°C dan packaging kedap udara.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Apa itu freezer burn dan bagaimana mencegahnya?</span>
                <svg
                  className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Freezer burn adalah kondisi dimana permukaan daging menjadi kering 
                dan berubah warna karena terpapar udara dingin. Muncul bercak putih 
                atau abu-abu. Cegah dengan vacuum seal atau packaging kedap udara 
                yang baik, serta hindari sering membuka freezer.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Apakah produk Lapak Beef sudah dikemas dengan benar?</span>
                <svg
                  className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Ya! Semua produk Lapak Beef dikemas dengan vacuum seal profesional 
                dan disimpan pada suhu -18°C sebelum dikirim. Anda tinggal masukkan 
                ke freezer rumah dan daging tetap fresh hingga 6 bulan!
              </div>
            </details>
          </div>
        </section>

        {/* CTA */}
        <div className="relative overflow-hidden bg-gradient-to-br from-red-500 via-red-200 to-orange-200 rounded-3xl p-8 md:p-12 text-black mt-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 mb-6">
              <span className="text-xl">❄️</span>
              <span className="text-sm font-semibold">Cari Frozen Food Premium?</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black mb-4">
              Dapatkan Daging Fresh Frozen dari Lapak Beef!
            </h3>

            <p className="text-lg text-black/90 mb-8 max-w-2xl">
              Semua produk kami dikemas vacuum seal profesional dan disimpan pada 
              suhu optimal. Fresh, halal, dan siap kirim ke seluruh Indonesia!
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/+6281210402354"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-red-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Pesan via WhatsApp
              </a>
              <a
                href="https://shopee.co.id/lapakbeef"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-200 px-6 py-4 font-bold text-orange-900 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
                Beli di Shopee
              </a>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-3">Tags:</h4>
          <div className="flex flex-wrap gap-2">
            {[
              "tips frozen",
              "penyimpanan daging",
              "thawing",
              "freezer burn",
              "daging awet",
              "suhu freezer",
            ].map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

       {/* Related Articles */}
        <div className="mt-16"> 
            <h3 className="text-2xl font-bold mb-6">Artikel Terkait</h3> 
            <div className="grid md:grid-cols-3 gap-6">
  {relatedArticles.map((article) => (
    <Link
      key={article.href}
      href={article.href}
      className="group"
    >
      <div className="overflow-hidden rounded-2xl border-2 border-gray-100 bg-white hover:border-red-200 hover:shadow-lg transition-all">

        <div className="relative h-48 overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="p-5">
          <h4 className="font-bold mb-2 group-hover:text-red-600 transition-colors">
            {article.title}
          </h4>

          <p className="text-sm text-gray-600">
            {article.excerpt}
          </p>
        </div>

      </div>
    </Link>
  ))}
</div>
</div>

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Kembali ke Blog
          </Link>
        </div>
      </article>
    </>
  );
}