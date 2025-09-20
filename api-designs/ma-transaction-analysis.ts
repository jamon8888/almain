// API Design: M&A Transaction Analysis
// File: app/api/ma/transaction-history/route.ts

import { NextResponse } from 'next/server';
import Exa from 'exa-js';
import { anthropic } from '@ai-sdk/anthropic';
import { generateObject } from 'ai';
import { z } from 'zod';

const exa = new Exa(process.env.EXA_API_KEY);

// Enhanced transaction analysis schema for M&A intelligence
const transactionAnalysisSchema = z.object({
  transactionHistory: z.array(z.object({
    type: z.enum(['Acquisition', 'Merger', 'Strategic Investment', 'Joint Venture', 'Divestiture', 'IPO', 'Private Equity']),
    date: z.string(),
    dealValue: z.string().optional(),
    description: z.string(),
    strategicRationale: z.string(),
    counterparty: z.string().optional(),
    advisors: z.object({
      buyerLegalAdvisor: z.string().optional(),
      sellerLegalAdvisor: z.string().optional(),
      investmentBank: z.string().optional(),
      accountingFirm: z.string().optional()
    }),
    dealStructure: z.enum(['Cash', 'Stock', 'Mixed', 'Debt Financing', 'Leveraged Buyout']),
    regulatoryApprovals: z.array(z.string()),
    keyTerms: z.array(z.string()),
    closingConditions: z.array(z.string()),
    timeline: z.object({
      announced: z.string().optional(),
      signed: z.string().optional(),
      closed: z.string().optional(),
      duration: z.string().optional()
    }),
    postMergerIntegration: z.object({
      challenges: z.array(z.string()),
      successes: z.array(z.string()),
      lessons: z.array(z.string())
    }).optional()
  })),

  dealReadinessScore: z.object({
    overall: z.number().min(0).max(100),
    factors: z.object({
      financialHealth: z.object({
        score: z.number().min(0).max(100),
        indicators: z.array(z.string()),
        concerns: z.array(z.string())
      }),
      legalCompliance: z.object({
        score: z.number().min(0).max(100),
        strengths: z.array(z.string()),
        risks: z.array(z.string())
      }),
      strategicPosition: z.object({
        score: z.number().min(0).max(100),
        advantages: z.array(z.string()),
        vulnerabilities: z.array(z.string())
      }),
      managementStability: z.object({
        score: z.number().min(0).max(100),
        strengths: z.array(z.string()),
        concerns: z.array(z.string())
      }),
      marketConditions: z.object({
        score: z.number().min(0).max(100),
        favorable: z.array(z.string()),
        challenging: z.array(z.string())
      })
    }),
    recommendations: z.array(z.object({
      priority: z.enum(['Critical', 'High', 'Medium', 'Low']),
      action: z.string(),
      rationale: z.string(),
      timeline: z.string(),
      legalImplications: z.string()
    })),
    timeline: z.string(),
    estimatedValue: z.string(),
    confidence: z.enum(['High', 'Medium', 'Low'])
  }),

  acquisitionTargets: z.array(z.object({
    company: z.string(),
    industry: z.string(),
    rationale: z.string(),
    probability: z.enum(['High', 'Medium', 'Low']),
    timeframe: z.string(),
    legalComplexity: z.enum(['High', 'Medium', 'Low']),
    estimatedValue: z.string().optional(),
    synergies: z.array(z.string()),
    risks: z.array(z.string()),
    dueDiligenceAreas: z.array(z.string())
  })),

  divestmentOpportunities: z.array(z.object({
    asset: z.string(),
    rationale: z.string(),
    estimatedValue: z.string().optional(),
    timeline: z.string(),
    potentialBuyers: z.array(z.string()),
    legalConsiderations: z.array(z.string())
  })),

  marketContext: z.object({
    industryMAActivity: z.enum(['Very High', 'High', 'Moderate', 'Low', 'Very Low']),
    valuationMultiples: z.object({
      current: z.string(),
      trend: z.enum(['Increasing', 'Stable', 'Decreasing']),
      comparison: z.string()
    }),
    regulatoryEnvironment: z.object({
      favorability: z.enum(['Favorable', 'Neutral', 'Challenging']),
      keyRegulations: z.array(z.string()),
      upcomingChanges: z.array(z.string())
    })
  })
});

