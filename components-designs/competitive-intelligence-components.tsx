// Competitive Intelligence Components
// Advanced UI components for legal market intelligence and competitive analysis

import React, { useState, useMemo } from 'react';
import { z } from 'zod';

// ===============================
// TYPE DEFINITIONS
// ===============================

const lawFirmAnalysisSchema = z.object({
  currentLegalAdvisors: z.array(z.object({
    firmName: z.string(),
    practiceAreas: z.array(z.string()),
    keyPartners: z.array(z.object({
      name: z.string(),
      title: z.string(),
      experience: z.string(),
      expertise: z.array(z.string())
    })),
    relationshipLength: z.string(),
    relationshipStrength: z.enum(['Strong', 'Medium', 'Weak', 'Unknown']),
    recentWork: z.array(z.object({
      matter: z.string(),
      type: z.string(),
      date: z.string(),
      outcome: z.string().optional()
    })),
    billingEstimate: z.object({
      annual: z.string().optional(),
      range: z.string(),
      trend: z.enum(['Increasing', 'Stable', 'Decreasing'])
    }),
    satisfaction: z.object({
      overall: z.enum(['High', 'Medium', 'Low', 'Unknown']),
      factors: z.array(z.string())
    })
  })),

  competitiveFirms: z.array(z.object({
    firmName: z.string(),
    marketPosition: z.enum(['Magic Circle', 'Tier 1', 'Tier 2', 'Boutique', 'Regional', 'In-house']),
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    clientOverlap: z.array(z.string()),
    winRate: z.object({
      percentage: z.number().min(0).max(100).optional(),
      confidence: z.enum(['High', 'Medium', 'Low']),
      recentTrends: z.string()
    }),
    differentiators: z.array(z.string()),
    pricingStrategy: z.enum(['Premium', 'Competitive', 'Value', 'Unknown']),
    geographicReach: z.array(z.string()),
    industryFocus: z.array(z.string())
  })),

  marketOpportunities: z.array(z.object({
    opportunity: z.string(),
    description: z.string(),
    value: z.object({
      estimated: z.string(),
      confidence: z.enum(['High', 'Medium', 'Low']),
      factors: z.array(z.string())
    }),
    competitionLevel: z.enum(['High', 'Medium', 'Low']),
    strategy: z.string(),
    timeline: z.string(),
    requiredCapabilities: z.array(z.string()),
    successFactors: z.array(z.string()),
    risks: z.array(z.string())
  })),

  benchmarkAnalysis: z.object({
    marketShare: z.object({
      current: z.string().optional(),
      trend: z.enum(['Gaining', 'Stable', 'Losing']),
      opportunities: z.array(z.string())
    }),
    serviceGaps: z.array(z.object({
      gap: z.string(),
      impact: z.enum(['High', 'Medium', 'Low']),
      solution: z.string()
    })),
    competitiveAdvantages: z.array(z.object({
      advantage: z.string(),
      strength: z.enum(['Unique', 'Strong', 'Moderate', 'Weak']),
      sustainability: z.enum(['High', 'Medium', 'Low'])
    }))
  })
});

const legalSpendSchema = z.object({
  estimatedLegalSpend: z.object({
    annualTotal: z.object({
      amount: z.string(),
      confidence: z.enum(['High', 'Medium', 'Low']),
      basis: z.array(z.string())
    }),
    breakdown: z.object({
      litigation: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      }),
      transactional: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      }),
      compliance: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      }),
      employment: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      }),
      intellectual_property: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      }),
      other: z.object({
        amount: z.string().optional(),
        percentage: z.number().min(0).max(100).optional()
      })
    }),
    trendAnalysis: z.object({
      trend: z.enum(['Increasing', 'Stable', 'Decreasing']),
      changeRate: z.string(),
      drivers: z.array(z.string()),
      forecast: z.string()
    })
  }),

  benchmarking: z.object({
    industryAverage: z.object({
      amount: z.string(),
      source: z.string(),
      comparisonResult: z.enum(['Above Average', 'Average', 'Below Average'])
    }),
    peerComparison: z.array(z.object({
      company: z.string(),
      estimatedSpend: z.string(),
      efficiency: z.enum(['High', 'Medium', 'Low']),
      insights: z.array(z.string())
    })),
    opportunityAreas: z.array(z.object({
      area: z.string(),
      potential: z.string(),
      approach: z.string(),
      timeline: z.string()
    }))
  }),

  budgetPlanning: z.object({
    projectedNeeds: z.array(z.object({
      area: z.string(),
      amount: z.string(),
      timing: z.string(),
      probability: z.enum(['High', 'Medium', 'Low']),
      justification: z.string()
    })),
    seasonality: z.object({
      patterns: z.array(z.string()),
      peaks: z.array(z.string()),
      optimization: z.array(z.string())
    })
  })
});

