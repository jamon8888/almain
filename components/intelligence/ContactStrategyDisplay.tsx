// components/intelligence/ContactStrategyDisplay.tsx
"use client";
import { useState } from 'react';

interface ContactStrategy {
  primaryTargets: Array<{
    name: string;
    title: string;
    decisionPower: 'Primary' | 'Secondary' | 'Influencer';
    approachStrategy: {
      bestContactMethod: string;
      optimalTiming: string;
      personalizedApproach: string;
      valueProposition: string;
      referralPaths: string[];
      communicationStyle: string;
      keyInterests: string[];
    };
    contactIntelligence: {
      responsivenesLevel: 'High' | 'Medium' | 'Low';
      preferredTopics: string[];
      recentActivity: string;
      professionalConcerns: string[];
    };
  }>;
  outreachSequence: Array<{
    step: number;
    action: string;
    timing: string;
    channel: string;
    contentTheme: string;
    successMetrics: string[];
    followUpTriggers: string[];
  }>;
  relationshipBuilding: {
    industryEvents: string[];
    mutualConnections: string[];
    contentOpportunities: string[];
    thoughtLeadershipTopics: string[];
    professionalAssociations: string[];
  };
  riskFactors: Array<{
    risk: string;
    mitigation: string;
    impact: 'High' | 'Medium' | 'Low';
  }>;
  successProbability: {
    overall: 'High' | 'Medium' | 'Low';
    factors: string[];
    timeline: string;
    keyMilestones: string[];
  };
}

interface ContactStrategyDisplayProps {
  strategy: ContactStrategy | null;
}

