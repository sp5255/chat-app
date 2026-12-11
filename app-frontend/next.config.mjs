/** @type {import('next').NextConfig} */
const nextConfig = {
  // reactStrictMode: false,

  redirects() {
    return [
      {
        source: "/",
        destination: "/all_chats",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
