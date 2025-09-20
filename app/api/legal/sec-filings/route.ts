// app/api/legal/sec-filings/route.ts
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

    // Search for SEC filings and regulatory documents
    const result = await exa.searchAndContents(
      `${websiteurl} "SEC filing" "10-K" "10-Q" "8-K" "proxy statement" "Form 4" "insider trading"`,
      {
        type: "keyword",
        text: true,
        numResults: 6,
        summary: {
          query: "Analyze recent SEC filings and regulatory documents. Focus on: 1) Key financial disclosures and risks, 2) Material agreements and transactions, 3) Executive compensation and insider trading, 4) Legal proceedings mentioned in filings, 5) Corporate governance issues, 6) Forward-looking statements and business risks. Extract key financial metrics and legal risk factors."
        },
        livecrawl: "always",
        includeDomains: [
          "sec.gov",
          "edgar.sec.gov",
          "bloomberg.com",
          "reuters.com",
          "wsj.com",
          "marketwatch.com"
        ],
        includeText: [websiteurl],
        excludeDomains: [websiteurl, `www.${websiteurl}`]
      }
    );

    return NextResponse.json({ results: result.results });
  } catch (error) {
    console.error('SEC filings API error:', error);
    return NextResponse.json({ error: `Failed to fetch SEC filings | ${error}` }, { status: 500 });
  }
}