type LawFirmAnalysis = z.infer<typeof lawFirmAnalysisSchema>;
type LegalSpendIntelligence = z.infer<typeof legalSpendSchema>;

// ===============================
// MAIN COMPETITIVE INTELLIGENCE DASHBOARD
// ===============================

interface CompetitiveIntelligenceDashboardProps {
  lawFirmAnalysis: LawFirmAnalysis | null;
  legalSpendData: LegalSpendIntelligence | null;
  loading?: boolean;
}

export default function CompetitiveIntelligenceDashboard({
  lawFirmAnalysis,
  legalSpendData,
  loading = false
}: CompetitiveIntelligenceDashboardProps) {
  const [activeTab, setActiveTab] = useState<'advisors' | 'competitors' | 'opportunities' | 'spend'>('advisors');

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-300 rounded w-1/3"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!lawFirmAnalysis && !legalSpendData) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          🎯 Competitive Legal Intelligence
        </h3>
        <p className="text-gray-600 mt-2">Market positioning, competitive analysis, and strategic opportunities</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          <TabButton
            active={activeTab === 'advisors'}
            onClick={() => setActiveTab('advisors')}
            color="blue"
            count={lawFirmAnalysis?.currentLegalAdvisors?.length || 0}
          >
            🏢 Current Advisors
          </TabButton>
          <TabButton
            active={activeTab === 'competitors'}
            onClick={() => setActiveTab('competitors')}
            color="red"
            count={lawFirmAnalysis?.competitiveFirms?.length || 0}
          >
            ⚔️ Competitive Firms
          </TabButton>
          <TabButton
            active={activeTab === 'opportunities'}
            onClick={() => setActiveTab('opportunities')}
            color="green"
            count={lawFirmAnalysis?.marketOpportunities?.length || 0}
          >
            💎 Market Opportunities
          </TabButton>
          <TabButton
            active={activeTab === 'spend'}
            onClick={() => setActiveTab('spend')}
            color="purple"
          >
            💰 Legal Spend Intelligence
          </TabButton>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'advisors' && lawFirmAnalysis && (
          <CurrentAdvisorsView advisors={lawFirmAnalysis.currentLegalAdvisors} />
        )}
        {activeTab === 'competitors' && lawFirmAnalysis && (
          <CompetitiveFirmsView
            firms={lawFirmAnalysis.competitiveFirms}
            benchmarks={lawFirmAnalysis.benchmarkAnalysis}
          />
        )}
        {activeTab === 'opportunities' && lawFirmAnalysis && (
          <MarketOpportunitiesView opportunities={lawFirmAnalysis.marketOpportunities} />
        )}
        {activeTab === 'spend' && legalSpendData && (
          <LegalSpendView spendData={legalSpendData} />
        )}
      </div>
    </div>
  );
}

// ===============================
// TAB BUTTON COMPONENT
// ===============================

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  color: 'blue' | 'red' | 'green' | 'purple';
  children: React.ReactNode;
  count?: number;
}

function TabButton({ active, onClick, color, children, count }: TabButtonProps) {
  const colorClasses = {
    blue: active ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
    red: active ? 'border-red-500 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
    green: active ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
    purple: active ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
  };

  return (
    <button
      onClick={onClick}
      className={`py-4 px-1 border-b-2 font-medium text-sm ${colorClasses[color]}`}
    >
      {children} {count !== undefined && `(${count})`}
    </button>
  );
}

// ===============================
// CURRENT ADVISORS VIEW
// ===============================

interface CurrentAdvisorsViewProps {
  advisors: LawFirmAnalysis['currentLegalAdvisors'];
}

