import { sql } from '@vercel/postgres';

export default async function handler(request, response) {
    try {
        // First, ensure the table exists. This will only run once.
        await sql`
            CREATE TABLE IF NOT EXISTS beef_reports (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                report TEXT NOT NULL,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `;

        if (request.method === 'POST') {
            const { name, report } = request.body;
            if (!name || !report) {
                return response.status(400).json({ error: 'Name and report are required.' });
            }
            await sql`
                INSERT INTO beef_reports (name, report)
                VALUES (${name}, ${report});
            `;
            return response.status(200).json({ message: 'Report submitted!' });

        } else if (request.method === 'GET') {
            const { rows: reports } = await sql`
                SELECT name, report 
                FROM beef_reports 
                ORDER BY created_at DESC;
            `;
            return response.status(200).json(reports);
            
        } else {
            return response.status(405).json({ error: 'Method Not Allowed' });
        }
    } catch (error) {
        console.error('Database Error:', error);
        return response.status(500).json({ error: 'Internal Server Error' });
    }
}
