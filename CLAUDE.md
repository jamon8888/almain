# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` (starts Next.js dev server on http://localhost:3000)
- **Build**: `npm run build` (creates production build)
- **Start production**: `npm start` (starts production server)
- **Lint**: `npm run lint` (runs Next.js ESLint)

## Environment Setup

The application requires several API keys. Copy `.env.example` to `.env.local` and configure:

**Required:**
- `EXA_API_KEY`: From [Exa Dashboard](https://dashboard.exa.ai/api-keys)
- `ANTHROPIC_API_KEY`: From [Anthropic Console](https://console.anthropic.com/)

**Optional (features can be disabled by commenting out code):**
- `YOUTUBE_API_KEY`: From Google Cloud Console
- `NEXT_PUBLIC_GITHUB_TOKEN`: From GitHub Settings

## Architecture Overview

This is a Next.js 14 App Router application that performs comprehensive company research using the Exa.ai search API. The application fetches data from multiple sources in parallel and presents it in a structured interface.

### Core Structure

- **Frontend**: React components with TypeScript, TailwindCSS, Framer Motion animations
- **API Layer**: Next.js API routes (`app/api/`) that interface with Exa.ai and other services
- **Main Entry**: `app/page.tsx` renders `CompanyResearchHome.tsx` component
- **Component Architecture**: Feature-based components in `/components/` organized by data source

### Data Flow

1. User enters company URL in `CompanyResearchHome.tsx`
2. URL validation and domain extraction occurs client-side
3. Multiple parallel API calls are made to various `/api/` endpoints
4. Each API endpoint uses Exa.ai to search specific data sources (LinkedIn, news, social media, etc.)
5. Results are stored in component state and rendered in specialized display components
6. All API calls run concurrently using `Promise.allSettled()` for optimal performance

### Key Components

- **`CompanyResearchHome.tsx`**: Main research interface with parallel data fetching
- **Display Components**: Feature-specific components (`LinkedinDisplay`, `NewsDisplay`, etc.)
- **API Routes**: Individual endpoints for each data source (LinkedIn, funding, competitors, etc.)
- **Skeleton Components**: Loading states for better UX during data fetching

### Styling System

- Uses TailwindCSS with custom configuration
- Custom fonts: ABCDiatype and Reckless loaded as local fonts
- Consistent animation system using `animate-fade-up` with staggered delays
- Responsive design with mobile-first approach

### Error Handling

The application uses comprehensive error handling with individual error states for each data source, allowing partial functionality when some APIs fail.

### Code Conventions

- Follow Next.js 14 App Router patterns
- Use TypeScript with strict configuration
- Components use descriptive interfaces for data structures
- Error boundaries and graceful degradation for API failures
- Clean separation between data fetching logic and presentation components

## API Documentation

All API routes are located in `app/api/` and use POST methods unless specified. All routes have a `maxDuration` of 60 seconds except where noted.

### Core Website Data APIs

#### `/api/scrapewebsiteurl`
**Purpose**: Fetches main website content and generates company summary
**Method**: POST
**Parameters**:
- `websiteurl` (string, required): Company domain (e.g., "example.com")

**Response**:
```json
{
  "results": [{
    "text": "Full website text content",
    "summary": "AI-generated company description",
    "url": "https://example.com"
  }]
}
```

**Exa Configuration**:
- Uses `exa.getContents()` with summary generation
- Summary query: "Describe what the company does in few word. It should be very simple and explicity tell what does the company do/is. Do not include the name of the company at all."

#### `/api/scrapewebsitesubpages`
**Purpose**: Fetches subpages like About, Pricing, FAQ, Blog
**Method**: POST
**Parameters**:
- `websiteurl` (string, required): Company domain

**Response**:
```json
{
  "results": [{
    "text": "Combined subpage content",
    "subpages": ["about", "pricing", "faq", "blog"]
  }]
}
```

**Exa Configuration**:
- Uses `searchAndContents()` with neural search
- Targets specific subpages: about, pricing, faq, blog
- Limited to 4 subpages from the company domain

### AI-Generated Content APIs

#### `/api/companysummary`
**Purpose**: Generates structured company summary using Anthropic Claude
**Method**: POST
**Max Duration**: 100 seconds
**Parameters**:
- `subpages` (object, required): Subpage content from scrapewebsitesubpages
- `mainpage` (object, required): Main page content from scrapewebsiteurl
- `websiteurl` (string, required): Company domain

**Response**:
```json
{
  "result": [
    {
      "heading": "🎯 Main Product",
      "text": "Simple description of what the company does"
    }
  ]
}
```

**AI Configuration**:
- Model: `claude-3-5-sonnet-20241022`
- Generates maximum 6 headings with emojis
- Uses simple English, short sentences
- Schema: Array of objects with heading and text fields

#### `/api/companymap`
**Purpose**: Generates hierarchical mind map structure using Anthropic Claude
**Method**: POST
**Max Duration**: 100 seconds
**Parameters**:
- `mainpage` (object, required): Main page content
- `websiteurl` (string, required): Company domain

**Response**:
```json
{
  "result": {
    "companyName": "Company Name",
    "rootNode": {
      "title": "Central Focus",
      "children": [
        {
          "title": "Category",
          "description": "Category description",
          "children": [
            {
              "title": "Subcategory",
              "description": "Detailed description"
            }
          ]
        }
      ]
    }
  }
}
```

### Social Media & Platform APIs

#### `/api/scrapelinkedin`
**Purpose**: Finds company LinkedIn profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} company Linkedin profile:"`
- Domain filter: linkedin.com only
- Returns: Company LinkedIn page with text content

#### `/api/scrapetwitterprofile`
**Purpose**: Finds company Twitter/X profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} Twitter (X) profile:"`
- Domain filter: x.com, twitter.com
- Includes livecrawl for fresh content