function CurrentAdvisorsView({ advisors }: CurrentAdvisorsViewProps) {
  const getRelationshipColor = (strength: string) => {
    switch (strength) {
      case 'Strong':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Weak':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSatisfactionColor = (satisfaction: string) => {
    switch (satisfaction) {
      case 'High':
        return 'bg-green-50 border-green-200 text-green-900';
      case 'Medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-900';
      case 'Low':
        return 'bg-red-50 border-red-200 text-red-900';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  return (
    <div className="space-y-6">
      {advisors.map((advisor, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          {/* Firm Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{advisor.firmName}</h4>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRelationshipColor(advisor.relationshipStrength)}`}>
                  {advisor.relationshipStrength} Relationship
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border-blue-200">
                  {advisor.relationshipLength}
                </span>
              </div>
            </div>
            <div className={`p-4 rounded-lg border ${getSatisfactionColor(advisor.satisfaction.overall)}`}>
              <p className="text-sm font-medium">Client Satisfaction</p>
              <p className="text-lg font-bold">{advisor.satisfaction.overall}</p>
            </div>
          </div>

          {/* Practice Areas */}
          <div className="mb-4">
            <h5 className="font-medium text-gray-900 mb-2">Practice Areas</h5>
            <div className="flex flex-wrap gap-2">
              {advisor.practiceAreas.map((area, idx) => (
                <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Key Partners */}
          <div className="mb-4">
            <h5 className="font-medium text-gray-900 mb-2">Key Partners</h5>
            <div className="grid md:grid-cols-2 gap-3">
              {advisor.keyPartners.map((partner, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded border">
                  <p className="font-medium text-gray-900">{partner.name}</p>
                  <p className="text-sm text-gray-600">{partner.title}</p>
                  <p className="text-xs text-gray-500">{partner.experience}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {partner.expertise.slice(0, 3).map((exp, expIdx) => (
                      <span key={expIdx} className="inline-flex items-center px-1 py-0.5 rounded text-xs bg-purple-100 text-purple-700">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Work & Billing */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded border border-green-200">
              <h5 className="font-medium text-green-900 mb-2">Recent Work</h5>
              <div className="space-y-2">
                {advisor.recentWork.slice(0, 3).map((work, idx) => (
                  <div key={idx} className="text-sm">
                    <p className="font-medium text-green-800">{work.matter}</p>
                    <p className="text-green-700">{work.type} • {work.date}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded border border-purple-200">
              <h5 className="font-medium text-purple-900 mb-2">Billing Intelligence</h5>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Annual Estimate:</span> {advisor.billingEstimate.range}</p>
                <p><span className="font-medium">Trend:</span> {advisor.billingEstimate.trend}</p>
                {advisor.billingEstimate.annual && (
                  <p className="font-bold text-purple-800">{advisor.billingEstimate.annual}</p>
                )}
              </div>
            </div>
          </div>

          {/* Satisfaction Factors */}
          {advisor.satisfaction.factors.length > 0 && (
            <div className="mt-4 p-3 bg-gray-50 rounded border">
              <h5 className="font-medium text-gray-900 mb-2">Satisfaction Factors</h5>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {advisor.satisfaction.factors.map((factor, idx) => (
                  <li key={idx}>{factor}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ===============================
// COMPETITIVE FIRMS VIEW
// ===============================

interface CompetitiveFirmsViewProps {
  firms: LawFirmAnalysis['competitiveFirms'];
  benchmarks: LawFirmAnalysis['benchmarkAnalysis'];
}

function CompetitiveFirmsView({ firms, benchmarks }: CompetitiveFirmsViewProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Magic Circle':
      case 'Tier 1':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Tier 2':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Boutique':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Regional':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case 'Premium':
        return 'bg-red-50 text-red-700';
      case 'Competitive':
        return 'bg-yellow-50 text-yellow-700';
      case 'Value':
        return 'bg-green-50 text-green-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Benchmark Analysis Summary */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-900 mb-2">Market Share</h4>
          <p className="text-blue-800">{benchmarks.marketShare.current || 'Unknown'}</p>
          <p className="text-sm text-blue-600">{benchmarks.marketShare.trend}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <h4 className="font-medium text-yellow-900 mb-2">Service Gaps</h4>
          <p className="text-yellow-800">{benchmarks.serviceGaps.length} identified</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-medium text-green-900 mb-2">Competitive Advantages</h4>
          <p className="text-green-800">{benchmarks.competitiveAdvantages.length} strengths</p>
        </div>
      </div>

      {/* Competitive Firms */}
      {firms.map((firm, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{firm.firmName}</h4>
              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getTierColor(firm.marketPosition)}`}>
                  {firm.marketPosition}
                </span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getPricingColor(firm.pricingStrategy)}`}>
                  {firm.pricingStrategy} Pricing
                </span>
              </div>
            </div>
            {firm.winRate.percentage && (
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{firm.winRate.percentage}%</p>
                <p className="text-sm text-gray-600">Win Rate</p>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths & Weaknesses */}
            <div className="space-y-4">
              <div className="bg-green-50 p-3 rounded border border-green-200">
                <h5 className="font-medium text-green-900 mb-2">Strengths</h5>
                <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
                  {firm.strengths.map((strength, idx) => (
                    <li key={idx}>{strength}</li>
                  ))}
                </ul>
              </div>
              {firm.weaknesses.length > 0 && (
                <div className="bg-red-50 p-3 rounded border border-red-200">
                  <h5 className="font-medium text-red-900 mb-2">Weaknesses</h5>
                  <ul className="list-disc list-inside text-sm text-red-800 space-y-1">
                    {firm.weaknesses.map((weakness, idx) => (
                      <li key={idx}>{weakness}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Differentiators & Overlaps */}
            <div className="space-y-4">
              <div className="bg-purple-50 p-3 rounded border border-purple-200">
                <h5 className="font-medium text-purple-900 mb-2">Key Differentiators</h5>
                <ul className="list-disc list-inside text-sm text-purple-800 space-y-1">
                  {firm.differentiators.map((diff, idx) => (
                    <li key={idx}>{diff}</li>
                  ))}
                </ul>
              </div>
              {firm.clientOverlap.length > 0 && (
                <div className="bg-orange-50 p-3 rounded border border-orange-200">
                  <h5 className="font-medium text-orange-900 mb-2">Client Overlap</h5>
                  <div className="flex flex-wrap gap-1">
                    {firm.clientOverlap.map((client, idx) => (
                      <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-orange-100 text-orange-800">
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Geographic & Industry Focus */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Geographic Reach</h5>
                <div className="flex flex-wrap gap-1">
                  {firm.geographicReach.map((location, idx) => (
                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
                      🌍 {location}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Industry Focus</h5>
                <div className="flex flex-wrap gap-1">
                  {firm.industryFocus.map((industry, idx) => (
                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
                      🏢 {industry}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ===============================
// MARKET OPPORTUNITIES VIEW
// ===============================

interface MarketOpportunitiesViewProps {
  opportunities: LawFirmAnalysis['marketOpportunities'];
}

function MarketOpportunitiesView({ opportunities }: MarketOpportunitiesViewProps) {
  const getValueColor = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCompetitionColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-50 text-red-700';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-700';
      case 'Low':
        return 'bg-green-50 text-green-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  // Sort opportunities by value and competition level
  const sortedOpportunities = useMemo(() => {
    return [...opportunities].sort((a, b) => {
      const valueOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      const competitionOrder = { 'Low': 3, 'Medium': 2, 'High': 1 };

      const aScore = (valueOrder[a.value.confidence as keyof typeof valueOrder] || 0) +
                     (competitionOrder[a.competitionLevel as keyof typeof competitionOrder] || 0);
      const bScore = (valueOrder[b.value.confidence as keyof typeof valueOrder] || 0) +
                     (competitionOrder[b.competitionLevel as keyof typeof competitionOrder] || 0);

      return bScore - aScore;
    });
  }, [opportunities]);

  return (
    <div className="space-y-6">
      {sortedOpportunities.map((opportunity, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{opportunity.opportunity}</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getValueColor(opportunity.value.confidence)}`}>
                  {opportunity.value.estimated} Value
                </span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCompetitionColor(opportunity.competitionLevel)}`}>
                  {opportunity.competitionLevel} Competition
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border-blue-200">
                  ⏱️ {opportunity.timeline}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl">💎</div>
            </div>
          </div>

          <p className="text-gray-700 mb-4">{opportunity.description}</p>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <h5 className="font-medium text-blue-900 mb-2">Strategy</h5>
              <p className="text-blue-800 text-sm">{opportunity.strategy}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded border border-purple-200">
              <h5 className="font-medium text-purple-900 mb-2">Value Factors</h5>
              <ul className="list-disc list-inside text-sm text-purple-800 space-y-1">
                {opportunity.value.factors.slice(0, 3).map((factor, idx) => (
                  <li key={idx}>{factor}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-3 rounded border border-green-200">
              <h5 className="font-medium text-green-900 mb-2">Required Capabilities</h5>
              <div className="flex flex-wrap gap-1">
                {opportunity.requiredCapabilities.map((capability, idx) => (
                  <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                    {capability}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
              <h5 className="font-medium text-yellow-900 mb-2">Success Factors</h5>
              <ul className="list-disc list-inside text-xs text-yellow-800 space-y-1">
                {opportunity.successFactors.slice(0, 3).map((factor, idx) => (
                  <li key={idx}>{factor}</li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 p-3 rounded border border-red-200">
              <h5 className="font-medium text-red-900 mb-2">Risks</h5>
              <ul className="list-disc list-inside text-xs text-red-800 space-y-1">
                {opportunity.risks.slice(0, 3).map((risk, idx) => (
                  <li key={idx}>{risk}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ===============================
// LEGAL SPEND VIEW
// ===============================

interface LegalSpendViewProps {
  spendData: LegalSpendIntelligence;
}

function LegalSpendView({ spendData }: LegalSpendViewProps) {
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'Increasing':
        return 'text-green-600';
      case 'Stable':
        return 'text-blue-600';
      case 'Decreasing':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'Increasing':
        return '📈';
      case 'Stable':
        return '➡️';
      case 'Decreasing':
        return '📉';
      default:
        return '📊';
    }
  };

  const getComparisonColor = (comparison: string) => {
    switch (comparison) {
      case 'Above Average':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Average':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Below Average':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Spend Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-blue-900">Annual Legal Spend</h4>
            <span className="text-2xl">💰</span>
          </div>
          <p className="text-2xl font-bold text-blue-800">{spendData.estimatedLegalSpend.annualTotal.amount}</p>
          <p className="text-sm text-blue-600">Confidence: {spendData.estimatedLegalSpend.annualTotal.confidence}</p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-green-900">Spending Trend</h4>
            <span className="text-2xl">{getTrendIcon(spendData.estimatedLegalSpend.trendAnalysis.trend)}</span>
          </div>
          <p className={`text-2xl font-bold ${getTrendColor(spendData.estimatedLegalSpend.trendAnalysis.trend)}`}>
            {spendData.estimatedLegalSpend.trendAnalysis.trend}
          </p>
          <p className="text-sm text-green-600">{spendData.estimatedLegalSpend.trendAnalysis.changeRate}</p>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-purple-900">vs Industry</h4>
            <span className="text-2xl">📊</span>
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getComparisonColor(spendData.benchmarking.industryAverage.comparisonResult)}`}>
            {spendData.benchmarking.industryAverage.comparisonResult}
          </span>
          <p className="text-sm text-purple-600 mt-1">Industry Avg: {spendData.benchmarking.industryAverage.amount}</p>
        </div>
      </div>

      {/* Spend Breakdown */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Spend Breakdown by Practice Area</h4>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(spendData.estimatedLegalSpend.breakdown).map(([area, data]) => (
            <div key={area} className="bg-gray-50 p-4 rounded border">
              <h5 className="font-medium text-gray-900 capitalize mb-2">{area.replace('_', ' ')}</h5>
              {data.amount && (
                <p className="text-lg font-bold text-gray-800">{data.amount}</p>
              )}
              {data.percentage && (
                <p className="text-sm text-gray-600">{data.percentage}% of total</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Peer Comparison */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Peer Comparison</h4>
        <div className="space-y-3">
          {spendData.benchmarking.peerComparison.map((peer, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
              <div>
                <p className="font-medium text-gray-900">{peer.company}</p>
                <p className="text-sm text-gray-600">Efficiency: {peer.efficiency}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">{peer.estimatedSpend}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future Projections */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Projected Legal Needs</h4>
        <div className="space-y-4">
          {spendData.budgetPlanning.projectedNeeds.map((need, index) => (
            <div key={index} className="border border-gray-200 rounded p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h5 className="font-medium text-gray-900">{need.area}</h5>
                  <p className="text-sm text-gray-600">{need.timing}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">{need.amount}</p>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getValueColor(need.probability)}`}>
                    {need.probability} Probability
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-700">{need.justification}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trend Drivers */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Spend Trend Drivers</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Key Drivers</h5>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {spendData.estimatedLegalSpend.trendAnalysis.drivers.map((driver, idx) => (
                <li key={idx}>{driver}</li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Forecast</h5>
            <p className="text-sm text-gray-700">{spendData.estimatedLegalSpend.trendAnalysis.forecast}</p>
          </div>
        </div>
      </div>

      {/* Opportunity Areas */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Optimization Opportunities</h4>
        <div className="space-y-3">
          {spendData.benchmarking.opportunityAreas.map((opportunity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
              <div>
                <p className="font-medium text-green-900">{opportunity.area}</p>
                <p className="text-sm text-green-700">{opportunity.approach}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-800">{opportunity.potential}</p>
                <p className="text-xs text-green-600">{opportunity.timeline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Export all components and types
export {
  CurrentAdvisorsView,
  CompetitiveFirmsView,
  MarketOpportunitiesView,
  LegalSpendView,
  lawFirmAnalysisSchema,
  legalSpendSchema
};

export type {
  LawFirmAnalysis,
  LegalSpendIntelligence
};