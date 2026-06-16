/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://lapakbeef.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/admin/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
}

module.exports = {
  siteUrl: 'https://lapakbeef.com',
  generateRobotsTxt: true,
  additionalPaths: async (config) => [
    await config.transform(config, '/blog/cara-bbq-di-rumah'),
    await config.transform(config, '/blog/resep-shabu-shabu'),
    await config.transform(config, '/blog/perbedaan-saikoro-dan-wagyu'),
    await config.transform(config, '/blog/tips-menyimpan-daging-frozen'),
  ],
}