#### `/api/scraperecenttweets`
**Purpose**: Fetches recent tweets from a specific username
**Parameters**:
- `username` (string, required): Twitter username (without @)

**Exa Configuration**:
- Search query: `"from:${username}"`
- Category: tweet
- Date range: Last 90 days
- Domain filter: twitter.com only

#### `/api/fetchyoutubevideos`
**Purpose**: Finds YouTube videos related to the company
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Uses `exa.search()` (no content retrieval)
- Domain filter: youtube.com only
- Returns: Up to 10 video results

#### `/api/youtubevideodetails`
**Purpose**: Gets detailed YouTube video information using YouTube API
**Method**: GET
**Parameters**:
- `ids` (query param, required): Comma-separated video IDs

**Response**:
```json
{
  "videoId": {
    "title": "Video Title",
    "viewCount": "12345",
    "publishedAt": "2024-01-01T00:00:00Z",
    "channelTitle": "Channel Name"
  }
}
```

**Note**: Requires `YOUTUBE_API_KEY` environment variable

#### `/api/scrapereddit`
**Purpose**: Finds Reddit discussions about the company
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Domain filter: reddit.com only
- Keyword search with company URL

#### `/api/fetchgithuburl`
**Purpose**: Finds company GitHub profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} Github:"`
- Domain filter: github.com only
- Returns: Single GitHub URL

#### `/api/fetchtiktok`
**Purpose**: Finds company TikTok profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} TikTok:"`
- Domain filter: tiktok.com only

### Financial & Business Intelligence APIs

#### `/api/fetchfunding`
**Purpose**: Finds detailed funding information
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} Funding:"`
- Includes AI summary focused on funding details only
- Summary query: "Tell me all about the funding (and if available, the valuation) of this company in detail. Do not tell me about the company, just give all the funding information in detail. If funding or valuation info is not preset, just reply with one word 'NO'."

#### `/api/fetchfinancialreport`
**Purpose**: Finds 10-K financial reports
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} 10k financial report:"`
- Category: "financial report"
- Includes full text content

#### `/api/fetchcrunchbase`
**Purpose**: Finds Crunchbase company profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} crunchbase page:"`
- Domain filter: crunchbase.com only

#### `/api/fetchpitchbook`
**Purpose**: Finds PitchBook company profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} pitchbook profile:"`
- Domain filter: pitchbook.com only

#### `/api/fetchtracxn`
**Purpose**: Finds Tracxn company profile
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} tracxn profile:"`
- Domain filter: tracxn.com only

### Legal Intelligence APIs

#### `/api/legal/litigation-history`
**Purpose**: Searches for litigation, lawsuits, legal proceedings, and settlements
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} litigation "lawsuit" "legal proceeding" "court filing" "settlement" "class action"`
- Domain filter: law360.com, courtlistener.com, bloomberg.com, reuters.com, sec.gov, justice.gov, wsj.com, ft.com
- Summary query: Focus on litigation types, status, financial impact, and ongoing risks

#### `/api/legal/regulatory-compliance`
**Purpose**: Identifies regulatory compliance issues, violations, and investigations
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} "regulatory compliance" "SEC investigation" "regulatory violation" "fine" "penalty"`
- Domain filter: sec.gov, finra.org, ftc.gov, fda.gov, epa.gov, justice.gov, treasury.gov, bloomberg.com, reuters.com, law360.com
- Summary query: Analyze regulatory agencies, violations, penalties, and compliance risks

