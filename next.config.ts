import type { NextConfig } from "next";

/**
 * Сайт публикуется на GitHub Pages как статический экспорт (папка out).
 * Собственный домен altinbesikfz.edu.kz, поэтому basePath не нужен.
 * Сервера нет, поэтому оптимизация изображений Next.js отключена.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
