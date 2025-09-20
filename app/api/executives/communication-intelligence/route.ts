// app/api/executives/communication-intelligence/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Exa from "exa-js";

export const maxDuration = 60;

const exa = new Exa(process.env.EXA_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const { executiveName, websiteurl } = await req.json();
    if (!executiveName || !websiteurl) {
      return NextResponse.json({ error: 'Executive name and website URL are required' }, { status: 400 });
    }

    // Search for communication patterns and preferences
    const result = await exa.searchAndContents(
      `"${executiveName}" ${websiteurl} "interview" "speaking" "conference" "podcast" "LinkedIn post" "Twitter" "public statement"`,
      {
        type: "neural",
        text: true,
        numResults: 10,
        summary: {
          query: "Analyze this executive's communication style and preferences. Focus on: 1) Preferred communication channels (email, LinkedIn, phone, social media), 2) Public speaking frequency and topics, 3) Response patterns to media and interviews, 4) Professional interests and expertise areas, 5) Best times and methods for professional outreach, 6) Key relationships and mutual connections, 7) Recent public statements and positions on business issues."
        },
        livecrawl: "always",
        includeDomains: [
          "linkedin.com",
          "twitter.com",
          "x.com",
          "youtube.com",
          "bloomberg.com",
          "reuters.com",
          "wsj.com",
          "forbes.com",
          "cnbc.com"
        ],
        includeText: [executiveName, websiteurl]
      }
    );

    return NextResponse.json({ results: result.results });
  } catch (error) {
    console.error('Communication intelligence API error:', error);
    return NextResponse.json({ error: `Failed to fetch communication intelligence | ${error}` }, { status: 500 });
  }
}