#### `/api/legal/sec-filings`
**Purpose**: Retrieves and analyzes SEC filings and regulatory documents
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} "SEC filing" "10-K" "10-Q" "8-K" "proxy statement" "Form 4"`
- Domain filter: sec.gov, edgar.sec.gov, bloomberg.com, reuters.com, wsj.com, marketwatch.com
- Summary query: Extract financial disclosures, risks, legal proceedings, and governance issues

#### `/api/executives/decision-makers`
**Purpose**: Enhanced C-suite executive and board member identification for legal/M&A purposes
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} "CEO" "Chief Executive" "CFO" "COO" "CTO" "General Counsel" "Board of Directors"`
- Domain filter: linkedin.com, bloomberg.com, reuters.com, sec.gov, crunchbase.com, wsj.com, forbes.com, fortune.com
- Summary query: Extract decision-making authority, backgrounds, and contact intelligence

#### `/api/executives/communication-intelligence`
**Purpose**: Analyzes executive communication patterns and preferences
**Parameters**:
- `executiveName` (string, required): Executive's full name
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Neural search for communication patterns and professional activities
- Focus on interviews, speaking engagements, social media presence

### AI-Enhanced Intelligence APIs

#### `/api/intelligence/pain-points`
**Purpose**: Comprehensive business intelligence analysis using Anthropic Claude
**Method**: POST
**Max Duration**: 100 seconds
**Parameters**:
- `companyData` (object, required): Company information and summary
- `newsData` (object, optional): Recent news and market developments
- `financialData` (object, optional): Financial information and funding data
- `websiteurl` (string, required): Company domain

**AI Configuration**:
- Model: `claude-3-5-sonnet-20241022`
- Analyzes business challenges, growth signals, risk factors, and legal service opportunities
- Structured output with severity assessments and legal implications

**Response Schema**:
```json
{
  "businessChallenges": [
    {
      "category": "Financial Pressure | Regulatory Compliance | Market Competition | ...",
      "description": "Detailed challenge description",
      "severity": "Critical | High | Medium | Low",
      "evidence": ["Supporting evidence"],
      "legalImplications": "Legal risks and implications",
      "opportunityForLawFirm": "Specific legal service opportunity",
      "urgency": "Immediate | Short-term | Medium-term | Long-term"
    }
  ],
  "growthSignals": [...],
  "riskFactors": [...],
  "legalServiceOpportunities": [...]
}
```

#### `/api/intelligence/contact-strategy`
**Purpose**: AI-generated contact and relationship strategy for legal business development
**Method**: POST
**Max Duration**: 100 seconds
**Parameters**:
- `executiveData` (object, required): Executive profiles and decision-makers
- `painPointData` (object, optional): Pain point analysis results
- `companyData` (object, required): Company information
- `websiteurl` (string, required): Company domain

**AI Configuration**:
- Model: `claude-3-5-sonnet-20241022`
- Generates personalized outreach strategies, relationship building plans, and success probability assessments
- Considers decision-making power, communication preferences, and business needs

**Response Schema**:
```json
{
  "primaryTargets": [
    {
      "name": "Executive Name",
      "title": "Position",
      "decisionPower": "Primary | Secondary | Influencer",
      "approachStrategy": {
        "bestContactMethod": "Email | LinkedIn | Phone | Referral | Event",
        "optimalTiming": "Timing recommendations",
        "personalizedApproach": "Specific approach strategy",
        "valueProposition": "Legal service value proposition",
        "referralPaths": ["Potential introduction paths"]
      }
    }
  ],
  "outreachSequence": [...],
  "relationshipBuilding": {...},
  "successProbability": {...}
}
```

### Company Intelligence APIs

#### `/api/fetchfounders`
**Purpose**: Finds company founders' LinkedIn profiles
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} founder's Linkedin page:"`
- Domain filter: linkedin.com only
- Returns: Up to 2 founder profiles

**Note**: Frontend filters results to exclude company pages and posts, keeping only individual profiles (`/in/` URLs)

#### `/api/findcompetitors`
**Purpose**: Finds competitor companies
**Parameters**:
- `websiteurl` (string, required): Company domain
- `summaryText` (string, required): Company description for context

