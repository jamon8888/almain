// app/api/intelligence/pain-points/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { anthropic } from "@ai-sdk/anthropic";
import { generateObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 100;

export async function POST(req: NextRequest) {
  try {
    const { companyData, newsData, financialData, websiteurl } = await req.json();

    if (!companyData || !websiteurl) {
      return NextResponse.json({ error: 'Company data and website URL are required' }, { status: 400 });
    }

    // Define the schema for pain point analysis
    const painPointSchema = z.object({
      businessChallenges: z.array(z.object({
        category: z.enum([
          'Financial Pressure',
          'Regulatory Compliance',
          'Market Competition',
          'Operational Efficiency',
          'Technology Transformation',
          'Talent Acquisition',
          'Supply Chain Issues',
          'Growth Constraints',
          'Legal Risks',
          'Reputation Management'
        ]),
        description: z.string(),
        severity: z.enum(['Critical', 'High', 'Medium', 'Low']),
        evidence: z.array(z.string()),
        legalImplications: z.string(),
        opportunityForLawFirm: z.string(),
        urgency: z.enum(['Immediate', 'Short-term', 'Medium-term', 'Long-term'])
      })),

      growthSignals: z.array(z.object({
        type: z.enum([
          'Funding Round',
          'Market Expansion',
          'New Product Launch',
          'Strategic Partnership',
          'Acquisition Activity',
          'IPO Preparation',
          'Regulatory Changes',
          'Technology Investment'
        ]),
        description: z.string(),
        timeline: z.string(),
        legalServicesNeeded: z.array(z.string()),
        businessValue: z.enum(['High', 'Medium', 'Low'])
      })),

      riskFactors: z.array(z.object({
        type: z.enum([
          'Litigation Risk',
          'Regulatory Risk',
          'Financial Risk',
          'Operational Risk',
          'Reputational Risk',
          'Cybersecurity Risk',
          'Market Risk'
        ]),
        description: z.string(),
        impact: z.enum(['High', 'Medium', 'Low']),
        probability: z.enum(['High', 'Medium', 'Low']),
        mitigationStrategies: z.array(z.string()),
        legalPreventionOpportunities: z.array(z.string())
      })),

      legalServiceOpportunities: z.array(z.object({
        serviceType: z.enum([
          'M&A Advisory',
          'Corporate Governance',
          'Regulatory Compliance',
          'Litigation Defense',
          'Contract Negotiation',
          'Intellectual Property',
          'Employment Law',
          'Securities Law',
          'Tax Advisory',
          'Data Privacy'
        ]),
        priority: z.enum(['High', 'Medium', 'Low']),
        description: z.string(),
        estimatedValue: z.enum(['High', 'Medium', 'Low']),
        timeframe: z.string()
      }))
    });

    const companyDataText = JSON.stringify(companyData, null, 2);
    const newsDataText = JSON.stringify(newsData || {}, null, 2);
    const financialDataText = JSON.stringify(financialData || {}, null, 2);

    const { object } = await generateObject({
      model: anthropic('claude-3-5-sonnet-20241022'),
      schema: painPointSchema,
      output: 'object',
      system: "You are an expert business analyst and legal consultant specializing in identifying business challenges, risks, and legal service opportunities for law firms. Analyze company data systematically and provide actionable intelligence for legal business development.",
      prompt: `Analyze the following company information and identify business challenges, growth signals, risk factors, and legal service opportunities.

COMPANY DATA:
${companyDataText}

NEWS AND MARKET DATA:
${newsDataText}

FINANCIAL DATA:
${financialDataText}

COMPANY WEBSITE: ${websiteurl}

Provide comprehensive analysis focusing on:

1. BUSINESS CHALLENGES - Identify current problems, inefficiencies, and pain points that could require legal assistance
2. GROWTH SIGNALS - Detect expansion activities, strategic initiatives, and business developments that create legal service needs
3. RISK FACTORS - Assess legal, regulatory, financial, and operational risks that require legal mitigation
4. LEGAL SERVICE OPPORTUNITIES - Map specific legal service needs to business challenges and growth activities

For each finding:
- Provide specific evidence from the data
- Assess severity/priority and timing
- Identify concrete legal service opportunities
- Suggest approach strategies for law firm business development

Focus on actionable intelligence that helps lawyers understand:
- What the company needs help with
- Why they need legal services
- When to approach them
- How to position legal services as solutions

Be specific about legal implications and avoid generic assessments.`
    });

    return NextResponse.json({ result: object });

  } catch (error) {
    console.error('Pain points analysis API error:', error);
    return NextResponse.json({ error: `Pain points analysis failed | ${error}` }, { status: 500 });
  }
}