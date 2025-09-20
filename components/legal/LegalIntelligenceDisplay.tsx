// components/legal/LegalIntelligenceDisplay.tsx
"use client";
import { useState } from 'react';

interface LegalRisk {
  title: string;
  url: string;
  summary: string;
  text: string;
}

interface LegalIntelligenceDisplayProps {
  litigationData: LegalRisk[] | null;
  regulatoryData: LegalRisk[] | null;
  secFilings: LegalRisk[] | null;
}

export default function LegalIntelligenceDisplay({
  litigationData,
  regulatoryData,
  secFilings
}: LegalIntelligenceDisplayProps) {
  const [activeTab, setActiveTab] = useState<'litigation' | 'regulatory' | 'sec'>('litigation');

  const hasLegalData = litigationData?.length || regulatoryData?.length || secFilings?.length;

  if (!hasLegalData) {
    return null;
  }

  const renderLegalSection = (data: LegalRisk[] | null, title: string, icon: string) => {
    if (!data || data.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          <p>No {title.toLowerCase()} found</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="mr-2">{icon}</span>
                {item.title}
              </h4>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                View Source →
              </a>
            </div>

            {item.summary && (
              <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-400 rounded">
                <p className="text-red-800 font-medium">Summary:</p>
                <p className="text-red-700 mt-1">{item.summary}</p>
              </div>
            )}

            {item.text && (
              <div className="text-gray-700 leading-relaxed">
                <p className="line-clamp-4">{item.text.substring(0, 300)}...</p>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          ⚖️ Legal Intelligence
        </h3>
        <p className="text-gray-600 mt-2">Litigation history, regulatory compliance, and legal risks</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          <button
            onClick={() => setActiveTab('litigation')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'litigation'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            🏛️ Litigation ({litigationData?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('regulatory')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'regulatory'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📋 Regulatory ({regulatoryData?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('sec')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'sec'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📊 SEC Filings ({secFilings?.length || 0})
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'litigation' && renderLegalSection(litigationData, 'Litigation', '⚖️')}
        {activeTab === 'regulatory' && renderLegalSection(regulatoryData, 'Regulatory Issues', '📋')}
        {activeTab === 'sec' && renderLegalSection(secFilings, 'SEC Filings', '📊')}
      </div>
    </div>
  );
}