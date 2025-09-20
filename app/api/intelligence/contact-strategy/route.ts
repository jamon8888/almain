// app/api/intelligence/contact-strategy/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { anthropic } from "@ai-sdk/anthropic";
import { generateObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 100;

export async function POST(req: NextRequest) {
  try {
    const { executiveData, painPointData, companyData, websiteurl } = await req.json();

    if (!executiveData || !companyData || !websiteurl) {
      return NextResponse.json({ error: 'Executive data, company data, and website URL are required' }, { status: 400 });
    }

    // Define the schema for contact strategy analysis
    const contactStrategySchema = z.object({
      primaryTargets: z.array(z.object({
        name: z.string(),
        title: z.string(),
        decisionPower: z.enum(['Primary', 'Secondary', 'Influencer']),
        approachStrategy: z.object({
          bestContactMethod: z.enum(['Email', 'LinkedIn', 'Phone', 'Referral', 'Event', 'Social Media']),
          optimalTiming: z.string(),
          personalizedApproach: z.string(),
          valueProposition: z.string(),
          referralPaths: z.array(z.string()),
          communicationStyle: z.string(),
          keyInterests: z.array(z.string())
        }),
        contactIntelligence: z.object({
          responsivenesLevel: z.enum(['High', 'Medium', 'Low']),
          preferredTopics: z.array(z.string()),
          recentActivity: z.string(),
          professionalConcerns: z.array(z.string())
        })
      })),

      outreachSequence: z.array(z.object({
        step: z.number(),
        action: z.string(),
        timing: z.string(),
        channel: z.string(),
        contentTheme: z.string(),
        successMetrics: z.array(z.string()),
        followUpTriggers: z.array(z.string())
      })),

      relationshipBuilding: z.object({
        industryEvents: z.array(z.string()),
        mutualConnections: z.array(z.string()),
        contentOpportunities: z.array(z.string()),
        thoughtLeadershipTopics: z.array(z.string()),
        professionalAssociations: z.array(z.string())
      }),

      riskFactors: z.array(z.object({
        risk: z.string(),
        mitigation: z.string(),
        impact: z.enum(['High', 'Medium', 'Low'])
      })),

      successProbability: z.object({
        overall: z.enum(['High', 'Medium', 'Low']),
        factors: z.array(z.string()),
        timeline: z.string(),
        keyMilestones: z.array(z.string())
      })
    });

    const executiveDataText = JSON.stringify(executiveData, null, 2);
    const painPointDataText = JSON.stringify(painPointData || {}, null, 2);
    const companyDataText = JSON.stringify(companyData, null, 2);

    const { object } = await generateObject({
      model: anthropic('claude-3-5-sonnet-20241022'),
      schema: contactStrategySchema,
      output: 'object',
      system: "You are an expert business development strategist for law firms, specializing in executive relationship building and legal service sales. Create detailed, actionable contact strategies based on executive profiles and business intelligence.",
      prompt: `Create a comprehensive contact and relationship strategy for this company's key decision makers.

EXECUTIVE DATA:
${executiveDataText}

COMPANY PAIN POINTS AND OPPORTUNITIES:
${painPointDataText}

COMPANY INFORMATION:
${companyDataText}

COMPANY WEBSITE: ${websiteurl}

Develop a strategic approach that includes:

1. PRIMARY TARGETS - Rank executives by decision-making power and accessibility
2. APPROACH STRATEGIES - Personalized outreach methods for each key executive
3. OUTREACH SEQUENCE - Step-by-step engagement plan with timing and channels
4. RELATIONSHIP BUILDING - Long-term relationship development strategies
5. RISK MITIGATION - Potential obstacles and how to overcome them
6. SUCCESS PROBABILITY - Realistic assessment with key success factors

For each executive, consider:
- Their role in legal decision-making
- Communication preferences and responsiveness
- Professional interests and expertise areas
- Current business pressures and priorities
- Best approach timing and methods
- Value propositions that resonate

Focus on:
- Building trust and credibility before selling
- Positioning legal services as business solutions
- Leveraging mutual connections and warm introductions
- Creating value through thought leadership and insights
- Timing outreach with business needs and opportunities

Provide specific, actionable recommendations that help lawyers:
- Understand who to contact and why
- Know how and when to reach out
- Build relationships systematically
- Position their firm as the preferred legal advisor`
    });

    return NextResponse.json({ result: object });

  } catch (error) {
    console.error('Contact strategy analysis API error:', error);
    return NextResponse.json({ error: `Contact strategy analysis failed | ${error}` }, { status: 500 });
  }
}