**Exa Configuration**:
- Search query: Uses the summaryText to find similar companies
- Excludes the original company domain
- Includes AI summary for each competitor
- Summary query: "Explain in one/two lines what does this company do in simple english. Don't use any diffcult words."

#### `/api/findnews`
**Purpose**: Finds recent news articles about the company
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} Latest News:"`
- Category: "news"
- Keyword search type
- Excludes company's own domain
- Returns: Up to 10 recent articles

#### `/api/fetchwikipedia`
**Purpose**: Finds Wikipedia page about the company
**Parameters**:
- `websiteurl` (string, required): Company domain

**Exa Configuration**:
- Search query: `"${websiteurl} company wikipedia page:"`
- Domain filter: wikipedia.org only
- Includes full text content

## Exa.ai API Reference

This application uses the Exa.ai search engine API extensively. Here's a comprehensive reference for working with Exa in this codebase.

### Core Exa Methods Used

#### `exa.search(query, options)`
**Purpose**: Performs intelligent web search without content retrieval
**Returns**: Array of search results with URLs, titles, metadata
**Usage Pattern**: Used for finding URLs (GitHub, social profiles, etc.)

#### `exa.searchAndContents(query, options)`
**Purpose**: Combines search with full content retrieval in one call
**Returns**: Search results plus full text content, summaries, highlights
**Usage Pattern**: Primary method used throughout the application

#### `exa.getContents(urls, options)`
**Purpose**: Retrieves content for specific URLs
**Returns**: Full text, summaries, and metadata for provided URLs
**Usage Pattern**: Used for main website content extraction

### Search Types
- **`"auto"`** (default): Intelligently combines neural and keyword search
- **`"neural"`**: Embeddings-based semantic search (best for conceptual queries)
- **`"keyword"`**: Traditional search engine-like results (best for exact matches)
- **`"fast"`**: Streamlined versions for faster response times

### Core Parameters

#### Query and Results
- **`query`** (string, required): The search query
- **`numResults`** (integer, default: 10, max: 100): Number of results to return
- **`category`** (string, optional): Focus search on specific content types
  - Options: `"company"`, `"research paper"`, `"news"`, `"PDF"`, `"GitHub"`, `"tweet"`, `"financial report"`

#### Domain Filtering
- **`includeDomains`** (array): Restrict search to specific domains
  - Example: `["linkedin.com", "github.com"]`
- **`excludeDomains`** (array): Exclude specific domains
  - Example: `["example.com", "*.example.com"]`

#### Text Filtering
- **`includeText`** (array): Require specific text in results
  - Example: `["company-name.com"]`
- **`excludeText`** (array): Exclude results containing specific text

#### Date Filtering
- **`startCrawlDate`** / **`endCrawlDate`**: Filter by Exa's discovery date
- **`startPublishedDate`** / **`endPublishedDate`**: Filter by content publication date
- Format: ISO 8601 date strings

#### Live Crawling
- **`livecrawl`** (string): Control real-time crawling behavior
  - `"never"`: Use only cached results
  - `"fallback"`: Use cache first, crawl if needed
  - `"always"`: Always perform fresh crawl
  - `"preferred"`: Prefer fresh crawl but fallback to cache

### Content Retrieval Options

#### Text Content
- **`text`** (boolean or object): Include full page text content
  - `true`: Basic text extraction
  - Object with advanced options for custom processing

#### Summary Generation
- **`summary`** (boolean or object): Generate AI summaries
  - `true`: Basic summary using default model
  - Object with custom query: `{ query: "Custom summary instruction" }`
  - Supports structured summaries with JSON schema

#### Highlights
- **`highlights`** (boolean or object): Extract key excerpts
  - `true`: Default highlighting
  - Object with options: `{ query: "focus", numSentences: 3, highlightsPerUrl: 2 }`

#### Subpages
- **`subpages`** (integer): Number of subpages to crawl from main domain
- **`subpageTarget`** (array): Specific subpage types to target
  - Example: `["about", "pricing", "faq", "blog"]`

### Response Structure

#### Search Results
```json
{
  "results": [
    {
      "title": "Page title",
      "url": "https://example.com",
      "publishedDate": "2024-01-01T00:00:00Z",
      "author": "Author name",
      "text": "Full page content (if requested)",
      "summary": "AI-generated summary (if requested)",
      "highlights": ["Key excerpt 1", "Key excerpt 2"],
      "image": "https://example.com/image.jpg",
      "favicon": "https://example.com/favicon.ico"
    }
  ],
  "requestId": "unique-request-id",
  "costDollars": 0.005
}
```

