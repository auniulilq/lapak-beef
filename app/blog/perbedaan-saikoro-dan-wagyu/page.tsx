// app/blog/perbedaan-saikoro-dan-wagyu/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Perbedaan Saikoro Beef dan Wagyu: Panduan Lengkap 2026 | Lapak Beef",
  description:
    "Ketahui perbedaan saikoro beef dan wagyu sebelum membeli. Panduan lengkap karakteristik, harga, cara mengolah, dan tips memilih daging premium.",
  keywords: [
    "perbedaan saikoro dan wagyu",
    "saikoro beef",
    "wagyu beef",
    "daging premium",
    "cara memilih daging",
    "saikoro meltique",
  ],
  openGraph: {
    title: "Perbedaan Saikoro Beef dan Wagyu: Panduan Lengkap 2026",
    description: "Ketahui perbedaan saikoro beef dan wagyu sebelum membeli.",
    type: "article",
    images: ["/images/saikoro-wagyu.jpg"],
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Perbedaan Saikoro Beef dan Wagyu: Panduan Lengkap 2026",
    description: "Ketahui perbedaan saikoro beef dan wagyu sebelum membeli.",
    image: "/images/saikoro-wagyu.jpg",
    datePublished: "2026-06-10",
    dateModified: "2026-06-10",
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
      "@id": "https://lapakbeef.com/blog/perbedaan-saikoro-dan-wagyu",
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
    title: "Tips Menyimpan Daging Frozen",
    href: "/blog/tips-menyimpan-daging-frozen",
    image: "/artikel/frozen.png",
    excerpt: "Cara menyimpan daging agar tetap fresh.",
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
            Perbedaan Saikoro dan Wagyu
          </span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-gray-900">
            Perbedaan{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Saikoro Beef
            </span>{" "}
            dan{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Wagyu
            </span>
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Banyak orang mengira saikoro dan wagyu adalah produk yang sama.
            Padahal keduanya sangat berbeda! Simak panduan lengkap ini sebelum
            membeli.
          </p>
        </header>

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
                Pendahuluan
              </a>
            </li>
            <li>
              <a
                href="#saikoro"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">02</span>
                Apa itu Saikoro Beef?
              </a>
            </li>
            <li>
              <a
                href="#wagyu"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">03</span>
                Apa itu Wagyu?
              </a>
            </li>
            <li>
              <a
                href="#perbedaan"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">04</span>
                Perbedaan Utama
              </a>
            </li>
            <li>
              <a
                href="#kapan"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">05</span>
                Kapan Pilih yang Mana?
              </a>
            </li>
            <li>
              <a
                href="#tips"
                className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2"
              >
                <span className="text-red-600 font-bold">06</span>
                Tips Membeli
              </a>
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {/* Intro */}
          <section id="intro" className="mb-12">
            <p className="text-gray-700 leading-relaxed mb-4">
              Di dunia daging premium, ada dua nama yang sering disebut-sebut:{" "}
              <strong>Saikoro Beef</strong> dan <strong>Wagyu</strong>. Banyak
              orang mengira keduanya adalah hal yang sama, padahal sebenarnya
              sangat berbeda!
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Artikel ini akan membantu Anda memahami perbedaan mendasar antara
              keduanya, sehingga Anda bisa memilih daging yang tepat sesuai
              kebutuhan dan budget.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl my-8">
              <p className="text-gray-700 mb-0">
                <strong className="text-yellow-900">💡 Fakta Menarik:</strong>{" "}
                Wagyu adalah <em>jenis sapi</em>, sedangkan Saikoro adalah{" "}
                <em>potongan daging</em>. Jadi keduanya bukan kategori yang
                sama!
              </p>
            </div>
          </section>

          {/* Saikoro */}
          <section id="saikoro" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </span>
              Apa itu Saikoro Beef?
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Saikoro</strong> dalam bahasa Jepang berarti "dadu" atau
              "kubus". Saikoro beef adalah potongan daging sapi yang berbentuk
              kubus dengan ukuran sekitar 2-3 cm.
            </p>

            <div className="bg-white rounded-2xl p-6 border-2 border-red-100 shadow-sm mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🎲</span>
                Karakteristik Saikoro Beef
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Bentuk:</strong> Potongan dadu/kubus 2-3 cm
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Tekstur:</strong> Empuk dengan marbling sedang
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Cocok untuk:</strong> BBQ, yakiniku, shabu-shabu
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Harga:</strong> Terjangkau (Rp60-80rb/500g)
                  </div>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              Saikoro beef bisa berasal dari berbagai jenis sapi, termasuk sapi
              lokal, imported beef, atau bahkan wagyu. Jadi saikoro bukan
              merujuk pada jenis sapinya, tapi pada{" "}
              <strong>teknik potongannya</strong>.
            </p>
          </section>

          {/* Wagyu */}
          <section id="wagyu" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </span>
              Apa itu Wagyu?
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Wagyu</strong> (和牛) secara harfiah berarti "sapi Jepang".
              Ini adalah jenis sapi khusus yang berasal dari Jepang dan terkenal
              dengan marbling (lemak) yang sangat tinggi.
            </p>

            <div className="bg-white rounded-2xl p-6 border-2 border-orange-100 shadow-sm mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🐂</span>
                Karakteristik Wagyu
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Jenis:</strong> Ras sapi khusus dari Jepang
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Marbling:</strong> Sangat tinggi (BMS 8-12)
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Tekstur:</strong> Sangat empuk, lumer di mulut
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <strong>Harga:</strong> Premium (Rp300rb-1jt+/500g)
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-blue-900">🏆 Grade Wagyu:</strong> Wagyu
                memiliki sistem grading dari A1 hingga A5, dengan A5 sebagai
                grade tertinggi. Semakin tinggi grade, semakin banyak marbling
                dan semakin mahal harganya.
              </p>
            </div>
          </section>

          {/* Perbedaan */}
          <section id="perbedaan" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                4
              </span>
              Perbedaan Utama
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Berikut tabel perbandingan lengkap antara Saikoro Beef dan Wagyu:
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full bg-white rounded-2xl overflow-hidden shadow-lg">
                <thead className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Aspek</th>
                    <th className="px-6 py-4 text-left font-bold">
                      Saikoro Beef
                    </th>
                    <th className="px-6 py-4 text-left font-bold">Wagyu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Jenis</td>
                    <td className="px-6 py-4">Potongan daging</td>
                    <td className="px-6 py-4">Ras sapi</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Bentuk</td>
                    <td className="px-6 py-4">Dadu/kubus</td>
                    <td className="px-6 py-4">Bervariasi (slice, steak, dll)</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Marbling</td>
                    <td className="px-6 py-4">Sedang (BMS 4-7)</td>
                    <td className="px-6 py-4">Sangat tinggi (BMS 8-12)</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Tekstur</td>
                    <td className="px-6 py-4">Empuk</td>
                    <td className="px-6 py-4">Sangat empuk, lumer</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Rasa</td>
                    <td className="px-6 py-4">Gurih, juicy</td>
                    <td className="px-6 py-4">Rich, buttery, kompleks</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Harga</td>
                    <td className="px-6 py-4">
                      <span className="text-green-600 font-bold">
                        Rp60-80rb/500g
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-red-600 font-bold">
                        Rp300rb-1jt+/500g
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Cocok untuk</td>
                    <td className="px-6 py-4">BBQ harian, keluarga</td>
                    <td className="px-6 py-4">Occasion special, fine dining</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-green-900">✨ Catatan:</strong> Ada juga{" "}
                <strong>Saikoro Wagyu</strong> - yaitu wagyu yang dipotong
                dadu. Ini kombinasi terbaik dari keduanya, tapi harganya tentu
                lebih mahal!
              </p>
            </div>
          </section>

          {/* Kapan Pilih */}
          <section id="kapan" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                5
              </span>
              Kapan Pilih yang Mana?
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-blue-900">
                  <span className="text-3xl">💙</span>
                  Pilih Saikoro Beef Jika:
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>BBQ keluarga rutin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Budget terbatas tapi ingin kualitas bagus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Mau porsi banyak untuk grup besar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Suka tekstur yang masih ada "bite"-nya</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Untuk usaha catering/restoran</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-purple-900">
                  <span className="text-3xl">💜</span>
                  Pilih Wagyu Jika:
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>Occasion special (anniversary, dll)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>Ingin pengalaman fine dining di rumah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>Budget bukan masalah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>Suka daging yang lumer di mulut</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>Mau impress tamu/guest penting</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Tips */}
          <section id="tips" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                6
              </span>
              Tips Membeli Daging Premium
            </h2>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🔍</span>
                  1. Cek Marbling
                </h4>
                <p className="text-gray-700">
                  Untuk saikoro, pilih yang memiliki marbling merata. Untuk
                  wagyu, semakin banyak marbling putih, semakin tinggi grade-nya.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🎨</span>
                  2. Perhatikan Warna
                </h4>
                <p className="text-gray-700">
                  Daging segar berwarna merah cerah. Hindari yang berwarna coklat
                  atau keabu-abuan karena sudah tidak fresh.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">📦</span>
                  3. Cek Packaging
                </h4>
                <p className="text-gray-700">
                  Pastikan packaging kedap udara dan tidak ada kebocoran. Untuk
                  frozen food, pastikan masih dalam keadaan beku sempurna.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">🏷️</span>
                  4. Bandingkan Harga
                </h4>
                <p className="text-gray-700">
                  Harga terlalu murah bisa jadi indikasi kualitas rendah. Tapi
                  harga mahal juga belum tentu yang terbaik. Cari yang
                  value-for-money.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  5. Pastikan Halal
                </h4>
                <p className="text-gray-700">
                  Untuk konsumen Muslim, pastikan daging memiliki sertifikat
                  halal yang jelas dari lembaga terpercaya.
                </p>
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
                <span>Apakah saikoro beef selalu dari wagyu?</span>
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
                Tidak! Saikoro beef bisa berasal dari berbagai jenis sapi,
                termasuk sapi lokal, imported beef, atau wagyu. Saikoro hanya
                merujuk pada bentuk potongannya (dadu), bukan jenis sapinya.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Mana yang lebih enak, saikoro atau wagyu?</span>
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
                Tergantung selera! Wagyu memiliki rasa yang lebih rich dan
                buttery karena marbling tinggi. Saikoro beef memiliki tekstur
                yang lebih "meaty" dan gurih. Keduanya enak dengan karakter
                berbeda.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Berapa harga saikoro beef di Lapak Beef?</span>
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
                Di Lapak Beef, Saikoro Meltique kami harganya Rp63.500/500g.
                Ini adalah saikoro beef premium dengan marbling yang bagus,
                cocok untuk BBQ dan yakiniku.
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
              <span className="text-xl">🥩</span>
              <span className="text-sm font-semibold">
                Cari Daging Premium?
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black mb-4">
              Dapatkan Saikoro Meltique Terbaik di Lapak Beef!
            </h3>

            <p className="text-lg text-black/90 mb-8 max-w-2xl">
              Saikoro beef premium dengan marbling sempurna, fresh frozen, halal,
              dan harga bersahabat. Cocok untuk BBQ keluarga!
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/+6281210402354"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-red-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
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
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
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
              "saikoro beef",
              "wagyu",
              "daging premium",
              "perbedaan daging",
              "tips membeli daging",
              "bbq",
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