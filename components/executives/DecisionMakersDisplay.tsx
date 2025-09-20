// components/executives/DecisionMakersDisplay.tsx
"use client";

interface Executive {
  title: string;
  url: string;
  summary: string;
  text: string;
}

interface DecisionMakersDisplayProps {
  executives: Executive[] | null;
}

export default function DecisionMakersDisplay({ executives }: DecisionMakersDisplayProps) {
  if (!executives || executives.length === 0) {
    return null;
  }

  const getDecisionPowerLevel = (title: string): { level: string; color: string; priority: number } => {
    const titleLower = title.toLowerCase();

    if (titleLower.includes('ceo') || titleLower.includes('chief executive') || titleLower.includes('founder')) {
      return { level: 'Primary Decision Maker', color: 'bg-red-100 text-red-800 border-red-200', priority: 1 };
    }
    if (titleLower.includes('cfo') || titleLower.includes('general counsel') || titleLower.includes('chief legal')) {
      return { level: 'Key Decision Maker', color: 'bg-orange-100 text-orange-800 border-orange-200', priority: 2 };
    }
    if (titleLower.includes('coo') || titleLower.includes('cto') || titleLower.includes('board') || titleLower.includes('chairman')) {
      return { level: 'Influencer', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', priority: 3 };
    }
    return { level: 'Secondary', color: 'bg-gray-100 text-gray-800 border-gray-200', priority: 4 };
  };

  // Sort executives by decision power
  const sortedExecutives = [...executives].sort((a, b) => {
    const aPower = getDecisionPowerLevel(a.title);
    const bPower = getDecisionPowerLevel(b.title);
    return aPower.priority - bPower.priority;
  });

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          👥 Key Decision Makers
        </h3>
        <p className="text-gray-600 mt-2">C-suite executives and key decision makers for legal services</p>
      </div>

      <div className="p-6">
        <div className="grid gap-6">
          {sortedExecutives.map((executive, index) => {
            const powerLevel = getDecisionPowerLevel(executive.title);

            return (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{executive.title}</h4>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${powerLevel.color}`}>
                      {powerLevel.level}
                    </span>
                  </div>
                  <a
                    href={executive.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm ml-4"
                  >
                    View Profile →
                  </a>
                </div>

                {executive.summary && (
                  <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-blue-800 font-medium mb-2">Executive Summary:</p>
                    <p className="text-blue-700">{executive.summary}</p>
                  </div>
                )}

                {executive.text && (
                  <div className="text-gray-700 leading-relaxed">
                    <p className="font-medium text-gray-900 mb-2">Background & Experience:</p>
                    <p className="line-clamp-3">{executive.text.substring(0, 400)}...</p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                      📧 Contact Opportunity
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                      🎯 M&A Decision Maker
                    </span>
                    {powerLevel.priority <= 2 && (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                        🔥 High Priority
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}