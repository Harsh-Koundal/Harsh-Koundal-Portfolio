import type {NextConfig} from 'next';

const config: NextConfig = {
  experimental: {
    // Use the TypeScript 5 compiler API for Next.js build-time checking.
    useTypeScriptCli: false,
  },
};
export default config;
