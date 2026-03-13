export default async function handler(req, res) {
  // 允许跨域
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Target-URL')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    const targetUrl = req.headers['x-target-url']

    if (!targetUrl) {
      return res.status(400).json({ error: '缺少目标URL' })
    }

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        ...req.headers,
        host: new URL(targetUrl).host
      },
      body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : null
    })

    const data = await response.json()
    res.status(response.status).json(data)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
