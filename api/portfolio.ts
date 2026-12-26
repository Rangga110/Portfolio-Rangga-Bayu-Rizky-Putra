interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(payload: unknown): void;
}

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
    owner: 'Rangga Bayu Rizky Putra',
    institution: 'Universitas Merdeka Malang (UNMER Malang)',
    location: 'Malang, East Java, Indonesia',
    availability: 'Open to Internships & Entry-Level Roles',
  });
}