#### Content Results (getContents)
```json
{
  "results": [
    {
      "url": "https://example.com",
      "text": "Full page content",
      "summary": "AI summary",
      "title": "Page title",
      "publishedDate": "2024-01-01T00:00:00Z",
      "author": "Author"
    }
  ],
  "statuses": [
    {
      "url": "https://example.com",
      "status": "success"
    }
  ]
}
```

### Pricing Information
- **Neural search** (1-25 results): $0.005
- **Keyword search** (1-100 results): $0.0025
- **Content retrieval**: $0.001 per page
- **Summary generation**: Included with content retrieval
- **Highlights**: Included with content retrieval

### Common Usage Patterns in This Codebase

#### 1. Basic Search (No Content)
```javascript
const result = await exa.search("company github", {
  type: "keyword",
  numResults: 1,
  includeDomains: ["github.com"]
});
```

#### 2. Search with Content and Summary
```javascript
const result = await exa.searchAndContents("company funding", {
  type: "keyword",
  text: true,
  summary: {
    query: "Tell me about funding details"
  },
  livecrawl: "always"
});
```

#### 3. Get Website Content
```javascript
const result = await exa.getContents(["example.com"], {
  text: true,
  summary: {
    query: "Describe what the company does"
  }
});
```

#### 4. Search with Subpages
```javascript
const result = await exa.searchAndContents("example.com", {
  type: "neural",
  category: "company",
  text: true,
  subpages: 4,
  subpageTarget: ["about", "pricing", "faq", "blog"],
  includeDomains: ["example.com"]
});
```

### Error Handling
Exa API errors typically include:
- **400 Bad Request**: Invalid parameters or query
- **401 Unauthorized**: Invalid or missing API key
- **429 Too Many Requests**: Rate limit exceeded
- **500 Internal Server Error**: Exa service error

All APIs in this codebase follow consistent error handling:
```json
{
  "error": "Description of what failed | Specific error details"
}
```

### Best Practices for This Codebase

1. **Use `livecrawl: "always"`** for time-sensitive data (news, social media)
2. **Use `livecrawl: "fallback"`** for relatively stable data (company info)
3. **Combine `includeText` and `includeDomains`** for precise targeting
4. **Use `summary` with specific queries** for better AI-generated content
5. **Set appropriate `numResults`** to balance cost and coverage
6. **Use `category` filters** when searching for specific content types

## Frontend Integration

The main component `CompanyResearchHome.tsx` orchestrates all API calls:

1. **Parallel Execution**: Uses `Promise.allSettled()` to run all APIs concurrently
2. **Error Isolation**: Each API has individual error handling
3. **State Management**: Individual state variables for each data source
4. **Loading States**: Skeleton components during data fetching
5. **Conditional Rendering**: Components only render when data is available

### Key Frontend Functions
- `extractDomain()`: Validates and normalizes input URLs
- `isValidUrl()`: URL validation logic
- `handleResearch()`: Main orchestration function for all API calls
- Individual fetch functions for each API endpoint with error handling

### Legal Intelligence Integration

The platform now includes comprehensive legal and M&A intelligence capabilities specifically designed for law firms and business developers.

#### New Frontend Components

**Legal Intelligence Display Components**:
- **`LegalIntelligenceDisplay.tsx`**: Tabbed interface for litigation history, regulatory compliance, and SEC filings
- **`DecisionMakersDisplay.tsx`**: Enhanced executive profiles with decision-making power assessment and contact opportunities
- **`PainPointsDisplay.tsx`**: Multi-tabbed analysis of business challenges, growth signals, risk factors, and legal service opportunities
- **`ContactStrategyDisplay.tsx`**: Comprehensive contact and relationship strategy with outreach sequences and success analysis

#### Enhanced Data Flow for Legal Intelligence

1. **Parallel Legal Data Collection**: All legal intelligence APIs run concurrently with existing research
2. **Advanced AI Analysis**: Pain point analysis runs after basic data collection using Claude for structured insights
3. **Strategic Planning**: Contact strategy generation combines executive data with pain point analysis for personalized outreach
4. **Progressive Display**: Legal intelligence sections appear as data becomes available with staggered animations

#### Legal Intelligence Features

**Core Legal Research**:
- Litigation history and legal proceedings analysis
- Regulatory compliance issues and violations tracking
- SEC filings analysis with risk factor extraction
- Enhanced executive discovery with legal decision-making focus

