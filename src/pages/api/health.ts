import type { NextApiRequest, NextApiResponse } from 'next';

interface Response {
  message: string;
  timestamp: string;
}

const handler = async (_: NextApiRequest, res: NextApiResponse<Response>) => {
  res.status(200).json({
    message: 'healthy',
    timestamp: new Date().toISOString()
  })
}

export default handler;
