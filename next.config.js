/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["storage.googleapis.com"], // এখানে তোমার image এর domain allow করতে হবে
  },
};

module.exports = nextConfig;
