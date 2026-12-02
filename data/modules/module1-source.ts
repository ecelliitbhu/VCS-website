import type { LessonBlock } from "./lesson-types";

export const module1Source: {
  intro: LessonBlock[];
  day1: LessonBlock[];
  day2: LessonBlock[];
  day3: LessonBlock[];
} = {
  "intro": [],
  "day1": [
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "What “Venture Capital” is?"
        }
      ],
      "depth": 0,
      "start": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Definition of Venture Capital: It is a form of private equity financing provided by firm-backed funds or investors to early-stage, high-growth, and high-risk startups with substantial long-term potential. VCs supply capital in exchange for equity (ownership shares) and actively support companies with strategic guidance, recruitment, and networking."
        }
      ],
      "depth": 0
    },
    {
      "type": "paragraph",
      "text": "How it differs from other funding (angels, PE, debt), and the funding stages?"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Comparison with Other Funding Sources"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Angel Investors: High-net-worth individuals who invest their personal wealth into very early-stage startups (often pre-seed or seed). They invest smaller check sizes than VC funds, make decisions individually, and carry higher personal risk."
        },
        {
          "text": "Private Equity (PE): Private equity firms invest in mature, established, and often profitable companies. PE firms frequently buy controlling stakes (majority equity or buyouts), restructure operations, and rely heavily on leverage (debt), whereas VCs take minority stakes in high-growth companies."
        },
        {
          "text": "Venture Debt / Traditional Debt: Debt involves borrowing money that must be repaid with interest according to a fixed schedule, regardless of company performance. Banks require collateral and cash flows, which startups lack. Venture debt is specialized debt offered to VC-backed startups to extend runway without diluting equity heavily."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Funding Stages Breakdown"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Pre-Seed & Seed: Ideation to early Minimum Viable Product (MVP). Capital is used for product development, initial user validation, and market research. Check sizes: $100k–$2M."
        },
        {
          "text": "Series-A: Product-Market Fit (PMF) is established with early revenue traction. Funds are used to optimize business models, scale acquisition channels, and hire core leadership. Check sizes: $2M–$15M."
        },
        {
          "text": "Series B & Growth (Series C+): Scaling phase. Startups expand geographic reach, launch new product lines, or pursue strategic M&A. VCs focus on repeatable economics, unit economics, and market leadership. Check sizes: $15M–$100M+."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "First check (initial investment): The fund’s entry into the company, usually at seed or Series A. It is sized to buy a meaningful stake, often 8–15% at seed. It is a bet on the founders and the market."
        },
        {
          "text": "Second check (follow-on / pro rata): Put into the same company in the next round, to keep ownership from being diluted. It is made once the company has shown real progress, for example revenue, retention, or PMF. The risk is lower than the first check, but the price is higher."
        },
        {
          "text": "Third check and later: Backing the winners again in later rounds. Ownership gains are small, and these checks are usually the largest."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "2. Key Industry Terms LP, GP, GP Sponsorship, Carry, Dilution, Exit"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Key Industry Terminology:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "LP (Limited Partner): Institutional or high-net-worth investors (pension funds, endowments, sovereign wealth funds, family offices) who commit capital to a VC fund. They are passive investors with limited liability."
        },
        {
          "text": "GP (General Partner): The fund managers who source deals, make investment decisions, manage portfolio companies, and sit on boards. They carry legal liability and owe fiduciary duties to LPs."
        },
        {
          "text": "GP Sponsorship: It means that an established institution or investor backs a new fund manager or a program by taking on some of the General Partner (GP) role’s burden, usually providing capital, credibility, infrastructure, or all three."
        },
        {
          "text": "Carried Interest (Carry): The share of fund profits (typically 20%) that GPs receive as performance compensation after returning the principal capital to LPs."
        },
        {
          "text": "Dilution: The reduction in an existing shareholder's ownership percentage caused by the issuance of new shares during subsequent financing rounds or stock option allocations."
        },
        {
          "text": "Exit: The liquidity event where investors and founders convert their equity stakes into cash or publicly tradable stock, primarily via an Initial Public Offering (IPO), Acquisition (M&A), or Secondary Sale."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Power Law"
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "The Power Law in Venture Capital:"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Unlike traditional asset classes where returns follow a normal distribution (bell curve), venture returns follow a skewed Power Law distribution (80/20 rule or extreme Pareto principle)."
        },
        {
          "text": "In a portfolio of 20–30 startups, 50–60% of investments may fail or return less than invested capital, 20–30% may generate modest 1x–3x returns, and 1 or 2 outlier investments (\"fund returners\") will generate 100x+ returns, driving virtually all of the fund's total profit."
        }
      ],
      "depth": 1
    },
    {
      "type": "heading",
      "text": "3. Origins of VC and the LP/GP model, plus a short teaser on VC as a career"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Origins & Evolution: Modern venture capital originated in post-WWII America, marked by the creation of American Research and Development Corporation (ARDC) in 1946 and the establishment of Silicon Valley firms (such as Draper, Gaither & Anderson, and Fairchild Semiconductor investments) in the late 1950s and 1960s. The sector transformed from informal family trust funding into an institutionalized asset class."
        },
        {
          "text": "The LP/GP Structural Dynamics: Funds are established as Limited Partnerships, usually running on a 10-year lifecycle. LPs commit capital called down over time by GPs during a 3-to-5-year investment period, followed by a 5-to-7-year harvest/exit period."
        },
        {
          "text": "Preview of VC as a Career: Introduction to the dynamic nature of working in VC balancing qualitative assessment of founder talent with quantitative financial modelling, industry market research, and strategic portfolio assistance."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "📝 Day 1 Assignment: Mapping the VC Landscape"
    },
    {
      "type": "list",
      "ordered": false,
      "depth": 0,
      "items": [
        {
          "text": "Objective: Learners simulate real-world analyst responsibilities by matching startups to funding sources, tracking ownership across funding rounds, and testing the power-law idea on a sample VC portfolio."
        },
        {
          "text": "Deliverables:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "depth": 0,
      "start": 1,
      "items": [
        {
          "text": "Match four startup scenarios to the right funding source (angel, VC, PE, or venture debt) and funding stage, with a short justification for each."
        },
        {
          "text": "Build an ownership and dilution table across Seed, Series A, and Series B, and compare the seed fund’s returns with and without a follow-on (second check) at Series A."
        },
        {
          "text": "Compute the gross multiple of a 20-company sample portfolio, show how much of the return comes from the single outlier, and calculate GP carry and LP proceeds on a $100M fund."
        },
        {
          "text": "Write a short note (about 300 words) explaining how GP sponsorship works for a first-time fund manager, and how VC moved from informal family money to an institutional asset class (ARDC, 1946)."
        }
      ]
    }
  ],
  "day2": [
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Roles from Analyst to Partner, including operating and platform roles"
        }
      ],
      "depth": 1,
      "start": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Analyst / Senior Analyst: Focuses on deal sourcing, initial screening, market research, industry mapping, and basic financial modelling. Typically, a 2-year entry-level or post-undergrad/post-consulting role."
        },
        {
          "text": "Associate / Senior Associate: Conducts deep due diligence, builds financial and valuation models, drafts investment memos, coordinates legal work, and assists portfolio companies."
        },
        {
          "text": "Principal / Vice President (VP): Sits on investment committees, leads deal execution, negotiates term sheets, originates proprietary deal flow, and serves as board observers."
        },
        {
          "text": "Partner / Managing Director / GP: Writes investment checks, holds ultimate decision-making authority, sits on company boards, raises capital from LPs, and owns fund governance."
        },
        {
          "text": "Platform & Operating Roles: Non-investment professionals dedicated to supporting portfolio founders. Includes Talent/Recruiting Lead, Marketing/PR Leads, Business Development Managers, and CTO-in-Residence."
        }
      ],
      "depth": 0
    },
    {
      "type": "paragraph",
      "text": "2. Deal flow (sourcing &rarr; pipeline &rarr; diligence &rarr; IC &rarr; portfolio &rarr; exit) and how teams collaborate"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Step-by-Step Deal Execution Cycle:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Sourcing: Finding potential investment opportunities through inbound networks, outbound outreach, university incubators, demographic trends, and AI discovery tools."
        },
        {
          "text": "Pipeline Management: Ingesting and prioritizing pitch decks in a CRM (e.g., Airtable, Affinity) to track progress across funnel stages."
        },
        {
          "text": "Due Diligence: Comprehensive evaluation across team capability, market sizing (TAM/SAM/SOM), product defensibility, customer references, legal health, and financial audits."
        },
        {
          "text": "Investment Committee (IC): Presenting an investment memo to the partners. Strategic debate takes place before taking a vote on whether to issue a Term Sheet."
        },
        {
          "text": "Portfolio Management: Active governance post-investment, helping founders with follow-on fundraising, board advice, customer introductions, and strategic pivots."
        },
        {
          "text": "Exit: Executing liquidity through M&A negotiations, secondary markets, or IPO listing processes."
        }
      ],
      "depth": 1,
      "start": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Team Collaboration: How analysts surface deals, associates run research, principals lead negotiations, and partners make final calls while platform teams execute value creation."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "3. What an analyst does at seed vs. Series A vs. growth funds"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Seed Stage Analyst:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Focuses heavily on qualitative analysis, team evaluations, founder background checks, network sourcing, and macro thematic trends."
        },
        {
          "text": "Less emphasis on existing financial metrics since companies have minimal historical data."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Series A Analyst:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Balances qualitative assessments with quantitative traction verification."
        },
        {
          "text": "Evaluates early unit economics, customer churn/retention metrics, cohort performance, and Product-Market Fit signals."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Growth Stage Analyst:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Operates similarly to a Private Equity analyst."
        },
        {
          "text": "Performs rigorous financial analysis: DCF, trading comps, LBO models, revenue growth attribution, cohort analysis, and exit valuation sensitivity tables."
        }
      ],
      "depth": 1
    }
  ],
  "day3": [
    {
      "type": "heading",
      "text": "Basic (Mandatory)"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "How VCs raise funds: fund raising and structure"
        }
      ],
      "depth": 2,
      "start": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Fundraising Process:"
        },
        {
          "text": "Thesis and track record. The GP defines a stage, sector, and edge. The pitch to LPs is the team’s track record, the deal flow it can access, and the fund strategy."
        },
        {
          "text": "Materials. The GP prepares a fundraising deck, a Private Placement Memorandum (PPM), and a draft LPA."
        },
        {
          "text": "Anchor LP. One LP commits early, typically 10–30% of the target. This signals credibility to everyone else."
        },
        {
          "text": "LP types. Family offices, HNIs, corporates, funds-of-funds, endowments, and pension funds. Institutions are slow and prefer proven managers. Family offices and HNIs back emerging managers faster."
        },
        {
          "text": "First close. This happens once enough commitments are in, often 30–50% of target. The fund can then start investing and charging fees."
        },
        {
          "text": "Further closes up to the final close. This usually takes 12–18 months in total, and first-time managers often take longer."
        },
        {
          "text": "Equalisation. LPs who join at a later close pay their share of fees and costs back to the first-close date, so everyone ends up on the same footing."
        },
        {
          "text": "Structure:"
        },
        {
          "text": "The fund is a closed-ended limited partnership. LPs put in money and the GP manages it under a Limited Partnership Agreement (LPA). The LPA sets fees, carry, hurdle, investment period, and the rules on concentration and reinvestment."
        },
        {
          "text": "There are usually two GP-side entities: a management company that earns the management fee, and a GP entity that holds the carry."
        },
        {
          "text": "Support roles: a fund administrator for accounting and capital calls, an auditor, and legal counsel."
        },
        {
          "text": "A Limited Partner Advisory Committee (LPAC) of the biggest LPs handles conflicts of interest and valuation questions."
        },
        {
          "text": "In India, VC funds are registered with SEBI as Category I AIFs (Alternative Investment Funds), in the venture capital fund sub-category."
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "How VCs make money: management fee, carry, fund lifecycle, J-curve idea?"
        }
      ],
      "depth": 2,
      "start": 2
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Management Fees: Typically, 2% per annum of total committed capital during the investment period, tapering down thereafter. Used to cover operational expenses (salaries, legal costs, office space, diligence trips)."
        },
        {
          "text": "Carried Interest (Carry): The performance fee (usually 20%) awarded to GPs on capital gains achieved above returned LP principal."
        },
        {
          "text": "Fund Lifecycle: Standard 10-year closed-end fund commitment:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Years 1–3: Sourcing, initial capital deployment, and follow-on reserves."
        },
        {
          "text": "Years 4–7: Value addition, active board involvement, and initial exits."
        },
        {
          "text": "Years 8–10+: Harvesting assets, liquidity generation, capital redistribution, and fund liquidation."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Drawdown and Capital Calls: LPs don’t wire the whole commitment on day one. They commit an amount, and the GP calls capital in instalments as it needs money for investments and fees. Each call is a written notice, usually with 10 business days to pay."
        }
      ],
      "depth": 0
    },
    {
      "type": "paragraph",
      "text": "Example: An LP commits $10M to a $100M fund (a 10% share)."
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Year 1 call: the fund calls 20% = $20M, so this LP wires $2M."
        },
        {
          "text": "Paid-in capital = $2M. Unfunded commitment = $8M."
        },
        {
          "text": "Over 3–5 years, around 85–100% of commitments get called."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "Key terms:"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Paid-in capital is the money actually called and paid."
        },
        {
          "text": "Unfunded commitment is commitment minus paid-in."
        },
        {
          "text": "Default. An LP who misses a call faces penalties, such as forfeiting part of their existing stake."
        },
        {
          "text": "Recycling. The LPA may allow the GP to reinvest early proceeds instead of distributing them."
        },
        {
          "text": "The J-Curve Phenomenon: In early years, a fund's net cash flow and valuation are negative due to upfront management fees, setup costs, and early startup failures. As portfolio companies mature and achieve exits in later years, cash flow turns positive, forming a \"J\" shape curve."
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Why VCs need 10x outcomes"
        }
      ],
      "depth": 1,
      "start": 1
    },
    {
      "type": "paragraph",
      "text": "A correction to the premise. VCs don’t need 10x from every bet. They need a few bets that return 10x, and ideally 30–100x. This is because most bets return little or nothing."
    },
    {
      "type": "paragraph",
      "text": "Setup: $100M fund. About $80M goes into 20 companies at $4M each, and the rest goes to fees and costs. A net 2–3x for LPs requires about $300M of gross proceeds."
    },
    {
      "type": "paragraph",
      "text": "$244M of gross proceeds, minus 20% carry on the $144M profit ($28.8M), leaves LPs with $215.2M. That is only about 2.15x net, even with 25% of the portfolio at 10x."
    },
    {
      "type": "paragraph",
      "text": "Reality check: Only about 1 in 10–20 companies reaches 10x. So the few that do must be far bigger than 10x. In a portfolio where 9 fail, 6 return 1x, and 2 return 3x, those 17 companies bring in just $48M. The last 3 companies have to return $252M, about $84M each, or 21x."
    },
    {
      "type": "paragraph",
      "text": "Dilution makes it harder. A $1M check buys 10% of a company at a $10M post-money valuation. After later rounds the stake is diluted to about 5%."
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "To make 10x ($10M), the company must exit at about $200M."
        },
        {
          "text": "To make 100x ($100M), it must exit at about $2B."
        }
      ],
      "depth": 0
    },
    {
      "type": "paragraph",
      "text": "Fund-returner rule: A VC wants each investment to have a path to returning the whole fund. For a $100M fund with a 5% stake at exit, that means a $2B company. This is why VCs pass on good businesses that can’t become very large."
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Guided fund returns case with simple numbers, plus quiz"
        }
      ],
      "depth": 1,
      "start": 2
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Practical Portfolio Analysis Task:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Learners analyse a hypothetical $100M VC fund with 20 portfolio companies."
        },
        {
          "text": "Calculate overall fund distributions, observe power-law dynamics (e.g., 1 hit producing $150M while 12 produce $0), and compute net LP vs. GP proceeds."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Fund Profit Distribution & Metrics Calculation:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Capital Returned: $200M total distributions on a $100M fund."
        },
        {
          "text": "Profit: $100M net gain."
        },
        {
          "text": "GP Carry (20%): $20M profit share."
        },
        {
          "text": "LP Distribution (80% profit + 100% principal): $180M total LP return."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Checkpoint Assessment Quiz: Short test covering LP/GP waterfall allocations, basic term sheet definitions, and fee impact."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "Advanced (Optional)"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Waterfall mechanics (hurdle, catch-up) and return metrics (TVPI, DPI, RVPI, IRR, MOIC)"
        }
      ],
      "depth": 0,
      "start": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Waterfall Mechanics:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Hurdle Rate (Preferred Return): The minimum annual return (typically 8% annualized) that LPs must receive before GPs can collect carried interest."
        },
        {
          "text": "GP Catch-up Clause: A provision allowing the GP to receive 100% of distributions after the hurdle is met until the GP reaches their full carried interest allocation ratio (e.g., 20%)."
        }
      ],
      "depth": 1
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Core VC Performance Metrics:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "DPI (Distributed to Paid-In): Cumulative Realized Cash Distributions ÷ Total Paid-In Capital Called. Measures actual realized cash returned to LPs."
        },
        {
          "text": "RVPI (Residual Value to Paid-In): Unrealized Current Portfolio Value ÷ Total Paid-In Capital Called. Measures current paper value of active holdings."
        },
        {
          "text": "TVPI (Total Value to Paid-In / MOIC): (Realized Distributions + Unrealized Portfolio Value) ÷ Total Paid-In Capital Called = DPI + RVPI."
        },
        {
          "text": "IRR (Internal Rate of Return): The annualized effective compounded return rate accounting for the time value of money and net cash flows over time."
        },
        {
          "text": "MOIC (Multiple on Invested Capital) = Total value ÷ Capital invested."
        }
      ],
      "depth": 1
    },
    {
      "type": "paragraph",
      "text": "Invest $1M and get back $5M: MOIC = 5.0x."
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Build a fund model in Excel with a power-law simulation"
        }
      ],
      "depth": 0,
      "start": 2
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Hands-on quantitative workshop building a dynamic financial model simulating fund deployment schedules, follow-on reserve strategies, equity dilution rounds, and Monte Carlo power-law exit distribution outcomes."
        }
      ],
      "depth": 0
    },
    {
      "type": "heading",
      "text": "📝 Module 1 Assignment: Portfolio Performance & Fund Distribution Task"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Objective: Learners simulate real-world analyst responsibilities by analyzing a sample VC fund's performance schedule."
        },
        {
          "text": "Deliverables:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Compute fund performance benchmarks: TVPI, DPI, RVPI, and Net IRR."
        },
        {
          "text": "Map out distribution waterfall mechanics showing the step-by-step profit split between LPs and GPs (including preferred returns/hurdle rates)."
        },
        {
          "text": "Conduct a written portfolio analysis identifying which outlier companies drove the power-law returns and evaluating reserve allocation strategy efficiency."
        }
      ],
      "depth": 1,
      "start": 1
    },
    {
      "type": "heading",
      "text": "📝 Module 1 Assignment: Fund Performance, Economics & Deal Engine Task (Advanced)"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        {
          "text": "Objective: Learners simulate real-world analyst responsibilities by reviewing a $100M first-time seed fund (Fund I) at the end of Year 8. They use the full Module 1 toolkit: fund structure, ownership and dilution, the deal funnel, power-law returns and the distribution waterfall."
        },
        {
          "text": "Deliverables:"
        }
      ],
      "depth": 0
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        {
          "text": "Build the fund structure and fee schedule. Calculate each LP’s share, capital called and unfunded commitment, the total management fees over the 10-year life (2% in Years 1–5, 1% in Years 6–10) and the investable capital left after fees. Explain in about 150 words why a first-time GP needs an anchor LP or GP sponsorship, and the role of the LPAC and equalisation."
        },
        {
          "text": "Track one winning company through its seed, Series A and Series B rounds. Build the ownership and dilution table, and calculate the MOIC on the seed check versus the follow-on checks. Compare the fund’s return with and without follow-ons, and calculate the exit value needed for this company alone to return the whole fund."
        },
        {
          "text": "Analyse the deal funnel from sourcing to close. Calculate the stage-to-stage conversion rates, the hit rate by sourcing channel (inbound, outbound, referral) and the analyst, associate and partner hours per closed deal. Using Series A unit-economics data (LTV, CAC, churn), recommend whether the follow-on is justified."
        },
        {
          "text": "Compute fund performance benchmarks: DPI, RVPI, TVPI, gross MOIC and IRR (both before and after carry)."
        },
        {
          "text": "Build the cumulative net cash-flow chart (J-curve). Identify the trough and the cash-breakeven year, and explain the shape using fees, early failures and exit timing."
        },
        {
          "text": "Map out the distribution waterfall step by step: return of capital, 8% preferred return (hurdle), 100% GP catch-up and the 80/20 split. Run it on both actual distributions and a hypothetical full liquidation. Show the GP carry earned and accrued, the LP net DPI, RVPI and TVPI, and the net IRR."
        },
        {
          "text": "Conduct a written portfolio analysis (about 500 words). Identify which outlier companies drove the power-law returns and whether any single company returned the fund. Evaluate reserve allocation efficiency by comparing follow-on companies with initial-only companies and estimating the opportunity cost of weak follow-ons. Recommend reserve and follow-on rules for Fund II."
        }
      ],
      "depth": 1,
      "start": 1
    }
  ]
};
