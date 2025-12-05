import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	typedRoutes: true,
	reactCompiler: true,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'i.imgur.com',
			},
		],
	},
	
	// Add Prisma support for Vercel serverless
	webpack: (config, { isServer }) => {
		if (isServer) {
			config.externals.push({
				'utf-8-validate': 'commonjs utf-8-validate',
				'bufferutil': 'commonjs bufferutil',
			});
		}
		return config;
	},
	
	experimental: {
		serverComponentsExternalPackages: ['@prisma/client', '@prisma/engines'],
	},
};

export default nextConfig;