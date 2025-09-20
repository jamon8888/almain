// app/api/legal/litigation-history/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Exa from "exa-js";

export const maxDuration = 60;

const exa = new Exa(process.env.EXA_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const { websiteurl } = await req.json();
    if (!websiteurl) {
      return NextResponse.json({ error: 'Website URL is required' }, { status: 400 });
    }

    // Search for litigation and legal proceedings
    const result = await exa.searchAndContents(
      `${websiteurl} litigation "lawsuit" "legal proceeding" "court filing" "settlement" "class action"`,
      {
        type: "keyword",
        text: true,
        numResults: 10,
        summary: {
          query: "Analyze all litigation history, legal proceedings, lawsuits, settlements, and regulatory actions. Focus on: 1) Type and nature of legal issues, 2) Current status and outcomes, 3) Financial impact and damages, 4) Regulatory implications, 5) Ongoing legal risks. If no litigation found, respond with 'NO LITIGATION FOUND'."
        },
        livecrawl: "always",
        includeDomains: [
          "law360.com",
          "courtlistener.com",
          "bloomberg.com",
          "reuters.com",
          "sec.gov",
          "justice.gov",
          "wsj.com",
          "ft.com"
        ],
        includeText: [websiteurl],
        excludeDomains: [websiteurl, `www.${websiteurl}`]
      }
    );

    return NextResponse.json({ results: result.results });
  } catch (error) {
    console.error('Litigation history API error:', error);
    return NextResponse.json({ error: `Failed to fetch litigation history | ${error}` }, { status: 500 });
  }
}