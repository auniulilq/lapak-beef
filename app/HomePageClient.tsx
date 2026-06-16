'use client';
import Link from "next/link";
import Image from "next/image";

const products = [
  {
    name: "Paket BBQ 135 Ribu",
    price: "Rp135.500",
    originalPrice: "Rp150.000",
    image: "/paket-bbq-135.jpg",
    badge: "Best Seller",
    description: "Paket BBQ praktis untuk 4-6 orang",
    sold: "514 terjual",
  },
  {
    name: "Paket BBQ 195 Ribu",
    price: "Rp200.500",
    originalPrice: "Rp220.000",
    image: "/paket-bbq-195.webp",
    badge: "Hemat",
    description: "Paket BBQ hemat dan praktis",
    sold: "220 terjual",
  },
  {
    name: "Paket BBQ 200 Ribu",
    price: "Rp199.500",
    originalPrice: "Rp215.000",
    image: "/paket-bbq-200.webp",
    badge: "Promo",
    description: "Paket BBQ terhemat dan praktis",
    sold: "284 terjual",
  },
  {
    name: "Slice Yoshinoya",
    price: "Rp63.500",
    image: "/slice-yoshinoya.webp",
    description: "Beef slice untuk yakiniku, shabu (500g)",
    sold: "427 terjual",
  },
  {
    name: "Slice Sukiyaki",
    price: "Rp63.500",
    image: "/slice-sukiyaki.webp",
    description: "Beef slice sukiyaki yakiniku (500g)",
    sold: "261 terjual",
  },
  {
    name: "Saikoro Meltique",
    price: "Rp63.500",
    originalPrice: "Rp72.000",
    image: "/saikoro-meltique.webp",
    badge: "Premium",
    description: "Beef saikoro meltique wagyu (500g)",
    sold: "106 terjual",
  },
  {
    name: "Paket Steak Ekonomis",
    price: "Rp13.000",
    image: "/steak-ekonomis.webp",
    description: "Paket steak ekonomis lengkap",
    sold: "25 terjual/bln",
  },
  {
    name: "Paket Tomyum Murah",
    price: "Rp15.000",
    image: "/tomyam.webp",
    description: "Paket tomyum hemat komplit",
    sold: "466 terjual",
  },
];

const otherProducts = [
  {
    name: "Slice Chicken",
    price: "Rp33.500",
    image: "/slice-chicken.webp",
    description: "Chicken slice 500 gram",
    sold: "118 terjual",
  },
  {
    name: "Bumbu Tomyum",
    price: "Rp6.500",
    image: "/bumbu-tomyam.webp",
    description: "Koki Jevitu, bumbu tomyum",
  },
  {
    name: "Dori Fillet Premium",
    price: "Rp45.000",
    image: "/dori-fillet.webp",
    description: "Ikan dori fillet premium (1kg)",
  },
  {
    name: "Rendang",
    price: "Rp65.000",
    image: "/rendang.webp",
    description: "Daging rendang potong",
  },
  {
    name: "Tekwan Ikan Tenggiri",
    price: "Rp37.500",
    image: "/tekwan.webp",
    description: "Tekwan ikan tenggiri",
  },
  {
    name: "Semur Utuh",
    price: "Rp120.000",
    image: "/semur-utuh.webp",
    description: "Daging semur utuh (1kg)",
  },
  {
    name: "Empal Gepuk",
    price: "Rp75.000",
    image: "/empal-gepuk.webp",
    description: "Daging empal gepuk (500g)",
  },
  {
    name: "Rendang Utuh",
    price: "Rp145.000",
    image: "/rendang-utuh.webp",
    description: "Daging rendang utuh (1kg)",
  },
  {
    name: "Neck Bone",
    price: "Rp35.000",
    image: "/neck-bone.webp",
    description: "Neck bone / iga leher sapi",
  },
  {
    name: "Short Ribs Iga Super",
    price: "Rp65.500",
    image: "/short-ribs-iga.webp",
    description: "Iga super / short ribs",
  },

  {
    name: "Saus Marinasi Kikkoman",
    price: "Rp7.700",
    image: "/saus-marinasi.webp",
    sold: "8 Terjual/Bln",
    rank: 4,
  },
  {
    name: "Kentang Frozen",
    price: "Rp18.000",
    image: "/kentang.webp",
    sold: "5 Terjual/Bln",
    rank: 5,
  },
];

