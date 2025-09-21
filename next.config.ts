import withPWA from '@ducanh2912/next-pwa';

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  crossOrigin: 'anonymous' as const,
  allowedDevOrigins: [
    '192.168.31.42',
    '192.168.1.5',
    '10.103.24.1', // Your mobile device IP
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
  ],
  // Enable standalone output for Docker
  output: 'standalone' as const,
  // Add API proxy to backend
  async rewrites() {
    // Get the host from environment or default to localhost
    const backendHost = process.env.BACKEND_HOST || 'localhost';
    const backendProtocol = process.env.BACKEND_PROTOCOL || 'http';
    const backendPort = process.env.BACKEND_PORT || '8000';
    
    // In production, use HTTPS and proper domain
    const destination = process.env.NODE_ENV === 'production' 
      ? `${backendProtocol}://${backendHost}/api/v1/:path*`
      : `${backendProtocol}://${backendHost}:${backendPort}/api/v1/:path*`;
    
    return [
      {
        source: '/api/v1/:path*',
        destination: destination,
      },
    ];
  },
};

export default withPWA({
  dest: 'public/pwa',
  register: true,
  disable: true, // Disable PWA completely to avoid static asset conflicts
})(nextConfig);