**Business Intelligence Analysis**:
- AI-powered pain point identification with legal implications
- Growth signal detection with legal service mapping
- Risk factor assessment with mitigation strategies
- Legal service opportunity prioritization

**Contact & Relationship Strategy**:
- Decision-maker power assessment and contact prioritization
- Personalized outreach strategies based on communication preferences
- Relationship building plans with industry events and mutual connections
- Success probability analysis with key milestones and risk factors

#### Integration with Existing Features

The legal intelligence platform builds on the existing company research foundation:
- **Enhanced Executive Discovery**: Expands founder search to full C-suite with legal focus
- **Advanced Financial Analysis**: Combines funding data with legal risk assessment
- **Strategic Competitive Intelligence**: Correlates market position with legal vulnerabilities
- **Comprehensive Due Diligence**: Provides 360-degree view for M&A and legal advisory

#### Use Cases for Law Firms

**M&A Advisory**:
- Target company due diligence and risk assessment
- Decision-maker identification and contact strategy
- Deal readiness evaluation and timing optimization

**Corporate Legal Services**:
- Proactive legal risk identification and prevention
- Compliance monitoring and regulatory intelligence
- Corporate governance advisory opportunities

**Business Development**:
- Legal service need identification and prioritization
- Relationship building and contact strategy development
- Competitive positioning and market intelligence

#### Technical Implementation Notes

**API Architecture**:
- Legal intelligence APIs follow existing Exa.ai patterns
- AI analysis APIs use Anthropic Claude with structured output
- Error handling maintains partial functionality when specific APIs fail

**Frontend Integration**:
- New components integrate seamlessly with existing UI patterns
- Responsive design maintains mobile-first approach
- Animation delays follow existing staggered timing patterns

**Performance Optimization**:
- Legal intelligence APIs run in parallel with existing research
- Advanced analysis (pain points, contact strategy) runs after basic data collection
- Progressive loading ensures immediate value while complex analysis completes

## Vercel AI SDK Reference

This application uses the Vercel AI SDK for structured content generation with Anthropic Claude. Here's a comprehensive reference for the AI SDK usage in this codebase.

### Core AI SDK Functions Used

#### `generateObject(options)`
**Purpose**: Generates typed, structured objects using language models with Zod schema validation
**Usage in Codebase**: Used in `/api/companysummary` and `/api/companymap` routes
**Returns**: Structured data that matches the provided schema

### Key Parameters

#### Required Parameters
- **`model`**: The language model to use
  - Example: `anthropic('claude-3-5-sonnet-20241022')`
- **`schema`**: Zod schema defining the expected output structure
- **`prompt`**: The instruction/query for the AI model

#### Optional Parameters
- **`system`**: System message to set AI behavior and constraints
- **`output`**: Output format ('object', 'array', 'enum', 'no-schema')
- **`temperature`**: Controls randomness (0.0 = deterministic, 1.0 = creative)
- **`maxTokens`**: Maximum tokens in the response
- **`topP`**: Nucleus sampling parameter

### Model Providers Used

#### Anthropic Integration
```javascript
import { anthropic } from "@ai-sdk/anthropic";

const model = anthropic('claude-3-5-sonnet-20241022');
```

**Available Models**:
- `claude-3-5-sonnet-20241022`: Primary model used (high capability, fast)
- `claude-3-haiku`: Fastest, most cost-effective
- `claude-3-opus`: Highest capability for complex tasks

### Schema Definition with Zod

#### Company Summary Schema
```javascript
const summarySchema = z.object({
  sections: z.array(z.object({
    heading: z.string(),
    text: z.string()
  }))
});
```

#### Company Mind Map Schema
```javascript
const mindMapSchema = z.object({
  companyName: z.string(),
  rootNode: z.object({
    title: z.string(),
    children: z.array(z.object({
      title: z.string(),
      description: z.string(),
      children: z.array(z.object({
        title: z.string(),
        description: z.string()
      }))
    }))
  })
});
```

### Usage Patterns in This Codebase

#### 1. Company Summary Generation
```javascript
const { object } = await generateObject({
  model: anthropic('claude-3-5-sonnet-20241022'),
  schema: summarySchema,
  output: 'object',
  system: "All the output content should be in simple english. Don't use any difficult words. Keep sentences short and simple. Use unique emojis for each heading.",
  prompt: `Analyze this company data and create structured summary...`
});
```