const testimonials = [
  {
    user: "cipto_260962",
    date: "10 Juni 2026",
    products: [
      { name: "Paket Steak Ekonomis", variation: "Beef, Spicy BBQ" },
      { name: "Paket Steak Ekonomis", variation: "Chicken, Spicy BBQ" },
      { name: "Kentang Frozen", variation: "1 Kg" },
    ],
    rating: 5,
    verified: true,
  },
  {
    user: "p*****l",
    date: "3 Juni 2026",
    products: [
      { name: "Beef Slice Yakiniku Shabu", variation: "500 gram" },
    ],
    rating: 5,
    verified: true,
  },
  {
    user: "sbkesuma",
    date: "25 Mei 2026",
    products: [
      { name: "Beef Slice Sukiyaki Yakiniku", variation: "500 gram" },
    ],
    rating: 5,
    verified: true,
  },
];

const articles = [
  {
    title: "Cara BBQ di Rumah",
    excerpt: "Panduan lengkap cara BBQ di rumah yang praktis dan lezat. Tips memilih daging, bumbu marinasi, dan peralatan yang dibutuhkan untuk BBQ sempurna.",
    date: "15 Juni 2026",
    readTime: "5 menit",
    image: "/api/placeholder/600/400",
    slug: "/blog/cara-bbq-di-rumah",
    category: "Tips & Panduan",
  },
  {
    title: "Perbedaan Saikoro dan Wagyu",
    excerpt: "Ingin tahu perbedaan daging saikoro dan wagyu? Simak penjelasan lengkap tentang karakteristik, harga, dan cara mengolah kedua daging premium ini.",
    date: "10 Juni 2026",
    readTime: "4 menit",
    image: "/api/placeholder/600/400",
    slug: "/blog/perbedaan-saikoro-dan-wagyu",
    category: "Edukasi",
  },
  {
    title: "Resep Shabu-Shabu",
    excerpt: "Resep shabu-shabu rumahan yang mudah dan praktis. Nikmati kehangatan kuah kaldu dengan irisan daging beef slice premium pilihan.",
    date: "5 Juni 2026",
    readTime: "7 menit",
    image: "/api/placeholder/600/400",
    slug: "/blog/resep-shabu-shabu",
    category: "Resep",
  },
  {
    title: "Tips Menyimpan Daging Frozen",
    excerpt: "Cara menyimpan daging frozen yang benar agar tetap fresh dan awet. Pelajari suhu penyimpanan, packaging, dan cara thawing yang tepat.",
    date: "1 Juni 2026",
    readTime: "6 menit",
    image: "/api/placeholder/600/400",
    slug: "/blog/tips-menyimpan-daging-frozen",
    category: "Tips & Panduan",
  },
];

