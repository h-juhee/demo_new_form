export default {
  output: 'export',
  basePath: process.env.PAGES_BASE_PATH || '',
  trailingSlash: true,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
}
