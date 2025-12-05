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
	
	// Updated for Next.js 16 - moved from experimental
	serverExternalPackages: ['@prisma/client', '@prisma/engines'],
	
	// Add empty turbopack config to silence the webpack warning
	turbopack: {},
};

export default nextConfig;