#### 2. Mind Map Generation
```javascript
const { object } = await generateObject({
  model: anthropic('claude-3-5-sonnet-20241022'),
  schema: mindMapSchema,
  output: 'object',
  system: "Create clear, concise mind maps that help users quickly understand companies. Use simple English and focus on the most important aspects.",
  prompt: `Create a mind map for the company...`
});
```

### Response Structure

#### Successful Response
```javascript
{
  object: {
    // Structured data matching your schema
  },
  finishReason: 'stop' | 'length' | 'content-filter' | 'tool-calls',
  usage: {
    promptTokens: number,
    completionTokens: number,
    totalTokens: number
  },
  requestId: string
}
```

### Error Handling

#### Common Errors
- **Schema Validation**: Model output doesn't match Zod schema
- **Token Limits**: Response exceeds maxTokens
- **Rate Limits**: API rate limiting
- **Model Errors**: Model-specific errors

#### Error Handling Pattern
```javascript
try {
  const { object } = await generateObject({...});
  return NextResponse.json({ result: object });
} catch (error) {
  console.error('AI generation error:', error);
  return NextResponse.json({
    error: `AI generation failed | ${error}`
  }, { status: 500 });
}
```

### Configuration Settings

#### System Prompts Used
1. **Company Summary**:
   - Focus on simple English
   - Short sentences
   - Emoji headings
   - Maximum 6 sections

2. **Mind Map**:
   - Clear, concise information
   - 3 levels of depth
   - Important aspects only
   - Easy to understand

#### Model Configuration
- **Max Duration**: 100 seconds for AI generation routes
- **Temperature**: Default (not explicitly set, uses model default)
- **Output Format**: Always 'object' for structured data

### Best Practices for This Codebase

1. **Always use Zod schemas** for type safety and validation
2. **Set clear system prompts** to guide AI behavior
3. **Handle errors gracefully** with try-catch blocks
4. **Use appropriate models** (Claude Sonnet for balance of speed/quality)
5. **Structure prompts clearly** with context and specific instructions
6. **Validate responses** against expected schema before returning

### Cost Optimization

- **Claude 3.5 Sonnet**: Balanced cost and performance
- **Structured Output**: More reliable than text parsing
- **Clear Prompts**: Reduce need for regeneration
- **Appropriate Max Tokens**: Avoid unnecessary costs

## Tailwind CSS Reference

This application uses Tailwind CSS as its primary styling framework. Here's a comprehensive reference for the Tailwind CSS usage and patterns in this codebase.

### Core Concepts

#### Utility-First Approach
- Style elements using single-purpose utility classes directly in HTML/JSX
- Combine multiple utilities to create complex designs
- No custom CSS files needed for most styling

#### Mobile-First Responsive Design
- Default styles apply to mobile (smallest screens)
- Use responsive prefixes to override at larger screens
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px)

### Key Utility Categories Used in This Codebase

#### Layout & Spacing
```css
/* Flexbox */
.flex                    /* display: flex */
.flex-col               /* flex-direction: column */
.items-center           /* align-items: center */
.justify-center         /* justify-content: center */
.justify-between        /* justify-content: space-between */
.gap-2, .gap-4, .gap-6  /* gap: 0.5rem, 1rem, 1.5rem */

/* Grid */
.grid                   /* display: grid */
.grid-cols-1           /* grid-template-columns: repeat(1, minmax(0, 1fr)) */

/* Spacing */
.p-3, .p-6, .p-8       /* padding: 0.75rem, 1.5rem, 2rem */
.px-2, .py-2           /* padding-left/right, padding-top/bottom */
.m-4, .mb-4, .mt-6     /* margin variations */
```

#### Sizing
```css
.w-full                 /* width: 100% */
.w-16, .w-32, .w-48    /* width: 4rem, 8rem, 12rem */
.h-6, .h-7, .h-48      /* height variations */
.max-w-5xl, .max-w-md  /* max-width constraints */
.min-h-screen          /* min-height: 100vh */
```

#### Typography
```css
.text-4xl, .text-6xl   /* font-size variations */
.text-md, .text-lg     /* text size */
.font-medium, .font-semibold /* font-weight */
.text-black, .text-gray-600  /* color variants */
.text-center           /* text-align: center */
```

#### Colors & Backgrounds
```css
.bg-white              /* background-color: white */
.bg-gray-400           /* background colors */
.bg-secondary-default  /* custom color variables */
.text-brand-default    /* custom brand colors */
```

