import { NewWordleResponseData } from '@/types/wordle';
import type { NextApiRequest, NextApiResponse } from 'next';

const WORDS_API_ENDPOINT =
  'https://random-word-api.herokuapp.com/word?length=5';

type ResponseError = { error: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<NewWordleResponseData | ResponseError>,
) {
  if (req.method === 'GET') {
    try {
      const response = await fetch(WORDS_API_ENDPOINT);
      if (response.ok) {
        const data = await response.json();
        const word = data[0];
        return res.status(200).json({ word });
      } else {
        return res.status(response.status).send({
          error: 'Failed to fetch external API',
        });
      }
    } catch {
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
}