const faqs = [
  {
    q: "Apakah produk halal?",
    a: "Ya, seluruh produk kami telah bersertifikat halal dan dijamin kehalalannya. Kami bekerja sama dengan supplier terpercaya yang telah memiliki sertifikasi halal resmi.",
  },
  {
    q: "Berapa lama pengiriman?",
    a: "Pengiriman umumnya memakan waktu 1-3 hari kerja tergantung lokasi. Kami menggunakan packaging khusus dengan ice gel untuk menjaga kesegaran daging selama pengiriman.",
  },
  {
    q: "Bisa reseller?",
    a: "Tentu saja! Kami membuka kesempatan reseller dengan harga khusus dan margin yang menarik. Silakan hubungi admin via WhatsApp untuk informasi lebih lanjut tentang program reseller kami.",
  },
  {
    q: "Bagaimana cara menyimpan daging?",
    a: "Simpan daging di freezer dengan suhu -18°C atau lebih dingin. Daging dapat bertahan hingga 6 bulan dalam kondisi beku. Setelah dicairkan (thawing), segera konsumsi dalam 24 jam dan jangan dibekukan kembali.",
  },
  {
    q: "Apakah bisa custom paket?",
    a: "Ya, kami menerima custom paket sesuai kebutuhan Anda. Baik untuk acara keluarga, gathering, catering, atau kebutuhan restoran. Hubungi admin untuk konsultasi dan penawaran khusus.",
  },
  {
    q: "Berapa minimal order?",
    a: "Tidak ada minimal order untuk pembelian eceran. Untuk reseller, minimal order mulai dari 5 paket dengan harga khusus. Silakan hubungi admin untuk detail lebih lanjut.",
  },
  {
    q: "Apakah ada garansi produk?",
    a: "Ya, kami memberikan garansi kualitas. Jika produk sampai dalam kondisi tidak baik (rusak, tidak frozen, dll), silakan hubungi kami dalam 24 jam setelah barang diterima dengan menyertakan foto/video untuk klaim garansi.",
  },
  {
    q: "Metode pembayaran apa saja yang diterima?",
    a: "Kami menerima pembayaran via transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA, ShopeePay), dan COD untuk area tertentu. Pembayaran dilakukan di awal sebelum pengiriman.",
  },
  {
    q: "Apakah bisa kirim ke luar kota?",
    a: "Ya, kami melayani pengiriman ke seluruh Indonesia menggunakan ekspedisi khusus frozen food (JNE YES, SiCepat, Anteraja, dll). Pastikan alamat Anda terjangkau oleh ekspedisi tersebut.",
  },
  {
    q: "Bagaimana cara thawing (mencairkan) daging yang benar?",
    a: "Cara terbaik adalah pindahkan daging dari freezer ke kulkas bawah (chiller) 6-8 jam sebelum dimasak. Jangan thawing di suhu ruangan atau menggunakan microwave karena dapat merusak tekstur dan kualitas daging.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Lapak Beef",
    description: "Toko daging frozen premium untuk BBQ, shabu, dan yakiniku",
    url: "https://lapakbeef.com",
    telephone: "+62-812-3456-7890",
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    sameAs: [
      "https://shopee.co.id/lapakbeef",
    ],
    priceRange: "Rp10.000 - Rp500.000",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <main className="bg-white text-gray-900 overflow-x-hidden">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Floating WA */}
      <a
        href="https://wa.me/+6281210402354"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-green-500 px-6 py-4 font-semibold text-white shadow-2xl hover:bg-green-600 hover:scale-105 transition-all duration-300"
        aria-label="Chat WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Chat Admin
      </a>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            {/* <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
              🥩
            </div> */}
            <h1 className="text-2xl font-black bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              LAPAK BEEF
            </h1>
          </div>

          <nav className="hidden gap-8 md:flex">
            <a href="#produk" className="font-medium hover:text-red-600 transition-colors">Produk</a>
            <a href="#testimoni" className="font-medium hover:text-red-600 transition-colors">Testimoni</a>
            <a href="#artikel" className="font-medium hover:text-red-600 transition-colors">Artikel</a>
            <a href="#faq" className="font-medium hover:text-red-600 transition-colors">FAQ</a>
          </nav>
        </div>
      </header>

     {/* Hero Section - Clean Version */}
<section className="relative min-h-[90vh] bg-gradient-to-br from-gray-50 via-white to-red-50 overflow-hidden">
  {/* Subtle Background Pattern */}
  <div className="absolute inset-0 opacity-[0.03]">
    <div className="absolute inset-0" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    }}></div>
  </div>

  <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-32">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* Left Content */}
      <div className="space-y-8">
        {/* Badge */}
        {/* <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-4 py-2">
          <span className="text-lg">🔥</span>
          <span className="text-sm font-semibold text-red-700">Frozen Food Premium Halal</span>
        </div> */}

        {/* Heading */}
        <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-[1.1]">
          Daging Premium
          <br />
          <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Untuk BBQ & Shabu
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl">
          Fresh frozen, halal, kualitas premium. Beef slice, saikoro beef, 
          paket BBQ murah untuk keluarga, gathering, restoran, dan reseller.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 pt-4">
          <a
            href="https://wa.me/+6281210402354"
            className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Pesan Sekarang
          </a>

          <a
            href="#produk"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-8 py-4 font-bold text-gray-900 hover:border-gray-300 hover:bg-gray-50 transition-all"
          >
            Lihat Produk
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-orange-400 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                  {i}
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="font-bold text-gray-900">1000+</div>
              <div className="text-gray-600">Pelanggan</div>
            </div>
          </div>

          <div className="h-10 w-px bg-gray-200"></div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <div className="text-sm">
              <div className="font-bold text-gray-900">4.9/5</div>
              <div className="text-gray-600">Rating</div>
            </div>
          </div>

          <div className="h-10 w-px bg-gray-200"></div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-sm">
              <div className="font-bold text-gray-900">100%</div>
              <div className="text-gray-600">Halal</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content - Image */}
      <div className="relative lg:pl-12">
        <div className="relative">
          {/* Main Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square bg-gradient-to-br from-red-100 to-orange-100">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800"
              alt="Premium Beef for BBQ and Shabu"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Card 1 */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Halal Certified</div>
                <div className="text-xs text-gray-600">100% Terjamin</div>
              </div>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Fresh Frozen</div>
                <div className="text-xs text-gray-600">Kualitas Terjaga</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Produk Section */}
