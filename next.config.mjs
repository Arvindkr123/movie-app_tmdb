/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'image.tmdb.org'
      }
    ]
  },
  experimental: {
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 2,
  },
};

export default nextConfig;
