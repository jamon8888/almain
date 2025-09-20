// components/intelligence/PainPointsDisplay.tsx
"use client";
import { useState } from 'react';

interface BusinessChallenge {
  category: string;
  description: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  evidence: string[];
  legalImplications: string;
  opportunityForLawFirm: string;
  urgency: 'Immediate' | 'Short-term' | 'Medium-term' | 'Long-term';
}

interface GrowthSignal {
  type: string;
  description: string;
  timeline: string;
  legalServicesNeeded: string[];
  businessValue: 'High' | 'Medium' | 'Low';
}

interface RiskFactor {
  type: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  probability: 'High' | 'Medium' | 'Low';
  mitigationStrategies: string[];
  legalPreventionOpportunities: string[];
}

interface LegalServiceOpportunity {
  serviceType: string;
  priority: 'High' | 'Medium' | 'Low';
  description: string;
  estimatedValue: 'High' | 'Medium' | 'Low';
  timeframe: string;
}

interface PainPointAnalysis {
  businessChallenges: BusinessChallenge[];
  growthSignals: GrowthSignal[];
  riskFactors: RiskFactor[];
  legalServiceOpportunities: LegalServiceOpportunity[];
}

interface PainPointsDisplayProps {
  analysis: PainPointAnalysis | null;
}

export default function PainPointsDisplay({ analysis }: PainPointsDisplayProps) {
  const [activeTab, setActiveTab] = useState<'challenges' | 'growth' | 'risks' | 'opportunities'>('challenges');

  if (!analysis) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'Immediate':
        return '🚨';
      case 'Short-term':
        return '⚡';
      case 'Medium-term':
        return '⏳';
      case 'Long-term':
        return '🕐';
      default:
        return '📅';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          🎯 Business Intelligence Analysis
        </h3>
        <p className="text-gray-600 mt-2">Pain points, opportunities, and legal service needs</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          <button
            onClick={() => setActiveTab('challenges')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'challenges'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            🔥 Challenges ({analysis.businessChallenges?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('growth')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'growth'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📈 Growth Signals ({analysis.growthSignals?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('risks')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'risks'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            ⚠️ Risk Factors ({analysis.riskFactors?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('opportunities')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'opportunities'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            💼 Legal Opportunities ({analysis.legalServiceOpportunities?.length || 0})
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'challenges' && (
          <div className="space-y-6">
            {analysis.businessChallenges?.map((challenge, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getUrgencyIcon(challenge.urgency)}</span>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{challenge.category}</h4>
                      <div className="flex space-x-2 mt-1">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(challenge.severity)}`}>
                          {challenge.severity}
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border-blue-200">
                          {challenge.urgency}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{challenge.description}</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h5 className="font-medium text-red-900 mb-2">Legal Implications:</h5>
                    <p className="text-red-800 text-sm">{challenge.legalImplications}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h5 className="font-medium text-green-900 mb-2">Law Firm Opportunity:</h5>
                    <p className="text-green-800 text-sm">{challenge.opportunityForLawFirm}</p>
                  </div>
                </div>

                {challenge.evidence && challenge.evidence.length > 0 && (
                  <div className="mt-4">
                    <h5 className="font-medium text-gray-900 mb-2">Supporting Evidence:</h5>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {challenge.evidence.map((evidence, idx) => (
                        <li key={idx}>{evidence}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'growth' && (
          <div className="space-y-6">
            {analysis.growthSignals?.map((signal, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{signal.type}</h4>
                    <div className="flex space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(signal.businessValue)}`}>
                        {signal.businessValue} Value
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 border-purple-200">
                        {signal.timeline}
                      </span>
                    </div>
                  </div>
                  <span className="text-2xl">📈</span>
                </div>

                <p className="text-gray-700 mb-4">{signal.description}</p>

                {signal.legalServicesNeeded && signal.legalServicesNeeded.length > 0 && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h5 className="font-medium text-blue-900 mb-2">Legal Services Needed:</h5>
                    <div className="flex flex-wrap gap-2">
                      {signal.legalServicesNeeded.map((service, idx) => (
                        <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'risks' && (
          <div className="space-y-6">
            {analysis.riskFactors?.map((risk, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{risk.type}</h4>
                    <div className="flex space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(risk.impact)}`}>
                        {risk.impact} Impact
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(risk.probability)}`}>
                        {risk.probability} Probability
                      </span>
                    </div>
                  </div>
                  <span className="text-2xl">⚠️</span>
                </div>

                <p className="text-gray-700 mb-4">{risk.description}</p>

                <div className="grid md:grid-cols-2 gap-4">
                  {risk.mitigationStrategies && risk.mitigationStrategies.length > 0 && (
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <h5 className="font-medium text-yellow-900 mb-2">Mitigation Strategies:</h5>
                      <ul className="list-disc list-inside text-sm text-yellow-800 space-y-1">
                        {risk.mitigationStrategies.map((strategy, idx) => (
                          <li key={idx}>{strategy}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {risk.legalPreventionOpportunities && risk.legalPreventionOpportunities.length > 0 && (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h5 className="font-medium text-green-900 mb-2">Legal Prevention Opportunities:</h5>
                      <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
                        {risk.legalPreventionOpportunities.map((opportunity, idx) => (
                          <li key={idx}>{opportunity}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-6">
            {analysis.legalServiceOpportunities?.map((opportunity, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{opportunity.serviceType}</h4>
                    <div className="flex space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(opportunity.priority)}`}>
                        {opportunity.priority} Priority
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(opportunity.estimatedValue)}`}>
                        {opportunity.estimatedValue} Value
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 border-purple-200">
                        {opportunity.timeframe}
                      </span>
                    </div>
                  </div>
                  <span className="text-2xl">💼</span>
                </div>

                <p className="text-gray-700">{opportunity.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}