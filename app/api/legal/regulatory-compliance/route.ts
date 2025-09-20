// app/api/legal/regulatory-compliance/route.ts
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

    // Search for regulatory compliance issues and violations
    const result = await exa.searchAndContents(
      `${websiteurl} "regulatory compliance" "SEC investigation" "regulatory violation" "fine" "penalty" "compliance failure" "regulatory action"`,
      {
        type: "keyword",
        text: true,
        numResults: 8,
        summary: {
          query: "Identify and analyze all regulatory compliance issues, violations, investigations, fines, and penalties. Focus on: 1) Regulatory agencies involved (SEC, FDA, FTC, EPA, etc.), 2) Nature of violations or compliance issues, 3) Financial penalties and sanctions, 4) Current status of investigations, 5) Ongoing compliance risks and requirements. If no regulatory issues found, respond with 'NO REGULATORY ISSUES FOUND'."
        },
        livecrawl: "always",
        includeDomains: [
          "sec.gov",
          "finra.org",
          "ftc.gov",
          "fda.gov",
          "epa.gov",
          "justice.gov",
          "treasury.gov",
          "bloomberg.com",
          "reuters.com",
          "law360.com",
          "wsj.com"
        ],
        includeText: [websiteurl],
        excludeDomains: [websiteurl, `www.${websiteurl}`]
      }
    );

    return NextResponse.json({ results: result.results });
  } catch (error) {
    console.error('Regulatory compliance API error:', error);
    return NextResponse.json({ error: `Failed to fetch regulatory compliance data | ${error}` }, { status: 500 });
  }
}