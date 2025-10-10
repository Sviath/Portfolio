const isProd = process.env.NODE_ENV === 'production';
const repo = 'my-portfolio';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : '',
  assetPrefix: isProd ? `/${repo}/` : '',
  trailingSlash: true,
  eslint: { ignoreDuringBuilds: true }
};
module.exports = nextConfig;