export async function POST(request: Request) {
  try {
    const { company, websiteurl } = await request.json();

    if (!company || !websiteurl) {
      return NextResponse.json(
        { error: 'Company name and website URL are required' },
        { status: 400 }
      );
    }

    // Enhanced search queries for comprehensive M&A intelligence
    const searches = [
      // Transaction history search
      exa.searchAndContents(
        `${websiteurl} "${company}" acquisition merger "deal announced" "transaction completed" "strategic investment" "joint venture" divestiture`,
        {
          type: "keyword",
          text: true,
          numResults: 20,
          summary: {
            query: `Analyze all M&A transactions, acquisitions, mergers, strategic investments, joint ventures, and divestitures involving ${company}. Include deal values, advisors, strategic rationale, timeline, and outcomes.`
          },
          includeDomains: [
            "dealbook.nytimes.com",
            "bloomberg.com",
            "reuters.com",
            "wsj.com",
            "sec.gov",
            "businesswire.com",
            "prnewswire.com",
            "marketwatch.com",
            "forbes.com",
            "fortune.com"
          ]
        }
      ),

      // Financial health and deal readiness
      exa.searchAndContents(
        `${websiteurl} "${company}" financial performance revenue growth "cash flow" debt equity "credit rating" earnings`,
        {
          type: "keyword",
          text: true,
          numResults: 15,
          summary: {
            query: `Assess ${company}'s financial health, growth trajectory, cash position, debt levels, and overall deal readiness for M&A transactions.`
          },
          includeDomains: [
            "sec.gov",
            "bloomberg.com",
            "reuters.com",
            "marketwatch.com",
            "yahoo.com",
            "morningstar.com"
          ]
        }
      ),

      // Strategic position and market context
      exa.searchAndContents(
        `${websiteurl} "${company}" market position competitive landscape industry trends "strategic initiatives" innovation`,
        {
          type: "keyword",
          text: true,
          numResults: 12,
          summary: {
            query: `Analyze ${company}'s strategic market position, competitive advantages, industry trends, and strategic initiatives that could drive M&A activity.`
          }
        }
      ),

      // Management and governance
      exa.searchAndContents(
        `${websiteurl} "${company}" management team leadership "board of directors" governance "executive changes"`,
        {
          type: "keyword",
          text: true,
          numResults: 10,
          summary: {
            query: `Evaluate ${company}'s management stability, leadership team, governance structure, and recent executive changes affecting deal readiness.`
          }
        }
      ),

      // Industry M&A activity and context
      exa.searchAndContents(
        `"${company}" industry "M&A activity" "merger trends" "acquisition multiples" "market consolidation"`,
        {
          type: "keyword",
          text: true,
          numResults: 15,
          summary: {
            query: `Analyze M&A activity, valuation multiples, and consolidation trends in ${company}'s industry to provide market context.`
          }
        }
      )
    ];

    const results = await Promise.allSettled(searches);

    // Prepare comprehensive data for AI analysis
    const searchData = results
      .filter((result): result is PromiseFulfilledResult<any> => result.status === 'fulfilled')
      .map(result => ({
        summary: result.value.summary,
        contents: result.value.results.map((r: any) => ({
          title: r.title,
          url: r.url,
          text: r.text?.substring(0, 2000) || r.summary || '',
          publishedDate: r.publishedDate
        }))
      }));

    // Enhanced AI analysis prompt for M&A intelligence
    const analysisPrompt = `
As an expert M&A advisor and legal intelligence analyst, analyze the following comprehensive data about ${company} to provide detailed M&A intelligence.

## Search Results:
${searchData.map((data, idx) => `
### Search ${idx + 1}:
Summary: ${data.summary}
Content: ${data.contents.map(c => `Title: ${c.title}\nURL: ${c.url}\nText: ${c.text}\n`).join('\n')}
`).join('\n')}

## Analysis Requirements:

1. **Transaction History Analysis:**
   - Identify and analyze all historical M&A transactions
   - Extract deal values, advisors, strategic rationale, and outcomes
   - Assess transaction patterns and strategic evolution
   - Evaluate post-merger integration success/challenges

2. **Deal Readiness Assessment:**
   - Score financial health (0-100) based on revenue, profitability, cash, debt
   - Evaluate legal compliance and regulatory standing
   - Assess strategic market position and competitive advantages
   - Analyze management stability and governance
   - Consider market timing and industry conditions
   - Provide specific, actionable recommendations with legal implications

3. **Strategic Opportunities:**
   - Identify potential acquisition targets with rationale
   - Assess divestment opportunities for non-core assets
   - Evaluate strategic fit and synergy potential
   - Consider legal complexity and regulatory hurdles

4. **Market Context:**
   - Analyze current industry M&A activity levels
   - Assess valuation multiples and trends
   - Evaluate regulatory environment favorability
   - Identify upcoming regulatory changes

Provide detailed, evidence-based analysis with specific recommendations for legal advisors. Focus on actionable insights that drive business development opportunities.
`;

    const result = await generateObject({
      model: anthropic('claude-3-5-sonnet-20241022'),
      schema: transactionAnalysisSchema,
      prompt: analysisPrompt,
    });

    return NextResponse.json(result.object);

  } catch (error) {
    console.error('M&A analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze M&A transaction data' },
      { status: 500 }
    );
  }
}

// Export the schema for use in components
export { transactionAnalysisSchema };
export type TransactionAnalysis = z.infer<typeof transactionAnalysisSchema>;