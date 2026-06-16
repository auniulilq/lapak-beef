import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Resep Shabu-Shabu Rumahan Mudah dan Enak | Lapak Beef",
  description:
    "Cara membuat shabu-shabu rumahan yang mudah dan lezat dengan beef slice premium. Resep lengkap dengan kuah kaldu, sayuran, dan saus celup khas Jepang.",
  keywords: [
    "resep shabu shabu",
    "shabu shabu rumahan",
    "beef slice premium",
    "resep masakan jepang",
    "cara membuat shabu",
    "kuah shabu shabu",
  ],
  openGraph: {
    title: "Resep Shabu-Shabu Rumahan Mudah dan Enak",
    description: "Cara membuat shabu-shabu rumahan dengan beef slice premium.",
    type: "article",
    images: ["/images/resep-shabu.jpg"],
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Resep Shabu-Shabu Rumahan Mudah dan Enak",
    description: "Cara membuat shabu-shabu rumahan yang mudah dan lezat dengan beef slice premium.",
    image: "/images/resep-shabu.jpg",
    datePublished: "2026-06-05",
    dateModified: "2026-06-05",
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
      "@id": "https://lapakbeef.com/blog/resep-shabu-shabu",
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
          <span className="text-gray-900 font-medium">Resep Shabu-Shabu</span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-gray-900">
            Resep{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Shabu-Shabu
            </span>{" "}
            Rumahan
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Shabu-shabu adalah hidangan Jepang yang mudah dibuat di rumah. 
            Nikmati kehangatan kuah kaldu dengan irisan daging beef slice premium 
            dan sayuran segar. Resep lengkap untuk 4 orang!
          </p>
        </header>

        {/* Quick Info Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border-2 border-blue-200">
            <div className="text-3xl mb-2">⏱️</div>
            <div className="font-bold text-gray-900 mb-1">Waktu Persiapan</div>
            <div className="text-2xl font-black text-blue-600">15 menit</div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-5 border-2 border-orange-200">
            <div className="text-3xl mb-2">🔥</div>
            <div className="font-bold text-gray-900 mb-1">Waktu Masak</div>
            <div className="text-2xl font-black text-orange-600">20 menit</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border-2 border-green-200">
            <div className="text-3xl mb-2">⭐</div>
            <div className="font-bold text-gray-900 mb-1">Tingkat Kesulitan</div>
            <div className="text-2xl font-black text-green-600">Mudah</div>
          </div>
        </div>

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
                Tentang Shabu-Shabu
              </a>
            </li>
            <li>
              <a href="#bahan" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">02</span>
                Bahan-Bahan Lengkap
              </a>
            </li>
            <li>
              <a href="#kuah" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">03</span>
                Cara Membuat Kuah Kaldu
              </a>
            </li>
            <li>
              <a href="#masak" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">04</span>
                Cara Memasak Shabu-Shabu
              </a>
            </li>
            <li>
              <a href="#saus" className="text-gray-700 hover:text-red-600 transition-colors flex items-center gap-2">
                <span className="text-red-600 font-bold">05</span>
                Saus Celup Khas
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
              Tentang Shabu-Shabu
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Shabu-shabu (しゃぶしゃぶ) adalah hidangan Jepang yang berasal dari kata 
              "shabu" yang meniru suara daging yang diaduk-aduk dalam kuah panas. 
              Hidangan ini sangat populer karena mudah dibuat, sehat, dan lezat.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl my-8">
              <p className="text-gray-700 mb-0">
                <strong className="text-yellow-900">💡 Fakta Menarik:</strong> Nama 
                "shabu-shabu" diciptakan pada tahun 1950-an di Osaka, Jepang. Kata ini 
                meniru suara "swish-swish" saat irisan daging tipis dicelupkan ke dalam 
                kuah mendidih.
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              Kunci kesuksesan shabu-shabu ada pada 3 hal: <strong>kuah kaldu yang gurih</strong>, 
              <strong> daging berkualitas</strong>, dan <strong>saus celup yang pas</strong>. 
              Artikel ini akan memandu Anda membuat shabu-shabu sempurna di rumah!
            </p>
          </section>

          {/* Bahan */}
          <section id="bahan" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </span>
              Bahan-Bahan Lengkap
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Daging */}
              <div className="bg-white rounded-2xl p-6 border-2 border-red-100 shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <span className="text-2xl">🥩</span>
                  Daging (Utama)
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>500g Beef Slice Premium</strong>
                      <p className="text-sm text-gray-600 mt-1">
                        Gunakan beef slice tipis untuk shabu-shabu (bisa pakai Slice Sukiyaki)
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Sayuran */}
              <div className="bg-white rounded-2xl p-6 border-2 border-green-100 shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <span className="text-2xl">🥬</span>
                  Sayuran
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>1 buah Sawi Putih</strong>
                      <p className="text-sm text-gray-600 mt-1">Potong-potong</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>2 pack Jamur Enoki</strong>
                      <p className="text-sm text-gray-600 mt-1">Potong ujungnya</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>1 pack Jamur Shimeji</strong>
                      <p className="text-sm text-gray-600 mt-1">Pisahkan per cluster</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>1 buah Tahu Sutra</strong>
                      <p className="text-sm text-gray-600 mt-1">Potong dadu</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>Daun Bawang</strong>
                      <p className="text-sm text-gray-600 mt-1">Iris tipis</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bahan Tambahan */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🍜</span>
                Bahan Tambahan (Opsional)
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Mie Udon atau Shirataki</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Wortel (iris tipis)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Daun Kaisim</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Bakso ikan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Telur puyuh</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>Kimbap (opsional)</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Kuah */}
          <section id="kuah" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </span>
              Cara Membuat Kuah Kaldu
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Kuah kaldu adalah jantung dari shabu-shabu. Berikut resep kuah kaldu sederhana tapi lezat:
            </p>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 md:p-8 border border-yellow-200 mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🍲</span>
                Resep Kuah Kaldu
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-3">Bahan-bahan:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1.5 liter air
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      2 siung bawang putih, geprek
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1 ruas jahe, geprek
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      2 sdm kecap asin
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1 sdm mirin (opsional)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      Garam dan merica secukupnya
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      1 lembar kombu (opsional)
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-3">Cara Membuat:</h4>
                  <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                    <li>Rebus air dalam panci besar</li>
                    <li>Masukkan bawang putih dan jahe</li>
                    <li>Tambahkan kecap asin dan mirin</li>
                    <li>Beri garam dan merica secukupnya</li>
                    <li>Rebus selama 10 menit hingga harum</li>
                    <li>Koreksi rasa, kuah harus gurih dan ringan</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <p className="text-gray-700 mb-0">
                <strong className="text-blue-900">💡 Pro Tip:</strong> Untuk kuah yang lebih 
                rich, Anda bisa menggunakan kaldu ayam atau kaldu sapi sebagai pengganti air. 
                Tambahkan sedikit sake atau mirin untuk rasa autentik Jepang.
              </p>
            </div>
          </section>

          {/* Cara Memasak */}
          <section id="masak" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                4
              </span>
              Cara Memasak Shabu-Shabu
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Persiapan Bahan</h4>
                  <p className="text-gray-700">
                    Cuci bersih semua sayuran dan potong-potong sesuai ukuran yang diinginkan. 
                    Keluarkan beef slice dari freezer dan biarkan thawing selama 15-20 menit 
                    hingga agak empuk tapi masih dingin.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Panaskan Kuah</h4>
                  <p className="text-gray-700">
                    Letakkan panci kuah di atas kompor portable di tengah meja makan. 
                    Panaskan hingga mendidih. Pastikan ada sendok sayur dan saringan 
                    untuk mengambil bahan dari kuah.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Masak Sayuran Dulu</h4>
                  <p className="text-gray-700">
                    Masukkan sayuran yang butuh waktu masak lebih lama terlebih dahulu 
                    (wortel, sawi putih). Biarkan mendidih selama 2-3 menit hingga agak empuk.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Celupkan Daging</h4>
                  <p className="text-gray-700">
                    Ambil selembar beef slice, celupkan ke dalam kuah mendidih. 
                    Gerak-gerakkan daging selama 5-10 detik hingga berubah warna 
                    (medium rare) atau 15-20 detik (well done). Jangan terlalu lama 
                    agar daging tidak keras!
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  5
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Nikmati dengan Saus</h4>
                  <p className="text-gray-700">
                    Celupkan daging yang sudah matang ke dalam saus celup pilihan. 
                    Nikmati segera selagi panas. Ulangi proses ini untuk setiap lembar daging.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-xl mt-8">
              <p className="text-gray-700 mb-0">
                <strong className="text-green-900">✨ Tips:</strong> Tambahkan mie udon 
                atau shirataki di akhir setelah semua daging habis. Mie akan menyerap 
                rasa kuah yang semakin kaya dari kaldu daging dan sayuran!
              </p>
            </div>
          </section>

          {/* Saus */}
          <section id="saus" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                5
              </span>
              Saus Celup Khas
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Saus celup adalah kunci kenikmatan shabu-shabu. Berikut 2 resep saus klasik:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Ponzu */}
              <div className="bg-white rounded-2xl p-6 border-2 border-blue-100 shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <span className="text-2xl">🍋</span>
                  Saus Ponzu (Segar)
                </h3>
                <ul className="space-y-2 text-gray-700 mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    4 sdm kecap asin
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    2 sdm air jeruk lemon/nipis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    1 sdm mirin
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    1 siung bawang putih, parut
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Daun bawang iris (opsional)
                  </li>
                </ul>
                <p className="text-sm text-gray-600 italic">
                  Rasa: Segar, asam, cocok untuk yang suka light
                </p>
              </div>

              {/* Sesame */}
              <div className="bg-white rounded-2xl p-6 border-2 border-orange-100 shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <span className="text-2xl">🥜</span>
                  Saus Goma (Kacang)
                </h3>
                <ul className="space-y-2 text-gray-700 mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    4 sdm selai wijen/sesame paste
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    2 sdm kecap asin
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    1 sdm gula
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    1 sdm cuka beras
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    Air secukupnya untuk mengencerkan
                  </li>
                </ul>
                <p className="text-sm text-gray-600 italic">
                  Rasa: Creamy, gurih, cocok untuk yang suka rich
                </p>
              </div>
            </div>
          </section>

          {/* Tips */}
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
                  <li>• Gunakan beef slice yang tipis dan berkualitas</li>
                  <li>• Celupkan daging sebentar saja (5-10 detik)</li>
                  <li>• Sajikan saus dalam mangkuk kecil per orang</li>
                  <li>• Tambahkan kaldu jika kuah menyusut</li>
                  <li>• Nikmati segera selagi panas</li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-5 border border-red-200">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-red-900">
                  <span className="text-xl">❌</span>
                  Hindari
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Jangan merebus daging terlalu lama</li>
                  <li>• Jangan memasukkan semua bahan sekaligus</li>
                  <li>• Jangan menggunakan api terlalu besar</li>
                  <li>• Jangan biarkan kuah mendidih terlalu keras</li>
                  <li>• Jangan skip saus celup (ini kuncinya!)</li>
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
                <span>Berapa lama waktu yang dibutuhkan untuk shabu-shabu?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Total waktu sekitar 35 menit (15 menit persiapan + 20 menit memasak). 
                Tapi shabu-shabu adalah hidangan yang dinikmati perlahan, jadi biasanya 
                makan berlangsung 1-2 jam tergantung jumlah orang.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Apakah bisa pakai daging selain beef slice?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Bisa! Anda bisa menggunakan chicken slice, pork slice, atau bahkan seafood 
                seperti udang dan cumi. Tapi beef slice premium tetap yang paling populer 
                karena teksturnya yang empuk dan rasa yang gurih.
              </div>
            </details>

            <details className="group bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden">
              <summary className="cursor-pointer p-6 font-bold flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span>Berapa biaya untuk shabu-shabu 4 orang?</span>
                <svg className="w-5 h-5 text-red-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Estimasi biaya sekitar Rp150-200rb untuk 4 orang (daging Rp65rb + sayuran 
                Rp50rb + bumbu Rp35rb). Jauh lebih hemat dibanding makan shabu-shabu di 
                restoran yang bisa Rp300-500rb per orang!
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
              <span className="text-xl">🍲</span>
              <span className="text-sm font-semibold">Siap Masak Shabu-Shabu?</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black mb-4">
              Dapatkan Beef Slice Premium Sekarang!
            </h3>

            <p className="text-lg text-black/90 mb-8 max-w-2xl">
              Beef slice premium untuk shabu-shabu yang tipis, empuk, dan berkualitas. 
              Fresh frozen, halal, dan siap kirim ke seluruh Indonesia.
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
            {["resep shabu", "shabu-shabu", "beef slice", "masakan jepang", "resep mudah", "kuah kaldu"].map((tag, index) => (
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