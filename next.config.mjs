const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = isGitHubPages ? "/Dinesh-karthick" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: repoBasePath,
  },
  ...(isGitHubPages
    ? {
        basePath: repoBasePath,
        assetPrefix: `${repoBasePath}/`,
      }
    : {}),
};

export default nextConfig;
