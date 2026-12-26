interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(payload: unknown): void;
}

// On stateless Vercel deployments, Owner Inbox file storage is disabled.
// Inquiries are delivered directly to email via Resend (/api/contact).
export default function handler(req: ApiRequest, res: ApiResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('X-Robots-Tag', 'noindex, noarchive');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  res.status(200).json({
    configured: false,
    needsSetup: false,
    setupLocked: true,
    managedByEnv: false,
  });
}
