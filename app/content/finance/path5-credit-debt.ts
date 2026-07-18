import { Path } from '../../types';

export const creditAndDebt: Path = {
  id: 'path-credit-debt',
  title: 'Credit & Debt',
  order: 5,
  lessons: [
    // ─────────────────────────────────────────────────────────────
    // LESSON 1: Credit Utilization
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-credit-utilization',
      pathId: 'path-credit-debt',
      title: 'Credit Utilization',
      order: 1,
      concepts: [
        {
          id: 'p5l1c1',
          title: 'What Credit Utilization Is',
          teachingCard: {
            explanation:
              'Credit utilization is the percentage of your total available revolving credit that you are currently using. It is calculated by dividing your total credit card balances by your total credit card limits. At 30% of your FICO score, it is the second most important scoring factor after payment history.',
            example:
              'You have two cards: one with a $2,000 limit and a $500 balance, another with an $8,000 limit and a $1,500 balance. Total balances = $2,000 ÷ total limits = $10,000 → 20% overall utilization.',
          },
          questions: [
            {
              id: 'p5l1c1q1',
              conceptId: 'p5l1c1',
              prompt: 'Credit utilization is calculated as:',
              format: 'multiple_choice',
              options: [
                'Total debt ÷ annual income × 100%',
                'Total credit card balances ÷ total credit card limits × 100%',
                'Monthly payment ÷ monthly income × 100%',
                'Number of cards × average balance',
              ],
              correctAnswer:
                'Total credit card balances ÷ total credit card limits × 100%',
              explanationCorrect:
                'Utilization = balances ÷ limits. It is measured both per-card and overall. A single card at 80% hurts even if your total is fine. Keeping both overall and per-card utilization below 30% — ideally below 10% — maximizes your score.',
              explanationIncorrect:
                'Utilization = balances ÷ limits, expressed as a percentage. It is the second biggest FICO factor (30% of your score). Income and number of cards are not part of this calculation.',
              difficulty: 1,
            },
            {
              id: 'p5l1c1q2',
              conceptId: 'p5l1c1',
              prompt:
                'You have $1,200 in balances and $6,000 in total credit limits. Your utilization is ___.',
              format: 'fill_blank',
              correctAnswer: '20%',
              explanationCorrect:
                '$1,200 ÷ $6,000 = 0.20 = 20%. This sits within the recommended below-30% range, though the sweet spot for maximum score impact is under 10%.',
              explanationIncorrect:
                'Divide balances by limits: $1,200 ÷ $6,000 = 20%. The correct target is below 30% overall, and ideally below 10% per card.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l1c2',
          title: 'Reporting Timing',
          teachingCard: {
            explanation:
              'Card issuers report your balance to credit bureaus around your statement closing date — not your payment due date. This means even if you pay in full every month, your statement balance is what lenders see on your report. Paying down the balance before the statement closes, not just before the due date, is what lowers your reported utilization.',
            example:
              'Your statement closes on the 15th and your payment is due on the 10th of the following month. To show a low balance on your report, pay down the card before the 15th — not just before the 10th.',
          },
          questions: [
            {
              id: 'p5l1c2q1',
              conceptId: 'p5l1c2',
              prompt:
                'Credit card balances are typically reported to the bureaus on your:',
              format: 'multiple_choice',
              options: [
                'Payment due date',
                'Statement closing date',
                'The first of every month',
                'Only when you miss a payment',
              ],
              correctAnswer: 'Statement closing date',
              explanationCorrect:
                'Issuers report your statement balance around the closing date — before your payment is even due. To lower your reported utilization before a loan application, pay down balances before the statement closes, not just before the due date.',
              explanationIncorrect:
                'Reporting happens at statement close, not at the payment due date. The balance sitting on your report is whatever was on your statement — even if you immediately paid it off afterward.',
              difficulty: 1,
            },
            {
              id: 'p5l1c2q2',
              conceptId: 'p5l1c2',
              prompt:
                'To minimize reported utilization before applying for a mortgage, you should pay down your balance before your statement ___.',
              format: 'fill_blank',
              correctAnswer: 'closes',
              explanationCorrect:
                'Paying before the statement closes is what gets the lower balance reported to the bureaus. Waiting until the due date is too late — the higher balance is already on record.',
              explanationIncorrect:
                'The key word is "closes." The statement closing date is when your issuer snapshots your balance and sends it to the bureaus. Paying after that date does not change the reported balance for that cycle.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p5l1c3',
          title: 'Raising Your Available Credit',
          teachingCard: {
            explanation:
              'You can lower your utilization ratio without paying down any debt by increasing your total available credit. Requesting a higher limit on an existing card (often a soft pull) immediately reduces your utilization if your balance stays the same. Closing a card does the opposite — it removes available credit and spikes your utilization.',
            example:
              'You carry a $1,500 balance on a $5,000-limit card — 30% utilization. You request a limit increase to $10,000. Same balance, new utilization: $1,500 ÷ $10,000 = 15%. Score impact can be immediate.',
          },
          questions: [
            {
              id: 'p5l1c3q1',
              conceptId: 'p5l1c3',
              prompt:
                'Which action lowers your credit utilization WITHOUT paying down any debt?',
              format: 'multiple_choice',
              options: [
                'Closing a card you no longer use',
                'Requesting a credit limit increase on an existing card',
                'Opening a store credit card',
                'Setting up autopay for the minimum payment',
              ],
              correctAnswer:
                'Requesting a credit limit increase on an existing card',
              explanationCorrect:
                'A higher limit with the same balance means lower utilization. Most issuers allow online limit increase requests and may do a soft pull (no score impact). Closing cards and opening new store cards can each hurt in different ways.',
              explanationIncorrect:
                'Closing cards removes available credit (raises utilization). Opening new cards adds a hard inquiry. Autopay does not affect limits. Requesting a higher limit on an existing card is the cleanest way to lower utilization without changing your balance.',
              difficulty: 2,
            },
            {
              id: 'p5l1c3q2',
              conceptId: 'p5l1c3',
              prompt:
                'Closing an old credit card you never use will most likely ___ your credit utilization ratio.',
              format: 'fill_blank',
              correctAnswer: 'increase',
              explanationCorrect:
                'Closing the card removes its available credit limit. Less total available credit with the same balances means higher utilization — and a lower score. Unless the card has an annual fee you cannot justify, keeping it open at a zero balance is almost always better.',
              explanationIncorrect:
                'Closing a card reduces total available credit, which increases your utilization ratio. It can also shorten your average account age over time. The correct answer is "increase."',
              difficulty: 2,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 2: Loans
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-loans',
      pathId: 'path-credit-debt',
      title: 'Loans',
      order: 2,
      concepts: [
        {
          id: 'p5l2c1',
          title: 'How Amortization Works',
          teachingCard: {
            explanation:
              'An amortizing loan has a fixed monthly payment where the proportion going to interest versus principal shifts over time. Early payments are mostly interest; later payments are mostly principal. The total payment amount stays the same, but its composition changes every month.',
            example:
              'On a $200,000 mortgage at 6% over 30 years, your first payment of ~$1,199 might be $1,000 in interest and $199 in principal. By year 25, the same $1,199 payment might be $150 in interest and $1,049 in principal.',
          },
          questions: [
            {
              id: 'p5l2c1q1',
              conceptId: 'p5l2c1',
              prompt:
                'In an amortizing loan, early payments consist mostly of:',
              format: 'multiple_choice',
              options: [
                'Principal reduction',
                'Interest charges',
                'Penalty fees',
                'Escrow payments',
              ],
              correctAnswer: 'Interest charges',
              explanationCorrect:
                'Because the outstanding principal is highest at the start, the interest portion of each payment is also at its peak. As you pay down principal, the interest share shrinks and more of each payment goes toward reducing the balance.',
              explanationIncorrect:
                'Early in an amortizing loan, the balance is large, so most of each payment covers the interest on that large balance. The principal reduction component only becomes dominant in the later years of the loan.',
              difficulty: 1,
            },
            {
              id: 'p5l2c1q2',
              conceptId: 'p5l2c1',
              prompt:
                'Making an extra principal payment early in a loan saves more interest than making the same extra payment late because:',
              format: 'multiple_choice',
              options: [
                'Banks charge lower rates on early payments',
                'The reduced principal eliminates interest on that amount for all remaining months',
                'Early payments do not count toward the balance',
                'Interest is only charged once per year',
              ],
              correctAnswer:
                'The reduced principal eliminates interest on that amount for all remaining months',
              explanationCorrect:
                'Every dollar of principal you eliminate early stops generating interest for every month left on the loan. A $1,000 extra payment in month 1 of a 30-year loan saves interest on that $1,000 for up to 359 more months. The same payment in month 350 saves interest for only 10 months.',
              explanationIncorrect:
                'Extra payments save interest because the reduced principal no longer accrues interest. The earlier in the loan you pay, the more months that principal is removed from the interest calculation — and the more you save overall.',
              difficulty: 2,
            },
            {
              id: 'p5l2c1q3',
              conceptId: 'p5l2c1',
              prompt:
                'APR on a loan is always higher than the stated interest rate because APR also includes ___ charged by the lender.',
              format: 'fill_blank',
              correctAnswer: 'fees',
              explanationCorrect:
                'APR (Annual Percentage Rate) wraps the interest rate and origination fees, points, and other lender charges into a single annualized number. Always compare APRs across lenders, not just interest rates, to get a true cost comparison.',
              explanationIncorrect:
                'The correct answer is fees. Lenders charge origination fees, points, and other costs that are not reflected in the interest rate alone. APR spreads those fees across the loan term and adds them to the rate, giving you the full cost picture.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l2c2',
          title: 'Loan Types: Installment vs. Revolving',
          teachingCard: {
            explanation:
              'Installment loans (mortgages, auto loans, personal loans, student loans) have a fixed amount borrowed, a defined repayment schedule, and a set payoff date. Revolving credit (credit cards, HELOCs) lets you borrow, repay, and borrow again up to a limit with no fixed end date. Both types appear on your credit report and affect your score differently.',
          },
          questions: [
            {
              id: 'p5l2c2q1',
              conceptId: 'p5l2c2',
              prompt:
                'Which of the following is an example of revolving credit?',
              format: 'multiple_choice',
              options: [
                'A 60-month auto loan',
                'A federal student loan',
                'A credit card with a $5,000 limit',
                'A 15-year fixed mortgage',
              ],
              correctAnswer: 'A credit card with a $5,000 limit',
              explanationCorrect:
                'Credit cards are revolving credit — you can borrow up to your limit, repay, and borrow again indefinitely with no fixed payoff date. Auto loans, student loans, and mortgages are installment loans with fixed schedules and defined end dates.',
              explanationIncorrect:
                'Auto loans, mortgages, and student loans are all installment debt: fixed amount, fixed schedule, fixed payoff. Credit cards are revolving — the balance fluctuates and there is no set end date as long as the account stays open.',
              difficulty: 1,
            },
            {
              id: 'p5l2c2q2',
              conceptId: 'p5l2c2',
              prompt:
                'A personal loan used to pay off credit card debt converts ___ credit to installment credit.',
              format: 'fill_blank',
              correctAnswer: 'revolving',
              explanationCorrect:
                'Credit cards are revolving credit. When you use a personal loan (installment) to pay them off, you are converting revolving debt into installment debt. This often improves your credit mix and eliminates the high-utilization risk of revolving balances.',
              explanationIncorrect:
                'Credit cards are revolving credit. The correct answer is "revolving." The personal loan that replaces them is installment debt — a fixed amount with a defined repayment schedule.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l2c3',
          title: 'Prepayment Penalties',
          teachingCard: {
            explanation:
              'Some loans charge a prepayment penalty if you pay off the balance ahead of schedule. Lenders include these clauses to recover the interest income they expected over the loan term. Federal student loans and most modern conforming mortgages do not have prepayment penalties, but some auto loans, personal loans, and older mortgages still do. Always check before signing.',
            example:
              'A 2% prepayment penalty on a $150,000 remaining balance equals a $3,000 fee for paying off the loan early — which could wipe out the interest savings you hoped to achieve.',
          },
          questions: [
            {
              id: 'p5l2c3q1',
              conceptId: 'p5l2c3',
              prompt: 'A prepayment penalty on a loan means:',
              format: 'multiple_choice',
              options: [
                'You must pay extra if you miss a payment',
                'The lender charges a fee if you pay off the loan ahead of schedule',
                'Your interest rate increases each year',
                'You are required to make an extra payment per quarter',
              ],
              correctAnswer:
                'The lender charges a fee if you pay off the loan ahead of schedule',
              explanationCorrect:
                'Prepayment penalties protect lenders from losing future interest income when borrowers pay off loans early. Before making large lump-sum payments, confirm your loan agreement has no prepayment penalty clause.',
              explanationIncorrect:
                'A prepayment penalty is a fee charged when you pay off a loan early, not when you miss payments (that triggers a late fee). Check your loan documents before making extra payments or refinancing.',
              difficulty: 2,
            },
            {
              id: 'p5l2c3q2',
              conceptId: 'p5l2c3',
              prompt:
                'Federal student loans in the US ___ have prepayment penalties.',
              format: 'fill_blank',
              correctAnswer: 'do not',
              explanationCorrect:
                'Federal student loans carry no prepayment penalties. You can make extra payments or pay off the loan entirely at any time with no fee. Private student loans vary — always check the promissory note before extra payments.',
              explanationIncorrect:
                'The correct answer is "do not." Federal student loans explicitly allow early repayment at no cost. This is one reason to understand your loan type before making a large payoff.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 3: Mortgages
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-mortgages',
      pathId: 'path-credit-debt',
      title: 'Mortgages',
      order: 3,
      concepts: [
        {
          id: 'p5l3c1',
          title: 'Fixed vs. Adjustable Rate Mortgages',
          teachingCard: {
            explanation:
              'A fixed-rate mortgage locks your interest rate for the life of the loan — your principal and interest payment never changes. An adjustable-rate mortgage (ARM) starts with a lower fixed rate for an initial period (e.g., 5 years on a 5/1 ARM), then resets annually based on a benchmark rate like SOFR plus a margin. Fixed rates trade a slightly higher starting rate for certainty; ARMs offer a lower starting rate with future risk.',
            example:
              'A 5/1 ARM at 5.5% for the first 5 years might then adjust to 7.5% if rates rise — increasing a $300,000 loan payment by hundreds of dollars per month.',
          },
          questions: [
            {
              id: 'p5l3c1q1',
              conceptId: 'p5l3c1',
              prompt:
                'The primary risk of an adjustable-rate mortgage (ARM) is:',
              format: 'multiple_choice',
              options: [
                'It requires a 30% down payment',
                'After the initial fixed period, the interest rate can rise significantly, increasing your monthly payment',
                'ARMs carry higher interest rates than fixed mortgages throughout the loan',
                'You build equity more slowly than with a fixed mortgage',
              ],
              correctAnswer:
                'After the initial fixed period, the interest rate can rise significantly, increasing your monthly payment',
              explanationCorrect:
                'ARMs reset based on market rates. In a rising rate environment, borrowers who stretched for a low initial ARM payment can face payment shock when the rate adjusts. Always ask: "Can I afford this payment at the rate cap?"',
              explanationIncorrect:
                'ARMs typically start cheaper than fixed mortgages, which is the attraction. The risk comes later when the rate adjusts upward. Fixed mortgages eliminate this uncertainty at the cost of a somewhat higher initial rate.',
              difficulty: 1,
            },
            {
              id: 'p5l3c1q2',
              conceptId: 'p5l3c1',
              prompt:
                'On a 7/1 ARM, the interest rate is fixed for the first ___ years before adjusting annually.',
              format: 'fill_blank',
              correctAnswer: '7',
              explanationCorrect:
                'The first number in an ARM (7/1) is the initial fixed-rate period in years; the second number is how often it adjusts after that. A 7/1 ARM is fixed for 7 years, then adjusts every 1 year.',
              explanationIncorrect:
                'The "7" in 7/1 ARM means 7 years of fixed rate. After that, the rate adjusts annually (the "/1"). A 5/1 ARM would be fixed for 5 years; a 10/1 for 10 years.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l3c2',
          title: 'Down Payments and PMI',
          teachingCard: {
            explanation:
              'Conventional lenders typically require Private Mortgage Insurance (PMI) when your down payment is less than 20% of the purchase price. PMI protects the lender — not you — if you default. It typically costs 0.5%–1.5% of the loan amount per year. You can request PMI cancellation once you reach 20% equity, and the Homeowners Protection Act requires automatic cancellation at 22% for conforming loans.',
            example:
              'On a $400,000 home with a 10% down payment, your loan is $360,000. At 1% PMI, that is $3,600/year ($300/month) added to your payment — money that builds no equity.',
          },
          questions: [
            {
              id: 'p5l3c2q1',
              conceptId: 'p5l3c2',
              prompt: 'PMI (Private Mortgage Insurance) protects:',
              format: 'multiple_choice',
              options: [
                'The borrower if they lose their job',
                'The lender if the borrower defaults',
                'The home against physical damage',
                'The government against bank losses',
              ],
              correctAnswer: 'The lender if the borrower defaults',
              explanationCorrect:
                'PMI covers the lender\'s loss if you default and they cannot recover the full loan amount from selling the home. You pay the premium, but all the protection goes to the lender — a key reason to reach 20% equity and cancel it as soon as possible.',
              explanationIncorrect:
                'PMI is entirely for the lender\'s benefit. You pay the premium but receive zero protection. This is why eliminating PMI by reaching 20% equity (or putting 20% down) is a high-priority financial goal for homeowners.',
              difficulty: 1,
            },
            {
              id: 'p5l3c2q2',
              conceptId: 'p5l3c2',
              prompt:
                'PMI is generally required on a conventional loan when your down payment is less than ___ of the purchase price.',
              format: 'fill_blank',
              correctAnswer: '20%',
              explanationCorrect:
                'The 20% threshold is the conventional standard. Below it, lenders see higher default risk and require PMI to protect themselves. Reaching 20% equity — whether through payments, appreciation, or both — lets you eliminate PMI and reduce your monthly costs.',
              explanationIncorrect:
                'The correct answer is 20%. This is the line conventional lenders use to distinguish lower-risk loans (at or above 20% equity) from higher-risk ones that require PMI.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p5l3c3',
          title: 'Mortgage Points',
          teachingCard: {
            explanation:
              'Discount points are upfront fees paid to the lender to permanently lower your interest rate. One point equals 1% of the loan amount and typically buys about 0.25% off the rate. The math that matters is the break-even period: divide the upfront cost by the monthly savings to find how many months before you come out ahead. Points make financial sense only if you plan to stay in the home longer than the break-even.',
            example:
              'On a $400,000 loan, one point costs $4,000 and lowers your rate from 7% to 6.75%, saving about $65/month. Break-even: $4,000 ÷ $65 = ~61 months (5 years). If you sell in 3 years, points were a net loss.',
          },
          questions: [
            {
              id: 'p5l3c3q1',
              conceptId: 'p5l3c3',
              prompt:
                'One mortgage discount point costs 1% of the loan amount and typically reduces the interest rate by approximately:',
              format: 'multiple_choice',
              options: ['0.10%', '0.25%', '0.50%', '1.00%'],
              correctAnswer: '0.25%',
              explanationCorrect:
                'The standard rule of thumb is 1 point ≈ 0.25% rate reduction, though this varies by lender and market conditions. The key question is whether you will stay in the home long enough to recoup the upfront cost through lower monthly payments.',
              explanationIncorrect:
                'One discount point reduces your rate by roughly 0.25% (not a full 1%). The 1% refers to the cost as a percentage of the loan — not the rate reduction. Breaking even on that upfront cost typically takes 4–6 years.',
              difficulty: 2,
            },
            {
              id: 'p5l3c3q2',
              conceptId: 'p5l3c3',
              prompt:
                'Paying points on a mortgage makes financial sense when you plan to stay in the home ___ the break-even period.',
              format: 'fill_blank',
              correctAnswer: 'longer than',
              explanationCorrect:
                'If you sell or refinance before you have recovered the upfront point cost through monthly savings, you paid points for nothing. Only commit to points when your expected time in the home clearly exceeds the break-even timeline.',
              explanationIncorrect:
                'The correct phrase is "longer than." Points pay off only when you accumulate enough monthly savings to exceed the upfront cost. If you leave before that point, you lost money on the deal.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 4: Debt Payoff Strategies
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-debt-payoff',
      pathId: 'path-credit-debt',
      title: 'Debt Payoff Strategies',
      order: 4,
      concepts: [
        {
          id: 'p5l4c1',
          title: 'Debt Avalanche Method',
          teachingCard: {
            explanation:
              'The debt avalanche method directs all extra payments toward the debt with the highest interest rate first, while making minimum payments on all others. When the highest-rate debt is eliminated, you roll its payment to the next-highest rate. This approach minimizes the total interest you pay over time and is the mathematically optimal strategy.',
            example:
              'You have: credit card at 22% ($3,000), car loan at 7% ($8,000), student loan at 5% ($25,000). Avalanche order: credit card first, then car loan, then student loan — regardless of balances.',
          },
          questions: [
            {
              id: 'p5l4c1q1',
              conceptId: 'p5l4c1',
              prompt:
                'The debt avalanche method is considered mathematically optimal because it:',
              format: 'multiple_choice',
              options: [
                'Eliminates the most accounts in the shortest time',
                'Targets the highest interest rate first, minimizing total interest paid',
                'Pays equal extra amounts across all debts',
                'Focuses on the largest balance to reduce stress',
              ],
              correctAnswer:
                'Targets the highest interest rate first, minimizing total interest paid',
              explanationCorrect:
                'By attacking the most expensive debt first, you eliminate the highest-cost interest as quickly as possible. Every dollar paid toward a 22% debt is a guaranteed 22% return — better than almost any investment you could make instead.',
              explanationIncorrect:
                'The avalanche method is about interest rate, not balance size or number of accounts. Targeting the highest rate eliminates the most expensive borrowing costs first, which minimizes the total interest you pay across all your debts.',
              difficulty: 1,
            },
            {
              id: 'p5l4c1q2',
              conceptId: 'p5l4c1',
              prompt:
                'Under the avalanche method, after paying off your highest-rate debt you should roll its payment to your debt with the next-highest ___.',
              format: 'fill_blank',
              correctAnswer: 'interest rate',
              explanationCorrect:
                'Rolling the freed-up payment forward to the next-highest rate keeps the momentum going and continues minimizing total interest cost. This compounding of payments accelerates your debt-free date.',
              explanationIncorrect:
                'In the avalanche method, you always move to the next-highest interest rate — not the next-largest balance or next-oldest account. The correct answer is "interest rate."',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l4c2',
          title: 'Debt Snowball Method',
          teachingCard: {
            explanation:
              'The debt snowball method pays off the smallest balance first, regardless of interest rate, while making minimum payments on everything else. Once the smallest debt is gone, its payment rolls to the next-smallest. You pay more total interest than the avalanche method, but eliminating accounts quickly provides psychological wins that help many people stay motivated and committed to the plan.',
          },
          questions: [
            {
              id: 'p5l4c2q1',
              conceptId: 'p5l4c2',
              prompt: 'The debt snowball method prioritizes paying off debts by:',
              format: 'multiple_choice',
              options: [
                'Highest interest rate first',
                'Smallest balance first',
                'Longest-held debt first',
                'Largest balance first',
              ],
              correctAnswer: 'Smallest balance first',
              explanationCorrect:
                'Snowball targets smallest balance first to generate quick wins — eliminating an account entirely feels like a genuine victory and reinforces the behavior. Research shows this psychological reward helps many people stick with their debt payoff plan.',
              explanationIncorrect:
                'Smallest balance first is the defining rule of the snowball. The avalanche targets highest interest rate. The snowball sacrifices some mathematical efficiency for psychological motivation — and for many people that trade-off is worth it.',
              difficulty: 1,
            },
            {
              id: 'p5l4c2q2',
              conceptId: 'p5l4c2',
              prompt:
                'Compared to the avalanche method, the snowball method typically results in paying ___ total interest over the life of your debts.',
              format: 'fill_blank',
              correctAnswer: 'more',
              explanationCorrect:
                'By ignoring interest rates, the snowball often leaves high-rate debts unpaid longer, accruing more interest than necessary. The trade-off is psychological momentum. The best method is whichever one you will actually stick with.',
              explanationIncorrect:
                'The correct answer is "more." Paying high-rate debts later means they compound longer. The snowball costs more in interest but may be more sustainable for people who need early wins to stay motivated.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p5l4c3',
          title: 'Debt vs. Invest Trade-Off',
          teachingCard: {
            explanation:
              'When your debt carries a low interest rate, paying it off aggressively competes with investing. A debt at 5% is cheaper than your expected long-term market return (~7–10%), so investing may produce more wealth over time. But high-interest debt (credit cards at 18%+) is a guaranteed 18%+ return when eliminated — better than any investment. The break-even is typically around 6–7%, though psychological factors matter too.',
            example:
              'A 4% student loan: investing the extra $300/month at a 7% long-term return may outperform early payoff. A 22% credit card: paying it off is a guaranteed 22% return that no investment reliably beats.',
          },
          questions: [
            {
              id: 'p5l4c3q1',
              conceptId: 'p5l4c3',
              prompt:
                'When does it typically make financial sense to invest instead of paying off debt early?',
              format: 'multiple_choice',
              options: [
                'Always — investing always beats paying off debt',
                'When the expected investment return exceeds the debt\'s interest rate',
                'Only when debt is completely paid off first',
                'Never — debt should always be eliminated before investing',
              ],
              correctAnswer:
                'When the expected investment return exceeds the debt\'s interest rate',
              explanationCorrect:
                'If your debt costs 4% and your investments earn 7% on average, investing produces a higher financial outcome over time. But this comparison involves risk — market returns are uncertain while the debt rate is guaranteed. High-rate debt (15%+) should almost always be paid before investing.',
              explanationIncorrect:
                'The math-based decision point is the debt rate vs. expected investment return. Below a 6–7% debt rate, investing often wins mathematically. Above it, paying off debt is usually the better guaranteed return. Neither extreme — always invest or always pay off — is universally correct.',
              difficulty: 2,
            },
            {
              id: 'p5l4c3q2',
              conceptId: 'p5l4c3',
              prompt:
                'Paying off a credit card at 22% APR is equivalent to earning a ___ guaranteed return on that money.',
              format: 'fill_blank',
              correctAnswer: '22%',
              explanationCorrect:
                'Eliminating debt is the same as earning the debt\'s interest rate risk-free. No investment reliably generates 22% annually. For high-rate debt, paying it off is almost always the better financial move before directing money toward investments.',
              explanationIncorrect:
                'The correct answer is 22%. Every dollar applied to a 22% APR debt saves exactly 22% per year in interest — a guaranteed return that beats typical stock market returns. That is why high-interest debt payoff takes priority over most investments.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 5: Interest Rates
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-interest-rates',
      pathId: 'path-credit-debt',
      title: 'Interest Rates',
      order: 5,
      concepts: [
        {
          id: 'p5l5c1',
          title: 'The Federal Funds Rate',
          teachingCard: {
            explanation:
              'The Federal Funds Rate is the target interest rate the Federal Reserve sets for overnight lending between banks. It is the foundation of the entire US interest rate system — influencing mortgage rates, HYSA yields, credit card APRs, and business borrowing costs. The Fed raises the rate to fight inflation and lowers it to stimulate economic growth.',
            example:
              'When the Fed raised its rate from near 0% to over 5% between 2022 and 2023, mortgage rates roughly doubled, HYSA yields jumped from 0.1% to ~5%, and credit card APRs climbed above 20%.',
          },
          questions: [
            {
              id: 'p5l5c1q1',
              conceptId: 'p5l5c1',
              prompt: 'The Federal Reserve raises the Federal Funds Rate primarily to:',
              format: 'multiple_choice',
              options: [
                'Increase government tax revenue',
                'Slow borrowing and spending in order to reduce inflation',
                'Directly lower gasoline prices',
                'Encourage banks to lend more freely',
              ],
              correctAnswer:
                'Slow borrowing and spending in order to reduce inflation',
              explanationCorrect:
                'Higher rates make borrowing more expensive — mortgages, car loans, and credit cost more. Consumers and businesses borrow and spend less, reducing demand for goods and services, which cools price growth. The Fed uses rate hikes as its primary inflation-fighting tool.',
              explanationIncorrect:
                'Higher rates increase the cost of borrowing, which discourages spending and investment. Less demand means less upward pressure on prices. The Fed accepts slower economic growth as the price of controlling inflation.',
              difficulty: 1,
            },
            {
              id: 'p5l5c1q2',
              conceptId: 'p5l5c1',
              prompt:
                'When the Federal Reserve raises interest rates, HYSA yields generally ___ and mortgage rates generally ___.',
              format: 'multiple_choice',
              options: [
                'Fall; fall',
                'Rise; fall',
                'Rise; rise',
                'Stay the same; rise',
              ],
              correctAnswer: 'Rise; rise',
              explanationCorrect:
                'Rate hikes flow through the entire system: banks earn more on reserves, which raises HYSA yields; banks also pay more to borrow, which raises the rates they charge on mortgages and loans. Savers benefit; borrowers pay more.',
              explanationIncorrect:
                'The Fed Funds Rate moves most rates in the same direction. Both savings yields and borrowing costs rise when the Fed raises rates — savers win, borrowers lose. Rate cuts do the reverse.',
              difficulty: 2,
            },
            {
              id: 'p5l5c1q3',
              conceptId: 'p5l5c1',
              prompt:
                'The Federal Funds Rate most directly controls the rate at which banks lend to each other ___.',
              format: 'fill_blank',
              correctAnswer: 'overnight',
              explanationCorrect:
                'The Federal Funds Rate specifically targets overnight interbank lending. Banks with excess reserves lend to banks that are short reserves at this rate. It then cascades into all other interest rates in the economy.',
              explanationIncorrect:
                'The correct answer is "overnight." The Fed Funds Rate is specifically the overnight rate between banks. From that starting point, all other market rates — mortgages, credit cards, savings — are priced as a spread above this base rate.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l5c2',
          title: 'APR vs. APY',
          teachingCard: {
            explanation:
              'APR (Annual Percentage Rate) is the simple annual rate used for loans and credit cards — it does not account for compounding within the year. APY (Annual Percentage Yield) includes the effect of compounding and is used for savings accounts. For borrowing, lower APR is better. For saving, higher APY is better. The difference matters most when compounding is frequent.',
            example:
              'A credit card charging 1.8% per month has an APR of 21.6% but an effective APY of ~23.9% because interest compounds monthly. Your true annual cost is higher than the advertised APR.',
          },
          questions: [
            {
              id: 'p5l5c2q1',
              conceptId: 'p5l5c2',
              prompt:
                'Why is a savings account\'s APY always higher than or equal to its APR?',
              format: 'multiple_choice',
              options: [
                'Banks always inflate APY to attract customers',
                'APY includes the effect of compounding, which increases the effective annual return above the simple rate',
                'APR applies only to loans, never savings',
                'APY is a government-mandated minimum rate',
              ],
              correctAnswer:
                'APY includes the effect of compounding, which increases the effective annual return above the simple rate',
              explanationCorrect:
                'When interest compounds (monthly, daily, etc.), each period\'s interest earns interest in the next period. APY captures this real return. If there is no compounding within the year, APY equals APR. More frequent compounding widens the gap between them.',
              explanationIncorrect:
                'APY accounts for compounding; APR does not. Because interest earns interest when it compounds, the actual annual yield exceeds the stated simple rate. That is why APY is always the correct number to compare across savings accounts.',
              difficulty: 2,
            },
            {
              id: 'p5l5c2q2',
              conceptId: 'p5l5c2',
              prompt:
                'When comparing savings accounts, you should always compare their ___ to get an accurate picture of your true annual return.',
              format: 'fill_blank',
              correctAnswer: 'APY',
              explanationCorrect:
                'APY (Annual Percentage Yield) is the standardized, compounding-inclusive metric for savings. Two accounts with the same APR but different compounding frequencies will have different APYs — and the one with the higher APY pays more.',
              explanationIncorrect:
                'The correct answer is APY. APR does not reflect compounding, so it understates the true return on savings. Federal law (Truth in Savings Act) requires depository institutions to disclose APY so consumers can make accurate comparisons.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l5c3',
          title: 'Variable vs. Fixed Rates',
          teachingCard: {
            explanation:
              'Fixed-rate debt locks your interest rate for the life of the loan, providing payment certainty. Variable-rate debt resets periodically based on a benchmark (like SOFR) plus a margin, so your cost can rise or fall. Fixed rates are typically higher initially but eliminate uncertainty. Variable rates start cheaper but transfer interest rate risk to the borrower.',
          },
          questions: [
            {
              id: 'p5l5c3q1',
              conceptId: 'p5l5c3',
              prompt:
                'A borrower with a variable-rate student loan will likely see their monthly payment ___ when the Federal Reserve raises interest rates.',
              format: 'multiple_choice',
              options: ['Decrease', 'Increase', 'Stay the same', 'Be forgiven'],
              correctAnswer: 'Increase',
              explanationCorrect:
                'Variable-rate loans reset based on a benchmark rate. When the Fed raises rates, the benchmark rises, the loan rate adjusts up, and monthly payments increase. Federal student loans are fixed-rate and immune to this; some private student loans are variable.',
              explanationIncorrect:
                'Variable-rate loans move with market rates. Fed rate hikes push benchmark rates higher, which increases the variable rate applied to the loan — and therefore the monthly payment. Fixed-rate loans are insulated from this.',
              difficulty: 1,
            },
            {
              id: 'p5l5c3q2',
              conceptId: 'p5l5c3',
              prompt:
                'Locking in a fixed mortgage rate during a period of high interest rates is a good strategy if you expect rates to ___ in the future.',
              format: 'multiple_choice',
              options: [
                'Rise further',
                'Fall significantly',
                'Stay the same forever',
                'Be set by Congress',
              ],
              correctAnswer: 'Rise further',
              explanationCorrect:
                'If rates are already high but you expect them to rise further, locking in a fixed rate today protects you from even higher future rates. Conversely, if you expect rates to fall, an ARM or waiting to refinance later might make more sense.',
              explanationIncorrect:
                'Fixed rates make the most sense when you expect rates to rise — you lock in before they get worse. If you expected rates to fall, you would want the flexibility of an ARM or plan to refinance into a lower fixed rate later.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 6: Credit Cards vs. Debit
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-credit-cards',
      pathId: 'path-credit-debt',
      title: 'Credit Cards vs. Debit',
      order: 6,
      concepts: [
        {
          id: 'p5l6c1',
          title: 'Fraud Protection Differences',
          teachingCard: {
            explanation:
              'Credit cards offer strong federal fraud protection under the Fair Credit Billing Act — your maximum liability for unauthorized charges is $50, and most issuers offer zero-liability policies. With debit cards, unauthorized transactions drain your actual bank account immediately, and while the Electronic Fund Transfer Act limits liability too, the money is already gone during the dispute period, which can take days or weeks to resolve.',
            example:
              'A fraudster charges $3,000 to your credit card. You report it; the issuer credits the $3,000 immediately while investigating. If this happened on your debit card, that $3,000 is out of your checking account while you wait for resolution.',
          },
          questions: [
            {
              id: 'p5l6c1q1',
              conceptId: 'p5l6c1',
              prompt:
                'The key fraud-protection advantage of a credit card over a debit card is:',
              format: 'multiple_choice',
              options: [
                'Credit cards have lower APRs than debit cards',
                'Disputed credit card charges do not drain your actual bank account while the investigation is ongoing',
                'Debit cards have no fraud protection whatsoever',
                'Credit cards cannot be skimmed at ATMs',
              ],
              correctAnswer:
                'Disputed credit card charges do not drain your actual bank account while the investigation is ongoing',
              explanationCorrect:
                'Because a credit card is a line of credit — not linked to your cash — a fraudulent charge sits as a disputed item while you keep your money. Debit card fraud removes real cash from your account, potentially causing overdrafts and missed bills during the dispute window.',
              explanationIncorrect:
                'Debit cards do have fraud protection, but the practical difference is timing: debit fraud removes real money from your account immediately. Credit card fraud keeps your cash safe while the card issuer investigates. That gap is the critical advantage.',
              difficulty: 1,
            },
            {
              id: 'p5l6c1q2',
              conceptId: 'p5l6c1',
              prompt:
                'Under the Fair Credit Billing Act, your maximum out-of-pocket liability for unauthorized credit card charges is ___.',
              format: 'fill_blank',
              correctAnswer: '$50',
              explanationCorrect:
                'Federal law caps liability at $50 for unauthorized credit card charges reported promptly. Most major issuers go further with zero-liability policies. This federal protection does not exist in the same form for debit cards.',
              explanationIncorrect:
                'The correct answer is $50. The Fair Credit Billing Act limits consumer liability to $50 for unauthorized charges if reported in a timely manner. In practice, most credit card issuers offer $0 liability as a policy.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p5l6c2',
          title: 'Credit Card Rewards',
          teachingCard: {
            explanation:
              'Credit card rewards — cash back, travel points, or miles — are funded by interchange fees that merchants pay every time a card is swiped. For cardholders who pay the full balance monthly, rewards represent genuine savings with zero interest cost. A single month of carrying a balance at 22% APR can wipe out months of rewards accumulation. Rewards are only a net benefit for disciplined, full-balance payers.',
            example:
              'A 2% cash-back card on $3,000/month in spending earns $60/month = $720/year. Carrying even a $1,000 balance at 22% APR costs ~$220/year in interest — erasing nearly a third of that reward.',
          },
          questions: [
            {
              id: 'p5l6c2q1',
              conceptId: 'p5l6c2',
              prompt:
                'Credit card rewards programs are only a net financial benefit when you:',
              format: 'multiple_choice',
              options: [
                'Spend as much as possible to maximize points',
                'Pay your full statement balance every month and never carry a balance',
                'Use the card exclusively for travel purchases',
                'Keep the card for at least 5 years',
              ],
              correctAnswer:
                'Pay your full statement balance every month and never carry a balance',
              explanationCorrect:
                'A 2% cash-back reward is instantly overwhelmed by a 22% APR the moment you carry a balance. Rewards cards are mathematically beneficial only when you treat them like a debit card — spend what you have and pay in full every cycle.',
              explanationIncorrect:
                'Rewards are only free money if you pay no interest. One month of carrying a balance at a typical credit card APR can cost more than several months of rewards earnings. The reward percentage is irrelevant if you are paying 22%+ on the balance.',
              difficulty: 2,
            },
            {
              id: 'p5l6c2q2',
              conceptId: 'p5l6c2',
              prompt:
                'Credit card rewards are primarily funded by ___ fees that merchants pay to card networks when a purchase is made.',
              format: 'fill_blank',
              correctAnswer: 'interchange',
              explanationCorrect:
                'Interchange fees (typically 1.5%–3.5% of each transaction) are paid by merchants to the card networks and issuing banks. A portion of this fee is returned to cardholders as rewards. The cost is baked into retail prices, meaning non-rewards card users effectively subsidize rewards card users.',
              explanationIncorrect:
                'The correct answer is "interchange." Interchange fees are what make rewards cards economically viable for issuers. Understanding this also explains why some small businesses decline rewards cards or charge a surcharge — the fee cuts into their margins.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l6c3',
          title: 'Cash Advances and Balance Transfers',
          teachingCard: {
            explanation:
              'A cash advance lets you withdraw cash against your credit card limit. It carries a separate, higher APR (often 25–30%), begins accruing interest immediately with no grace period, and includes an upfront fee (typically 3–5%). A balance transfer moves debt from a high-rate card to one offering a 0% promotional APR for a defined period — a powerful debt reduction tool, but only if you pay off the balance before the promo period ends.',
          },
          questions: [
            {
              id: 'p5l6c3q1',
              conceptId: 'p5l6c3',
              prompt:
                'What makes a credit card cash advance more expensive than a regular purchase on the same card?',
              format: 'multiple_choice',
              options: [
                'Cash advances have a higher credit limit',
                'Cash advances charge a higher APR, have no grace period, and include an upfront fee',
                'Cash advances are reported differently to credit bureaus',
                'Cash advances require a credit check each time',
              ],
              correctAnswer:
                'Cash advances charge a higher APR, have no grace period, and include an upfront fee',
              explanationCorrect:
                'Triple cost structure: higher rate (often 25–30%+), interest starts on day one (no 21-day grace period), and a 3–5% fee on the amount advanced. A $1,000 cash advance could cost $50 in fees plus expensive interest from the first day — far pricier than any purchase.',
              explanationIncorrect:
                'Cash advances are more expensive in three simultaneous ways: the APR is higher than for purchases, there is no grace period so interest accrues immediately, and an upfront percentage fee is charged. Never use a cash advance unless it is a true financial emergency.',
              difficulty: 2,
            },
            {
              id: 'p5l6c3q2',
              conceptId: 'p5l6c3',
              prompt:
                'The greatest risk of a 0% APR balance transfer offer is failing to pay off the balance before the ___ period ends.',
              format: 'fill_blank',
              correctAnswer: 'promotional',
              explanationCorrect:
                'When the promotional period expires (typically 12–21 months), the remaining balance converts to the card\'s regular APR — often 20%+ — which can be applied retroactively in some cases. The strategy only works if you commit to paying down the full balance before the clock runs out.',
              explanationIncorrect:
                'The correct answer is "promotional." Balance transfers offer 0% for a limited promotional window. After it expires, the standard APR kicks in on any remaining balance. Treating the promo period as free money without a payoff plan leads to the same high-rate problem you started with.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 7: Building Credit From Scratch
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-building-credit',
      pathId: 'path-credit-debt',
      title: 'Building Credit From Scratch',
      order: 7,
      concepts: [
        {
          id: 'p5l7c1',
          title: 'Secured Credit Cards',
          teachingCard: {
            explanation:
              'A secured credit card requires a cash deposit — usually $200–$500 — which becomes your credit limit. Because the bank holds your money as collateral, approval is nearly guaranteed regardless of credit history. The card reports to all three bureaus exactly like a regular card, building your credit score with every on-time payment. After 12–18 months of responsible use, most issuers graduate you to an unsecured card and return the deposit.',
            example:
              'You deposit $300, receive a $300-limit card, charge $30–$60/month on it, pay the full balance monthly, and within a year have a credit score that qualifies you for better, unsecured cards.',
          },
          questions: [
            {
              id: 'p5l7c1q1',
              conceptId: 'p5l7c1',
              prompt:
                'A secured credit card requires a cash deposit because:',
              format: 'multiple_choice',
              options: [
                'The deposit earns high interest for the cardholder',
                'The deposit acts as collateral, reducing the lender\'s risk so they can approve applicants with no credit history',
                'It prevents cardholders from overspending',
                'Federal law requires all first credit cards to be secured',
              ],
              correctAnswer:
                'The deposit acts as collateral, reducing the lender\'s risk so they can approve applicants with no credit history',
              explanationCorrect:
                'With no credit history, issuers have no evidence you will repay. The deposit eliminates their risk — if you default, they keep the deposit. This is why secured cards are the most reliable entry point for people starting from zero credit.',
              explanationIncorrect:
                'The deposit is about risk reduction for the lender, not spending limits or federal law. It removes the issuer\'s default risk, enabling them to approve applicants who would otherwise be denied. Your deposit is held in reserve — typically in a savings account — while you use the card.',
              difficulty: 1,
            },
            {
              id: 'p5l7c1q2',
              conceptId: 'p5l7c1',
              prompt:
                'FICO requires at least ___ months of credit activity before it can generate a score.',
              format: 'fill_blank',
              correctAnswer: '6',
              explanationCorrect:
                'You need at least one account open for 6 months and at least one account reported to the bureau within the past 6 months before a FICO score can be calculated. Before that, you are "credit invisible." A secured card used responsibly for 6 months gives you your first score.',
              explanationIncorrect:
                'The correct answer is 6. Six months of credit history with a reporting account is the minimum FICO needs. This is why starting with a secured card and using it for at least 6 months is the most direct path to an initial credit score.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p5l7c2',
          title: 'Becoming an Authorized User',
          teachingCard: {
            explanation:
              'When someone adds you as an authorized user on their credit card account, that account\'s history — including age, payment record, and credit limit — can appear on your credit report. If the account is old, has a clean payment history, and low utilization, being added can significantly boost your score. You do not even need to use the card; just being listed is enough. The primary cardholder remains solely responsible for the debt.',
          },
          questions: [
            {
              id: 'p5l7c2q1',
              conceptId: 'p5l7c2',
              prompt:
                'Being added as an authorized user on a family member\'s 10-year-old credit card account in good standing can help your credit by:',
              format: 'multiple_choice',
              options: [
                'Giving you a separate credit limit in your own name',
                'Adding the account\'s positive history to your credit report, potentially boosting your score and average account age',
                'Eliminating your existing negative marks',
                'Making you jointly liable for all future charges',
              ],
              correctAnswer:
                'Adding the account\'s positive history to your credit report, potentially boosting your score and average account age',
              explanationCorrect:
                'The account\'s age, on-time payment history, and available limit all flow onto your report. A 10-year account with no late payments and low utilization can meaningfully raise your score. You do not need to use the card — being listed is sufficient.',
              explanationIncorrect:
                'As an authorized user, you are not liable for the debt and do not have a separate credit line in your name. The benefit is purely informational: the account\'s history appears on your report, improving your profile if the account is in good standing.',
              difficulty: 2,
            },
            {
              id: 'p5l7c2q2',
              conceptId: 'p5l7c2',
              prompt:
                'As an authorized user, you ___ responsible for paying the credit card balance.',
              format: 'fill_blank',
              correctAnswer: 'are not',
              explanationCorrect:
                'The primary cardholder is solely responsible for repayment. As an authorized user, you gain credit reporting benefits without legal debt liability. This is why it is commonly done between parents and children building credit.',
              explanationIncorrect:
                'The correct answer is "are not." Authorized users are not legally obligated to pay the balance — only the primary account holder is. This makes it a low-risk way for a trusted person to help you build credit history.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l7c3',
          title: 'Credit Builder Loans',
          teachingCard: {
            explanation:
              'A credit builder loan works in reverse of a typical loan: instead of receiving money upfront, you make monthly payments into a locked savings account, and receive the accumulated funds at the end of the loan term. Each payment is reported to credit bureaus, building a payment history. Credit unions, community banks, and platforms like Self.inc offer them. They serve double duty: building credit and forced savings simultaneously.',
            example:
              'You take a $1,000 credit builder loan over 12 months at $90/month. You make payments monthly, and at month 12 you receive ~$1,000 in savings. Meanwhile, 12 months of on-time payments appear on your credit report.',
          },
          questions: [
            {
              id: 'p5l7c3q1',
              conceptId: 'p5l7c3',
              prompt: 'A credit builder loan differs from a traditional loan because:',
              format: 'multiple_choice',
              options: [
                'It has no interest charges',
                'You do not receive the funds upfront — the money is held until you complete all payments',
                'Only the government offers credit builder loans',
                'It requires an existing credit score of at least 580',
              ],
              correctAnswer:
                'You do not receive the funds upfront — the money is held until you complete all payments',
              explanationCorrect:
                'Traditional loans give you money now, and you repay later. Credit builder loans do the opposite: you pay in, the lender holds it, you receive the savings at the end. The purpose is not the money — it is the 12 months of reported on-time payments.',
              explanationIncorrect:
                'The defining feature of a credit builder loan is reversed cash flow. You pay first, receive later. This structure eliminates the lender\'s default risk (they already have your money) while letting you build a clean payment history.',
              difficulty: 1,
            },
            {
              id: 'p5l7c3q2',
              conceptId: 'p5l7c3',
              prompt:
                'Credit builder loans build credit primarily by creating a history of on-time ___ reported to credit bureaus.',
              format: 'fill_blank',
              correctAnswer: 'payments',
              explanationCorrect:
                'Payment history is the single largest factor in your FICO score at 35%. A credit builder loan creates exactly that: a documented series of on-time payments with no actual loan risk to the lender and minimal risk to you.',
              explanationIncorrect:
                'The correct answer is "payments." Specifically on-time payments — the 35% FICO factor. Each monthly credit builder loan payment is reported, and 12 months of them gives credit bureaus exactly the track record they need to generate and improve your score.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // LESSON 8: Debt Consolidation
    // ─────────────────────────────────────────────────────────────
    {
      id: 'lesson-debt-consolidation',
      pathId: 'path-credit-debt',
      title: 'Debt Consolidation',
      order: 8,
      concepts: [
        {
          id: 'p5l8c1',
          title: 'How Debt Consolidation Works',
          teachingCard: {
            explanation:
              'Debt consolidation combines multiple debts — typically high-rate credit cards — into a single loan with one monthly payment and, ideally, a lower interest rate. Common vehicles include personal loans, balance transfer cards, and home equity products. Consolidation simplifies repayment and can reduce total interest paid, but it does not reduce the principal owed. The underlying spending habits that created the debt must change, or the credit cards will be run back up.',
            example:
              'Three credit cards at 22%, 24%, and 19% APR are consolidated into a personal loan at 12% APR. Monthly payments drop, total interest saved over the payoff period can be thousands of dollars.',
          },
          questions: [
            {
              id: 'p5l8c1q1',
              conceptId: 'p5l8c1',
              prompt:
                'The primary financial benefit of debt consolidation is:',
              format: 'multiple_choice',
              options: [
                'It eliminates a portion of the principal owed',
                'It can reduce the interest rate on existing debt, lowering total cost',
                'It improves your credit score immediately and guaranteed',
                'Creditors are required to stop charging interest once you consolidate',
              ],
              correctAnswer:
                'It can reduce the interest rate on existing debt, lowering total cost',
              explanationCorrect:
                'Consolidation does not erase what you owe — it restructures it at a potentially lower rate. If your credit card APRs average 22% and a consolidation loan costs 12%, you save the 10% spread on every dollar of balance for the duration of the loan.',
              explanationIncorrect:
                'Consolidation restructures debt; it does not reduce the principal. The benefit is a lower interest rate, which reduces how much you pay over time. Principal remains unchanged unless you negotiate a settlement (which is a different and credit-damaging approach).',
              difficulty: 1,
            },
            {
              id: 'p5l8c1q2',
              conceptId: 'p5l8c1',
              prompt:
                'After consolidating credit card debt into a personal loan, the greatest behavioral risk is ___ the credit cards back up.',
              format: 'fill_blank',
              correctAnswer: 'running',
              explanationCorrect:
                'Consolidation clears the credit card balances but leaves the credit lines open. Without addressing the spending habits that created the debt, people often accumulate new card balances while also repaying the consolidation loan — doubling their total debt. Consolidation is a tool, not a cure.',
              explanationIncorrect:
                'The correct answer is "running" — as in running up the credit card balances again. Consolidation only works if the now-empty cards are kept at zero. Otherwise you end up with the original debt on the personal loan plus new debt on the cards.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l8c2',
          title: 'Home Equity and the Collateral Risk',
          teachingCard: {
            explanation:
              'Home equity loans and HELOCs (Home Equity Lines of Credit) can offer low interest rates for debt consolidation because your home secures the loan. However, this converts unsecured debt (credit cards) into secured debt backed by your home. Miss payments on a credit card and you hurt your credit; miss payments on a home equity loan and you risk foreclosure. The lower rate comes with significantly higher stakes.',
            example:
              'Consolidating $30,000 in credit cards into a home equity loan at 8% saves money versus 22% APRs — but if you lose your job and cannot make payments, the lender can foreclose on your house.',
          },
          questions: [
            {
              id: 'p5l8c2q1',
              conceptId: 'p5l8c2',
              prompt:
                'Using a home equity loan to consolidate credit card debt is uniquely risky because:',
              format: 'multiple_choice',
              options: [
                'Home equity loans have higher rates than credit cards',
                'It converts unsecured debt into debt secured by your home, making default potentially result in foreclosure',
                'Home equity loans cannot be used for debt consolidation',
                'The IRS taxes the full loan amount as income',
              ],
              correctAnswer:
                'It converts unsecured debt into debt secured by your home, making default potentially result in foreclosure',
              explanationCorrect:
                'Credit card issuers have limited recourse if you default — they can damage your credit and sue for judgment, but they cannot take your home. A home equity lender can. Trading unsecured risk for home-secured risk means the consequences of financial hardship are far more severe.',
              explanationIncorrect:
                'The unique danger of home equity consolidation is not the rate — it is the collateral. Credit card companies cannot take your house if you default. A home equity lender can. Think carefully before pledging your home to pay off consumer debt.',
              difficulty: 2,
            },
            {
              id: 'p5l8c2q2',
              conceptId: 'p5l8c2',
              prompt:
                'Credit card debt is called ___ because there is no asset backing it that the lender can seize if you default.',
              format: 'fill_blank',
              correctAnswer: 'unsecured',
              explanationCorrect:
                'Unsecured debt has no collateral. The lender\'s recourse is limited to damaging your credit, charging off the debt, and potentially suing. Home equity loans are secured — the house is the collateral. This distinction explains why credit card rates are far higher than home equity rates.',
              explanationIncorrect:
                'The correct answer is "unsecured." Without collateral, lenders charge higher rates to compensate for the risk they cannot recover losses through asset seizure. Secured loans are cheaper precisely because the lender has something to take back.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p5l8c3',
          title: 'Debt Settlement and Debt Management Plans',
          teachingCard: {
            explanation:
              'Debt settlement involves negotiating with creditors to accept less than the full amount owed — typically after you have stopped paying, severely damaging your credit. Forgiven debt is generally taxable income unless you qualify for an insolvency exemption. A Debt Management Plan (DMP), offered through nonprofit credit counseling agencies, pays the full balance but at negotiated lower rates through a structured monthly payment over 3–5 years. DMPs cost far less and do far less credit damage than settlement.',
            example:
              'A $20,000 debt settled for $12,000 saves $8,000 but the $8,000 forgiven may be reported to the IRS as income. The same debt in a DMP is paid in full at a reduced rate — credit damage is minimal and there is no tax event.',
          },
          questions: [
            {
              id: 'p5l8c3q1',
              conceptId: 'p5l8c3',
              prompt:
                'Debt settlement differs from a Debt Management Plan primarily because settlement:',
              format: 'multiple_choice',
              options: [
                'Is offered only by government agencies',
                'Pays less than the full balance owed, causing significant credit damage and potential tax liability on forgiven amounts',
                'Has lower fees than a DMP',
                'Is only available for student loans',
              ],
              correctAnswer:
                'Pays less than the full balance owed, causing significant credit damage and potential tax liability on forgiven amounts',
              explanationCorrect:
                'Settlement resolves debt for less than owed but requires you to stop paying first (to make creditors negotiate), which severely damages credit. The forgiven amount is typically taxable. DMPs pay in full, preserve credit better, and carry a small monthly fee through a nonprofit agency.',
              explanationIncorrect:
                'The defining difference is how much gets paid: settlement = less than full balance (high credit damage, possible tax bill). DMP = full balance at reduced rate (lower credit damage, no tax event). Settlement is a financial distress measure, not a smart savings strategy.',
              difficulty: 2,
            },
            {
              id: 'p5l8c3q2',
              conceptId: 'p5l8c3',
              prompt:
                'Money forgiven through debt settlement is generally considered ___ income by the IRS.',
              format: 'fill_blank',
              correctAnswer: 'taxable',
              explanationCorrect:
                'When a creditor forgives $8,000 of a $20,000 debt, the IRS treats that $8,000 as income you received — and you may owe taxes on it. The exception is if you can demonstrate you were insolvent (liabilities exceeded assets) at the time of settlement.',
              explanationIncorrect:
                'The correct answer is "taxable." Forgiven debt is income in the eyes of the IRS, and creditors issue a 1099-C for amounts forgiven over $600. This hidden tax bill surprises many people who pursue settlement — always consult a tax professional before settling.',
              difficulty: 3,
            },
          ],
        },
      ],
    },
  ],
};