<section id="produk" className="mx-auto max-w-7xl px-6 py-24">
  <div className="text-center mb-16">
    {/* <span className="inline-block rounded-full bg-red-100 text-red-600 px-4 py-2 text-sm font-semibold mb-4">
      🥩 PRODUK KAMI
    </span> */}
    <h2 className="text-5xl font-black mb-4">
      Produk <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Terlaris</span>
    </h2>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Beef slice premium, saikoro beef, paket BBQ murah - semua fresh frozen halal
    </p>

    {/* Shopee Banner */}
    <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 px-6 py-4">
      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white shadow-lg">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      </div>
      <div className="text-left">
        <div className="font-bold text-gray-900">Belanja di Shopee</div>
        <div className="text-sm text-gray-600">Gratis ongkir & banyak promo!</div>
      </div>
      <a
        href="https://shopee.co.id/lapakbeef"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2.5 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
      >
        Kunjungi Store
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  </div>

  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
    {products.map((item, index) => (
      <div
        key={item.name}
        className="group relative overflow-hidden rounded-3xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
      >
        {item.badge && (
          <div className="absolute top-4 right-4 z-10 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
            {item.badge}
          </div>
        )}

        <div className="relative overflow-hidden aspect-square">
  <Image
    src={item.image}
    alt={item.name}
    fill
    className="object-cover transition-transform duration-500 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
</div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-red-600 transition-colors">
              {item.name}
            </h3>
            <p className="text-sm text-gray-600">{item.description}</p>
            {item.sold && <p className="text-xs text-gray-500 mt-1">{item.sold}</p>}
          </div>

          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-red-600">
              {item.price}
            </p>
            {item.originalPrice && (
              <p className="text-lg text-gray-400 line-through">
                {item.originalPrice}
              </p>
            )}
          </div>

          {/* Dual CTA Buttons */}
          <div className="space-y-2">
            <a
              href="https://wa.me/+6281210402354"
              className="group/btn relative block w-full overflow-hidden rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-3 text-center font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </span>
            </a>

            <a
              href="https://shopee.co.id/lapakbeef"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative block w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-red-500 py-3 text-center font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                Beli di Shopee
              </span>
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

{/* Other Products Section */}
<section id="lainnya" className="mx-auto max-w-7xl px-6 py-24">
  <div className="text-center mb-16">
    {/* <span className="inline-block rounded-full bg-red-100 text-red-600 px-4 py-2 text-sm font-semibold mb-4">
      🛒 PRODUK LAINNYA
    </span> */}
    <h2 className="text-5xl font-black mb-4">
      Produk <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Lainnya</span>
    </h2>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Pilihan lengkap daging frozen, bumbu, dan pelengkap BBQ & shabu
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
    {otherProducts.map((item) => (
      <div
        key={item.name}
        className="group relative overflow-hidden rounded-3xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
      >
        {/* Image */}
        <div className="relative overflow-hidden h-56 bg-gradient-to-br from-gray-100 to-gray-200">
         <div className="relative overflow-hidden aspect-square">
  <Image
    src={item.image}
    alt={item.name}
    fill
    className="object-cover transition-transform duration-500 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
</div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-red-600 transition-colors">
              {item.name}
            </h3>
            <p className="text-sm text-gray-600">{item.description}</p>
            {item.sold && (
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {item.sold}
              </p>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-red-600">
              {item.price}
            </p>
          </div>

          {/* Dual CTA */}
          <div className="space-y-2">
            <a
              href="https://wa.me/+6281210402354"
              className="group/btn relative block w-full overflow-hidden rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-3 text-center font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </span>
            </a>

            <a
              href="https://shopee.co.id/lapakbeef"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative block w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-red-500 py-3 text-center font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                Beli di Shopee
              </span>
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* Testimoni Section */}
      <section id="testimoni" className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            {/* <span className="inline-block rounded-full bg-red-100 text-red-600 px-4 py-2 text-sm font-semibold mb-4">
              💬 TESTIMONI
            </span> */}
            <h2 className="text-5xl font-black mb-4">
              Apa Kata <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Pelanggan?</span>
            </h2>
            <p className="text-xl text-gray-600">
              Review asli dari pembeli di Shopee
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white border-2 border-gray-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                  {review.verified && (
                    <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      ✓ Verified
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  {review.products.map((product, idx) => (
                    <div key={idx} className="text-sm">
                      <span className="font-semibold text-gray-900">{product.name}</span>
                      <span className="text-gray-600"> - {product.variation}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="font-bold text-gray-900">{review.user}</div>
                  <div className="text-sm text-gray-600">{review.date}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://shopee.co.id/lapakbeef"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
            >
              Lihat Semua Review di Shopee
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

     {/* Artikel/Blog Section */}
<section id="artikel" className="mx-auto max-w-7xl px-6 py-24">
  <div className="text-center mb-16">
    <span className="inline-block rounded-full bg-red-100 text-red-600 px-4 py-2 text-sm font-semibold mb-4">
      📝 ARTIKEL & TIPS
    </span>
    <h2 className="text-5xl font-black mb-4">
      Tips & <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Panduan</span>
    </h2>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Pelajari cara memilih, mengolah, dan menyimpan daging premium dengan benar
    </p>
  </div>

  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
    {articles.map((article, index) => (
      <article
        key={index}
        className="group overflow-hidden rounded-3xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
      >
        {/* Image */}
        <div className="relative overflow-hidden h-48 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <span className="text-6xl">📖</span>
          </div>
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-block rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-red-600 shadow-sm">
              {article.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {article.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {article.readTime}
            </span>
          </div>

          <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
            {article.title}
          </h3>

          <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
            {article.excerpt}
          </p>

          <a
            href={article.slug}
            className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors group/link"
          >
            Baca Selengkapnya
            <svg className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </article>
    ))}
  </div>

  {/* View All Articles Button */}
  <div className="text-center mt-12">
    <a
      href="/blog"
      className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
      Lihat Semua Artikel
    </a>
  </div>
</section>

      {/* FAQ Section */}
      <section id="faq" className="bg-gradient-to-br from-gray-50 to-gray-100 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            {/* <span className="inline-block rounded-full bg-red-100 text-red-600 px-4 py-2 text-sm font-semibold mb-4">
              ❓ FAQ
            </span> */}
            <h2 className="text-5xl font-black mb-4">
              Pertanyaan <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Umum</span>
            </h2>
            <p className="text-xl text-gray-600">
              Temukan jawaban untuk pertanyaan yang sering diajukan
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <summary className="cursor-pointer p-6 font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span>{faq.q}</span>
                  <svg
                    className="w-6 h-6 text-red-600 transform group-open:rotate-180 transition-transform duration-300 flex-shrink-0 ml-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Masih ada pertanyaan?</p>
            <a
              href="https://wa.me/+6281210402354"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Hubungi Admin
            </a>
          </div>
        </div>
      </section>

      {/* SEO Keywords Section */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Produk Daging Frozen Premium Kami
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "beef slice premium",
              "daging shabu",
              "daging bbq",
              "saikoro beef",
              "frozen food premium",
              "paket bbq murah",
              "beef yakiniku",
              "daging frozen halal",
              "sukiyaki",
              "paket steak ekonomis",
              "daging iris tipis",
              "lapak beef"
            ].map((keyword, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 border border-gray-200 shadow-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Clean Version (Match Hero) */}
<section className="relative bg-gradient-to-br from-gray-50 via-white to-red-50 py-24 overflow-hidden">
  {/* Subtle Pattern Background */}
  <div className="absolute inset-0 opacity-[0.03]">
    <div className="absolute inset-0" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    }}></div>
  </div>

  <div className="relative mx-auto max-w-4xl px-6 text-center">
    {/* Badge */}
    {/* <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-5 py-2.5 mb-8">
      <span className="text-xl">🔥</span>
      <span className="text-sm font-semibold text-red-700">Jangan Lewatkan</span>
    </div> */}

    {/* Heading */}
    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
      Siap BBQ
      <br />
      <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
        Hari Ini?
      </span>
    </h2>

    {/* Description */}
    <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
      Pesan beef slice premium, saikoro beef, atau paket BBQ murah sekarang. 
      Fresh frozen, halal, pengiriman cepat!
    </p>

    {/* CTA Button */}
    <a
      href="https://wa.me/+6281210402354"
      className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 px-10 py-5 font-black text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      Chat WhatsApp Sekarang
      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </a>

    {/* Trust Badges */}
    <div className="flex flex-wrap justify-center items-center gap-6 mt-12 text-gray-600 text-sm">
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span>Respon Cepat</span>
      </div>
      <div className="hidden md:block w-px h-4 bg-gray-300"></div>
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span>Konsultasi Gratis</span>
      </div>
      <div className="hidden md:block w-px h-4 bg-gray-300"></div>
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span>Garansi Kepuasan</span>
      </div>
    </div>
  </div>
</section>

{/* Footer - Clean Version (Match Hero) */}
<footer className="bg-gradient-to-br from-gray-50 via-gray-100 to-white border-t border-gray-200">
  {/* Main Footer */}
  <div className="mx-auto max-w-7xl px-6 py-16">
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
      {/* Brand Column */}
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-6">
          {/* <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
            🥩
          </div> */}
          <div>
            <h3 className="text-2xl font-black text-gray-900">LAPAK BEEF</h3>
            <p className="text-xs text-gray-500">Premium Frozen Food</p>
          </div>
        </div>
        
        <p className="leading-relaxed mb-6 max-w-md text-gray-600">
          Supplier daging frozen premium terpercaya untuk BBQ, shabu, dan yakiniku. 
          Beef slice, saikoro beef, paket BBQ murah - fresh frozen halal dengan pengiriman cepat ke seluruh Indonesia.
        </p>

        {/* Social Media */}
        <div className="flex items-center gap-6">
          <a href="https://shopee.co.id/lapakbeef" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white border border-gray-200 hover:border-orange-500 hover:text-orange-600 flex items-center justify-center text-gray-600 transition-all shadow-sm" aria-label="Shopee">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </a>
          <a href="https://wa.me/+6281210402354" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white border border-gray-200 hover:border-green-500 hover:text-green-600 flex items-center justify-center text-gray-600 transition-all shadow-sm" aria-label="WhatsApp">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-gray-900 font-bold text-lg mb-6">Menu</h4>
        <ul className="space-y-3">
          <li>
            <a href="#produk" className="hover:text-red-600 transition-colors flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Produk
            </a>
          </li>
          <li>
            <a href="#testimoni" className="hover:text-red-600 transition-colors flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Testimoni
            </a>
          </li>
          <li>
            <a href="#artikel" className="hover:text-red-600 transition-colors flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Artikel
            </a>
          </li>
          <li>
            <a href="#faq" className="hover:text-red-600 transition-colors flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              FAQ
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h4 className="text-gray-900 font-bold text-lg mb-6">Kontak</h4>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <div>
              <div className="text-gray-900 font-semibold">WhatsApp</div>
              <a href="https://wa.me/+6281210402354" className="hover:text-red-600 transition-colors text-gray-600">
                0812-3456-7890
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <div className="text-gray-900 font-semibold">Lokasi</div>
              <div className="text-gray-600">Jakarta, Indonesia</div>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div>
              <div className="text-gray-900 font-semibold">Shopee</div>
              <a href="https://shopee.co.id/lapakbeef" target="_blank" rel="noopener noreferrer" className="hover:text-orange-600 transition-colors text-gray-600">
                Kunjungi Store →
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="border-t border-gray-200">
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-center md:text-center">
          <p className="text-gray-500">
            © 2026 Lapak Beef. All Rights Reserved.
          </p>
        </div>
        
        <div className="text-xs text-gray-500 text-center md:text-right max-w-md">
          <p>
            Jual beef slice premium, daging shabu, daging BBQ, saikoro beef, 
            frozen food premium, paket BBQ murah, beef yakiniku, daging frozen halal.
          </p>
        </div>
      </div>
    </div>
  </div>
</footer>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}