#### Borders & Effects
```css
.border                /* border: 1px solid */
.rounded-sm, .rounded-xl /* border-radius variations */
.shadow-lg             /* box-shadow */
.ring-2                /* outline ring */
```

### Responsive Design Patterns

#### Basic Responsive Layout
```jsx
<div className="w-full max-w-md md:max-w-2xl md:flex">
  <img className="w-full md:w-48" />
  <div className="p-4 md:p-8">
    {/* Content */}
  </div>
</div>
```

#### Responsive Typography
```jsx
<h1 className="text-4xl md:text-6xl font-medium">
  Company Researcher
</h1>
```

#### Responsive Spacing
```jsx
<div className="p-4 md:p-6 lg:p-8">
  {/* Responsive padding */}
</div>
```

### State Variants Used in This Codebase

#### Hover Effects
```css
.hover:opacity-80      /* opacity on hover */
.hover:underline       /* text decoration on hover */
.hover:text-gray-600   /* color change on hover */
```

#### Focus States
```css
.outline-none          /* remove default outline */
.ring-2.ring-brand-default /* custom focus ring */
```

### Custom Configuration

#### Custom Colors (from tailwind.config.ts)
```javascript
colors: {
  'brand-default': '#007BFF',  // Custom brand color
  'secondary-default': '#F8F9FA',
  'secondary-darkest': '#343A40'
}
```

#### Custom Fonts
- **ABCDiatype**: Primary font family
- **Reckless**: Secondary font family
- Loaded as CSS variables and used throughout

### Animation Classes

#### Fade-up Animation Pattern
```jsx
<div className="opacity-0 animate-fade-up [animation-delay:200ms]">
  {/* Content fades up with staggered delay */}
</div>
```

**Staggered Animation Pattern**:
- `[animation-delay:200ms]`
- `[animation-delay:400ms]`
- `[animation-delay:600ms]`
- `[animation-delay:800ms]`
- `[animation-delay:1000ms]`

### Component Styling Patterns

#### Card Components
```jsx
<div className="bg-white p-6 rounded-lg shadow-lg border">
  {/* Card content */}
</div>
```

#### Button Styling
```jsx
<button className={`
  w-full text-white font-semibold px-2 py-2 rounded-sm
  transition-opacity min-h-[50px]
  ${isLoading
    ? 'bg-gray-400'
    : 'bg-brand-default ring-2 ring-brand-default'
  }
`}>
  {buttonText}
</button>
```

#### Input Styling
```jsx
<input className="
  w-full bg-white p-3 border box-border outline-none
  rounded-sm ring-2 ring-brand-default resize-none
" />
```

#### Grid Layouts
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Responsive grid items */}
</div>
```

### Utility Composition Patterns

#### Center Content
```jsx
<div className="flex items-center justify-center min-h-screen">
  {/* Centered content */}
</div>
```

#### Responsive Container
```jsx
<div className="w-full max-w-5xl mx-auto p-6">
  {/* Responsive container with centered content */}
</div>
```

#### Background Textures
```jsx
<div className="absolute inset-0 -z-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_0px),linear-gradient(to_bottom,#80808012_1px,transparent_0px)] bg-[size:60px_60px]">
  {/* Grid background pattern */}
</div>
```

### Best Practices for This Codebase

1. **Use Responsive Prefixes**: Always consider mobile-first design
2. **Leverage Custom Properties**: Use defined color and spacing variables
3. **Consistent Animation Delays**: Follow the staggered animation pattern
4. **Component Composition**: Build complex components by combining utilities
5. **Maintain Readability**: Use line breaks and consistent spacing in className strings
6. **Use CSS Grid and Flexbox**: For complex layouts, prefer CSS Grid and Flexbox utilities

### Performance Considerations

- **Purge Unused Classes**: Tailwind automatically removes unused classes in production
- **Arbitrary Values**: Use sparingly with `[value]` syntax
- **Custom Components**: Extract repeated patterns into reusable components
- **JIT Mode**: Just-in-time compilation generates classes on-demand

### Common Class Combinations in This Codebase

#### Loading Skeleton
```jsx
<div className="animate-pulse">
  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
</div>
```

#### Error State
```jsx
<div className="mt-4 mb-4 p-3 bg-red-100 border border-red-400 text-red-700">
  {errorMessage}
</div>
```

#### Footer Styling
```jsx
<footer className="fixed bottom-0 left-0 right-0 w-full py-4 bg-secondary-default border-t">
  {/* Footer content */}
</footer>
```