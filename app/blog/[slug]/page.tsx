// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

// Type definitions
interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

interface Article {
  title: string;
  excerpt: string;
  date: string;
  content: string;
  author: string;
  image: string;
  tags: string[];
}

// Data artikel
const articles: Record<string, Article> = {
  "cara-bbq-di-rumah": {
    title: "Cara BBQ di Rumah",
    excerpt: "Panduan lengkap cara BBQ di rumah yang praktis dan lezat. Tips memilih daging, bumbu marinasi, dan peralatan yang dibutuhkan.",
    date: "2026-06-15",
    content: `
      <h2 class="text-2xl font-bold mb-4">Persiapan Alat BBQ</h2>
      <p class="mb-4">Sebelum memulai BBQ, pastikan Anda memiliki peralatan yang tepat:</p>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>Panggangan BBQ (grill)</li>
        <li>Arang atau gas</li>
        <li>Capitan dan spatula</li>
        <li>Piring saji</li>
      </ul>
      <h2 class="text-2xl font-bold mb-4">Memilih Daging yang Tepat</h2>
      <p class="mb-4">Pilih beef slice premium untuk hasil terbaik. Daging yang berkualitas akan memberikan rasa yang lebih lezat dan tekstur yang empuk.</p>
      <p class="mb-4">Untuk BBQ, kami merekomendasikan:</p>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>Beef Slice Yoshinoya - tipis dan cepat matang</li>
        <li>Saikoro Meltique - juicy dengan lemak yang merata</li>
        <li>Paket BBQ 135 Ribu - lengkap untuk 4-6 orang</li>
      </ul>
      <h2 class="text-2xl font-bold mb-4">Tips BBQ Sempurna</h2>
      <p class="mb-4">1. Panaskan panggangan terlebih dahulu selama 10-15 menit</p>
      <p class="mb-4">2. Olesi daging dengan sedikit minyak sebelum dipanggang</p>
      <p class="mb-4">3. Jangan terlalu sering membalik daging</p>
      <p class="mb-4">4. Biarkan daging "istirahat" 2-3 menit sebelum disajikan</p>
    `,
    author: "Lapak Beef",
    image: "/images/cara-bbq.jpg",
    tags: ["beef slice", "daging bbq", "tips bbq", "cara bbq"],
  },
  "resep-shabu-shabu": {
    title: "Resep Shabu-Shabu Rumahan",
    excerpt: "Resep shabu-shabu rumahan yang mudah dan praktis. Nikmati kehangatan kuah kaldu dengan irisan daging beef slice premium pilihan.",
    date: "2026-06-05",
    content: `
      <h2 class="text-2xl font-bold mb-4">Bahan-bahan</h2>
      <p class="mb-2"><strong>Kuah Kaldu:</strong></p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>1 liter air kaldu ayam/sapi</li>
        <li>3 siung bawang putih, geprek</li>
        <li>1 ruas jahe, geprek</li>
        <li>Garam dan merica secukupnya</li>
      </ul>
      <p class="mb-2"><strong>Bahan Utama:</strong></p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>500g Beef Slice Sukiyaki</li>
        <li>Sayuran: sawi, jamur, tahu</li>
        <li>Mie shirataki atau udon</li>
      </ul>
      <p class="mb-2"><strong>Saus Celup:</strong></p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Saus ponzu atau sesame</li>
        <li>Bawang putih cincang</li>
        <li>Cabai rawit (opsional)</li>
      </ul>
      <h2 class="text-2xl font-bold mb-4">Cara Membuat</h2>
      <p class="mb-4">1. Rebus bahan kuah kaldu hingga mendidih dan harum</p>
      <p class="mb-4">2. Siapkan sayuran dan bahan lainnya di piring saji</p>
      <p class="mb-4">3. Celupkan beef slice ke dalam kuah mendidih selama 5-10 detik</p>
      <p class="mb-4">4. Sajikan dengan saus celup dan sayuran</p>
    `,
    author: "Lapak Beef",
    image: "/images/resep-shabu.jpg",
    tags: ["shabu", "resep", "beef slice", "shabu-shabu"],
  },
  "perbedaan-saikoro-dan-wagyu": {
    title: "Perbedaan Saikoro dan Wagyu",
    excerpt: "Ingin tahu perbedaan daging saikoro dan wagyu? Simak penjelasan lengkap tentang karakteristik, harga, dan cara mengolahnya.",
    date: "2026-06-10",
    content: `
      <h2 class="text-2xl font-bold mb-4">Apa itu Saikoro Beef?</h2>
      <p class="mb-4">Saikoro beef adalah potongan daging sapi berbentuk dadu (saikoro = dadu dalam bahasa Jepang). Potongan ini biasanya berukuran 2-3 cm dan memiliki tekstur yang empuk.</p>
      <h2 class="text-2xl font-bold mb-4">Apa itu Wagyu?</h2>
      <p class="mb-4">Wagyu adalah jenis sapi khusus dari Jepang yang terkenal dengan marbling (lemak) yang sangat tinggi. Daging wagyu memiliki rasa yang sangat lezat dan lumer di mulut.</p>
      <h2 class="text-2xl font-bold mb-4">Perbedaan Utama</h2>
      <p class="mb-4"><strong>1. Bentuk Potongan:</strong></p>
      <p class="mb-4">Saikoro: Dadu | Wagyu: Biasanya slice atau steak</p>
      <p class="mb-4"><strong>2. Marbling:</strong></p>
      <p class="mb-4">Saikoro: Sedang | Wagyu: Sangat tinggi</p>
      <p class="mb-4"><strong>3. Harga:</strong></p>
      <p class="mb-4">Saikoro: Lebih terjangkau | Wagyu: Premium</p>
    `,
    author: "Lapak Beef",
    image: "/images/saikoro-wagyu.jpg",
    tags: ["saikoro", "wagyu", "daging premium", "edukasi"],
  },
  "tips-menyimpan-daging-frozen": {
    title: "Tips Menyimpan Daging Frozen",
    excerpt: "Cara menyimpan daging frozen yang benar agar tetap fresh dan awet. Pelajari suhu penyimpanan, packaging, dan cara thawing yang tepat.",
    date: "2026-06-01",
    content: `
      <h2 class="text-2xl font-bold mb-4">Suhu Penyimpanan</h2>
      <p class="mb-4">Simpan daging di freezer dengan suhu -18°C atau lebih dingin. Suhu ini dapat menjaga kualitas daging hingga 6 bulan.</p>
      <h2 class="text-2xl font-bold mb-4">Packaging yang Benar</h2>
      <p class="mb-4">Gunakan vacuum seal atau wadah kedap udara untuk mencegah freezer burn. Pastikan tidak ada udara yang masuk ke dalam kemasan.</p>
      <h2 class="text-2xl font-bold mb-4">Cara Thawing (Mencairkan)</h2>
      <p class="mb-4"><strong>Cara Terbaik:</strong> Pindahkan dari freezer ke chiller (kulkas bawah) 6-8 jam sebelum dimasak.</p>
      <p class="mb-4"><strong>Cara Cepat:</strong> Rendam kemasan dalam air dingin (bukan air panas!) selama 30-60 menit.</p>
      <p class="mb-4"><strong>Jangan:</strong> Thawing di suhu ruangan atau microwave karena merusak tekstur.</p>
      <h2 class="text-2xl font-bold mb-4">Tips Tambahan</h2>
      <p class="mb-4">• Jangan bekukan kembali daging yang sudah dicairkan</p>
      <p class="mb-4">• Konsumsi dalam 24 jam setelah thawing</p>
      <p class="mb-4">• Beri label tanggal penyimpanan</p>
    `,
    author: "Lapak Beef",
    image: "/images/tips-frozen.jpg",
    tags: ["tips", "frozen", "penyimpanan", "daging"],
  },
};

