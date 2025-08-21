{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ kv \} from '@vercel/kv';\
\
export default async function handler(request, response) \{\
    if (request.method === 'POST') \{\
        try \{\
            const \{ name, report \} = request.body;\
            if (!name || !report) \{\
                return response.status(400).json(\{ error: 'Name and report are required.' \});\
            \}\
            const reportId = `report_$\{Date.now()\}`;\
            await kv.set(reportId, JSON.stringify(\{ name, report \}));\
            return response.status(200).json(\{ message: 'Report submitted!' \});\
        \} catch (error) \{\
            return response.status(500).json(\{ error: 'Failed to save report.' \});\
        \}\
    \} else if (request.method === 'GET') \{\
        try \{\
            const keys = await kv.keys('report_*');\
            if (keys.length === 0) \{\
                return response.status(200).json([]);\
            \}\
            const reports = await kv.mget(...keys);\
            // Sort by timestamp descending to get newest first\
            const sortedReports = reports.sort((a, b) => \{\
                const timestampA = parseInt(a.id.split('_')[1]);\
                const timestampB = parseInt(b.id.split('_')[1]);\
                return timestampB - timestampA;\
            \});\
\
            return response.status(200).json(sortedReports);\
        \} catch (error) \{\
            return response.status(500).json(\{ error: 'Failed to retrieve reports.' \});\
        \}\
    \} else \{\
        return response.status(405).json(\{ error: 'Method Not Allowed' \});\
    \}\
\}}