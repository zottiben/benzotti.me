/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/games/:path*.br",
        headers: [
          { key: "Content-Encoding", value: "br" },
        ],
      },
      {
        source: "/games/:path*.gz",
        headers: [
          { key: "Content-Encoding", value: "gzip" },
        ],
      },
      {
        source: "/games/:path*.wasm",
        headers: [
          { key: "Content-Type", value: "application/wasm" },
        ],
      },
      {
        source: "/games/:path*.wasm.br",
        headers: [
          { key: "Content-Encoding", value: "br" },
          { key: "Content-Type", value: "application/wasm" },
        ],
      },
      {
        source: "/games/:path*.wasm.gz",
        headers: [
          { key: "Content-Encoding", value: "gzip" },
          { key: "Content-Type", value: "application/wasm" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
