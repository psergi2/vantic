import { Path } from '../../types';

export const moneyBasics: Path = {
  id: 'path-money-basics',
  title: 'Money Basics',
  order: 1,
  lessons: [
    // ─────────────────────────────────────────
    // LESSON 1: Credit Scores
    // ─────────────────────────────────────────
    {
      id: 'lesson-credit-scores',
      pathId: 'path-money-basics',
      title: 'Credit Scores',
      order: 1,
      concepts: [
        {
          id: 'p1l1c1',
          title: 'What Is a Credit Score?',
          teachingCard: {
            explanation:
              'A credit score is a three-digit number — typically ranging from 300 to 850 — that summarizes how reliably you repay borrowed money. Lenders, landlords, and even some employers use it to gauge financial responsibility. The most widely used model is the FICO score, relied on by roughly 90% of top lenders.',
            example:
              'When you apply for a car loan, the dealer pulls your FICO score. A score of 750 might get you a 5% interest rate, while a score of 620 could mean 12% — costing thousands more over the loan term.',
          },
          questions: [
            {
              id: 'p1l1c1q1',
              conceptId: 'p1l1c1',
              prompt: 'What is the range of a standard FICO credit score?',
              format: 'multiple_choice',
              options: ['0–100', '300–700', '300–850', '500–900'],
              correctAnswer: '300–850',
              explanationCorrect:
                'FICO scores run from 300 to 850. A score above 670 is considered good, above 740 is very good, and above 800 is exceptional. Knowing the range helps you understand where you stand.',
              explanationIncorrect:
                'The correct range is 300 to 850. Scores below 580 are considered poor and make borrowing expensive. Aim for at least 670 to qualify for standard rates.',
              difficulty: 1,
            },
            {
              id: 'p1l1c1q2',
              conceptId: 'p1l1c1',
              prompt:
                'A credit score is used by lenders to assess your ___.',
              format: 'fill_blank',
              correctAnswer: 'creditworthiness',
              explanationCorrect:
                'Creditworthiness is your perceived ability and willingness to repay debt. Lenders translate your score into an interest rate — higher scores earn lower rates, saving you real money.',
              explanationIncorrect:
                'The word is creditworthiness — how trustworthy you appear as a borrower. Your score condenses years of payment behavior into a single number lenders can act on quickly.',
              difficulty: 2,
            },
            {
              id: 'p1l1c1q3',
              conceptId: 'p1l1c1',
              prompt:
                'Of the following scores, which would most likely qualify for the lowest mortgage interest rate?',
              format: 'multiple_choice',
              options: ['620', '670', '720', '800'],
              correctAnswer: '800',
              explanationCorrect:
                'A score of 800 falls in the "exceptional" tier, which earns the very best rates lenders offer. Each tier below means a higher rate and more interest paid over the life of a loan.',
              explanationIncorrect:
                'The higher the score, the lower the rate. 800 sits in the exceptional tier (760+), which typically unlocks the best mortgage offers. Even a 0.5% rate difference on a 30-year mortgage costs or saves tens of thousands of dollars.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l1c2',
          title: 'The Five FICO Factors',
          teachingCard: {
            explanation:
              'FICO calculates your score using five factors: payment history (35%), credit utilization (30%), length of credit history (15%), credit mix (10%), and new credit inquiries (10%). Payment history and utilization together make up nearly two-thirds of your score, so they deserve the most attention.',
            example:
              'If you have a perfect payment record but consistently use 80% of your credit limit, your score can still sit below 700 because utilization alone signals financial stress to lenders.',
          },
          questions: [
            {
              id: 'p1l1c2q1',
              conceptId: 'p1l1c2',
              prompt: 'Which factor carries the LARGEST weight in your FICO score?',
              format: 'multiple_choice',
              options: [
                'Credit utilization',
                'Payment history',
                'Length of credit history',
                'Credit mix',
              ],
              correctAnswer: 'Payment history',
              explanationCorrect:
                'Payment history accounts for 35% of your FICO score. Lenders care most about whether you pay on time — even one 30-day late payment can meaningfully drop your score and stay on your report for seven years.',
              explanationIncorrect:
                'Payment history is the #1 factor at 35%. Credit utilization is second at 30%. Paying on time, every time, is the single highest-impact habit for building and protecting your credit score.',
              difficulty: 1,
            },
            {
              id: 'p1l1c2q2',
              conceptId: 'p1l1c2',
              prompt:
                'You have a $4,000 credit limit and carry a $1,200 balance. Your credit utilization rate is ___.',
              format: 'fill_blank',
              correctAnswer: '30%',
              explanationCorrect:
                '$1,200 ÷ $4,000 = 30%. Experts recommend staying below 30%, and ideally below 10%, for the strongest score impact. High utilization signals to lenders that you may be stretched thin.',
              explanationIncorrect:
                'Credit utilization = balance ÷ limit. $1,200 ÷ $4,000 = 30%. This is the boundary most advisors cite — staying under it keeps utilization from hurting your score.',
              difficulty: 2,
            },
            {
              id: 'p1l1c2q3',
              conceptId: 'p1l1c2',
              prompt:
                'Closing an old credit card you no longer use will most likely ___ your credit score.',
              format: 'fill_blank',
              correctAnswer: 'lower',
              explanationCorrect:
                'Closing a card removes its credit limit from your total available credit, which raises your utilization ratio. It can also shorten your average account age. Both effects push your score down.',
              explanationIncorrect:
                'Closing a card lowers your score in two ways: it reduces total available credit (raising utilization) and can shorten your average account age. Unless there is an annual fee you cannot justify, keeping old cards open at a zero balance is usually better.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l1c3',
          title: 'Building and Protecting Your Score',
          teachingCard: {
            explanation:
              'The fastest ways to build credit are to pay every bill on time, keep balances low relative to your limits, and avoid opening many new accounts at once. Hard inquiries — triggered when a lender checks your credit for an application — can temporarily drop your score by a few points and stay on your report for two years.',
            example:
              'Shopping for a mortgage? Multiple mortgage lenders can all pull your credit within a 45-day window and FICO treats it as a single inquiry, protecting rate-shoppers from score penalties.',
          },
          questions: [
            {
              id: 'p1l1c3q1',
              conceptId: 'p1l1c3',
              prompt: 'How long does a late payment typically remain on your credit report?',
              format: 'multiple_choice',
              options: ['2 years', '5 years', '7 years', '10 years'],
              correctAnswer: '7 years',
              explanationCorrect:
                'Late payments stay on your credit report for seven years from the date of the missed payment. Their impact diminishes over time, but they remain visible to lenders for that full period — a powerful reminder to pay on time.',
              explanationIncorrect:
                'Late payments linger for seven years. This is why consistent on-time payments matter so much — a single missed payment follows you for nearly a decade, even after you correct your habits.',
              difficulty: 1,
            },
            {
              id: 'p1l1c3q2',
              conceptId: 'p1l1c3',
              prompt:
                'Checking your own credit score is an example of a ___ inquiry and does not affect your score.',
              format: 'fill_blank',
              correctAnswer: 'soft',
              explanationCorrect:
                'Soft inquiries — including checking your own credit, employer background checks, and pre-approval screenings — have zero impact on your score. Only hard inquiries from formal credit applications can temporarily lower it.',
              explanationIncorrect:
                'The answer is "soft." A soft inquiry occurs when you or a third party checks your credit without you actively applying for new credit. It leaves no mark on your score, so check it as often as you like.',
              difficulty: 2,
            },
            {
              id: 'p1l1c3q3',
              conceptId: 'p1l1c3',
              prompt:
                'Which of the following actions is MOST likely to improve a low credit score over the next 12 months?',
              format: 'multiple_choice',
              options: [
                'Opening five new credit cards to increase total available credit',
                'Closing all accounts and starting fresh',
                'Paying every bill on time and reducing balances to below 10% utilization',
                'Disputing accurate negative items on your report',
              ],
              correctAnswer:
                'Paying every bill on time and reducing balances to below 10% utilization',
              explanationCorrect:
                'On-time payments (35%) and low utilization (30%) together control 65% of your score. Improving both consistently over 12 months produces the most reliable score gains. Opening many new cards at once adds hard inquiries and lowers average account age.',
              explanationIncorrect:
                'The most impactful moves are paying on time and keeping utilization under 10%. Opening multiple new cards hurts more than it helps in the short term. Disputing accurate information will not succeed — only inaccurate items can be removed.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l1c4',
          title: 'Credit Reports vs. Credit Scores',
          teachingCard: {
            explanation:
              'Your credit report is the full record of your borrowing history — every account, balance, payment, and inquiry. Your credit score is a numerical summary calculated from that report. You can get one free report from each of the three major bureaus (Equifax, Experian, TransUnion) every year at AnnualCreditReport.com.',
            example:
              'A reporting error — like a collection account that was paid but never marked as resolved — can drag your score down unfairly. Reviewing your free report yearly helps you catch and dispute these mistakes.',
          },
          questions: [
            {
              id: 'p1l1c4q1',
              conceptId: 'p1l1c4',
              prompt:
                'How many free credit reports are you legally entitled to per year from each major bureau?',
              format: 'multiple_choice',
              options: ['One', 'Two', 'Three', 'Unlimited'],
              correctAnswer: 'One',
              explanationCorrect:
                'Under the Fair Credit Reporting Act, you are entitled to one free report per year from each of the three major credit bureaus — Equifax, Experian, and TransUnion — at AnnualCreditReport.com. That is three reports total per year.',
              explanationIncorrect:
                'You get one free report per year from each bureau, for three total annually. Staggering them every four months lets you monitor your credit year-round without paying for monitoring services.',
              difficulty: 1,
            },
            {
              id: 'p1l1c4q2',
              conceptId: 'p1l1c4',
              prompt:
                'Your credit score is calculated directly from the information in your credit ___.',
              format: 'fill_blank',
              correctAnswer: 'report',
              explanationCorrect:
                'The credit report is the raw data; the credit score is derived from it. Errors on your report feed directly into your score, which is why reviewing your report for inaccuracies matters just as much as building good habits.',
              explanationIncorrect:
                'The answer is "report." Your score is a numerical snapshot computed from your report data. Fix errors on the report and your score updates accordingly.',
              difficulty: 1,
            },
            {
              id: 'p1l1c4q3',
              conceptId: 'p1l1c4',
              prompt:
                'You notice a collection account on your credit report that you never opened. The most appropriate first step is to:',
              format: 'multiple_choice',
              options: [
                'Pay the collection immediately to remove it',
                'Ignore it — old items fall off automatically',
                'File a dispute with the credit bureau reporting the error',
                'Close all your other accounts to limit further damage',
              ],
              correctAnswer: 'File a dispute with the credit bureau reporting the error',
              explanationCorrect:
                'Under the Fair Credit Reporting Act, you have the right to dispute inaccurate items. The bureau must investigate within 30 days and remove the item if it cannot be verified. This is the correct, legal path for fraudulent or erroneous accounts.',
              explanationIncorrect:
                'Filing a dispute with the bureau is the right move. Paying a collection you did not open does not remove it and may re-age the debt. Ignoring it lets the damage persist for seven years. Only a formal dispute triggers the bureau\'s legal obligation to investigate.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 2: High-Yield Savings Accounts
    // ─────────────────────────────────────────
    {
      id: 'lesson-hysas',
      pathId: 'path-money-basics',
      title: 'High-Yield Savings Accounts',
      order: 2,
      concepts: [
        {
          id: 'p1l2c1',
          title: 'What Makes a HYSA Different',
          teachingCard: {
            explanation:
              'A high-yield savings account (HYSA) works like a regular savings account but pays significantly more interest. Traditional brick-and-mortar banks often offer rates near 0.01% APY, while online HYSAs at the same FDIC-insured level have offered 4–5% APY when the Federal Reserve holds rates high. The difference on $10,000 is hundreds of dollars per year.',
            example:
              'If you keep $15,000 in an emergency fund at a big bank earning 0.01%, you earn about $1.50 per year. Move it to a HYSA at 4.5% and you earn $675 per year — money that previously went nowhere.',
          },
          questions: [
            {
              id: 'p1l2c1q1',
              conceptId: 'p1l2c1',
              prompt: 'What does APY stand for?',
              format: 'multiple_choice',
              options: [
                'Annual Percentage Yield',
                'Average Payment Yearly',
                'Annual Principal Yield',
                'Accrued Percentage Yearly',
              ],
              correctAnswer: 'Annual Percentage Yield',
              explanationCorrect:
                'APY stands for Annual Percentage Yield. Unlike the stated interest rate, APY includes the effect of compounding, giving you the true annual return on your savings. Always compare APYs when choosing accounts.',
              explanationIncorrect:
                'APY means Annual Percentage Yield. It factors in compounding so you see the real return. A higher APY means more money earned — always compare this number, not the raw interest rate.',
              difficulty: 1,
            },
            {
              id: 'p1l2c1q2',
              conceptId: 'p1l2c1',
              prompt:
                'Online banks typically offer higher HYSA rates than traditional banks because they have lower ___.',
              format: 'fill_blank',
              correctAnswer: 'overhead',
              explanationCorrect:
                'No physical branches, smaller staff, and lower operating costs mean online banks spend less to serve each customer. They pass those savings to depositors through higher interest rates.',
              explanationIncorrect:
                'The answer is overhead. Without branch real estate and large in-person staffs, online banks run on lower costs and can afford to offer depositors better rates as a competitive advantage.',
              difficulty: 2,
            },
            {
              id: 'p1l2c1q3',
              conceptId: 'p1l2c1',
              prompt:
                'In a high-interest-rate environment like 2023–2024, HYSA rates for top online banks were closest to:',
              format: 'multiple_choice',
              options: ['0.01%', '0.50%', '4–5%', '8–10%'],
              correctAnswer: '4–5%',
              explanationCorrect:
                'During the Federal Reserve\'s rate-hiking cycle, top online HYSAs reached 4.5–5.3% APY — far above the national average at traditional banks. HYSA rates generally track the federal funds rate, rising and falling with Fed decisions.',
              explanationIncorrect:
                'The best online HYSAs offered 4–5% APY during 2023–2024. This was dramatically above traditional banks and made HYSAs one of the most obvious easy wins in personal finance during that period.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l2c2',
          title: 'FDIC Insurance and Safety',
          teachingCard: {
            explanation:
              'FDIC insurance protects depositors at member banks up to $250,000 per depositor, per institution, per account ownership category. This means your HYSA balance is protected even if the bank fails — your money does not depend on the bank\'s health or investments. Always verify your HYSA is at an FDIC-insured institution before depositing.',
            example:
              'If an FDIC-insured online bank were to collapse, the federal government would reimburse every depositor up to $250,000. Silicon Valley Bank depositors over that limit faced uncertainty; those under it were fully protected.',
          },
          questions: [
            {
              id: 'p1l2c2q1',
              conceptId: 'p1l2c2',
              prompt:
                'FDIC insurance covers deposits up to ___ per depositor, per FDIC-insured institution.',
              format: 'fill_blank',
              correctAnswer: '$250,000',
              explanationCorrect:
                '$250,000 is the standard FDIC coverage limit. For balances above this at a single institution, the excess is uninsured. Spreading large sums across multiple banks or account categories can extend coverage.',
              explanationIncorrect:
                'The FDIC protects up to $250,000 per depositor per bank. Amounts above that are at risk if the bank fails. Joint accounts have higher combined limits because each owner is covered separately.',
              difficulty: 1,
            },
            {
              id: 'p1l2c2q2',
              conceptId: 'p1l2c2',
              prompt:
                'A money market fund and a money market account at an FDIC-insured bank are different because only the ___ carries federal deposit insurance.',
              format: 'fill_blank',
              correctAnswer: 'money market account',
              explanationCorrect:
                'A money market account at a bank is FDIC insured. A money market fund is an investment product — it holds short-term securities and is NOT FDIC insured, though it is considered very low risk. Knowing the difference protects your emergency savings.',
              explanationIncorrect:
                'Money market accounts at FDIC banks are insured; money market funds are not. Funds invest in securities and carry a small risk of "breaking the buck." For funds you cannot afford to lose, stick to FDIC-insured products.',
              difficulty: 3,
            },
            {
              id: 'p1l2c2q3',
              conceptId: 'p1l2c2',
              prompt:
                'Which statement about FDIC insurance is TRUE?',
              format: 'multiple_choice',
              options: [
                'It covers investment losses in mutual funds held at a bank',
                'It protects deposits if the bank fails, up to $250,000',
                'It requires a minimum deposit of $10,000 to activate',
                'It covers only CDs, not savings accounts',
              ],
              correctAnswer: 'It protects deposits if the bank fails, up to $250,000',
              explanationCorrect:
                'FDIC insurance covers checking accounts, savings accounts, money market accounts, and CDs at insured banks — up to $250,000 per depositor per institution. It does not cover investment losses; your balance is only guaranteed against bank failure, not market risk.',
              explanationIncorrect:
                'FDIC insurance protects your deposit if the bank fails, up to $250,000. It covers most deposit account types at member banks. It does not protect against market losses, and there is no minimum deposit required to be covered.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l2c3',
          title: 'When and How to Use a HYSA',
          teachingCard: {
            explanation:
              'A HYSA is ideal for money you need to keep safe and accessible but do not need immediately — emergency funds, short-term savings goals, and cash waiting to be deployed. It is not suited for long-term wealth building because, even at 5%, inflation will erode purchasing power over decades. Think of it as a parking lot for cash, not a destination.',
            example:
              'Saving $8,000 for a home down payment over 18 months? A HYSA earning 4.5% adds about $270 in interest during that period — essentially a free month of savings contributions — while keeping the money liquid and safe.',
          },
          questions: [
            {
              id: 'p1l2c3q1',
              conceptId: 'p1l2c3',
              prompt:
                'A HYSA is BEST suited for which type of money?',
              format: 'multiple_choice',
              options: [
                'Retirement savings you will not touch for 30 years',
                'An emergency fund and short-term savings goals',
                'Money you want to grow faster than the stock market',
                'Funds used for daily spending',
              ],
              correctAnswer: 'An emergency fund and short-term savings goals',
              explanationCorrect:
                'HYSAs shine for cash you need to stay safe and accessible — emergency funds, down payment savings, vacation funds. For long-term wealth building, index funds in tax-advantaged accounts will produce far better returns over decades.',
              explanationIncorrect:
                'HYSAs are best for short-term, accessible savings. They are liquid and FDIC-insured, which makes them perfect for emergency funds and savings goals within 1–3 years. Retirement savings benefit far more from decades of stock market compounding.',
              difficulty: 2,
            },
            {
              id: 'p1l2c3q2',
              conceptId: 'p1l2c3',
              prompt:
                'HYSA interest rates are closely tied to the Federal Reserve\'s ___ rate.',
              format: 'fill_blank',
              correctAnswer: 'federal funds',
              explanationCorrect:
                'When the Fed raises the federal funds rate, banks can earn more lending to each other overnight, and that higher rate flows through to consumers as better HYSA yields. When the Fed cuts rates, HYSA rates fall too.',
              explanationIncorrect:
                'HYSA rates track the federal funds rate set by the Federal Reserve. Rising rates mean better savings yields; falling rates mean lower yields. This is why HYSA rates surged in 2022–2024 and why they eventually fall as monetary policy eases.',
              difficulty: 3,
            },
            {
              id: 'p1l2c3q3',
              conceptId: 'p1l2c3',
              prompt:
                'You have $20,000 sitting in a checking account earning 0%. Moving it to a HYSA at 4.5% APY would earn approximately how much interest in one year?',
              format: 'multiple_choice',
              options: ['$45', '$90', '$450', '$900'],
              correctAnswer: '$900',
              explanationCorrect:
                '$20,000 × 4.5% = $900 in interest per year. This is money you earn simply by moving cash to a different account — no additional risk, same FDIC insurance. Moving idle cash to a HYSA is one of the easiest financial wins available.',
              explanationIncorrect:
                '$20,000 × 0.045 = $900 annually. Every year the money stays in a 0% checking account instead of a HYSA, you lose $900 in potential interest. Moving cash that is just sitting there is one of the simplest financial improvements anyone can make.',
              difficulty: 2,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 3: Gross vs. Net Pay
    // ─────────────────────────────────────────
    {
      id: 'lesson-gross-net-pay',
      pathId: 'path-money-basics',
      title: 'Gross vs. Net Pay',
      order: 3,
      concepts: [
        {
          id: 'p1l3c1',
          title: 'Gross Pay vs. Net Pay',
          teachingCard: {
            explanation:
              'Gross pay is your total compensation before any deductions — the number on your offer letter. Net pay, often called "take-home pay," is what actually hits your bank account after federal taxes, state taxes, Social Security, Medicare, and any benefit deductions are removed. The gap between the two is often 25–35% or more.',
            example:
              'A $75,000 salary sounds strong, but after federal tax, state tax, FICA, and health insurance premiums, take-home pay in a typical state might be closer to $52,000 — about $4,333 per month. Budgeting from $75,000 instead of $52,000 is a fast path to overspending.',
          },
          questions: [
            {
              id: 'p1l3c1q1',
              conceptId: 'p1l3c1',
              prompt:
                'Your offer letter says $85,000 per year. This number represents your ___ pay.',
              format: 'fill_blank',
              correctAnswer: 'gross',
              explanationCorrect:
                'Salary figures are always gross — the total before deductions. Your actual take-home (net pay) will be significantly lower after taxes, FICA, and benefit deductions are applied.',
              explanationIncorrect:
                'Offer letter numbers are gross pay. The word "gross" in this context means "before deductions." You should always budget based on your net pay, not your gross salary.',
              difficulty: 1,
            },
            {
              id: 'p1l3c1q2',
              conceptId: 'p1l3c1',
              prompt:
                'You earn $6,000 per month gross. After 28% in combined taxes and $350 in benefit deductions, your monthly net pay is:',
              format: 'multiple_choice',
              options: ['$3,970', '$4,330', '$4,570', '$5,300'],
              correctAnswer: '$3,970',
              explanationCorrect:
                '$6,000 × 28% = $1,680 in taxes. $6,000 − $1,680 − $350 = $3,970. This is why budgeting from your salary number instead of your actual paycheck leads to immediate cash-flow problems.',
              explanationIncorrect:
                '$6,000 minus $1,680 in taxes minus $350 in benefits equals $3,970. The $2,030 difference per month between gross and net is where most budgeting mistakes begin. Always use take-home pay as your starting point.',
              difficulty: 2,
            },
            {
              id: 'p1l3c1q3',
              conceptId: 'p1l3c1',
              prompt:
                'Which of the following is an example of a pre-tax deduction that reduces your taxable income?',
              format: 'multiple_choice',
              options: [
                'Roth 401(k) contribution',
                'Traditional 401(k) contribution',
                'After-tax life insurance premium',
                'Charitable payroll deduction',
              ],
              correctAnswer: 'Traditional 401(k) contribution',
              explanationCorrect:
                'Traditional 401(k) contributions are deducted before taxes are calculated, lowering your taxable income for the year. If you earn $80,000 and contribute $10,000, you only pay income tax on $70,000. Roth 401(k) contributions come from after-tax dollars and provide no immediate tax break.',
              explanationIncorrect:
                'Traditional 401(k) contributions reduce your taxable income right now. Roth 401(k) uses money you have already paid taxes on — no immediate deduction, but tax-free growth and withdrawals in retirement. The choice depends on whether you expect to be in a higher or lower bracket in retirement.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l3c2',
          title: 'FICA: Social Security and Medicare',
          teachingCard: {
            explanation:
              'FICA (Federal Insurance Contributions Act) taxes fund Social Security and Medicare. Employees pay 6.2% for Social Security (on wages up to the annual wage base) and 1.45% for Medicare — a combined 7.65% off every paycheck. Your employer pays a matching 7.65% on top of that, making the total cost of your labor 15.3% before income taxes.',
            example:
              'On a $5,000 gross monthly paycheck, FICA takes $382.50 (7.65%). Your employer also sends $382.50 to the government on your behalf, meaning each $5,000 paycheck actually costs the company $5,382.50 in total labor cost.',
          },
          questions: [
            {
              id: 'p1l3c2q1',
              conceptId: 'p1l3c2',
              prompt: 'FICA taxes fund Social Security and ___.',
              format: 'fill_blank',
              correctAnswer: 'Medicare',
              explanationCorrect:
                'FICA funds two programs: Social Security (retirement and disability benefits) and Medicare (healthcare for people 65+). Both are mandatory payroll deductions that appear on every paycheck.',
              explanationIncorrect:
                'FICA covers Social Security and Medicare. You pay into both throughout your working life and can draw benefits in retirement — Social Security as income, Medicare as health coverage.',
              difficulty: 1,
            },
            {
              id: 'p1l3c2q2',
              conceptId: 'p1l3c2',
              prompt:
                'The employee Social Security tax rate is 6.2% and the Medicare tax rate is 1.45%. Combined, FICA takes ___ of every paycheck.',
              format: 'fill_blank',
              correctAnswer: '7.65%',
              explanationCorrect:
                '6.2% + 1.45% = 7.65%. On a $4,000 paycheck, that is $306 in FICA taxes before a single dollar of income tax is applied. Your employer pays an additional 7.65% separately.',
              explanationIncorrect:
                '6.2% plus 1.45% equals 7.65%. This comes out of every paycheck automatically. On $50,000 in annual wages, you pay $3,825 in FICA alone — and your employer matches that exact amount.',
              difficulty: 2,
            },
            {
              id: 'p1l3c2q3',
              conceptId: 'p1l3c2',
              prompt:
                'Self-employed individuals pay ___ the FICA rate that employees pay, because they must cover both the employee and employer portions.',
              format: 'multiple_choice',
              options: ['The same', 'Half', 'Double', 'Triple'],
              correctAnswer: 'Double',
              explanationCorrect:
                'Self-employed workers pay self-employment tax of 15.3% — both the employee\'s 7.65% and the employer\'s matching 7.65%. They can deduct half of self-employment tax on their income tax return to partially offset this higher burden.',
              explanationIncorrect:
                'The self-employed pay the full 15.3% because no employer covers the other half. This is a significant cost to factor in when considering freelancing or starting a business, in addition to the loss of employer-sponsored benefits.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l3c3',
          title: 'W-4 and Tax Withholding',
          teachingCard: {
            explanation:
              'The W-4 form tells your employer how much federal income tax to withhold from each paycheck. If you claim too little withholding, you get a higher take-home pay but might owe taxes at filing. If you claim too much withholding, you get a refund but gave the government an interest-free loan all year. Updating your W-4 after major life events (marriage, a child, a second job) keeps withholding accurate.',
            example:
              'Getting married can push a couple into a higher tax bracket when both incomes are combined. Updating your W-4 to reflect your new filing status prevents a surprise tax bill in April.',
          },
          questions: [
            {
              id: 'p1l3c3q1',
              conceptId: 'p1l3c3',
              prompt: 'A W-4 form instructs your employer how much ___ to withhold from your paycheck.',
              format: 'fill_blank',
              correctAnswer: 'federal income tax',
              explanationCorrect:
                'The W-4 controls federal income tax withholding only — not FICA, which is fixed at 7.65% regardless. Getting your W-4 right means no big surprise bill or unnecessarily large refund at tax time.',
              explanationIncorrect:
                'The W-4 covers federal income tax withholding. FICA taxes are mandatory and fixed — only income tax withholding can be adjusted. Update your W-4 whenever your life situation changes to stay accurate.',
              difficulty: 1,
            },
            {
              id: 'p1l3c3q2',
              conceptId: 'p1l3c3',
              prompt:
                'Getting a large tax refund every year means you have been ___ throughout the year.',
              format: 'fill_blank',
              correctAnswer: 'overwithholding',
              explanationCorrect:
                'A large refund means the IRS held your money interest-free all year. Overwithholding is not a windfall — it is a delayed return of your own money. Adjusting your W-4 to reduce withholding puts that money in your pocket each paycheck instead.',
              explanationIncorrect:
                'Overwithholding produces a big refund but is not financially optimal. You are essentially giving the government a zero-interest loan each paycheck. A better approach is to withhold the right amount and keep that cash working for you throughout the year.',
              difficulty: 2,
            },
            {
              id: 'p1l3c3q3',
              conceptId: 'p1l3c3',
              prompt:
                'Which life event should prompt you to update your W-4 with your employer?',
              format: 'multiple_choice',
              options: [
                'Getting a gym membership',
                'Switching your savings account',
                'Getting married or having a child',
                'Increasing your 401(k) contribution',
              ],
              correctAnswer: 'Getting married or having a child',
              explanationCorrect:
                'Marriage can change your tax bracket and filing status. Having a child creates new tax credits. Both events shift how much tax you owe annually, so updating your W-4 keeps withholding accurate and prevents underpayment penalties or unnecessarily large refunds.',
              explanationIncorrect:
                'Major personal changes — marriage, divorce, new dependents, a second job — alter your tax liability. Updating your W-4 after these events aligns your withholding with your actual tax obligation, avoiding surprises at filing.',
              difficulty: 2,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 4: Budgeting Basics
    // ─────────────────────────────────────────
    {
      id: 'lesson-budgeting',
      pathId: 'path-money-basics',
      title: 'Budgeting Basics',
      order: 4,
      concepts: [
        {
          id: 'p1l4c1',
          title: 'The 50/30/20 Rule',
          teachingCard: {
            explanation:
              'The 50/30/20 rule is a simple framework for allocating your after-tax income: 50% to needs (rent, groceries, utilities, minimum debt payments), 30% to wants (dining out, entertainment, subscriptions), and 20% to savings and debt payoff. It is a starting point, not a rigid law — high cost-of-living areas may require adjusting needs to 60%+.',
            example:
              'On $4,000 monthly take-home, 50/30/20 suggests $2,000 for needs, $1,200 for wants, and $800 for savings. If rent alone is $1,800, the ratios need to flex — but the framework still helps you identify where trade-offs must happen.',
          },
          questions: [
            {
              id: 'p1l4c1q1',
              conceptId: 'p1l4c1',
              prompt:
                'In the 50/30/20 rule, which category receives 20% of your after-tax income?',
              format: 'multiple_choice',
              options: ['Needs', 'Wants', 'Savings and debt payoff', 'Housing only'],
              correctAnswer: 'Savings and debt payoff',
              explanationCorrect:
                'The 20% bucket covers savings, investments, and extra debt payments beyond the minimums. This is the wealth-building portion of your budget. Automating this 20% — moving it the moment your paycheck arrives — makes the habit stick.',
              explanationIncorrect:
                'The 50/30/20 split is: 50% needs, 30% wants, 20% savings and debt payoff. The 20% is where your financial future is built — emergency funds, retirement contributions, and extra debt payments all live here.',
              difficulty: 1,
            },
            {
              id: 'p1l4c1q2',
              conceptId: 'p1l4c1',
              prompt:
                'A minimum credit card payment is classified as a ___ in the 50/30/20 framework.',
              format: 'fill_blank',
              correctAnswer: 'need',
              explanationCorrect:
                'Minimum debt payments are needs because skipping them causes immediate, serious harm — late fees, credit score damage, and potential default. Payments above the minimum are discretionary and fall under savings or debt payoff.',
              explanationIncorrect:
                'Minimum debt payments are a need. Failing to make them triggers penalties and credit damage you cannot easily undo. Extra payments above the minimum are in the 20% category.',
              difficulty: 2,
            },
            {
              id: 'p1l4c1q3',
              conceptId: 'p1l4c1',
              prompt:
                'Your monthly take-home is $3,500. Under 50/30/20, how much should go toward savings and debt payoff?',
              format: 'multiple_choice',
              options: ['$525', '$700', '$1,050', '$1,750'],
              correctAnswer: '$700',
              explanationCorrect:
                '$3,500 × 20% = $700. This is the minimum target for savings and extra debt payments combined. If you can push this higher — even to 25% — you accelerate your timeline to financial goals significantly.',
              explanationIncorrect:
                '20% of $3,500 is $700. This is the wealth-building slice. Needs get $1,750 (50%) and wants get $1,050 (30%). If those numbers feel tight, the framework reveals where your spending needs to shift.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l4c2',
          title: 'Zero-Based Budgeting',
          teachingCard: {
            explanation:
              'Zero-based budgeting means assigning every dollar of income a specific job until income minus all allocations equals zero. Every category — rent, groceries, savings, investments, fun money — receives a deliberate assignment. You are not spending every dollar; you are intentionally directing every dollar, including to savings.',
            example:
              'With $4,200 monthly income, you assign $1,400 to rent, $400 to food, $300 to utilities, $800 to savings, $500 to debt payoff, and $800 to everything else. Total: $4,200. Nothing is unaccounted for.',
          },
          questions: [
            {
              id: 'p1l4c2q1',
              conceptId: 'p1l4c2',
              prompt:
                'In zero-based budgeting, "income minus all allocations equals zero" means you have spent all your money.',
              format: 'multiple_choice',
              options: [
                'True — you must spend every dollar',
                'False — savings and investments count as allocations, so you can still build wealth',
                'True — zero-based budgeting requires spending all income',
                'False — zero-based budgeting ignores savings',
              ],
              correctAnswer:
                'False — savings and investments count as allocations, so you can still build wealth',
              explanationCorrect:
                'Zero-based budgeting gives every dollar a job — but savings is a job too. Allocating $500 to your Roth IRA means that $500 is accounted for and purposefully directed, not "spent." The goal is intentionality, not frugality.',
              explanationIncorrect:
                'Zero-based budgeting does not mean spending everything. Saving $800 is an allocation — those dollars have a purpose. The "zero" refers to zero unplanned dollars, not zero savings.',
              difficulty: 2,
            },
            {
              id: 'p1l4c2q2',
              conceptId: 'p1l4c2',
              prompt:
                'Zero-based budgeting requires you to assign every dollar a ___ before the month begins.',
              format: 'fill_blank',
              correctAnswer: 'job',
              explanationCorrect:
                'The phrase "every dollar has a job" is the foundation of zero-based budgeting. Planning where each dollar goes before you spend prevents money from disappearing into untracked purchases.',
              explanationIncorrect:
                'Every dollar gets a job. The job might be rent, groceries, an emergency fund, or fun money — but it is assigned deliberately rather than spent by default. This intentionality is what makes zero-based budgeting effective.',
              difficulty: 1,
            },
            {
              id: 'p1l4c2q3',
              conceptId: 'p1l4c2',
              prompt:
                'Which budgeting app is most closely associated with zero-based budgeting?',
              format: 'multiple_choice',
              options: ['Mint', 'YNAB (You Need a Budget)', 'Personal Capital', 'Acorns'],
              correctAnswer: 'YNAB (You Need a Budget)',
              explanationCorrect:
                'YNAB is built entirely around the zero-based budgeting philosophy — give every dollar a job, embrace your true expenses, roll with the punches, and age your money. It is widely credited with helping users change their financial behavior, not just track it.',
              explanationIncorrect:
                'YNAB (You Need a Budget) is the gold standard for zero-based budgeting software. Mint focuses on passive tracking. Personal Capital focuses on net worth and investment monitoring. YNAB actively involves you in assigning every dollar.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l4c3',
          title: 'Lifestyle Creep and Pay Yourself First',
          teachingCard: {
            explanation:
              'Lifestyle creep happens when spending rises automatically with income, preventing wealth from building. "Pay yourself first" is the antidote: automatically transfer savings and investments on payday before spending anything. Whatever remains is yours to spend freely — no tracking required. This system works because it removes willpower from the equation.',
            example:
              'You get a $5,000 raise. If you automatically increase your 401(k) contribution and HYSA transfer by the equivalent amount, you never adjust to spending it — your lifestyle stays the same and your savings accelerate.',
          },
          questions: [
            {
              id: 'p1l4c3q1',
              conceptId: 'p1l4c3',
              prompt:
                'Lifestyle creep refers to spending more as income increases without increasing ___ proportionally.',
              format: 'fill_blank',
              correctAnswer: 'savings',
              explanationCorrect:
                'When raises are consumed entirely by higher spending — a nicer apartment, a newer car, more dining out — net worth stagnates even as income grows. Intentionally directing a portion of each raise to savings is the counterforce.',
              explanationIncorrect:
                'Lifestyle creep consumes raises through spending rather than savings. The antidote is automating savings increases alongside every income increase, so your wealth grows proportionally with your earnings.',
              difficulty: 1,
            },
            {
              id: 'p1l4c3q2',
              conceptId: 'p1l4c3',
              prompt:
                'The "pay yourself first" strategy is most effective when savings transfers are:',
              format: 'multiple_choice',
              options: [
                'Done manually at the end of the month with whatever is left',
                'Automated on payday before other spending occurs',
                'Deposited into a checking account for flexibility',
                'Reviewed and adjusted weekly based on how much was spent',
              ],
              correctAnswer: 'Automated on payday before other spending occurs',
              explanationCorrect:
                'Automation removes the decision entirely. When savings transfer automatically on payday, you never "choose" not to save — the choice is already made. End-of-month saving relies on willpower and usually fails because spending fills the gap first.',
              explanationIncorrect:
                'The power of pay yourself first is automation. Set up automatic transfers to a HYSA or investment account the day your paycheck arrives. Whatever is left can be spent without guilt or tracking. Willpower is finite; automation is not.',
              difficulty: 2,
            },
            {
              id: 'p1l4c3q3',
              conceptId: 'p1l4c3',
              prompt:
                'Which scenario is the best example of successfully avoiding lifestyle creep?',
              format: 'multiple_choice',
              options: [
                'Upgrading your apartment, car, and dining habits immediately after a $10,000 raise',
                'Saving $5,000 of a $10,000 raise and spending the other $5,000 on lifestyle upgrades',
                'Keeping your spending the same after a raise and investing the entire increase',
                'Waiting one month before spending a raise to think about it',
              ],
              correctAnswer:
                'Keeping your spending the same after a raise and investing the entire increase',
              explanationCorrect:
                'Directing 100% of a raise into savings and investments is the strongest defense against lifestyle creep. You already proved you could live on your previous income — channeling every incremental dollar into wealth building accelerates your financial progress dramatically.',
              explanationIncorrect:
                'The best outcome is investing the full raise. You already lived on your old income — adding $10,000 to investments instead of spending means that money starts compounding immediately. Even splitting 50/50 is far better than spending it all.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 5: Debt Basics
    // ─────────────────────────────────────────
    {
      id: 'lesson-debt-basics',
      pathId: 'path-money-basics',
      title: 'Debt Basics',
      order: 5,
      concepts: [
        {
          id: 'p1l5c1',
          title: 'Good Debt vs. Bad Debt',
          teachingCard: {
            explanation:
              'Good debt finances assets that build future value or increase earning power — a mortgage on a home that appreciates, or a student loan that leads to significantly higher earnings. Bad debt finances depreciating things or lifestyle spending, particularly at high interest rates. The line is not always clean, but the question to ask is: does this debt create value that outweighs its cost?',
            example:
              'A $40,000 student loan at 5% interest for a degree that increases your annual salary by $20,000 pays for itself in a couple of years. A $5,000 credit card balance at 22% interest for a vacation is bad debt — the vacation is gone and the interest keeps compounding.',
          },
          questions: [
            {
              id: 'p1l5c1q1',
              conceptId: 'p1l5c1',
              prompt:
                'Which of the following is most commonly considered "good debt"?',
              format: 'multiple_choice',
              options: [
                'A credit card balance at 24% APR for electronics',
                'A payday loan',
                'A mortgage on a home in a stable market',
                'A personal loan for a vacation',
              ],
              correctAnswer: 'A mortgage on a home in a stable market',
              explanationCorrect:
                'A mortgage funds an asset that has historically appreciated over time. While debt is always a risk, real estate can build equity and net worth in a way that a depreciating consumer purchase cannot. Mortgages also typically carry much lower interest rates than consumer debt.',
              explanationIncorrect:
                'Mortgages are the classic example of good debt — they fund an asset that often grows in value, and the interest rate is relatively low. Consumer debt at high interest rates for things that lose value or disappear (vacations, electronics) is bad debt.',
              difficulty: 1,
            },
            {
              id: 'p1l5c1q2',
              conceptId: 'p1l5c1',
              prompt:
                'Debt that is backed by collateral the lender can seize if you default is called ___ debt.',
              format: 'fill_blank',
              correctAnswer: 'secured',
              explanationCorrect:
                'Secured debt uses an asset as collateral — a home for a mortgage, a car for an auto loan. The collateral reduces the lender\'s risk, which is why secured debt typically carries lower interest rates than unsecured debt like credit cards.',
              explanationIncorrect:
                'Secured debt is backed by collateral. Default on a secured loan and the lender can take the collateral. Unsecured debt (credit cards, personal loans) has no collateral, so lenders charge higher rates to compensate for greater risk.',
              difficulty: 2,
            },
            {
              id: 'p1l5c1q3',
              conceptId: 'p1l5c1',
              prompt:
                'You carry a $3,000 credit card balance at 21% APR for one full year without paying any principal. Approximately how much interest will you owe?',
              format: 'multiple_choice',
              options: ['$63', '$210', '$630', '$1,260'],
              correctAnswer: '$630',
              explanationCorrect:
                '$3,000 × 21% = $630 in interest for the year. That $630 buys you nothing — it goes directly to the card issuer. High-interest consumer debt is one of the most expensive financial decisions many people make without realizing the true dollar cost.',
              explanationIncorrect:
                '$3,000 × 0.21 = $630. More than half a month\'s rent or a car payment — for a balance you already spent. This is why paying off high-interest debt is often the highest guaranteed "return" available to someone building financial stability.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l5c2',
          title: 'The Minimum Payment Trap',
          teachingCard: {
            explanation:
              'Credit card minimum payments are designed to keep you in debt. On a typical balance, the minimum payment might be 1–2% of the balance or $25, whichever is more. At that pace, the vast majority of each payment goes toward interest, barely touching the principal. A $3,000 balance at 22% APR could take over 10 years to pay off at minimum payments, costing thousands extra in interest.',
            example:
              'On a $2,000 balance at 20% APR with a $40 minimum payment, about $33 of that covers interest and only $7 reduces your balance. Paying $200 per month instead would eliminate the debt in about 11 months and save roughly $700 in interest.',
          },
          questions: [
            {
              id: 'p1l5c2q1',
              conceptId: 'p1l5c2',
              prompt:
                'When you only pay the credit card minimum each month, most of your payment goes toward ___, not the balance.',
              format: 'fill_blank',
              correctAnswer: 'interest',
              explanationCorrect:
                'At high APRs, the minimum payment barely covers the monthly interest charge. Very little reduces the principal, which is why balances shrink so slowly. This is by design — it maximizes revenue for the card issuer.',
              explanationIncorrect:
                'Most of the minimum payment covers interest. The principal barely moves, which is exactly what credit card companies want. Paying more than the minimum — ideally the full balance — is the only way to escape the trap.',
              difficulty: 1,
            },
            {
              id: 'p1l5c2q2',
              conceptId: 'p1l5c2',
              prompt:
                'Two people each carry a $5,000 credit card balance at 20% APR. Person A pays the minimum (~$100/month). Person B pays $250/month. Who pays off the debt faster, and roughly how much sooner?',
              format: 'multiple_choice',
              options: [
                'Person A, by 1 year',
                'Person B, by approximately 5 years',
                'They finish at the same time because the APR is the same',
                'Person B, by approximately 2 years',
              ],
              correctAnswer: 'Person B, by approximately 5 years',
              explanationCorrect:
                'At minimum payments, a $5,000 balance at 20% APR takes roughly 7+ years to pay off and costs thousands in interest. At $250/month, the same balance is gone in about 25 months. Person B finishes approximately 5 years sooner and pays far less in total interest.',
              explanationIncorrect:
                'Paying $250 versus the $100 minimum on a $5,000 balance at 20% APR cuts the payoff time from 7+ years to about 2 years — roughly 5 years faster. The APR is the same; the payment amount is everything.',
              difficulty: 3,
            },
            {
              id: 'p1l5c2q3',
              conceptId: 'p1l5c2',
              prompt:
                'The "avalanche method" of debt payoff prioritizes debts in order of:',
              format: 'multiple_choice',
              options: [
                'Smallest balance first',
                'Highest interest rate first',
                'Oldest debt first',
                'Largest monthly payment first',
              ],
              correctAnswer: 'Highest interest rate first',
              explanationCorrect:
                'The avalanche method attacks the highest-interest debt first while making minimums on all others. Once the most expensive debt is gone, you redirect those payments to the next highest rate. Mathematically, this approach minimizes total interest paid over time.',
              explanationIncorrect:
                'Avalanche = highest rate first. It minimizes total interest cost. The debt snowball (smallest balance first) is the competing strategy — it provides faster psychological wins but usually costs more in interest. Choose based on your personality and motivation style.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l5c3',
          title: 'Debt-to-Income Ratio',
          teachingCard: {
            explanation:
              'Debt-to-income ratio (DTI) measures your monthly debt obligations as a percentage of your gross monthly income. Divide total monthly debt payments by gross monthly income. DTI is one of the most important numbers lenders check — most mortgage lenders want to see a DTI below 43%, with 36% or lower considered healthy.',
            example:
              'You earn $6,000/month gross and pay $500 for student loans, $300 for a car, and $200 in credit card minimums — $1,000 total. Your DTI is $1,000 ÷ $6,000 = 16.7%, well within the healthy range for a mortgage application.',
          },
          questions: [
            {
              id: 'p1l5c3q1',
              conceptId: 'p1l5c3',
              prompt:
                'Debt-to-income ratio is calculated by dividing your monthly ___ payments by your gross monthly income.',
              format: 'fill_blank',
              correctAnswer: 'debt',
              explanationCorrect:
                'DTI = total monthly debt payments ÷ gross monthly income. It tells lenders how much of your income is already committed to debt before you take on any new obligation.',
              explanationIncorrect:
                'DTI compares your debt payments to your income. Monthly debt payments divided by gross monthly income gives you the ratio. A lower DTI signals more room in your budget and less financial stress.',
              difficulty: 1,
            },
            {
              id: 'p1l5c3q2',
              conceptId: 'p1l5c3',
              prompt:
                'You earn $5,500/month gross and have $1,700 in monthly debt payments. Your DTI is approximately:',
              format: 'multiple_choice',
              options: ['20%', '24%', '31%', '43%'],
              correctAnswer: '31%',
              explanationCorrect:
                '$1,700 ÷ $5,500 = 30.9%, roughly 31%. This is below the 36% threshold most lenders consider healthy and well below the 43% maximum for most mortgage programs. A 31% DTI gives you room to take on a mortgage without being overextended.',
              explanationIncorrect:
                '$1,700 ÷ $5,500 = about 31%. This sits in the manageable range. Mortgage lenders typically want front-end DTI (housing costs only) below 28% and back-end DTI (all debts) below 43%. At 31%, you are within most qualifying thresholds.',
              difficulty: 2,
            },
            {
              id: 'p1l5c3q3',
              conceptId: 'p1l5c3',
              prompt:
                'A DTI above 50% typically signals that a borrower is:',
              format: 'multiple_choice',
              options: [
                'An excellent candidate for a large mortgage',
                'Financially overextended with limited ability to take on new debt',
                'Eligible for the best interest rates from lenders',
                'Carrying only secured, low-risk debt',
              ],
              correctAnswer:
                'Financially overextended with limited ability to take on new debt',
              explanationCorrect:
                'A DTI above 50% means more than half your gross income is already committed to debt payments before taxes or living expenses. Most lenders will decline or significantly restrict borrowing for applicants at this level. Reducing debt is the only path to a lower DTI.',
              explanationIncorrect:
                'Above 50% DTI signals serious overextension. More than half your pre-tax income goes to debt — leaving very little for living expenses once taxes come out. Lenders see this as high risk, and many mortgage programs require DTI under 43%.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 6: Emergency Funds
    // ─────────────────────────────────────────
    {
      id: 'lesson-emergency-funds',
      pathId: 'path-money-basics',
      title: 'Emergency Funds',
      order: 6,
      concepts: [
        {
          id: 'p1l6c1',
          title: 'Why an Emergency Fund Matters',
          teachingCard: {
            explanation:
              'An emergency fund is cash set aside to cover unexpected, necessary expenses — job loss, medical bills, a major car repair — without going into debt or raiding investment accounts. It is the financial firewall between an unexpected event and a financial crisis. Without one, even a $1,000 setback can trigger high-interest credit card debt that takes months to unwind.',
            example:
              'Your car needs a $1,400 transmission repair. If you have an emergency fund, you pay it and move on. Without one, you put it on a credit card at 22% APR, and that $1,400 costs you $1,700 by the time you pay it off — plus the stress of carrying the balance.',
          },
          questions: [
            {
              id: 'p1l6c1q1',
              conceptId: 'p1l6c1',
              prompt:
                'Most financial experts recommend keeping ___ months of living expenses in an emergency fund.',
              format: 'fill_blank',
              correctAnswer: '3–6',
              explanationCorrect:
                '3–6 months is the standard range. Three months covers a typical job search in a stable career. Freelancers, single-income households, or people in volatile industries should aim for six or more months to handle longer disruptions.',
              explanationIncorrect:
                '3–6 months is the benchmark. The right number depends on your job stability, income variability, and dependents. Less than three months leaves you vulnerable; more than six may mean too much cash sitting idle outside of investments.',
              difficulty: 1,
            },
            {
              id: 'p1l6c1q2',
              conceptId: 'p1l6c1',
              prompt:
                'An emergency fund is intended to cover unexpected expenses without requiring you to take on:',
              format: 'multiple_choice',
              options: [
                'New income sources',
                'High-interest debt',
                'Investment risk',
                'Additional insurance',
              ],
              correctAnswer: 'High-interest debt',
              explanationCorrect:
                'The primary purpose of an emergency fund is to break the cycle of turning unexpected expenses into credit card debt. When you have cash ready, a $2,000 emergency is an inconvenience; without it, the same expense becomes a debt problem that compounds over months.',
              explanationIncorrect:
                'Emergency funds prevent you from reaching for credit cards when something unexpected happens. High-interest debt is the financial wound an emergency fund is designed to prevent — it is cheaper to hold cash than to pay 22% APR on borrowed money.',
              difficulty: 2,
            },
            {
              id: 'p1l6c1q3',
              conceptId: 'p1l6c1',
              prompt:
                'Which scenario is a legitimate use of an emergency fund?',
              format: 'multiple_choice',
              options: [
                'A Black Friday sale on a TV you wanted',
                'An unexpected medical bill after an ER visit',
                'A flight deal that expires in 24 hours',
                'New work clothes for a job you already have',
              ],
              correctAnswer: 'An unexpected medical bill after an ER visit',
              explanationCorrect:
                'Emergency funds cover unexpected, necessary costs that would otherwise cause financial harm — medical bills, job loss, major car repairs, urgent home repairs. Discretionary purchases, even time-sensitive ones, should come from planned savings, not your emergency buffer.',
              explanationIncorrect:
                'Medical bills from unexpected events are a legitimate emergency. Sales, flights, and clothing are not — they are discretionary. Using your emergency fund for non-emergencies means it will not be there when a real crisis hits.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p1l6c2',
          title: 'Where to Keep Your Emergency Fund',
          teachingCard: {
            explanation:
              'An emergency fund needs three properties: safety (no risk of loss), liquidity (immediately accessible), and some return (earning at least something while it waits). A high-yield savings account at an FDIC-insured bank satisfies all three. Stocks are too volatile, CDs may have early withdrawal penalties, and a standard checking account earns nothing.',
            example:
              'Keeping your emergency fund in a stock portfolio might feel smart — until a recession hits, your portfolio drops 35%, and you need the money at exactly that moment. A $15,000 emergency fund invested in stocks could be worth $9,750 when you need $15,000.',
          },
          questions: [
            {
              id: 'p1l6c2q1',
              conceptId: 'p1l6c2',
              prompt:
                'Why is the stock market NOT an appropriate place for your emergency fund?',
              format: 'multiple_choice',
              options: [
                'Stocks do not pay interest',
                'Market downturns that cause emergencies often also drop stock values at the same time',
                'You cannot access stock accounts quickly enough',
                'Stocks are not SIPC insured',
              ],
              correctAnswer:
                'Market downturns that cause emergencies often also drop stock values at the same time',
              explanationCorrect:
                'Recessions cause job losses and medical crises while simultaneously crashing markets. If your emergency fund is in stocks, you may need to sell at the worst possible time — locking in losses exactly when you need full value. Safety must come first for emergency savings.',
              explanationIncorrect:
                'The biggest danger of investing an emergency fund in stocks is correlation: recessions cause both job losses and market crashes at the same time. Your safety net could be worth 40% less precisely when you need it most.',
              difficulty: 2,
            },
            {
              id: 'p1l6c2q2',
              conceptId: 'p1l6c2',
              prompt:
                'The best account for an emergency fund is a ___ savings account at an FDIC-insured bank.',
              format: 'fill_blank',
              correctAnswer: 'high-yield',
              explanationCorrect:
                'A high-yield savings account is FDIC-insured for safety, liquid for immediate access, and earns meaningfully more than a standard savings account. It is the ideal combination of all three emergency fund requirements.',
              explanationIncorrect:
                'A high-yield savings account combines safety (FDIC insurance), liquidity (same-day or next-day access), and a real return. It is purpose-built for the job an emergency fund needs to do.',
              difficulty: 1,
            },
            {
              id: 'p1l6c2q3',
              conceptId: 'p1l6c2',
              prompt:
                'You have $8,000 in high-interest credit card debt at 22% APR and $4,000 saved. The smartest approach is:',
              format: 'multiple_choice',
              options: [
                'Put all $4,000 toward the credit card debt immediately',
                'Keep all $4,000 as an emergency fund and pay only minimums on debt',
                'Build a $1,000 emergency fund first, then aggressively pay down the credit card',
                'Split evenly — $2,000 to debt and $2,000 to emergency fund',
              ],
              correctAnswer:
                'Build a $1,000 emergency fund first, then aggressively pay down the credit card',
              explanationCorrect:
                'A $1,000 starter fund covers most common emergencies while you attack high-interest debt. Without any cushion, the first unexpected expense puts you right back on the credit card, undoing your progress. With the buffer, you can attack the debt aggressively and sustainably.',
              explanationIncorrect:
                'A $1,000 starter emergency fund before attacking debt is the practical middle ground. Zero savings means any setback becomes new debt. Too much in savings while carrying 22% debt costs you on the spread. The $1,000 buffer is the floor.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l6c3',
          title: 'Sinking Funds',
          teachingCard: {
            explanation:
              'A sinking fund is money set aside incrementally for a known future expense. Unlike an emergency fund (for surprises), a sinking fund covers things you can predict — car registration, holiday gifts, annual subscriptions, home maintenance. By saving $X per month toward these costs, they stop feeling like emergencies and start fitting quietly into your budget.',
            example:
              'Your car insurance renews every six months at $900. Instead of scrambling when the bill arrives, you set aside $150 per month in a labeled savings bucket. When the bill comes, the money is already there.',
          },
          questions: [
            {
              id: 'p1l6c3q1',
              conceptId: 'p1l6c3',
              prompt:
                'A sinking fund differs from an emergency fund because it is for ___ future expenses.',
              format: 'fill_blank',
              correctAnswer: 'planned',
              explanationCorrect:
                'Sinking funds are for expenses you can see coming — you know roughly when and how much. Emergency funds are for surprises. Using the right tool for each type of expense keeps your emergency fund intact for true surprises.',
              explanationIncorrect:
                'The key distinction: sinking funds = planned, predictable expenses. Emergency funds = unexpected, unplanned costs. Car registration is a sinking fund item. A transmission failure is an emergency fund item.',
              difficulty: 1,
            },
            {
              id: 'p1l6c3q2',
              conceptId: 'p1l6c3',
              prompt:
                'You want to replace your laptop in 10 months and it costs $1,200. How much should you set aside each month in a sinking fund?',
              format: 'multiple_choice',
              options: ['$80', '$100', '$120', '$150'],
              correctAnswer: '$120',
              explanationCorrect:
                '$1,200 ÷ 10 months = $120 per month. This turns a large lump-sum expense into a manageable monthly savings habit, and when the month arrives, the money is already there with no debt required.',
              explanationIncorrect:
                '$1,200 ÷ 10 = $120/month. Sinking funds make large predictable expenses invisible in your budget. By saving consistently, you are never caught off guard by a bill you should have anticipated.',
              difficulty: 2,
            },
            {
              id: 'p1l6c3q3',
              conceptId: 'p1l6c3',
              prompt:
                'Which of the following expenses is BEST handled with a sinking fund rather than an emergency fund?',
              format: 'multiple_choice',
              options: [
                'Unexpected job loss',
                'Annual home insurance premium',
                'Emergency room visit',
                'Sudden roof damage after a storm',
              ],
              correctAnswer: 'Annual home insurance premium',
              explanationCorrect:
                'Annual premiums are predictable — you know the bill is coming and roughly how much it will be. A sinking fund lets you save incrementally so it does not disrupt your cash flow. Job loss, ER visits, and storm damage are true emergencies and belong in the emergency fund.',
              explanationIncorrect:
                'Home insurance premiums come every year on the same schedule — that is exactly what sinking funds are for. Emergencies (job loss, medical crises, storm damage) are unpredictable in timing and amount, making them the domain of the emergency fund.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 7: Insurance Basics
    // ─────────────────────────────────────────
    {
      id: 'lesson-insurance-basics',
      pathId: 'path-money-basics',
      title: 'Insurance Basics',
      order: 7,
      concepts: [
        {
          id: 'p1l7c1',
          title: 'Premiums, Deductibles, and How Insurance Works',
          teachingCard: {
            explanation:
              'Insurance transfers financial risk from you to an insurer in exchange for a regular payment called a premium. When you file a claim, you typically pay a deductible — your out-of-pocket share — before the insurer covers the rest. Higher deductibles mean lower premiums because you are absorbing more risk yourself. The right balance depends on your savings and how likely you are to need the coverage.',
            example:
              'A $1,500 deductible health plan might cost $180/month in premiums. A $500 deductible plan might cost $280/month. If you rarely use healthcare, the higher-deductible plan saves $1,200/year in premiums — more than the extra deductible exposure.',
          },
          questions: [
            {
              id: 'p1l7c1q1',
              conceptId: 'p1l7c1',
              prompt:
                'Your health insurance deductible is $2,000. You receive a $3,500 medical bill. Assuming no coinsurance after the deductible, how much does insurance pay?',
              format: 'multiple_choice',
              options: ['$0', '$1,500', '$2,000', '$3,500'],
              correctAnswer: '$1,500',
              explanationCorrect:
                'You pay the first $2,000 (your deductible), and insurance covers the remaining $1,500. This is how deductibles work — you absorb the first portion, then the insurer takes over for the rest of the covered amount.',
              explanationIncorrect:
                '$3,500 minus your $2,000 deductible = $1,500 covered by insurance. The deductible is the threshold you must cross before coverage activates. After crossing it, the insurer pays its share of costs for the remainder of the policy period.',
              difficulty: 2,
            },
            {
              id: 'p1l7c1q2',
              conceptId: 'p1l7c1',
              prompt:
                'The regular payment you make to maintain insurance coverage is called a ___.',
              format: 'fill_blank',
              correctAnswer: 'premium',
              explanationCorrect:
                'The premium is the cost of keeping your insurance active — paid monthly or annually whether or not you ever make a claim. It is the price of having coverage ready when you need it.',
              explanationIncorrect:
                'Premium is the periodic payment for coverage. Deductible is what you pay when you use it. Understanding both helps you calculate your true out-of-pocket risk and choose the plan that fits your financial situation.',
              difficulty: 1,
            },
            {
              id: 'p1l7c1q3',
              conceptId: 'p1l7c1',
              prompt:
                'Choosing a plan with a higher deductible in exchange for a lower premium makes the most financial sense when:',
              format: 'multiple_choice',
              options: [
                'You expect to use your insurance frequently',
                'You have no savings to cover the deductible if needed',
                'You are healthy, rarely use healthcare, and have savings to cover the deductible',
                'You have many dependents',
              ],
              correctAnswer:
                'You are healthy, rarely use healthcare, and have savings to cover the deductible',
              explanationCorrect:
                'High-deductible plans save money in premiums when you rarely need care. The risk is that a large unexpected claim requires you to pay the full deductible upfront — so you need savings to cover it. They also qualify you for HSA contributions, adding a tax advantage.',
              explanationIncorrect:
                'High-deductible plans make sense for healthy people who rarely need care and have savings to cover the deductible. Frequent healthcare users will quickly exceed the deductible anyway, making a lower-deductible plan worth the higher premium.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l7c2',
          title: 'HSA: The Triple Tax Advantage',
          teachingCard: {
            explanation:
              'A Health Savings Account (HSA) offers a rare triple tax advantage: contributions are tax-deductible, money grows tax-free inside the account, and withdrawals for qualified medical expenses are tax-free. You must be enrolled in a High-Deductible Health Plan (HDHP) to contribute. Unused funds roll over year after year and can be invested — making the HSA one of the most powerful accounts in personal finance.',
            example:
              'You contribute $3,850 to your HSA (2024 individual limit), which reduces your taxable income by that amount. The invested funds grow tax-free. At 65, you can withdraw for any purpose tax-free for medical expenses, or pay ordinary income tax (like a traditional IRA) for non-medical withdrawals.',
          },
          questions: [
            {
              id: 'p1l7c2q1',
              conceptId: 'p1l7c2',
              prompt:
                'An HSA provides a "triple tax advantage." The three benefits are: contributions are tax-deductible, growth is tax-free, and qualified withdrawals are ___.',
              format: 'fill_blank',
              correctAnswer: 'tax-free',
              explanationCorrect:
                'All three tax benefits stack: you get a deduction going in, no tax on growth, and no tax on the way out for qualified medical expenses. No other common account type offers all three simultaneously.',
              explanationIncorrect:
                'Tax-free withdrawals for medical expenses complete the triple advantage. Compare this to a Roth IRA (no deduction, tax-free growth, tax-free withdrawal) or Traditional IRA (deductible, tax-deferred growth, taxed on withdrawal). The HSA beats both for medical spending.',
              difficulty: 1,
            },
            {
              id: 'p1l7c2q2',
              conceptId: 'p1l7c2',
              prompt:
                'To be eligible to contribute to an HSA, you must be enrolled in a:',
              format: 'multiple_choice',
              options: [
                'PPO (Preferred Provider Organization) plan',
                'High-Deductible Health Plan (HDHP)',
                'Medicare plan',
                'Any employer-sponsored health plan',
              ],
              correctAnswer: 'High-Deductible Health Plan (HDHP)',
              explanationCorrect:
                'HSA eligibility requires enrollment in an HDHP, defined by the IRS with minimum deductible thresholds. The trade-off of the higher deductible is access to the HSA\'s exceptional tax benefits and the ability to invest the funds for long-term growth.',
              explanationIncorrect:
                'Only HDHP enrollees can contribute to an HSA. The IRS defines HDHP thresholds annually. If your plan is not an HDHP, you cannot contribute to an HSA — though you may be eligible for a Flexible Spending Account (FSA) instead.',
              difficulty: 2,
            },
            {
              id: 'p1l7c2q3',
              conceptId: 'p1l7c2',
              prompt:
                'Unlike a Flexible Spending Account (FSA), HSA funds ___ at the end of each year.',
              format: 'fill_blank',
              correctAnswer: 'roll over',
              explanationCorrect:
                'HSA funds roll over indefinitely with no "use it or lose it" rule. FSAs typically have a use-it-or-lose-it rule (with a small grace period or carryover option). This rollover feature lets HSAs accumulate into a powerful medical nest egg or retirement supplement.',
              explanationIncorrect:
                'HSA funds roll over indefinitely. This makes the HSA much more powerful than an FSA for long-term planning — you can invest the balance, let it grow for decades, and use it in retirement when healthcare costs are highest.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l7c3',
          title: 'Life and Disability Insurance',
          teachingCard: {
            explanation:
              'Life insurance replaces your income for dependents if you die. Term life covers a specific period (10–30 years) at lower cost, while whole life is permanent and includes a cash-value component at much higher premiums. Disability insurance replaces a portion of your income (typically 60–70%) if you become unable to work due to illness or injury. For most working people, disability insurance is statistically more important than life insurance.',
            example:
              'A 32-year-old non-smoker can get $500,000 of 20-year term life coverage for around $25/month. Whole life with the same death benefit might cost $400–$500/month. Most financial advisors recommend term life plus investing the premium difference.',
          },
          questions: [
            {
              id: 'p1l7c3q1',
              conceptId: 'p1l7c3',
              prompt:
                'Term life insurance only pays a benefit if you die within the specified ___ period.',
              format: 'fill_blank',
              correctAnswer: 'term',
              explanationCorrect:
                'Term life is pure death benefit for a defined period — 10, 20, or 30 years. If you outlive the term, the policy expires and pays nothing. This simplicity keeps premiums low compared to permanent policies.',
              explanationIncorrect:
                'Term life covers a defined term — if you die during it, your beneficiaries receive the payout. If you outlive it, there is no payout and no accumulated value. The lower cost of term life makes it the right choice for most people who need income replacement coverage.',
              difficulty: 1,
            },
            {
              id: 'p1l7c3q2',
              conceptId: 'p1l7c3',
              prompt:
                'Which type of insurance replaces a portion of your income if you become too ill or injured to work?',
              format: 'multiple_choice',
              options: [
                'Term life insurance',
                'Whole life insurance',
                'Disability insurance',
                'Liability insurance',
              ],
              correctAnswer: 'Disability insurance',
              explanationCorrect:
                'Disability insurance protects your paycheck — your most valuable financial asset — if you cannot work. The Social Security Administration estimates that 1 in 4 workers will experience a disability lasting 90 days or more before retirement. Many employer plans only provide short-term coverage.',
              explanationIncorrect:
                'Disability insurance replaces lost income when illness or injury prevents you from working. Life insurance replaces income at death. Disability is statistically more likely for most working-age adults, yet it is routinely underinsured. Check what your employer provides and consider supplementing it.',
              difficulty: 2,
            },
            {
              id: 'p1l7c3q3',
              conceptId: 'p1l7c3',
              prompt:
                'Most financial advisors recommend term life insurance over whole life because term is significantly cheaper and the premium difference can be:',
              format: 'multiple_choice',
              options: [
                'Spent on lifestyle improvements',
                'Used to buy more term policies',
                'Invested in low-cost index funds to build greater wealth',
                'Deposited into a checking account for flexibility',
              ],
              correctAnswer: 'Invested in low-cost index funds to build greater wealth',
              explanationCorrect:
                '"Buy term and invest the difference" is the standard financial planning advice. The $375/month saved versus whole life, invested in index funds over 20 years, could grow to hundreds of thousands of dollars — typically outperforming the cash-value growth inside a whole life policy.',
              explanationIncorrect:
                'The whole life premium is dramatically higher than term. The standard advice is to buy term life for pure protection and invest the savings in low-cost index funds. Index fund returns have historically outpaced whole life cash-value growth by a wide margin.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 8: Banking Fees
    // ─────────────────────────────────────────
    {
      id: 'lesson-banking-fees',
      pathId: 'path-money-basics',
      title: 'Banking Fees',
      order: 8,
      concepts: [
        {
          id: 'p1l8c1',
          title: 'Overdraft and Monthly Maintenance Fees',
          teachingCard: {
            explanation:
              'Overdraft fees are charged when you spend more than your available balance and the bank covers the transaction. These fees typically run $25–$35 per occurrence and can stack multiple times in a single day. Monthly maintenance fees ($10–$25/month) are charged just to keep the account open, often waived by meeting a minimum daily balance or receiving a qualifying direct deposit.',
            example:
              'Three small overdraft purchases in one day at a bank charging $35 each cost $105 in fees — on top of whatever you actually spent. Over a year, chronic overdrafting at traditional banks can drain hundreds of dollars.',
          },
          questions: [
            {
              id: 'p1l8c1q1',
              conceptId: 'p1l8c1',
              prompt:
                'An overdraft fee is triggered when you spend ___ than your available bank balance.',
              format: 'fill_blank',
              correctAnswer: 'more',
              explanationCorrect:
                'When you spend more than your available balance, the bank may cover the transaction and charge an overdraft fee — typically $25–$35. Some banks charge multiple overdraft fees per day, which can compound quickly.',
              explanationIncorrect:
                'Overdraft fees hit when you exceed your available balance. Banks profit significantly from these fees — U.S. banks collected billions in overdraft revenue annually. Maintaining a cash buffer or choosing a fee-free bank eliminates this risk.',
              difficulty: 1,
            },
            {
              id: 'p1l8c1q2',
              conceptId: 'p1l8c1',
              prompt:
                'A bank charges a $15/month maintenance fee unless you maintain a $1,500 minimum daily balance. If you keep $800 in the account, how much do you pay in maintenance fees per year?',
              format: 'multiple_choice',
              options: ['$0', '$90', '$180', '$360'],
              correctAnswer: '$180',
              explanationCorrect:
                '$15/month × 12 months = $180/year. That is $180 in fees for the privilege of keeping your own money at their bank. Many online banks charge zero maintenance fees with no minimum balance requirement.',
              explanationIncorrect:
                '$15 × 12 = $180 annually. Minimum-balance requirements favor customers who already have sufficient savings. Online banks and credit unions typically have no maintenance fees — switching is one of the simplest ways to stop paying for basic banking.',
              difficulty: 2,
            },
            {
              id: 'p1l8c1q3',
              conceptId: 'p1l8c1',
              prompt:
                'Which is the BEST strategy for avoiding overdraft fees?',
              format: 'multiple_choice',
              options: [
                'Opt in to overdraft protection on all accounts',
                'Maintain a cash buffer in checking and use a bank with no overdraft fees',
                'Use a credit card for all purchases',
                'Keep overdraft coverage turned off and allow transactions to be declined',
              ],
              correctAnswer:
                'Maintain a cash buffer in checking and use a bank with no overdraft fees',
              explanationCorrect:
                'The most reliable protection is maintaining a small buffer ($200–$500 beyond your typical spending) and banking where overdraft fees do not exist. Many online banks and credit unions offer zero-overdraft-fee accounts or will simply decline the transaction rather than charge a fee.',
              explanationIncorrect:
                'A cash buffer plus a fee-free bank is the cleanest solution. Opting in to traditional overdraft protection means you are choosing to pay $35 every time you are accidentally short — the bank is not doing you a favor. Declining transactions at $0 balance is much cheaper.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l8c2',
          title: 'ATM Fees and Wire Transfer Fees',
          teachingCard: {
            explanation:
              'Out-of-network ATM fees typically include a charge from your own bank ($2–$3) plus a surcharge from the ATM owner ($2–$5), totaling $4–$8 per withdrawal. Wire transfers settle quickly and are irrevocable — great for closing on a home — but cost $15–$35 per transaction. ACH transfers (like direct deposit or bank-to-bank transfers) are free or near-free but take 1–3 business days.',
            example:
              'Using an out-of-network ATM twice a week costs roughly $8–$16 per week, or $400–$800 per year. Switching to a bank that reimburses ATM fees worldwide — like Charles Schwab Bank — eliminates this entirely.',
          },
          questions: [
            {
              id: 'p1l8c2q1',
              conceptId: 'p1l8c2',
              prompt:
                'When you use an out-of-network ATM, you may be charged a fee by both the ATM owner AND your own ___.',
              format: 'fill_blank',
              correctAnswer: 'bank',
              explanationCorrect:
                'Double fees are common with out-of-network ATMs — the ATM owner charges a surcharge, and your bank charges an out-of-network fee. Both appear on the same transaction, often totaling $4–$8.',
              explanationIncorrect:
                'Both the ATM owner and your bank can charge you fees for using an out-of-network machine. Planning cash withdrawals from in-network ATMs — or using a bank that reimburses fees — eliminates this unnecessary cost.',
              difficulty: 1,
            },
            {
              id: 'p1l8c2q2',
              conceptId: 'p1l8c2',
              prompt:
                'For a time-sensitive, large transaction like a real estate closing, which transfer method is most appropriate despite its higher cost?',
              format: 'multiple_choice',
              options: [
                'ACH transfer',
                'Personal check',
                'Wire transfer',
                'Zelle payment',
              ],
              correctAnswer: 'Wire transfer',
              explanationCorrect:
                'Wire transfers settle the same day and are irrevocable — exactly what real estate closings require. The $25–$35 fee is trivial relative to a $400,000 home purchase. ACH takes 1–3 days and can be reversed, which sellers and title companies do not accept at closing.',
              explanationIncorrect:
                'Wire transfers are fast, final, and trusted for large transactions where timing and certainty matter. ACH is ideal for everyday transfers where speed is not critical. Use each tool for what it is designed for.',
              difficulty: 2,
            },
            {
              id: 'p1l8c2q3',
              conceptId: 'p1l8c2',
              prompt:
                'Wire transfers are considered irrevocable, which means they are particularly vulnerable to:',
              format: 'multiple_choice',
              options: [
                'Being taxed at a higher rate',
                'Fraud — once sent to the wrong party, the funds are extremely difficult to recover',
                'Interest charges if not settled within 24 hours',
                'FDIC insurance limits',
              ],
              correctAnswer:
                'Fraud — once sent to the wrong party, the funds are extremely difficult to recover',
              explanationCorrect:
                'Wire fraud is one of the top financial scams. Because wires are irrevocable — the bank cannot pull the money back once sent — criminals exploit them for real estate fraud, business email compromise, and impersonation scams. Always verify wire instructions through a known phone number before sending.',
              explanationIncorrect:
                'The irrevocable nature of wires makes them a prime target for fraud. Real estate wire fraud alone costs victims hundreds of millions annually. Verify every wire instruction by calling the intended recipient directly using a number you independently sourced — not one from the email you just received.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p1l8c3',
          title: 'Hard vs. Soft Inquiries and Account Fees',
          teachingCard: {
            explanation:
              'When you apply for credit — a card, loan, or mortgage — the lender performs a hard inquiry that can temporarily lower your credit score by a few points. Soft inquiries (checking your own credit, employer checks, pre-approval screenings) have zero impact. On the banking side, many fees can be avoided simply by choosing the right institution — online banks and credit unions often charge far fewer fees than traditional banks.',
            example:
              'Applying for three credit cards in one month creates three hard inquiries, which could drop your score 10–15 points temporarily. Rate shopping for a mortgage with multiple lenders within a 45-day window, however, counts as only one inquiry under FICO\'s rules.',
          },
          questions: [
            {
              id: 'p1l8c3q1',
              conceptId: 'p1l8c3',
              prompt:
                'A hard inquiry on your credit report occurs when you formally ___ for new credit.',
              format: 'fill_blank',
              correctAnswer: 'apply',
              explanationCorrect:
                'Hard inquiries are triggered by credit applications — for a card, loan, apartment, or mortgage. They can lower your score by a few points and stay on your report for two years, though their impact fades after about 12 months.',
              explanationIncorrect:
                'Applying for credit triggers a hard inquiry. The lender needs your full credit report to make a lending decision, and that pull is recorded. Soft inquiries (checking your own score, pre-approvals) do not require your consent to lend and leave no negative mark.',
              difficulty: 1,
            },
            {
              id: 'p1l8c3q2',
              conceptId: 'p1l8c3',
              prompt:
                'Multiple mortgage rate-shopping inquiries within a 45-day window are typically treated as ___ inquiry by FICO.',
              format: 'fill_blank',
              correctAnswer: 'one',
              explanationCorrect:
                'FICO\'s rate-shopping rules group mortgage, auto loan, and student loan inquiries within a defined window (14–45 days depending on the FICO version) into a single inquiry. This protects consumers who are comparison shopping — you can get multiple quotes without multiple score penalties.',
              explanationIncorrect:
                'FICO treats rate-shopping inquiries for mortgages, auto loans, and student loans as a single hit within the shopping window. This means you should always shop multiple lenders for large loans — the credit cost is the same as applying once, but the savings from a better rate can be substantial.',
              difficulty: 2,
            },
            {
              id: 'p1l8c3q3',
              conceptId: 'p1l8c3',
              prompt:
                'Which institution type is most likely to offer free checking with no minimum balance or monthly fee?',
              format: 'multiple_choice',
              options: [
                'Large national bank',
                'Regional bank',
                'Online bank or credit union',
                'Investment brokerage offering banking services',
              ],
              correctAnswer: 'Online bank or credit union',
              explanationCorrect:
                'Online banks have lower overhead and pass savings to customers through fewer fees. Credit unions are member-owned nonprofits that prioritize member benefits over profits. Both consistently offer fee-free or low-fee checking compared to large national banks.',
              explanationIncorrect:
                'Online banks and credit unions are the go-to for fee-free banking. Large national banks often charge $10–$25/month in maintenance fees unless you meet balance or direct deposit requirements. The same FDIC protection, fewer fees — the choice is clear for most consumers.',
              difficulty: 2,
            },
          ],
        },
      ],
    },
  ],
};
