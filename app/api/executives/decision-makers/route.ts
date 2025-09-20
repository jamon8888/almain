// app/api/executives/decision-makers/route.ts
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

    // Enhanced search for C-suite executives and key decision makers
    const result = await exa.searchAndContents(
      `${websiteurl} "CEO" "Chief Executive" "CFO" "Chief Financial" "COO" "Chief Operating" "CTO" "Chief Technology" "General Counsel" "Chief Legal" "Board of Directors" "Chairman" "President"`,
      {
        type: "keyword",
        text: true,
        numResults: 15,
        summary: {
          query: "Identify all C-suite executives, board members, and key decision makers. For each person extract: 1) Full name and exact title, 2) Years with company and previous roles, 3) Educational background and professional experience, 4) Decision-making authority level (High/Medium/Low), 5) Public statements and communication style, 6) LinkedIn profile and contact information if available, 7) Board memberships and external affiliations. Organize by decision-making power and influence."
        },
        livecrawl: "always",
        includeDomains: [
          "linkedin.com",
          "bloomberg.com",
          "reuters.com",
          "sec.gov",
          "crunchbase.com",
          "wsj.com",
          "forbes.com",
          "fortune.com"
        ],
        includeText: [websiteurl],
        excludeDomains: [websiteurl, `www.${websiteurl}`]
      }
    );

    return NextResponse.json({ results: result.results });
  } catch (error) {
    console.error('Decision makers API error:', error);
    return NextResponse.json({ error: `Failed to fetch decision makers | ${error}` }, { status: 500 });
  }
}