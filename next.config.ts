import type { NextConfig } from "next";
import { withWyw } from "@wyw-in-js/nextjs"
import type { WywNextPluginOptions } from "@wyw-in-js/nextjs"
import { fileURLToPath } from "node:url"

const motionMock = fileURLToPath(new URL("./wyw-mocks/motion.mjs", import.meta.url))

const wywPluginOptions: WywNextPluginOptions = {
  loaderOptions: {
    importOverrides: {
      motion: { mock: motionMock },
      "motion/react": { mock: motionMock },
      "framer-motion": { mock: motionMock },
    },
  },
  turbopackLoaderOptions: {
    importOverrides: {
      motion: { mock: motionMock },
      "motion/react": { mock: motionMock },
      "framer-motion": { mock: motionMock },
    },
  },
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default withWyw(nextConfig, wywPluginOptions);