// Generate metadata untuk SEO
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const article = articles[params.slug];
  
  if (!article) {
    return { title: "Artikel Tidak Ditemukan | Lapak Beef" };
  }

  return {
    title: `${article.title} | Lapak Beef Blog`,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      type: "article",
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const article = articles[params.slug];

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Artikel Tidak Ditemukan</h1>
        <p className="text-gray-600 mb-8">Maaf, artikel yang Anda cari tidak ada.</p>
        <Link
          href="/blog"
          className="inline-block rounded-xl bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
        >
          Kembali ke Blog
        </Link>
      </div>
    );
  }

  // JSON-LD Schema untuk Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    dateModified: article.date,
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
      "@id": `https://lapakbeef.com/blog/${params.slug}`,
    },
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-6 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-red-600">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{article.title}</span>
        </nav>

        {/* Header Artikel */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-600 text-sm">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(article.date).toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {article.author}
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative overflow-hidden rounded-2xl mb-8 bg-gradient-to-br from-gray-100 to-gray-200 aspect-video">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <span className="text-8xl">📖</span>
          </div>
        </div>

        {/* Konten Artikel */}
        <div 
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Tags */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-3">Tags:</h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* CTA ke Produk */}
        <div className="mt-12 p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border-2 border-red-100">
          <h3 className="text-2xl font-bold mb-4">
            Siap BBQ Hari Ini? 🥩
          </h3>
          <p className="text-gray-700 mb-6">
            Dapatkan beef slice premium dan paket BBQ murah di Lapak Beef!
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/+6281210402354"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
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
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
              Beli di Shopee
            </a>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700"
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