export default function ContactStrategyDisplay({ strategy }: ContactStrategyDisplayProps) {
  const [activeTab, setActiveTab] = useState<'targets' | 'sequence' | 'relationship' | 'analysis'>('targets');

  if (!strategy) {
    return null;
  }

  const getPowerColor = (power: string) => {
    switch (power) {
      case 'Primary':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Secondary':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Influencer':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getResponsivenessColor = (level: string) => {
    switch (level) {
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

  const getSuccessColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'text-green-600';
      case 'Medium':
        return 'text-yellow-600';
      case 'Low':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          🎯 Contact & Relationship Strategy
        </h3>
        <p className="text-gray-600 mt-2">Intelligent outreach and relationship building plan</p>

        <div className="mt-4 flex items-center space-x-4">
          <div className="flex items-center">
            <span className="text-lg">📊</span>
            <span className="ml-2 text-sm font-medium">Success Probability:</span>
            <span className={`ml-1 text-sm font-bold ${getSuccessColor(strategy.successProbability.overall)}`}>
              {strategy.successProbability.overall}
            </span>
          </div>
          <div className="flex items-center">
            <span className="text-lg">⏱️</span>
            <span className="ml-2 text-sm font-medium">Timeline:</span>
            <span className="ml-1 text-sm text-gray-700">{strategy.successProbability.timeline}</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          <button
            onClick={() => setActiveTab('targets')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'targets'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            🎯 Primary Targets ({strategy.primaryTargets?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('sequence')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'sequence'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📋 Outreach Sequence ({strategy.outreachSequence?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('relationship')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'relationship'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            🤝 Relationship Building
          </button>
          <button
            onClick={() => setActiveTab('analysis')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'analysis'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📊 Success Analysis
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'targets' && (
          <div className="space-y-6">
            {strategy.primaryTargets?.map((target, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{target.name}</h4>
                    <p className="text-gray-600">{target.title}</p>
                    <div className="flex space-x-2 mt-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPowerColor(target.decisionPower)}`}>
                        {target.decisionPower} Decision Maker
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getResponsivenessColor(target.contactIntelligence.responsivenesLevel)}`}>
                        {target.contactIntelligence.responsivenesLevel} Responsiveness
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-900 mb-2">🎯 Approach Strategy</h5>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Best Method:</span> {target.approachStrategy.bestContactMethod}</p>
                        <p><span className="font-medium">Timing:</span> {target.approachStrategy.optimalTiming}</p>
                        <p><span className="font-medium">Style:</span> {target.approachStrategy.communicationStyle}</p>
                      </div>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h5 className="font-medium text-green-900 mb-2">💡 Value Proposition</h5>
                      <p className="text-sm text-green-800">{target.approachStrategy.valueProposition}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h5 className="font-medium text-purple-900 mb-2">🧠 Professional Interests</h5>
                      <div className="flex flex-wrap gap-1">
                        {target.approachStrategy.keyInterests?.map((interest, idx) => (
                          <span key={idx} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <h5 className="font-medium text-yellow-900 mb-2">🔗 Referral Paths</h5>
                      <div className="space-y-1">
                        {target.approachStrategy.referralPaths?.map((path, idx) => (
                          <p key={idx} className="text-xs text-yellow-800">• {path}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-2">📋 Personalized Approach</h5>
                  <p className="text-sm text-gray-700">{target.approachStrategy.personalizedApproach}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'sequence' && (
          <div className="space-y-4">
            {strategy.outreachSequence?.map((step, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full text-sm font-bold mr-4">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">{step.action}</h4>
                    <div className="flex space-x-4 mt-1 text-sm text-gray-600">
                      <span>📅 {step.timing}</span>
                      <span>📧 {step.channel}</span>
                      <span>💭 {step.contentTheme}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-3 rounded border border-green-200">
                    <h5 className="font-medium text-green-900 mb-2">✅ Success Metrics</h5>
                    <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
                      {step.successMetrics?.map((metric, idx) => (
                        <li key={idx}>{metric}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-3 rounded border border-blue-200">
                    <h5 className="font-medium text-blue-900 mb-2">🔄 Follow-up Triggers</h5>
                    <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                      {step.followUpTriggers?.map((trigger, idx) => (
                        <li key={idx}>{trigger}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'relationship' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-3 flex items-center">
                  🏢 Industry Events
                </h4>
                <ul className="space-y-2">
                  {strategy.relationshipBuilding.industryEvents?.map((event, idx) => (
                    <li key={idx} className="text-sm text-blue-800">• {event}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h4 className="font-medium text-purple-900 mb-3 flex items-center">
                  🤝 Mutual Connections
                </h4>
                <ul className="space-y-2">
                  {strategy.relationshipBuilding.mutualConnections?.map((connection, idx) => (
                    <li key={idx} className="text-sm text-purple-800">• {connection}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-medium text-green-900 mb-3 flex items-center">
                  📝 Content Opportunities
                </h4>
                <ul className="space-y-2">
                  {strategy.relationshipBuilding.contentOpportunities?.map((opportunity, idx) => (
                    <li key={idx} className="text-sm text-green-800">• {opportunity}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-medium text-orange-900 mb-3 flex items-center">
                  🎓 Professional Associations
                </h4>
                <ul className="space-y-2">
                  {strategy.relationshipBuilding.professionalAssociations?.map((association, idx) => (
                    <li key={idx} className="text-sm text-orange-800">• {association}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h4 className="font-medium text-green-900 mb-4 flex items-center text-lg">
                  ✅ Success Factors
                </h4>
                <ul className="space-y-2">
                  {strategy.successProbability.factors?.map((factor, idx) => (
                    <li key={idx} className="text-sm text-green-800 flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-4 flex items-center text-lg">
                  🎯 Key Milestones
                </h4>
                <ul className="space-y-2">
                  {strategy.successProbability.keyMilestones?.map((milestone, idx) => (
                    <li key={idx} className="text-sm text-blue-800 flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      {milestone}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-900 mb-4 flex items-center text-lg">
                ⚠️ Risk Factors & Mitigation
              </h4>
              <div className="space-y-4">
                {strategy.riskFactors?.map((risk, idx) => (
                  <div key={idx} className="border border-yellow-300 rounded p-4 bg-white">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-gray-900">{risk.risk}</h5>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPowerColor(risk.impact)}`}>
                        {risk.impact} Impact
                      </span>
                    </div>
                    <p className="text-sm text-gray-700"><span className="font-medium">Mitigation:</span> {risk.mitigation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}