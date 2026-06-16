// app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Blog & Artikel | Lapak Beef - Tips BBQ, Resep, dan Panduan Daging",
  description:
    "Baca artikel lengkap tentang tips BBQ, resep masakan daging, cara memilih daging premium, dan panduan menyimpan daging frozen dari Lapak Beef.",
  keywords: [
    "blog lapak beef",
    "tips bbq",
    "resep daging",
    "cara memilih daging",
    "panduan daging frozen",
    "artikel daging premium",
  ],
  openGraph: {
    title: "Blog & Artikel | Lapak Beef",
    description: "Tips BBQ, resep masakan, dan panduan daging premium",
    type: "website",
  },
};

// Data artikel (sama seperti di artikel individual)
const articles = [
  {
    slug: "cara-bbq-di-rumah",
    title: "Cara BBQ di Rumah Anti Gagal",
    excerpt:
      "Panduan lengkap cara BBQ di rumah agar daging tetap juicy dan lezat. Tips memilih daging, teknik pembakaran, dan resep bumbu marinasi yang mudah dipraktekkan.",
    date: "2026-06-15",
    readTime: "8 menit",
    category: "Tips & Panduan",
    image: "/artikel/bbq.png",
    tags: ["bbq", "tips", "beef slice", "marinasi"],
  },
  {
    slug: "resep-shabu-shabu",
    title: "Resep Shabu-Shabu Rumahan",
    excerpt:
      "Resep shabu-shabu rumahan yang mudah dan praktis. Nikmati kehangatan kuah kaldu dengan irisan daging beef slice premium pilihan.",
    date: "2026-06-05",
    readTime: "7 menit",
    category: "Resep",
    image: "/artikel/shabu.png",
    tags: ["shabu", "resep", "beef slice"],
  },
  {
    slug: "perbedaan-saikoro-dan-wagyu",
    title: "Perbedaan Saikoro dan Wagyu",
    excerpt:
      "Ingin tahu perbedaan daging saikoro dan wagyu? Simak penjelasan lengkap tentang karakteristik, harga, dan cara mengolah kedua daging premium ini.",
    date: "2026-06-10",
    readTime: "4 menit",
    category: "Edukasi",
    image: "/artikel/wagyu.png",
    tags: ["saikoro", "wagyu", "daging premium"],
  },
  {
    slug: "tips-menyimpan-daging-frozen",
    title: "Tips Menyimpan Daging Frozen",
    excerpt:
      "Cara menyimpan daging frozen yang benar agar tetap fresh dan awet. Pelajari suhu penyimpanan, packaging, dan cara thawing yang tepat.",
    date: "2026-06-01",
    readTime: "6 menit",
    category: "Tips & Panduan",
    image: "/artikel/frozen.png",
    tags: ["tips", "frozen", "penyimpanan"],
  },
];

export default function BlogPage() {
  // JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Lapak Beef Blog",
    description: "Tips BBQ, resep masakan, dan panduan daging premium",
    url: "https://lapakbeef.com/blog",
    author: {
      "@type": "Organization",
      name: "Lapak Beef",
      url: "https://lapakbeef.com",
    },
  };

  // Group by category
  const categories = Array.from(new Set(articles.map((a) => a.category)));

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                Tips, Resep &{" "}
                <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                  Panduan Daging
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Pelajari cara memilih, mengolah, dan menyajikan daging premium
                seperti profesional. Dari BBQ hingga shabu-shabu!
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 border-y border-gray-200 bg-white/50 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-black text-red-600">
                  {articles.length}+
                </div>
                <div className="text-sm text-gray-600 mt-1">Artikel</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-red-600">
                  {categories.length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Kategori</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-red-600">∞</div>
                <div className="text-sm text-gray-600 mt-1">Tips & Trik</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-red-600">100%</div>
                <div className="text-sm text-gray-600 mt-1">Gratis</div>
              </div>
            </div>
          </div>
        </section>

        {/* All Articles */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            {/* Filter by Category */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-center">
                Kategori Artikel
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="px-5 py-2.5 rounded-full bg-white border-2 border-gray-200 font-semibold text-gray-700 hover:border-red-500 hover:text-red-600 transition-all shadow-sm"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {articles.map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group"
                >
                  <article className="h-full bg-white rounded-3xl border-2 border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2">
                    {/* Image */}
                    <div className="relative h-64 bg-gradient-to-br from-red-100 to-orange-100 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Image
    src={article.image}
    alt={article.title}
    fill
    className="object-cover transition-transform duration-500 group-hover:scale-110"
  />
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-block rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-xs font-bold text-red-600 shadow-sm">
                          {article.category}
                        </span>
                      </div>

                      {/* Read Time */}
                      <div className="absolute top-4 right-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm">
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {article.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8">
                      {/* Date */}
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {new Date(article.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>

                      <h3 className="text-2xl font-bold mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {article.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Read More */}
                      <div className="flex items-center gap-2 text-red-600 font-bold group-hover:gap-3 transition-all">
                        Baca Selengkapnya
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
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {/* <section className="py-16 bg-gradient-to-br from-red-500 via-red-600 to-orange-600">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
              Mau Belajar Lebih Lanjut?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Dapatkan tips eksklusif, resep rahasia, dan promo spesial langsung
              ke WhatsApp Anda!
            </p>
            <a
              href="https://wa.me/+6281210402354"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-bold text-red-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Join Komunitas Lapak Beef
            </a>
          </div>
        </section> */}
      </main>
    </>
  );
}