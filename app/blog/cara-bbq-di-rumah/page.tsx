// app/blog/cara-bbq-di-rumah/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Cara BBQ di Rumah Anti Gagal: Panduan Lengkap 2026 | Lapak Beef",
  description:
    "Panduan lengkap cara BBQ di rumah agar daging tetap juicy dan lezat. Tips memilih daging, teknik pembakaran, dan resep bumbu marinasi yang mudah dipraktekkan.",
  keywords: [
    "cara bbq di rumah",
    "tips bbq",
    "beef slice premium",
    "resep bbq",
    "bumbu marinasi",
    "paket bbq murah",
  ],
  openGraph: {
    title: "Cara BBQ di Rumah Anti Gagal: Panduan Lengkap 2026",
    description: "Panduan lengkap cara BBQ di rumah agar daging tetap juicy dan lezat.",
    type: "article",
    images: ["/images/cara-bbq.jpg"],
  },
};

export default function Page() {
  // JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Cara BBQ di Rumah Anti Gagal: Panduan Lengkap 2026",
    description: "Panduan lengkap cara BBQ di rumah agar daging tetap juicy dan lezat.",
    image: "/images/cara-bbq.jpg",
    datePublished: "2026-06-15",
    dateModified: "2026-06-15",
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
      "@id": "https://lapakbeef.com/blog/cara-bbq-di-rumah",
    },
  };

  const relatedArticles = [
  {
  title: "Resep Shabu-Shabu Rumahan",
  href: "/blog/resep-shabu-shabu",
  image: "/artikel/shabu.png",
  excerpt: "Resep shabu-shabu rumahan yang mudah dan praktis.",
},
  {
    title: "Perbedaan Saikoro dan Wagyu",
    href: "/blog/perbedaan-saikoro-dan-wagyu",
    image: "/artikel/wagyu.png",
    excerpt: "Kenali perbedaan kedua daging premium ini.",
  },
  {
    title: "Tips Menyimpan Daging Frozen",
    href: "/blog/tips-menyimpan-daging-frozen",
    image: "/artikel/frozen.png",
    excerpt: "Cara menyimpan daging agar tetap fresh.",
  },
];
  return (
    <>
      {/* JSON-LD Schema */}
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
          <span className="text-gray-900 font-medium">Cara BBQ di Rumah</span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-gray-900">
            Cara BBQ di Rumah{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Anti Gagal
            </span>
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Panduan lengkap cara BBQ di rumah agar daging tetap juicy dan lezat. 
            Tips memilih daging, teknik pembakaran, dan resep bumbu marinasi yang mudah dipraktekkan.
          </p>
        </header>
        {/* Table of Contents */}
        <div className="bg-gradient-to-br from-gray-50 to-red-50 rounded-2xl p-6 md:p-8 mb-12 border border-gray-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Daftar Isi
          </h2>
          <ul className="space-y-2">
            <li>
              <a href="#intro" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">01</span>
                Kenapa BBQ di Rumah?
              </a>
            </li>
            <li>
              <a href="#persiapan" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">02</span>
                Persiapan Alat dan Bahan
              </a>
            </li>
            <li>
              <a href="#daging" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">03</span>
                Pilih Daging yang Tepat
              </a>
            </li>
            <li>
              <a href="#marinasi" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">04</span>
                Teknik Marinasi Sempurna
              </a>
            </li>
            <li>
              <a href="#pembakaran" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">05</span>
                Teknik Pembakaran yang Benar
              </a>
            </li>
            <li>
              <a href="#tips" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">06</span>
                Tips Anti Gagal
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
              Kenapa BBQ di Rumah?
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              BBQ di rumah semakin populer karena lebih hemat dan seru bersama keluarga. 
              Anda bisa mengontrol kualitas daging, bumbu, dan tingkat kematangan sesuai selera.
            </p>

            <div className="grid md:grid-cols-3 gap-4 my-8">
              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <div className="text-3xl mb-2">💰</div>
                <h4 className="font-bold mb-1">Lebih Hemat</h4>
                <p className="text-sm text-gray-600">Hemat 50-70% dibanding BBQ di restoran</p>
              </div>
              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                <h4 className="font-bold mb-1">Quality Time</h4>
                <p className="text-sm text-gray-600">Momen berharga bersama keluarga</p>
              </div>
              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="font-bold mb-1">Customizable</h4>
                <p className="text-sm text-gray-600">Sesuaikan bumbu dan tingkat kematangan</p>
              </div>
            </div>
          </section>

          {/* Persiapan */}
          <section id="persiapan" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </span>
              Persiapan Alat dan Bahan
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Sebelum memulai BBQ, pastikan Anda memiliki peralatan yang lengkap:
            </p>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🛠️</span>
                Peralatan Wajib
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Panggangan BBQ</strong> - Bisa pakai panggangan arang, gas, atau elektrik
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Capitan & Spatula</strong> - Untuk membalik daging tanpa menusuk
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Termometer Daging</strong> - Untuk cek tingkat kematangan (opsional tapi recommended)
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Aluminium Foil</strong> - Untuk membungkus dan menjaga kelembapan
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Pilih Daging */}
          <section id="daging" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </span>
              Pilih Daging yang Tepat
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Kunci BBQ sukses ada di pemilihan daging. Berikut rekomendasi daging untuk BBQ:
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-white rounded-2xl p-6 border-2 border-red-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    🥩
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">Beef Slice Premium</h4>
                    <p className="text-gray-600 mb-3">
                      Irisan tipis yang cepat matang, cocok untuk BBQ cepat dan shabu-shabu.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">Cepat Matang</span>
                      <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">Empuk</span>
                      <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">Versatile</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-orange-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-yellow-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    🎲
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">Saikoro Meltique</h4>
                    <p className="text-gray-600 mb-3">
                      Potongan dadu dengan marbling sempurna, juicy dan lumer di mulut.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold">Juicy</span>
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold">Premium</span>
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold">Marbling Sempurna</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-green-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    📦
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-2">Paket BBQ 135 Ribu</h4>
                    <p className="text-gray-600 mb-3">
                      Paket lengkap untuk 4-6 orang, sudah termasuk berbagai jenis daging dan pelengkap.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Hemat</span>
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Komplit</span>
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Best Seller</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Inline */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
              <p className="text-gray-700 mb-4">
                💡 <strong>Pro Tip:</strong> Pilih daging dengan marbling (lemak) yang merata untuk hasil BBQ yang lebih juicy dan flavorful.
              </p>
              <a href="/#produk" className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700" >
                Lihat Koleksi Daging Premium
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </section>

          {/* Marinasi */}
          <section id="marinasi" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                4
              </span>
              Teknik Marinasi Sempurna
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Marinasi yang tepat akan membuat daging lebih empuk dan beraroma. Berikut resep marinasi sederhana:
            </p>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 md:p-8 border border-yellow-200 mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🧂</span>
                Resep Marinasi Basic
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-3">Bahan-bahan:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      3 sdm kecap manis
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      2 sdm saus tiram
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1 sdm madu
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      3 siung bawang putih, haluskan
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1 sdt merica hitam
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      2 sdm minyak wijen
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-3">Cara Membuat:</h4>
                  <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                    <li>Campur semua bahan dalam wadah</li>
                    <li>Lumuri daging dengan marinasi</li>
                    <li>Tutup dengan plastic wrap</li>
                    <li>Simpan di kulkas minimal 2 jam</li>
                    <li>Untuk hasil terbaik, marinasi semalaman</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <p className="text-gray-700">
                <strong className="text-blue-900">⏰ Waktu Marinasi:</strong> Minimal 2 jam untuk beef slice, 
                4-6 jam untuk potongan tebal, atau semalaman untuk hasil maksimal.
              </p>
            </div>
          </section>

          {/* Pembakaran */}
          <section id="pembakaran" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                5
              </span>
              Teknik Pembakaran yang Benar
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Teknik pembakaran yang tepat akan menghasilkan daging yang sempurna: matang merata, juicy, dan tidak gosong.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Panaskan Panggangan</h4>
                  <p className="text-gray-700">
                    Panaskan panggangan selama 10-15 menit sebelum mulai membakar. 
                    Panggangan yang panas akan membuat daging langsung "sear" dan menjaga juices tetap di dalam.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Gunakan Api Sedang</h4>
                  <p className="text-gray-700">
                    Api terlalu besar membuat bagian luar gosong namun bagian dalam belum matang. 
                    Gunakan api sedang untuk kematangan yang merata.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Jangan Terlalu Sering Dibolak-balik</h4>
                  <p className="text-gray-700">
                    Balik daging hanya 1-2 kali selama pembakaran. Terlalu sering membalik akan membuat 
                    daging kehilangan juices dan tidak mendapatkan grill marks yang cantik.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Resting Time</h4>
                  <p className="text-gray-700">
                    Setelah diangkat dari panggangan, biarkan daging "istirahat" selama 3-5 menit. 
                    Ini memungkinkan juices tersebar merata di seluruh daging.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Tips Anti Gagal */}
          <section id="tips" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                6
              </span>
              Tips Anti Gagal
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-green-900">
                  <span className="text-xl">✅</span>
                  Lakukan
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Keluarkan daging dari kulkas 15-20 menit sebelum dibakar</li>
                  <li>• Keringkan permukaan daging dengan tisu dapur</li>
                  <li>• Olesi panggangan dengan minyak sebelum mulai</li>
                  <li>• Gunakan termometer daging untuk akurasi</li>
                  <li>• Potong daging melawan serat (against the grain)</li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-5 border border-red-200">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-red-900">
                  <span className="text-xl">❌</span>
                  Hindari
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Jangan menusuk daging dengan garpu (buat juices keluar)</li>
                  <li>• Jangan membakar daging yang masih dingin dari kulkas</li>
                  <li>• Jangan menekan-nekan daging saat dibakar</li>
                  <li>• Jangan memotong daging langsung setelah diangkat</li>
                  <li>• Jangan menggunakan api terlalu besar</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* FAQ Section */}
        <section className="mt-16 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="space-y-4">
            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Berapa lama waktu BBQ untuk 4-6 orang?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Rata-rata 1-1.5 jam untuk persiapan dan pembakaran. Dengan paket BBQ 135 Ribu, 
                Anda sudah mendapat daging yang cukup untuk 4-6 orang.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Apakah bisa BBQ tanpa panggangan khusus?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Bisa! Anda bisa menggunakan teflon grill pan, wajan datar, atau bahkan oven dengan fungsi broil. 
                Hasilnya tetap enak meski tidak ada smoky flavor seperti panggangan arang.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Berapa suhu ideal untuk BBQ beef?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Untuk medium rare: 60-65°C, medium: 65-70°C, well done: 70°C+. 
                Gunakan termometer daging untuk hasil yang akurat.
              </div>
            </details>
          </div>
        </section>

        {/* Main CTA */}
        <div className="relative overflow-hidden bg-gradient-to-br from-red-500 via-red-200 to-orange-200 rounded-3xl p-8 md:p-12 text-black mt-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 mb-6">
              <span className="text-xl">🥩</span>
              <span className="text-sm font-semibold">Siap BBQ Hari Ini?</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black mb-4">
              Dapatkan Daging BBQ Premium Sekarang!
            </h3>

            <p className="text-lg text-black/90 mb-8 max-w-2xl">
              Koleksi beef slice premium, saikoro meltique, dan paket BBQ lengkap dari Lapak Beef. 
              Fresh frozen, halal, dan siap kirim ke seluruh Indonesia.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/+6281210402354"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-red-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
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
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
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
            {["cara bbq", "tips bbq", "beef slice", "daging bbq", "resep bbq", "bumbu marinasi"].map((tag, index) => (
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
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Blog
          </Link>
        </div>
      </article>
    </>
  );
}