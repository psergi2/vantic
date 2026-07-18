import { Path } from '../../types';

export const investingFoundations: Path = {
  id: 'path-investing',
  title: 'Investing Foundations',
  order: 2,
  lessons: [
    // ─────────────────────────────────────────
    // LESSON 1: Index Funds & the S&P 500
    // ─────────────────────────────────────────
    {
      id: 'lesson-index-funds',
      pathId: 'path-investing',
      title: 'Index Funds & the S&P 500',
      order: 1,
      concepts: [
        {
          id: 'p2l1c1',
          title: 'What Is the S&P 500?',
          teachingCard: {
            explanation:
              'The S&P 500 is a market-capitalization-weighted index of approximately 500 of the largest publicly traded US companies — including Apple, Microsoft, Amazon, Nvidia, and Alphabet. It covers roughly 80% of the total US stock market value and is widely regarded as the best single barometer of the US economy. When you hear "the market was up 1% today," it is almost always the S&P 500 being referenced.',
            example:
              'A company with a $3 trillion market cap (like Apple at its peak) has a much larger weight in the S&P 500 than a company worth $10 billion. A 5% move in Apple affects the index far more than a 5% move in a smaller company.',
          },
          questions: [
            {
              id: 'p2l1c1q1',
              conceptId: 'p2l1c1',
              prompt: 'The S&P 500 tracks approximately 500 of the largest US companies weighted by their:',
              format: 'multiple_choice',
              options: [
                'Stock price',
                'Annual revenue',
                'Market capitalization',
                'Number of employees',
              ],
              correctAnswer: 'Market capitalization',
              explanationCorrect:
                'The S&P 500 is market-cap-weighted, meaning larger companies have a bigger influence on the index. Market cap equals share price multiplied by total shares outstanding. This weighting means the index reflects real economic weight, not just a simple average of 500 stock prices.',
              explanationIncorrect:
                'The S&P 500 weights companies by market capitalization — share price times shares outstanding. This makes it a true reflection of where money is concentrated in the US economy. A $3 trillion company moves the needle far more than a $10 billion one.',
              difficulty: 1,
            },
            {
              id: 'p2l1c1q2',
              conceptId: 'p2l1c1',
              prompt:
                'The S&P 500 represents approximately ___ percent of total US stock market value.',
              format: 'fill_blank',
              correctAnswer: '80',
              explanationCorrect:
                'The S&P 500 covers roughly 80% of the investable US equity market by value. It is not every US stock, but the 500 (or so) largest ones dominate total market value. Owning an S&P 500 index fund gives you meaningful exposure to the US economy with a single investment.',
              explanationIncorrect:
                'About 80% of US stock market value is covered by the S&P 500. The remaining 20% is in mid-cap and small-cap stocks. Total market index funds capture all of it, but the S&P 500 alone dominates in terms of economic weight.',
              difficulty: 2,
            },
            {
              id: 'p2l1c1q3',
              conceptId: 'p2l1c1',
              prompt:
                'Which best describes the long-run average annual return of the S&P 500 before inflation?',
              format: 'multiple_choice',
              options: ['3–4%', '6–7%', '10–11%', '15–18%'],
              correctAnswer: '10–11%',
              explanationCorrect:
                'Over long periods, the S&P 500 has returned approximately 10–11% annually before inflation. After adjusting for inflation (~3%), the real return is roughly 7–8%. Individual years vary wildly — it lost 38% in 2008 and gained 32% in 2013 — but the long-run average is remarkably consistent.',
              explanationIncorrect:
                'The S&P 500\'s long-run nominal average is about 10–11%. Real (inflation-adjusted) returns are closer to 7–8%. These averages only manifest over long holding periods — short-term returns vary enormously. Staying invested through downturns is how the average is earned.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l1c2',
          title: 'What Is an Index Fund?',
          teachingCard: {
            explanation:
              'An index fund is a type of mutual fund or ETF that passively replicates the holdings of a specific index, like the S&P 500, rather than trying to pick winning stocks. Because there is no expensive research team or frequent trading, index funds carry dramatically lower fees. Decades of research show that the majority of actively managed funds underperform their benchmark index over long periods — primarily due to fees.',
            example:
              'Vanguard\'s S&P 500 ETF (VOO) holds all 500 stocks in the index in the same proportions, charges 0.03% per year, and automatically adjusts when the index changes. You own a slice of the entire US large-cap economy for $3 per $10,000 invested per year.',
          },
          questions: [
            {
              id: 'p2l1c2q1',
              conceptId: 'p2l1c2',
              prompt:
                'An index fund is described as "passive" because it ___ the index rather than trying to beat it.',
              format: 'fill_blank',
              correctAnswer: 'tracks',
              explanationCorrect:
                'A passive fund tracks its benchmark index by holding the same securities in the same proportions. No manager is deciding which stocks to buy or sell. This eliminates active management costs and the underperformance that typically accompanies stock-picking.',
              explanationIncorrect:
                'Index funds track — they replicate the index mechanically. Active funds try to beat the index by selecting securities. The irony is that most active funds fail to beat the index after fees, making the passive approach more effective for most investors.',
              difficulty: 1,
            },
            {
              id: 'p2l1c2q2',
              conceptId: 'p2l1c2',
              prompt:
                'According to long-term SPIVA research, roughly what percentage of actively managed US large-cap funds underperform the S&P 500 over 15 years?',
              format: 'multiple_choice',
              options: ['20–30%', '40–50%', '60–70%', '80–90%'],
              correctAnswer: '80–90%',
              explanationCorrect:
                'SPIVA (S&P Indices Versus Active) research consistently shows that 80–90% of actively managed US large-cap funds underperform the S&P 500 over 15-year periods. Higher fees, trading costs, and the difficulty of consistently outsmarting the market all contribute to this persistent underperformance.',
              explanationIncorrect:
                '80–90% of active funds lose to the index over 15 years. The fund industry is full of skilled analysts, yet most fail to consistently beat the market after fees. This data is the primary argument for index investing — it is not defeatism, it is math.',
              difficulty: 2,
            },
            {
              id: 'p2l1c2q3',
              conceptId: 'p2l1c2',
              prompt:
                'You invest $10,000 in Fund A with a 0.03% expense ratio and $10,000 in Fund B with a 1.0% expense ratio. Assuming identical gross returns, after one year Fund A pays approximately ___ in fees versus Fund B\'s $100.',
              format: 'fill_blank',
              correctAnswer: '$3',
              explanationCorrect:
                '$10,000 × 0.0003 = $3 versus $10,000 × 0.01 = $100. That $97 difference in year one compounds over decades — on a growing portfolio, the 0.97% fee gap can cost over $100,000 in final wealth over 30 years. Expense ratios are the single most controllable variable in long-term investing.',
              explanationIncorrect:
                '0.03% of $10,000 is $3. Compare to $100 for a 1% fund. The first-year difference looks small, but compounded over 30 years on a portfolio growing to $100,000+, the gap in fees taken becomes enormous. Low costs are the most reliable predictor of fund outperformance.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l1c3',
          title: 'ETFs vs. Mutual Funds',
          teachingCard: {
            explanation:
              'Index funds come in two wrappers: traditional mutual funds and exchange-traded funds (ETFs). Mutual funds are priced once per day at market close; ETFs trade throughout the day on exchanges like stocks. Both can track the same index with similar expense ratios, but ETFs have no investment minimums, offer intraday liquidity, and are generally more tax-efficient in taxable accounts.',
            example:
              'Vanguard\'s S&P 500 mutual fund (VFIAX) requires a $3,000 minimum investment. Its ETF equivalent (VOO) can be purchased for the price of one share — about $500 — or in fractional shares at some brokers. The underlying holdings and expense ratio (0.03%) are essentially identical.',
          },
          questions: [
            {
              id: 'p2l1c3q1',
              conceptId: 'p2l1c3',
              prompt:
                'Unlike mutual funds, ETFs can be bought and sold at any time during:',
              format: 'multiple_choice',
              options: [
                'Market close only',
                'Trading hours on stock exchanges',
                'The weekend after markets close',
                'Only during IPO windows',
              ],
              correctAnswer: 'Trading hours on stock exchanges',
              explanationCorrect:
                'ETFs trade on exchanges throughout the trading day, just like individual stocks. This gives investors intraday flexibility to buy or sell at current market prices. Mutual funds are priced once per day at their net asset value (NAV) calculated after the market closes.',
              explanationIncorrect:
                'ETFs trade during market hours on exchanges, giving you real-time pricing and flexibility. Mutual funds settle at end-of-day NAV. For long-term index investing, this difference is minor — but ETFs\' intraday trading and typically lower minimums make them accessible to more investors.',
              difficulty: 1,
            },
            {
              id: 'p2l1c3q2',
              conceptId: 'p2l1c3',
              prompt:
                'In a taxable brokerage account, ETFs are generally more tax-efficient than mutual funds because ETFs rarely distribute ___ gains to shareholders.',
              format: 'fill_blank',
              correctAnswer: 'capital',
              explanationCorrect:
                'ETFs use an "in-kind" creation and redemption mechanism that allows them to avoid selling securities (and triggering capital gains) when investors exit. Mutual funds must sell holdings to meet redemptions, which can create taxable capital gains distributed to all shareholders — even those who did not sell.',
              explanationIncorrect:
                'ETFs rarely distribute capital gains because of how they handle investor redemptions — through in-kind transfers rather than selling securities. Mutual funds sell securities to meet redemptions, which generates gains that all shareholders must pay tax on. ETFs are the more tax-efficient choice in taxable accounts.',
              difficulty: 3,
            },
            {
              id: 'p2l1c3q3',
              conceptId: 'p2l1c3',
              prompt:
                'For a long-term investor in a tax-advantaged account (like a 401k or IRA), the primary decision factor between an ETF and an equivalent mutual fund tracking the same index should be:',
              format: 'multiple_choice',
              options: [
                'Which one has intraday trading capability',
                'Which one has the lower expense ratio and minimum investment',
                'Which one is more widely advertised',
                'Which one the brokerage recommends',
              ],
              correctAnswer: 'Which one has the lower expense ratio and minimum investment',
              explanationCorrect:
                'In a tax-advantaged account, tax efficiency differences disappear. What remains is the expense ratio (which directly reduces your returns every year) and minimum investment (which affects access). A 0.01% difference in expense ratio can amount to tens of thousands of dollars over a 30-year holding period.',
              explanationIncorrect:
                'Inside a tax-advantaged account, the tax efficiency advantage of ETFs is irrelevant. Focus on the expense ratio and minimums. A fund with a 0.01% lower expense ratio than an equivalent fund produces meaningfully more wealth over decades due to compounding.',
              difficulty: 2,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 2: Roth IRA vs. 401(k)
    // ─────────────────────────────────────────
    {
      id: 'lesson-roth-401k',
      pathId: 'path-investing',
      title: 'Roth IRA vs. 401(k)',
      order: 2,
      concepts: [
        {
          id: 'p2l2c1',
          title: 'Tax-Deferred vs. Tax-Free Growth',
          teachingCard: {
            explanation:
              'Traditional 401(k) and Traditional IRA contributions are made with pre-tax dollars, reducing your taxable income today but creating a tax bill when you withdraw in retirement. Roth accounts (Roth IRA and Roth 401k) use after-tax contributions — no upfront deduction, but all growth and qualified withdrawals are completely tax-free. The core bet: will you be in a higher or lower tax bracket in retirement?',
            example:
              'A 28-year-old earning $65,000 contributes $5,000 to a Roth IRA. At retirement, that $5,000 might grow to $80,000 — and the full $80,000 comes out completely tax-free. In a Traditional IRA, that same $80,000 would be taxed at whatever rate applies in retirement.',
          },
          questions: [
            {
              id: 'p2l2c1q1',
              conceptId: 'p2l2c1',
              prompt:
                'A Traditional 401(k) reduces your ___ income today but requires you to pay taxes on withdrawals in retirement.',
              format: 'fill_blank',
              correctAnswer: 'taxable',
              explanationCorrect:
                'Traditional 401(k) contributions are pre-tax — they lower your taxable income in the year of contribution. You defer the tax, not eliminate it. When you withdraw in retirement, those distributions are taxed as ordinary income.',
              explanationIncorrect:
                'Traditional 401(k) contributions reduce taxable income now. The tax is deferred, not forgiven — you will owe income tax on every dollar withdrawn in retirement, including all growth over the years.',
              difficulty: 1,
            },
            {
              id: 'p2l2c1q2',
              conceptId: 'p2l2c1',
              prompt:
                'A Roth IRA is most advantageous when you expect your tax rate in retirement to be ___ than your current rate.',
              format: 'fill_blank',
              correctAnswer: 'higher',
              explanationCorrect:
                'If your retirement tax rate will be higher than today\'s, paying taxes now (Roth) is smarter than paying taxes later (Traditional). Young earners early in their careers often have lower current rates and expect income to grow — making Roth accounts particularly compelling.',
              explanationIncorrect:
                'Roth wins when you will be taxed more later. Pay a lower rate now on contributions, then enjoy tax-free withdrawals when your rate would have been higher. For young earners in lower brackets who expect income growth, Roth is typically the right choice.',
              difficulty: 2,
            },
            {
              id: 'p2l2c1q3',
              conceptId: 'p2l2c1',
              prompt:
                'Your employer offers a 401(k) with a 5% match. You currently contribute 2%. The financially optimal immediate action is:',
              format: 'multiple_choice',
              options: [
                'Keep contributing 2% and open a Roth IRA instead',
                'Increase contributions to at least 5% to capture the full employer match',
                'Stop contributing and pay off all debt first',
                'Max out the 401(k) at $23,000 before doing anything else',
              ],
              correctAnswer:
                'Increase contributions to at least 5% to capture the full employer match',
              explanationCorrect:
                'An employer match is an instant 100% return on the matched portion — no investment can beat that. Contributing less than the match amount is leaving free compensation on the table. Always contribute enough to capture the full match before allocating money anywhere else.',
              explanationIncorrect:
                'The employer match is a 100% immediate return on every dollar contributed up to the match threshold. No HYSA, no index fund, no debt payoff delivers a guaranteed return of that magnitude. Capture the full match first — always.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l2c2',
          title: 'Contribution Limits and Income Restrictions',
          teachingCard: {
            explanation:
              'In 2024, the 401(k) contribution limit is $23,000 per year ($30,500 if you are 50 or older). The Roth IRA limit is $7,000 ($8,000 if 50+). However, Roth IRA eligibility phases out at higher incomes — in 2024, the phase-out begins at $146,000 for single filers and $230,000 for married filing jointly. High earners can use the "backdoor Roth" strategy to contribute regardless of income.',
            example:
              'A single filer earning $160,000 in 2024 cannot contribute directly to a Roth IRA (income is in the phase-out zone). The backdoor Roth: contribute $7,000 to a non-deductible Traditional IRA, then immediately convert it to a Roth IRA. Completely legal and widely used.',
          },
          questions: [
            {
              id: 'p2l2c2q1',
              conceptId: 'p2l2c2',
              prompt:
                'In 2024, the annual employee contribution limit for a 401(k) is:',
              format: 'multiple_choice',
              options: ['$7,000', '$14,000', '$23,000', '$66,000'],
              correctAnswer: '$23,000',
              explanationCorrect:
                'The 2024 employee 401(k) contribution limit is $23,000 ($30,500 if age 50+). This is the amount you can elect to defer from your paycheck. Employer contributions (matches and profit-sharing) are on top of this limit, subject to a combined cap.',
              explanationIncorrect:
                'The 2024 employee contribution limit for a 401(k) is $23,000. The Roth IRA limit is much lower at $7,000. If your employer matches contributions, that match is additional and does not count against your $23,000 limit.',
              difficulty: 1,
            },
            {
              id: 'p2l2c2q2',
              conceptId: 'p2l2c2',
              prompt:
                'When your income exceeds the Roth IRA limit, one legal workaround is the "___ Roth" strategy.',
              format: 'fill_blank',
              correctAnswer: 'backdoor',
              explanationCorrect:
                'The backdoor Roth involves contributing to a non-deductible Traditional IRA and immediately converting it to a Roth IRA. There is no income limit on Traditional IRA contributions or Roth conversions, making this a perfectly legal strategy for high earners.',
              explanationIncorrect:
                'The backdoor Roth is the workaround for high earners who exceed Roth IRA income limits. Contribute to a non-deductible Traditional IRA, then convert immediately. The conversion is taxable only if there are pre-tax funds in any Traditional IRA (the pro-rata rule applies).',
              difficulty: 3,
            },
            {
              id: 'p2l2c2q3',
              conceptId: 'p2l2c2',
              prompt:
                'Roth IRA contributions (not earnings) can be withdrawn at any age without taxes or penalties because:',
              format: 'multiple_choice',
              options: [
                'The IRS does not track Roth contributions',
                'They were made with money you already paid taxes on',
                'Roth accounts are not subject to tax law',
                'Only accounts over 10 years old have this flexibility',
              ],
              correctAnswer: 'They were made with money you already paid taxes on',
              explanationCorrect:
                'Roth contributions are after-tax dollars — you already paid income tax on them before investing. Since the government has already collected its share, there is no additional tax or penalty when you take the contribution back out. This makes the Roth IRA uniquely flexible as both a retirement and emergency savings vehicle.',
              explanationIncorrect:
                'Roth contributions use money that was already taxed. The IRS has no further claim on those specific dollars. This is why contributions (not earnings) can come back out at any time penalty-free — the tax was already collected, so returning that principal creates no new taxable event.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l2c3',
          title: 'Required Minimum Distributions and Withdrawal Rules',
          teachingCard: {
            explanation:
              'Traditional 401(k)s and Traditional IRAs require you to take Required Minimum Distributions (RMDs) starting at age 73 (per the SECURE 2.0 Act). This forces taxable withdrawals whether you need the money or not. Roth IRAs have no RMDs during the owner\'s lifetime, giving you full control over your withdrawal timing in retirement. Roth 401(k)s previously had RMDs, but SECURE 2.0 eliminated them starting in 2024.',
            example:
              'At 75 with a $1.5 million Traditional IRA, you are required to withdraw roughly $60,000+ per year whether you need it or not — creating a significant tax bill. A Roth IRA of the same size has no required withdrawal, letting the full balance compound tax-free for as long as you wish.',
          },
          questions: [
            {
              id: 'p2l2c3q1',
              conceptId: 'p2l2c3',
              prompt:
                'Required Minimum Distributions (RMDs) apply to Traditional IRAs and 401(k)s starting at age ___.',
              format: 'fill_blank',
              correctAnswer: '73',
              explanationCorrect:
                'Under the SECURE 2.0 Act, RMDs begin at age 73 (and will rise to 75 by 2033). These mandatory withdrawals are taxed as ordinary income and are designed to ensure the government eventually collects taxes on the tax-deferred savings.',
              explanationIncorrect:
                'RMDs start at age 73 under SECURE 2.0. Failing to take them triggers a 25% excise tax on the amount that should have been withdrawn. Traditional accounts defer taxes — but the IRS ensures it eventually collects through mandatory distributions.',
              difficulty: 2,
            },
            {
              id: 'p2l2c3q2',
              conceptId: 'p2l2c3',
              prompt:
                'Roth IRAs have no RMDs during the owner\'s lifetime, making them ideal for:',
              format: 'multiple_choice',
              options: [
                'People who want to access money before age 59½',
                'Leaving wealth to heirs tax-free and maximizing tax-free compounding in retirement',
                'Avoiding the need to file taxes in retirement',
                'Keeping savings out of FDIC-insured accounts',
              ],
              correctAnswer:
                'Leaving wealth to heirs tax-free and maximizing tax-free compounding in retirement',
              explanationCorrect:
                'With no RMDs, a Roth IRA can compound tax-free for your entire lifetime. If you do not need the money, it passes to heirs, who also benefit from years of tax-free growth. Inherited Roth IRAs are subject to a 10-year withdrawal rule for most non-spouse beneficiaries, but no income tax on distributions.',
              explanationIncorrect:
                'No RMDs means no forced liquidation. You can let a Roth IRA compound for your entire life and pass a fully grown, tax-free account to heirs. This estate planning advantage, combined with tax-free growth, makes the Roth IRA particularly powerful for wealth transfer.',
              difficulty: 3,
            },
            {
              id: 'p2l2c3q3',
              conceptId: 'p2l2c3',
              prompt:
                'Roth IRA earnings (not contributions) can be withdrawn tax-free and penalty-free after age 59½, provided the account has been open for at least ___ years.',
              format: 'fill_blank',
              correctAnswer: '5',
              explanationCorrect:
                'The five-year rule requires that a Roth IRA be at least five years old (from January 1 of the tax year of the first contribution) before earnings can come out tax-free. The age-59½ requirement and the five-year rule must both be satisfied for a fully qualified distribution.',
              explanationIncorrect:
                'The five-year rule is the second condition for tax-free earnings withdrawals. Age 59½ alone is not enough — the account must also have been funded for at least five years. Starting a Roth IRA as early as possible starts this clock running.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 3: Compound Interest
    // ─────────────────────────────────────────
    {
      id: 'lesson-compound-interest',
      pathId: 'path-investing',
      title: 'Compound Interest',
      order: 3,
      concepts: [
        {
          id: 'p2l3c1',
          title: 'How Compound Interest Works',
          teachingCard: {
            explanation:
              'Compound interest means earning returns not just on your original principal, but on all the accumulated returns as well. Each year, your balance grows, and the next year\'s return is calculated on that larger number. The result is exponential, not linear, growth — which is why the same investment produces dramatically more in year 30 than in year 10.',
            example:
              '$5,000 invested at 7% annual return: after 10 years you have $9,836. After 20 years, $19,348. After 30 years, $38,061. You invested $5,000 once and ended up with $38,061 — the extra $33,061 came from compound growth, not new contributions.',
          },
          questions: [
            {
              id: 'p2l3c1q1',
              conceptId: 'p2l3c1',
              prompt:
                'Compound interest differs from simple interest because it earns returns on both the principal and accumulated ___.',
              format: 'fill_blank',
              correctAnswer: 'interest',
              explanationCorrect:
                'Simple interest only grows the original principal. Compound interest grows the principal plus all previously earned interest — so each period\'s return is calculated on a larger base. This creates accelerating growth over time.',
              explanationIncorrect:
                'Compound interest grows the principal plus all previous interest. Simple interest only grows the original amount. Over long periods, the difference is enormous — compound growth accelerates while simple growth stays linear.',
              difficulty: 1,
            },
            {
              id: 'p2l3c1q2',
              conceptId: 'p2l3c1',
              prompt:
                'You invest $1,000 at 8% annual return. After 10 years, approximately how much do you have?',
              format: 'multiple_choice',
              options: ['$1,800', '$2,159', '$2,800', '$3,200'],
              correctAnswer: '$2,159',
              explanationCorrect:
                '$1,000 × (1.08)^10 = $2,159. Your $1,000 has more than doubled without a single additional contribution. The formula P × (1 + r)^n captures how compound growth accelerates — by year 10, you are earning 8% on $1,999, not just the original $1,000.',
              explanationIncorrect:
                '$1,000 × (1.08)^10 = approximately $2,159. After 20 years at the same rate: $4,661. After 30 years: $10,063. Each decade roughly doubles the previous result — this is what compound growth actually looks like when you let time work.',
              difficulty: 2,
            },
            {
              id: 'p2l3c1q3',
              conceptId: 'p2l3c1',
              prompt:
                'Compound interest works AGAINST you when you carry a balance on high-interest debt because:',
              format: 'multiple_choice',
              options: [
                'Banks charge higher rates to compensate for compound interest',
                'Interest accrues on your growing balance, not just the original amount borrowed',
                'Compound interest only applies to savings, not debt',
                'The government taxes compounded debt interest',
              ],
              correctAnswer:
                'Interest accrues on your growing balance, not just the original amount borrowed',
              explanationCorrect:
                'The same compounding math that builds wealth in investments destroys it in unpaid debt. A $5,000 credit card balance at 22% APR, left unpaid, accrues interest on an ever-growing balance — potentially costing $12,000+ over a decade at minimum payments. Compounding is a double-edged sword.',
              explanationIncorrect:
                'Compounding works symmetrically: at 22% APR, your debt grows just as powerfully as an investment at 22% would. Interest charges are added to the balance, and the next month\'s interest is calculated on that higher number. This is the core reason high-interest debt is so destructive.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l3c2',
          title: 'The Rule of 72',
          teachingCard: {
            explanation:
              'The Rule of 72 is a quick mental math shortcut: divide 72 by your annual return rate to estimate how many years it takes to double your money. At 7% return, money doubles every 10.3 years (72 ÷ 7). At 10%, every 7.2 years. At 4%, every 18 years. It makes the abstract power of compound growth concrete and comparable across different rates.',
            example:
              'A 25-year-old invests $10,000 and plans to retire at 65 (40 years). At 7% return, money doubles roughly every 10 years — so four doublings. $10,000 → $20,000 → $40,000 → $80,000 → $160,000. All from a single $10,000 investment.',
          },
          questions: [
            {
              id: 'p2l3c2q1',
              conceptId: 'p2l3c2',
              prompt:
                'Using the Rule of 72, how many years does it take to double your money at a 6% annual return?',
              format: 'multiple_choice',
              options: ['6 years', '10 years', '12 years', '18 years'],
              correctAnswer: '12 years',
              explanationCorrect:
                '72 ÷ 6 = 12. At a 6% annual return, your investment doubles approximately every 12 years. At 8%, every 9 years. At 12%, every 6 years. The Rule of 72 makes rate differences tangible and intuitive.',
              explanationIncorrect:
                '72 ÷ 6 = 12 years to double. This is why return rates matter so much — a 6% return doubles money every 12 years, while 12% doubles it every 6 years. Over a 30-year period, those different rates produce vastly different outcomes.',
              difficulty: 1,
            },
            {
              id: 'p2l3c2q2',
              conceptId: 'p2l3c2',
              prompt:
                'At a 9% annual return, you invest $5,000. Using the Rule of 72, your investment doubles to $10,000 in approximately ___ years.',
              format: 'fill_blank',
              correctAnswer: '8',
              explanationCorrect:
                '72 ÷ 9 = 8 years. At 9% return, $5,000 becomes $10,000 in about 8 years, $20,000 in 16 years, and $40,000 in 24 years — all without adding another dollar. The Rule of 72 reveals how powerful consistent returns are over time.',
              explanationIncorrect:
                '72 divided by 9 equals 8. So at a 9% annual return, your money doubles every 8 years. Starting with $5,000 at age 25 and leaving it alone, you would have roughly $40,000 by age 49 without contributing anything additional.',
              difficulty: 2,
            },
            {
              id: 'p2l3c2q3',
              conceptId: 'p2l3c2',
              prompt:
                'Investor A puts $10,000 in at age 25 and never adds more. Investor B puts $10,000 in at age 45 and never adds more. Both earn 7% annually and retire at 65. Using the Rule of 72, approximately how many more doublings does Investor A experience?',
              format: 'multiple_choice',
              options: ['1 more doubling', '2 more doublings', '3 more doublings', 'The same number'],
              correctAnswer: '2 more doublings',
              explanationCorrect:
                'At 7%, money doubles every ~10 years (72 ÷ 7 ≈ 10). Investor A has 40 years = ~4 doublings: $10K → $160K. Investor B has 20 years = ~2 doublings: $10K → $40K. Two extra decades of compounding roughly quadruples the outcome — a $120,000 difference from the same $10,000 invested 20 years earlier.',
              explanationIncorrect:
                'Investor A has 40 years at 7% ≈ 4 doublings ($10K → $160K). Investor B has 20 years ≈ 2 doublings ($10K → $40K). The 20-year head start produces 2 additional doublings — worth $120,000 in this example. Time is the most powerful variable in compounding.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l3c3',
          title: 'Why Starting Early Is Everything',
          teachingCard: {
            explanation:
              'Because compound growth is exponential, the returns in the final years of an investment are far larger than the returns in the early years — but only if you started early. Waiting 10 years to begin investing does not just cost you 10 years of growth; it costs you the most powerful growth years at the end. Every year of delay is disproportionately expensive in terms of final wealth.',
            example:
              'Maya invests $200/month from age 22 to 32 (10 years, $24,000 total) then stops. Alex invests $200/month from age 32 to 62 (30 years, $72,000 total). Both earn 8%. At 62, Maya has ~$340,000 — more than Alex\'s ~$298,000 — despite investing for 20 fewer years and $48,000 less total.',
          },
          questions: [
            {
              id: 'p2l3c3q1',
              conceptId: 'p2l3c3',
              prompt:
                'Starting to invest 10 years earlier, even with less money, typically results in ___ final wealth because of compounding.',
              format: 'fill_blank',
              correctAnswer: 'more',
              explanationCorrect:
                'Early investors benefit from more compounding cycles. The final years of a long investment period produce the largest absolute dollar gains — and you only access those years by starting early. Starting bigger later rarely catches up to starting smaller earlier.',
              explanationIncorrect:
                'Starting earlier produces more wealth even with smaller total contributions, because compounding is exponential. The last decade of growth often exceeds all previous decades combined — and that decade only happens if you started early enough.',
              difficulty: 1,
            },
            {
              id: 'p2l3c3q2',
              conceptId: 'p2l3c3',
              prompt:
                '$1,000 invested at age 25 grows to approximately $21,700 by age 65 at 8% return. The same $1,000 invested at age 45 grows to approximately:',
              format: 'multiple_choice',
              options: ['$4,661', '$8,000', '$12,000', '$15,000'],
              correctAnswer: '$4,661',
              explanationCorrect:
                '$1,000 × (1.08)^40 = $21,724 for the 25-year-old. $1,000 × (1.08)^20 = $4,661 for the 45-year-old. The 20-year difference in start time produces a $17,063 difference in final value — from a single $1,000 investment. This is the compounding penalty for waiting.',
              explanationIncorrect:
                'At 8% for 20 years, $1,000 grows to $4,661. For 40 years: $21,724. The 20-year head start is worth over $17,000 in final wealth — from a single $1,000. The cost of waiting is not linear; it is exponential.',
              difficulty: 2,
            },
            {
              id: 'p2l3c3q3',
              conceptId: 'p2l3c3',
              prompt:
                'The phrase "time in the market beats timing the market" means that:',
              format: 'multiple_choice',
              options: [
                'Market timing is illegal',
                'Staying invested consistently produces better outcomes than trying to predict market peaks and valleys',
                'You should invest only during bull markets',
                'Long-term bonds outperform stocks',
              ],
              correctAnswer:
                'Staying invested consistently produces better outcomes than trying to predict market peaks and valleys',
              explanationCorrect:
                'Market timing is nearly impossible to execute consistently. Investors who try to move in and out of the market based on predictions regularly miss the market\'s best days, which cluster around its worst — often during recessions. Staying continuously invested captures all the recovery gains that market-timers frequently miss.',
              explanationIncorrect:
                '"Time in the market" wins because missing even a handful of the market\'s best days devastates long-run returns. Research shows that the 10 best single days in any 20-year period often account for the majority of total gains — and those days are impossible to predict. Stay invested.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 4: Dollar-Cost Averaging
    // ─────────────────────────────────────────
    {
      id: 'lesson-dca',
      pathId: 'path-investing',
      title: 'Dollar-Cost Averaging',
      order: 4,
      concepts: [
        {
          id: 'p2l4c1',
          title: 'What Is Dollar-Cost Averaging?',
          teachingCard: {
            explanation:
              'Dollar-cost averaging (DCA) means investing a fixed dollar amount at regular intervals — monthly, bi-weekly, with each paycheck — regardless of what the market is doing. When prices are low, your fixed amount buys more shares. When prices are high, it buys fewer. Over time, this naturally lowers your average cost per share compared to buying the same number of shares each period.',
            example:
              'You invest $300 every month. In January the share price is $60 (you buy 5 shares), in February it drops to $50 (you buy 6 shares), in March it rebounds to $60 (you buy 5 shares). You spent $900 total and own 16 shares. Average cost: $56.25 — less than the average market price of $56.67.',
          },
          questions: [
            {
              id: 'p2l4c1q1',
              conceptId: 'p2l4c1',
              prompt:
                'Dollar-cost averaging involves investing a ___ dollar amount at regular intervals.',
              format: 'fill_blank',
              correctAnswer: 'fixed',
              explanationCorrect:
                'The defining feature of DCA is consistency — a fixed amount on a fixed schedule. This removes decisions about how much to invest each period and eliminates the temptation to pause during market downturns.',
              explanationIncorrect:
                'DCA uses a fixed amount — the same dollar figure every period regardless of price. This is what produces the natural "buy more shares at lower prices" effect over time.',
              difficulty: 1,
            },
            {
              id: 'p2l4c1q2',
              conceptId: 'p2l4c1',
              prompt:
                'You invest $400/month in a fund. In Month 1 the price is $80/share, in Month 2 it drops to $40/share. How many total shares do you own after two months?',
              format: 'multiple_choice',
              options: ['8 shares', '10 shares', '15 shares', '20 shares'],
              correctAnswer: '15 shares',
              explanationCorrect:
                'Month 1: $400 ÷ $80 = 5 shares. Month 2: $400 ÷ $40 = 10 shares. Total: 15 shares at $800 invested. Average cost: $800 ÷ 15 = $53.33/share. If you had bought 7.5 shares each month at the average price ($60), you would own just 15 shares at $60 average — same count, higher cost basis.',
              explanationIncorrect:
                '$400 ÷ $80 = 5 shares in Month 1. $400 ÷ $40 = 10 shares in Month 2. Total: 15 shares. The price drop in Month 2 automatically resulted in buying more shares with the same $400. DCA turns market dips into a mechanical advantage.',
              difficulty: 2,
            },
            {
              id: 'p2l4c1q3',
              conceptId: 'p2l4c1',
              prompt:
                'Studies including Vanguard research show that lump-sum investing outperforms DCA approximately ___ of the time in historical data, because markets trend upward over time.',
              format: 'fill_blank',
              correctAnswer: '2/3',
              explanationCorrect:
                'Since markets rise more often than they fall, investing a lump sum immediately captures more of the upward trend versus gradually deploying cash. However, most people do not have lump sums — they have paychecks — making DCA the default practical strategy for the real world.',
              explanationIncorrect:
                'Lump-sum beats DCA about two-thirds of the time historically because up-trending markets reward being fully invested sooner. But DCA\'s behavioral advantage — keeping you invested automatically through volatility — is real and valuable for the vast majority of investors.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l4c2',
          title: 'The Behavioral Advantage of DCA',
          teachingCard: {
            explanation:
              'The biggest risk to most investors is not market risk — it is behavioral risk: selling during downturns out of fear and buying back in after recoveries out of greed. Dollar-cost averaging on autopilot removes emotion from the equation. Because the investment happens automatically, there is no decision to make when markets drop, and therefore no opportunity for panic to derail the strategy.',
            example:
              'During the March 2020 COVID crash, the S&P 500 fell 34% in about a month. Investors who panicked and sold locked in those losses. Investors on DCA autopilot kept buying through the crash — and the market recovered to new highs within months, making those cheaper shares extremely valuable.',
          },
          questions: [
            {
              id: 'p2l4c2q1',
              conceptId: 'p2l4c2',
              prompt:
                'The biggest financial mistake investors typically make during market downturns is:',
              format: 'multiple_choice',
              options: [
                'Contributing too much to their 401(k)',
                'Selling investments out of fear and missing the recovery',
                'Rebalancing their portfolio too frequently',
                'Investing in too many different funds',
              ],
              correctAnswer: 'Selling investments out of fear and missing the recovery',
              explanationCorrect:
                'Panic selling locks in losses and causes investors to miss the recovery — often the most explosive growth phase. Research consistently shows that the average investor significantly underperforms the funds they are invested in because of poorly timed buying and selling. Automation prevents this self-sabotage.',
              explanationIncorrect:
                'Selling during a downturn is the most common and costly investor mistake. The market\'s best days tend to occur during recovery periods after crashes. Investors who sold in 2008, 2020, or other downturns and waited for "stability" before re-entering missed massive gains.',
              difficulty: 2,
            },
            {
              id: 'p2l4c2q2',
              conceptId: 'p2l4c2',
              prompt:
                'Automating your DCA investments is most effective because it removes ___ from investment decisions.',
              format: 'fill_blank',
              correctAnswer: 'emotion',
              explanationCorrect:
                'Automation eliminates the moment of decision — and the moment of potential fear. When your investment transfers automatically on payday, there is no point at which anxiety about the market can stop you from investing. The strategy executes whether the market is up 5% or down 15%.',
              explanationIncorrect:
                'Automation removes emotion. Without a decision point each month, there is nothing for fear or greed to act on. The investment happens mechanically. This is why automatic 401(k) contributions are one of the most effective saving tools ever created — the system works even when your psychology would not.',
              difficulty: 1,
            },
            {
              id: 'p2l4c2q3',
              conceptId: 'p2l4c2',
              prompt:
                'Your 401(k) deducts $600 from every paycheck regardless of market conditions. This is an example of DCA.',
              format: 'multiple_choice',
              options: [
                'True — 401(k) payroll deductions are textbook DCA',
                'False — 401(k)s are a different strategy entirely',
                'True — but only if contributions are invested in bonds',
                'False — DCA only applies to individual brokerage accounts',
              ],
              correctAnswer: 'True — 401(k) payroll deductions are textbook DCA',
              explanationCorrect:
                '401(k) payroll deductions are dollar-cost averaging in its purest form: a fixed amount, every pay period, regardless of market conditions. Most 401(k) millionaires built their wealth not through market genius but through decades of consistent payroll contributions — DCA working quietly in the background.',
              explanationIncorrect:
                'Yes — 401(k) contributions are DCA. Fixed amount, regular interval, automatic execution. This is why 401(k)s are such powerful wealth-building tools: the structure enforces the single most effective investing strategy without requiring any ongoing decisions.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l4c3',
          title: 'DCA in Practice',
          teachingCard: {
            explanation:
              'Implementing DCA is straightforward: set a fixed monthly contribution to your investment account and automate it. Most 401(k)s do this automatically through payroll. For IRAs or taxable brokerage accounts, set up automatic transfers from your bank on payday. Choosing a day immediately after payday — before other spending occurs — makes "pay yourself first" the default.',
            example:
              'You get paid on the 1st and 15th. Set an automatic $250 transfer to your Roth IRA on the 2nd and 16th. The investment happens before you have a chance to spend the money, and you never have to remember or decide. Over 30 years at 7% return, $500/month becomes roughly $567,000.',
          },
          questions: [
            {
              id: 'p2l4c3q1',
              conceptId: 'p2l4c3',
              prompt:
                'To implement DCA most effectively in a Roth IRA, you should set up automatic transfers on:',
              format: 'multiple_choice',
              options: [
                'Whenever the market drops more than 5%',
                'The last day of the month',
                'A fixed date immediately after your paycheck arrives',
                'Quarterly, to reduce transaction frequency',
              ],
              correctAnswer: 'A fixed date immediately after your paycheck arrives',
              explanationCorrect:
                'Timing the transfer immediately after your paycheck arrives ensures the investment happens before spending competes for the dollars. Waiting until later in the month leaves room for lifestyle spending to consume what was meant for investing.',
              explanationIncorrect:
                'Automate right after payday. If you wait until later in the month, other spending tends to fill the gap. Automating on payday day or the day after makes the investment happen before you can spend the money — the structural equivalent of "pay yourself first."',
              difficulty: 2,
            },
            {
              id: 'p2l4c3q2',
              conceptId: 'p2l4c3',
              prompt:
                'You invest $500/month for 30 years at a 7% average annual return. Approximately how much will you have accumulated?',
              format: 'multiple_choice',
              options: ['$180,000', '$300,000', '$567,000', '$900,000'],
              correctAnswer: '$567,000',
              explanationCorrect:
                'Using the future value of an annuity formula, $500/month for 360 months at 7% annual (0.583% monthly) produces approximately $567,000. You contributed $180,000 total. The remaining $387,000 came from compound returns — money generated by money.',
              explanationIncorrect:
                '$500/month for 30 years at 7% grows to roughly $567,000. Your total contributions were $180,000. The extra $387,000 is the return on returns — compound interest working for you over three decades. Starting a decade earlier would more than double this outcome.',
              difficulty: 3,
            },
            {
              id: 'p2l4c3q3',
              conceptId: 'p2l4c3',
              prompt:
                'DCA works best when paired with a ___ investment like a broad index fund, because it eliminates the risk of systematically buying into a single failing company.',
              format: 'fill_blank',
              correctAnswer: 'diversified',
              explanationCorrect:
                'DCA into a concentrated position — one stock — still carries the risk that the company permanently declines. DCA into a diversified index fund means you are buying the whole market, which has historically recovered from every downturn. The combination of DCA and diversification is the practical foundation of smart long-term investing.',
              explanationIncorrect:
                'Diversified is the key word. DCA into a single stock still carries the risk that the stock never recovers — as Enron investors learned. DCA into a broad index fund combines systematic consistency with broad diversification across hundreds or thousands of companies.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 5: Diversification
    // ─────────────────────────────────────────
    {
      id: 'lesson-diversification',
      pathId: 'path-investing',
      title: 'Diversification',
      order: 5,
      concepts: [
        {
          id: 'p2l5c1',
          title: 'Why Diversification Reduces Risk',
          teachingCard: {
            explanation:
              'Diversification spreads investments across different assets, sectors, geographies, and asset classes so that a single failure does not devastate your portfolio. There are two types of investment risk: systematic risk (market-wide, cannot be diversified away) and unsystematic risk (specific to one company or sector, largely eliminated through diversification). Owning 500 companies via an index fund nearly eliminates unsystematic risk.',
            example:
              'If you own only one airline stock and a pandemic grounds all flights, you could lose 90% of your investment. If you own an S&P 500 index fund, airlines are a tiny slice — their collapse registers as a minor dip while the rest of the portfolio continues.',
          },
          questions: [
            {
              id: 'p2l5c1q1',
              conceptId: 'p2l5c1',
              prompt:
                'Diversification primarily reduces ___ risk — the risk specific to individual companies or sectors.',
              format: 'fill_blank',
              correctAnswer: 'unsystematic',
              explanationCorrect:
                'Unsystematic (or idiosyncratic) risk is the risk that a single company or sector fails. Spreading across many companies makes any one failure immaterial. Systematic risk — broad market downturns affecting all stocks — cannot be diversified away within equities.',
              explanationIncorrect:
                'Unsystematic risk is company-specific or sector-specific risk. Diversification nearly eliminates it. Systematic risk (recessions, inflation, interest rate changes) affects all assets and cannot be removed by diversification within a single asset class.',
              difficulty: 2,
            },
            {
              id: 'p2l5c1q2',
              conceptId: 'p2l5c1',
              prompt:
                'A classic "three-fund portfolio" consists of US stocks, international stocks, and:',
              format: 'multiple_choice',
              options: [
                'Real estate investment trusts (REITs)',
                'Bonds',
                'Commodities',
                'Cash and money market funds',
              ],
              correctAnswer: 'Bonds',
              explanationCorrect:
                'The three-fund portfolio (popularized by the Bogleheads community) combines a US total market index fund, an international stock index fund, and a bond index fund. Together they cover the vast majority of global investable assets at ultra-low cost.',
              explanationIncorrect:
                'The three-fund portfolio: US stocks + international stocks + bonds. Three funds, thousands of individual securities, exposure to most of the world\'s investable markets. It is one of the most evidence-backed and cost-efficient approaches to long-term investing.',
              difficulty: 1,
            },
            {
              id: 'p2l5c1q3',
              conceptId: 'p2l5c1',
              prompt:
                'Holding a significant portion of your retirement savings in your employer\'s stock is particularly risky because if your employer struggles, you risk losing your job and your ___ simultaneously.',
              format: 'fill_blank',
              correctAnswer: 'investments',
              explanationCorrect:
                'Employer stock concentration creates correlated risk: the same event that threatens your job threatens your portfolio. Enron employees lost both their paychecks and their 401(k)s when the company collapsed. Financial advisors generally recommend limiting employer stock to 5–10% of a portfolio at most.',
              explanationIncorrect:
                'Your job and your portfolio are both exposed when you concentrate in employer stock. A company failure hits your income and your savings at the same time — a double financial blow. Diversify employer stock holdings away as vesting schedules allow.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l5c2',
          title: 'Asset Allocation',
          teachingCard: {
            explanation:
              'Asset allocation is how you divide your portfolio among different asset classes — stocks (higher growth, higher volatility), bonds (lower growth, more stability), real estate, and cash. Research suggests that asset allocation — not individual security selection — drives roughly 90% of portfolio return variance over time. Your allocation should reflect your time horizon, risk tolerance, and financial goals.',
            example:
              'A 30-year-old with a 35-year investment horizon might hold 90% stocks and 10% bonds — accepting short-term volatility for maximum long-term growth. A 62-year-old approaching retirement might hold 50% stocks and 50% bonds to reduce exposure to a devastating market crash right before they need the money.',
          },
          questions: [
            {
              id: 'p2l5c2q1',
              conceptId: 'p2l5c2',
              prompt:
                'A common age-based starting point for stock allocation is "110 minus your age." At age 35, this suggests holding approximately ___ percent in stocks.',
              format: 'fill_blank',
              correctAnswer: '75',
              explanationCorrect:
                '110 − 35 = 75% stocks. The remaining 25% would go to bonds or other stable assets. This rule accounts for longer life expectancies than the older "100 minus your age" version. It is a starting heuristic — not a substitute for considering your personal risk tolerance and time horizon.',
              explanationIncorrect:
                '110 minus 35 equals 75. The "110 minus age" rule suggests 75% stocks at age 35. It is a rough guideline that gets more conservative as you age — reducing stock exposure as you approach the years when you will need to draw on your savings.',
              difficulty: 2,
            },
            {
              id: 'p2l5c2q2',
              conceptId: 'p2l5c2',
              prompt:
                'Which factor is the PRIMARY driver of the appropriate stock-to-bond allocation in a portfolio?',
              format: 'multiple_choice',
              options: [
                'The current level of interest rates',
                'Your time horizon and ability to ride out market downturns',
                'The total dollar amount invested',
                'How actively you monitor your portfolio',
              ],
              correctAnswer: 'Your time horizon and ability to ride out market downturns',
              explanationCorrect:
                'Time horizon is the key driver. With decades ahead, short-term volatility is irrelevant — you can wait for recoveries. Near retirement, a major crash forces you to sell stocks at depressed prices to cover living expenses, making a more conservative allocation essential.',
              explanationIncorrect:
                'Time horizon is paramount. A 25-year-old with 40 years before retirement can own 90%+ stocks and ride out any downturn. A 60-year-old may need to draw on savings in 5 years — they cannot afford a major crash and need a more conservative allocation.',
              difficulty: 2,
            },
            {
              id: 'p2l5c2q3',
              conceptId: 'p2l5c2',
              prompt:
                'Research suggests that asset allocation decisions explain approximately ___ percent of portfolio performance variance over time.',
              format: 'fill_blank',
              correctAnswer: '90',
              explanationCorrect:
                'The landmark Brinson, Hood, and Beebower study (and subsequent research) found that roughly 90% of a portfolio\'s return variability is explained by asset allocation decisions — the mix of stocks, bonds, and other asset classes. Stock selection and market timing explain the remaining ~10%.',
              explanationIncorrect:
                'About 90% of portfolio return variance comes from asset allocation. This finding fundamentally shaped modern portfolio theory and is a key reason why getting the broad allocation right matters far more than picking individual securities.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l5c3',
          title: 'Rebalancing',
          teachingCard: {
            explanation:
              'Rebalancing means periodically returning your portfolio to its target allocation after market movements cause it to drift. If stocks rally and bonds lag, your 80/20 stock/bond target might become 90/10 — making your portfolio riskier than intended. Rebalancing involves selling some of the outperforming asset and buying the underperforming one. This enforces a systematic "sell high, buy low" discipline.',
            example:
              'You target 80% stocks / 20% bonds. After a strong bull market, stocks are now 92% of your portfolio. Rebalancing sells 12% worth of stock and buys bonds to restore 80/20. This forces you to take profits from what has risen and invest in what is relatively cheaper.',
          },
          questions: [
            {
              id: 'p2l5c3q1',
              conceptId: 'p2l5c3',
              prompt:
                'Rebalancing is necessary because portfolio allocations ___ from target over time as different assets grow at different rates.',
              format: 'fill_blank',
              correctAnswer: 'drift',
              explanationCorrect:
                'Stocks and bonds do not grow at the same rate. Over time, the faster-growing asset class (usually stocks) becomes a larger percentage of the portfolio than intended. Without rebalancing, you end up with a riskier allocation than you planned for.',
              explanationIncorrect:
                'Portfolios drift because different assets grow at different rates. Without rebalancing, a strong stock market can transform a 70/30 stock/bond portfolio into a 90/10 portfolio — far riskier than originally intended.',
              difficulty: 1,
            },
            {
              id: 'p2l5c3q2',
              conceptId: 'p2l5c3',
              prompt:
                'Rebalancing enforces a systematic discipline of selling assets that have ___ in value and buying assets that have underperformed.',
              format: 'fill_blank',
              correctAnswer: 'risen',
              explanationCorrect:
                'Rebalancing mechanically implements "sell high, buy low" — the exact opposite of what emotions push investors to do. When stocks have risen and now exceed your target, you sell some. When bonds have lagged and are below target, you buy more.',
              explanationIncorrect:
                'Rebalancing sells what has risen and buys what has lagged — a systematic form of "sell high, buy low." This is psychologically difficult to do voluntarily but becomes automatic when you commit to a rebalancing schedule.',
              difficulty: 2,
            },
            {
              id: 'p2l5c3q3',
              conceptId: 'p2l5c3',
              prompt:
                'In a tax-advantaged retirement account, rebalancing triggers no immediate tax consequences. In a taxable brokerage account, selling outperforming assets to rebalance may generate:',
              format: 'multiple_choice',
              options: [
                'A tax deduction',
                'Capital gains taxes on the sold positions',
                'An AMT (alternative minimum tax) liability only',
                'No tax consequences in either account type',
              ],
              correctAnswer: 'Capital gains taxes on the sold positions',
              explanationCorrect:
                'Selling an appreciated asset in a taxable account triggers capital gains tax. In a 401(k) or IRA, there are no immediate tax consequences for selling and rebalancing. This is why tax-advantaged accounts are the preferred location for rebalancing — and why directing new contributions to underweighted asset classes is a tax-efficient alternative to selling in taxable accounts.',
              explanationIncorrect:
                'Selling appreciated assets in a taxable account creates capital gains taxes. In a retirement account, rebalancing is tax-free. When rebalancing in taxable accounts, one strategy is to redirect new contributions to underweighted assets rather than selling overweighted ones, avoiding the taxable event altogether.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 6: Risk Tolerance
    // ─────────────────────────────────────────
    {
      id: 'lesson-risk-tolerance',
      pathId: 'path-investing',
      title: 'Risk Tolerance',
      order: 6,
      concepts: [
        {
          id: 'p2l6c1',
          title: 'Capacity vs. Willingness to Take Risk',
          teachingCard: {
            explanation:
              'Risk tolerance has two distinct components: capacity (can your financial situation absorb losses without derailing your goals?) and willingness (can you emotionally handle seeing your portfolio drop significantly without selling?). Both must be assessed honestly. High theoretical willingness with zero actual emotional tolerance leads to panic selling at market bottoms — the most expensive investing mistake.',
            example:
              'An investor tells herself she is comfortable with risk, but when her $100,000 portfolio drops to $65,000 in a bear market, she sells everything. Her stated willingness was high, but her actual tolerance was low. She would have been better served by a more conservative allocation she could actually hold through downturns.',
          },
          questions: [
            {
              id: 'p2l6c1q1',
              conceptId: 'p2l6c1',
              prompt:
                'Risk tolerance consists of two components: your financial ___ to absorb losses and your emotional willingness to endure volatility.',
              format: 'fill_blank',
              correctAnswer: 'capacity',
              explanationCorrect:
                'Capacity is objective — it asks whether your financial situation can handle losses without affecting your ability to meet goals. Willingness is subjective — it asks whether you can psychologically handle seeing your balance fall without making panic-driven decisions.',
              explanationIncorrect:
                'Capacity is the financial side — can you absorb losses? Willingness is the emotional side — can you stay invested? Both must align with your actual allocation. Overestimating willingness is the most common mistake investors make when setting up their portfolios.',
              difficulty: 1,
            },
            {
              id: 'p2l6c1q2',
              conceptId: 'p2l6c1',
              prompt:
                'The most accurate test of your true risk tolerance is how you actually behave when your portfolio:',
              format: 'multiple_choice',
              options: [
                'Reaches an all-time high',
                'Drops significantly during a bear market',
                'Underperforms the S&P 500 by 1% in a given year',
                'Receives dividend income',
              ],
              correctAnswer: 'Drops significantly during a bear market',
              explanationCorrect:
                'Anyone can handle their portfolio rising. Risk tolerance is only tested when values fall. If you sell during a bear market, your true risk tolerance was lower than your stated tolerance. Your allocation should reflect the tolerance that keeps you invested through the worst scenarios, not your best-case self-assessment.',
              explanationIncorrect:
                'True risk tolerance is tested during downturns. If a 35% portfolio decline prompts you to sell, your actual tolerance is lower than you thought — and your allocation should be more conservative, even if it means lower long-run expected returns. The best portfolio is the one you can actually stick to.',
              difficulty: 2,
            },
            {
              id: 'p2l6c1q3',
              conceptId: 'p2l6c1',
              prompt:
                'A 25-year-old investor and a 62-year-old investor with the same emotional willingness to take risk should still have different allocations because the 62-year-old has a shorter ___ horizon.',
              format: 'fill_blank',
              correctAnswer: 'time',
              explanationCorrect:
                'Time horizon affects capacity, not just willingness. A 25-year-old can weather a 40% market crash because the portfolio has decades to recover. A 62-year-old facing retirement in 3 years cannot — they may be forced to sell depressed assets to fund living expenses, permanently locking in losses.',
              explanationIncorrect:
                'Time horizon is the key capacity variable. With 40 years ahead, market crashes are temporary. With 3 years ahead, a crash just before retirement can force selling at depressed prices with no time to recover. Shorter horizon = less capacity for risk, regardless of emotional willingness.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l6c2',
          title: 'Sequence of Returns Risk',
          teachingCard: {
            explanation:
              'Sequence of returns risk is the danger that poor market returns early in retirement permanently damage your portfolio even if long-run averages are fine. During retirement, you are withdrawing funds — selling shares — when the market is down. Selling more shares at depressed prices to cover expenses permanently reduces the pool available for future compounding. The same average annual return in a different sequence produces very different retirement outcomes.',
            example:
              'Two retirees both earn an average 7% annual return over 20 years. Retiree A experiences a crash in years 1–3 while withdrawing. Retiree B experiences the same crash in years 18–20. Retiree A runs out of money far earlier, despite identical average returns, because early withdrawals during the crash depleted shares that would have compounded through recovery.',
          },
          questions: [
            {
              id: 'p2l6c2q1',
              conceptId: 'p2l6c2',
              prompt:
                'Sequence of returns risk is most dangerous during the ___ years of retirement when withdrawals are combined with market downturns.',
              format: 'fill_blank',
              correctAnswer: 'early',
              explanationCorrect:
                'A market crash in the first years of retirement is far more damaging than the same crash late in retirement. Early withdrawals from a depleted portfolio remove shares that would have compounded during the recovery — permanently reducing long-term sustainability.',
              explanationIncorrect:
                'Early retirement years are the most vulnerable. Withdrawing from a portfolio that has just crashed forces you to sell more shares (since each share is worth less), depleting the portfolio permanently. This risk is why reducing stock exposure before and just after retirement matters.',
              difficulty: 2,
            },
            {
              id: 'p2l6c2q2',
              conceptId: 'p2l6c2',
              prompt:
                'Which strategy helps protect against sequence of returns risk in retirement?',
              format: 'multiple_choice',
              options: [
                'Holding 100% stocks throughout retirement for maximum growth',
                'Keeping 1–2 years of living expenses in cash or short-term bonds so you avoid selling stocks during downturns',
                'Withdrawing more during bull markets to compensate',
                'Converting all assets to annuities immediately upon retiring',
              ],
              correctAnswer:
                'Keeping 1–2 years of living expenses in cash or short-term bonds so you avoid selling stocks during downturns',
              explanationCorrect:
                'A cash buffer (sometimes called a "bucket strategy") lets you draw living expenses from cash during market downturns rather than selling depressed stocks. This gives your stock holdings time to recover without requiring forced sales at the worst moment.',
              explanationIncorrect:
                'A cash buffer of 1–2 years of expenses is the practical defense against sequence risk. When markets crash, you draw from cash, not stocks. Stocks recover; then you replenish the cash buffer. This prevents the forced selling that turns temporary downturns into permanent portfolio damage.',
              difficulty: 3,
            },
            {
              id: 'p2l6c2q3',
              conceptId: 'p2l6c2',
              prompt:
                'Sequence of returns risk argues for gradually shifting to a more ___ allocation as you approach retirement.',
              format: 'fill_blank',
              correctAnswer: 'conservative',
              explanationCorrect:
                'A more conservative allocation (more bonds, less stocks) as you near retirement reduces the potential magnitude of early-retirement losses. The trade-off is lower expected long-run return, but the protection against catastrophic sequence risk outweighs the growth cost for most retirees.',
              explanationIncorrect:
                'Conservative — meaning more bonds, less stocks. This reduces the worst-case early-retirement crash scenario, which is the most damaging outcome sequence risk creates. Target-date retirement funds shift automatically to more conservative allocations as the target year approaches for exactly this reason.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l6c3',
          title: 'Volatility vs. Permanent Loss',
          teachingCard: {
            explanation:
              'Volatility is the normal fluctuation of investment values — the stock market routinely drops 10% in a given year and recovers. A permanent loss occurs when an investment loses value and never recovers — a company going bankrupt, for example. These are fundamentally different risks. For diversified investors in broad index funds, volatility is a feature to be managed behaviorally; permanent total loss is nearly impossible.',
            example:
              'During the 2008 financial crisis, the S&P 500 fell 57% from peak to trough. It felt catastrophic. By 2013, it had fully recovered and reached new highs. Investors who stayed invested experienced volatility. Investors who sold in 2009 locked in permanent losses.',
          },
          questions: [
            {
              id: 'p2l6c3q1',
              conceptId: 'p2l6c3',
              prompt:
                'A diversified index fund losing 30% in a bear market is an example of ___, not a permanent loss.',
              format: 'fill_blank',
              correctAnswer: 'volatility',
              explanationCorrect:
                'Volatility is temporary price fluctuation — the market has recovered from every single bear market in history, including a 57% decline in 2008-2009. Permanent loss requires the underlying assets to become worthless, which is essentially impossible for a broadly diversified fund holding hundreds of companies.',
              explanationIncorrect:
                'A 30% drop in a diversified fund is volatility — normal and historically always temporary for broad market indices. Permanent loss requires all the underlying companies to fail simultaneously. Selling during the downturn, however, converts temporary volatility into a real and permanent loss.',
              difficulty: 1,
            },
            {
              id: 'p2l6c3q2',
              conceptId: 'p2l6c3',
              prompt:
                'Selling a diversified index fund during a bear market converts temporary ___ into a permanent loss.',
              format: 'fill_blank',
              correctAnswer: 'volatility',
              explanationCorrect:
                'An unrealized loss (on paper) only becomes permanent when you sell. If you hold through the bear market, you participate in the recovery. Selling locks in the loss at the trough and leaves you out of the recovery — the exact wrong sequence of events.',
              explanationIncorrect:
                'Paper losses are temporary until you sell. Selling during a downturn makes the loss real and permanent — you no longer own the shares that will recover. Staying invested through volatility is how you convert temporary drawdowns back into gains.',
              difficulty: 2,
            },
            {
              id: 'p2l6c3q3',
              conceptId: 'p2l6c3',
              prompt:
                'The S&P 500 has experienced multiple bear markets (declines of 20%+) since 1928. Which statement best reflects the historical pattern?',
              format: 'multiple_choice',
              options: [
                'The market has permanently declined after every bear market',
                'Bear markets have always been followed by full recoveries and new all-time highs',
                'Only investors who sold at the right time profited from bear markets',
                'Bear markets of more than 30% have always resulted in permanent market failure',
              ],
              correctAnswer:
                'Bear markets have always been followed by full recoveries and new all-time highs',
              explanationCorrect:
                'Every single bear market in US stock market history — including the Great Depression, the 1970s stagflation, the 2000 dot-com crash, 2008, and 2020 — was followed by a full recovery to new all-time highs. This historical pattern is the foundation of long-term stock market investing confidence.',
              explanationIncorrect:
                'Every US bear market in history has been followed by a recovery to new highs. This is not a guarantee for the future, but it is the consistent historical pattern. The risk to investors is not the bear market itself — it is selling during the bear market and missing the inevitable recovery.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 7: Brokerage Accounts
    // ─────────────────────────────────────────
    {
      id: 'lesson-brokerage',
      pathId: 'path-investing',
      title: 'Brokerage Accounts',
      order: 7,
      concepts: [
        {
          id: 'p2l7c1',
          title: 'Taxable Brokerage Accounts',
          teachingCard: {
            explanation:
              'A taxable brokerage account has no contribution limits, no income restrictions, and no age requirements for withdrawal — making it the most flexible investing vehicle available. The trade-off is tax treatment: dividends are taxed in the year earned, and selling investments for a profit creates capital gains taxes. Despite the tax drag, taxable accounts are essential once you have maxed out tax-advantaged accounts.',
            example:
              'After maxing your 401(k) and Roth IRA for the year, you still have $500/month to invest. A taxable brokerage account at Fidelity or Vanguard lets you invest it without any limits. You will pay capital gains tax when you sell, but you retain full flexibility to access the money at any time for any reason.',
          },
          questions: [
            {
              id: 'p2l7c1q1',
              conceptId: 'p2l7c1',
              prompt:
                'A taxable brokerage account has no contribution limits, but dividends and capital gains are ___ in the year they are realized.',
              format: 'fill_blank',
              correctAnswer: 'taxed',
              explanationCorrect:
                'The tax on annual dividends and realized gains is the main drawback of taxable accounts. This is why index funds (which generate few taxable events) are especially well-suited for taxable accounts — they minimize the annual tax drag compared to actively traded funds.',
              explanationIncorrect:
                'Dividends and realized capital gains are taxed in taxable accounts. This is the cost of flexibility. Using tax-efficient investments (broad index funds, ETFs) and strategies like tax-loss harvesting helps minimize the annual tax burden.',
              difficulty: 1,
            },
            {
              id: 'p2l7c1q2',
              conceptId: 'p2l7c1',
              prompt:
                'The recommended order for investing extra money after an emergency fund is established is: 1) capture the employer 401(k) match, 2) max the Roth IRA, 3) max the 401(k), 4) invest in a:',
              format: 'multiple_choice',
              options: [
                'Second emergency fund',
                'Taxable brokerage account',
                'Whole life insurance policy',
                'Certificate of deposit',
              ],
              correctAnswer: 'Taxable brokerage account',
              explanationCorrect:
                'After exhausting tax-advantaged space — 401(k) match, Roth IRA, full 401(k) — a taxable brokerage account is the next vehicle for additional investment. It offers no tax advantage but total flexibility: no caps, no age restrictions, no penalties for withdrawal.',
              explanationIncorrect:
                'Taxable brokerage comes after tax-advantaged accounts are maximized. The order prioritizes tax efficiency: free money (match) → tax-free growth (Roth) → tax-deferred growth (full 401k) → then taxable investing for maximum flexibility.',
              difficulty: 2,
            },
            {
              id: 'p2l7c1q3',
              conceptId: 'p2l7c1',
              prompt:
                'Long-term capital gains tax applies to investments held for more than ___ year before selling.',
              format: 'fill_blank',
              correctAnswer: 'one',
              explanationCorrect:
                'The long-term capital gains tax rates (0–20%) are significantly lower than short-term rates (ordinary income, up to 37%). Holding investments for more than one year before selling is one of the most impactful tax strategies available to investors in taxable accounts.',
              explanationIncorrect:
                'One year is the threshold. Hold for more than 12 months and you qualify for long-term capital gains rates of 0–20%. Sell before 12 months and the profit is taxed at your ordinary income rate — potentially 22–37%. This is why tax efficiency matters in brokerage accounts.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l7c2',
          title: 'SIPC Protection and Account Safety',
          teachingCard: {
            explanation:
              'Brokerage accounts are protected by SIPC (Securities Investor Protection Corporation), which covers up to $500,000 in securities and $250,000 in cash if your brokerage firm fails or securities are stolen. Critically, SIPC does NOT protect against investment losses — if your stocks drop 50%, SIPC provides no coverage. It is a protection against brokerage failure, not market risk.',
            example:
              'If Fidelity were to go bankrupt tomorrow (extremely unlikely for a major custodian), SIPC would ensure you receive your securities or their cash equivalent up to the coverage limits. Your stocks losing half their value in a bear market, however, is market risk that SIPC does not touch.',
          },
          questions: [
            {
              id: 'p2l7c2q1',
              conceptId: 'p2l7c2',
              prompt:
                'SIPC protects brokerage accounts up to ___ per customer if the brokerage firm fails.',
              format: 'fill_blank',
              correctAnswer: '$500,000',
              explanationCorrect:
                'SIPC coverage is $500,000 per customer per brokerage (including up to $250,000 in cash). This protects against brokerage insolvency or theft of securities — not against market losses. FDIC covers bank deposits; SIPC covers brokerage holdings.',
              explanationIncorrect:
                'SIPC covers up to $500,000 ($250,000 in cash) per customer if the brokerage fails. This is analogous to FDIC insurance for banks. Major brokerages like Fidelity, Schwab, and Vanguard also carry additional private insurance well beyond SIPC limits.',
              difficulty: 1,
            },
            {
              id: 'p2l7c2q2',
              conceptId: 'p2l7c2',
              prompt:
                'SIPC insurance does NOT protect against:',
              format: 'multiple_choice',
              options: [
                'Your brokerage firm going bankrupt',
                'Theft of securities from your account',
                'A 40% decline in your investment portfolio\'s market value',
                'Unauthorized transfers from your brokerage',
              ],
              correctAnswer:
                'A 40% decline in your investment portfolio\'s market value',
              explanationCorrect:
                'SIPC covers structural failure of the brokerage — it is there if your firm collapses or securities are stolen. It has no mechanism for covering investment losses because those are inherent to market participation. Understanding this distinction prevents the false belief that brokerage accounts are risk-free.',
              explanationIncorrect:
                'SIPC does not cover market losses. If your portfolio drops 40% because the stock market fell, you bear that loss entirely — as every investor does. SIPC only intervenes when the brokerage itself fails or commits fraud, not when the underlying investments decline.',
              difficulty: 2,
            },
            {
              id: 'p2l7c2q3',
              conceptId: 'p2l7c2',
              prompt:
                'Tax-loss harvesting involves selling an investment at a ___ to offset capital gains elsewhere in your portfolio, reducing your overall tax bill.',
              format: 'fill_blank',
              correctAnswer: 'loss',
              explanationCorrect:
                'Tax-loss harvesting realizes a loss on paper to create a real tax deduction. If you have $8,000 in capital gains and $5,000 in harvested losses, you only owe tax on $3,000 net. The IRS wash-sale rule prevents buying the same security back within 30 days, but you can immediately buy a similar fund.',
              explanationIncorrect:
                'Tax-loss harvesting sells losing positions to generate losses that offset gains — lowering your taxable income from investments. After selling, you buy a similar (not identical) fund to maintain market exposure. The wash-sale rule prohibits repurchasing the exact same security within 30 days of the sale.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l7c3',
          title: 'Order Types: Market, Limit, and Stop Orders',
          teachingCard: {
            explanation:
              'A market order executes immediately at the best available current price — you get filled, but not necessarily at the price you saw when you clicked. A limit order specifies the maximum price you will pay (buying) or minimum you will accept (selling) — you control the price but risk not getting filled. For liquid ETFs like VOO or SPY, market orders are fine; for thinly traded stocks, limit orders provide important price protection.',
            example:
              'You want to buy 10 shares of an ETF currently quoted at $400. A market order fills immediately at approximately $400. A limit order at $398 only fills if the price drops to $398 or below — protecting you from buying at an inflated price during a volatile moment.',
          },
          questions: [
            {
              id: 'p2l7c3q1',
              conceptId: 'p2l7c3',
              prompt:
                'A market order guarantees ___, but not the exact price of execution.',
              format: 'fill_blank',
              correctAnswer: 'execution',
              explanationCorrect:
                'Market orders are designed to execute immediately at the current best available price. In a fast-moving or thinly traded market, the actual execution price may differ from the last quoted price — this is called slippage. For liquid funds, slippage is typically negligible.',
              explanationIncorrect:
                'Market orders guarantee that the trade executes — but the exact price is whatever the market offers at that moment. For highly liquid ETFs like SPY, the difference from the quoted price is usually pennies. For thinly traded stocks in volatile markets, slippage can be significant.',
              difficulty: 1,
            },
            {
              id: 'p2l7c3q2',
              conceptId: 'p2l7c3',
              prompt:
                'A limit order to buy a stock at $45 will only execute if the market price:',
              format: 'multiple_choice',
              options: [
                'Rises above $45',
                'Falls to $45 or below',
                'Stays exactly at $45 for 30 seconds',
                'Is set by the brokerage at $45',
              ],
              correctAnswer: 'Falls to $45 or below',
              explanationCorrect:
                'A buy limit order specifies the maximum you will pay. If the stock is trading at $48, a limit order at $45 will not execute unless the price drops to $45 or below. You get price protection but the trade may never fill if the price does not reach your target.',
              explanationIncorrect:
                'A buy limit order executes only at your specified price or better — meaning at $45 or lower. If the stock never reaches $45, the order expires unfilled. This gives you price certainty at the cost of execution certainty.',
              difficulty: 2,
            },
            {
              id: 'p2l7c3q3',
              conceptId: 'p2l7c3',
              prompt:
                'For a long-term investor buying a broad-market ETF like VTI in a normal market, a ___ order is typically sufficient because the bid-ask spread is extremely tight.',
              format: 'fill_blank',
              correctAnswer: 'market',
              explanationCorrect:
                'Highly liquid ETFs like VTI, VOO, or SPY have tiny bid-ask spreads — often a penny. The difference between a market order and a limit order at the quoted price is negligible. Using limit orders on liquid ETFs adds complexity without meaningful benefit for long-term investors.',
              explanationIncorrect:
                'For liquid, widely traded ETFs, a market order is perfectly fine. The bid-ask spread on VTI is typically $0.01. The practical difference between market and limit orders is immaterial for liquid index fund purchases. Save limit orders for individual stocks or thinly traded securities.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────
    // LESSON 8: Expense Ratios
    // ─────────────────────────────────────────
    {
      id: 'lesson-expense-ratios',
      pathId: 'path-investing',
      title: 'Expense Ratios',
      order: 8,
      concepts: [
        {
          id: 'p2l8c1',
          title: 'What Is an Expense Ratio?',
          teachingCard: {
            explanation:
              'An expense ratio is the annual percentage of your invested assets deducted by a fund as a management fee. A fund with a 0.5% expense ratio takes $5 for every $1,000 you have invested, every year. The fee is deducted automatically from the fund\'s returns — you do not receive a bill, but your returns are reduced by this amount continuously. Over decades, even small differences in expense ratios compound into dramatically different outcomes.',
            example:
              '$100,000 invested at a 7% gross annual return in a fund with a 1% expense ratio earns 6% net — becoming roughly $574,000 after 30 years. The same $100,000 in a fund with a 0.05% expense ratio earns 6.95% net — becoming roughly $748,000. The 0.95% fee difference costs $174,000 over 30 years.',
          },
          questions: [
            {
              id: 'p2l8c1q1',
              conceptId: 'p2l8c1',
              prompt:
                'An expense ratio of 0.04% on a $50,000 investment costs you approximately ___ per year.',
              format: 'fill_blank',
              correctAnswer: '$20',
              explanationCorrect:
                '$50,000 × 0.0004 = $20 per year. This is the annual management cost for a top-tier index fund. Compare this to an actively managed fund at 1%, which would cost $500/year on the same balance. The $480 annual savings compounds enormously over a 30-year retirement savings horizon.',
              explanationIncorrect:
                '0.04% of $50,000 is $20. This is essentially the cost of a single coffee per year to own a globally diversified fund. It is a remarkable value, and the competition among Vanguard, Fidelity, and Schwab has driven fees to this near-zero level.',
              difficulty: 1,
            },
            {
              id: 'p2l8c1q2',
              conceptId: 'p2l8c1',
              prompt:
                'Expense ratios reduce your effective annual return because they are deducted from fund ___ before they reach you.',
              format: 'fill_blank',
              correctAnswer: 'returns',
              explanationCorrect:
                'The expense ratio is taken from the fund\'s gross returns before distributions or NAV calculations reach investors. If a fund earns 8% but charges 1%, investors receive 7% effectively. The fee is invisible in the sense that you never write a check — but it silently reduces every dollar of return.',
              explanationIncorrect:
                'Expense ratios reduce returns at the fund level before investors receive them. A fund earning 8% gross with a 1% expense ratio delivers 7% to investors. Over 30 years, that 1% reduction compounded on a growing balance represents a massive transfer of wealth from investor to fund company.',
              difficulty: 2,
            },
            {
              id: 'p2l8c1q3',
              conceptId: 'p2l8c1',
              prompt:
                'Which of the following funds has the LOWEST expense ratio and is therefore the most cost-efficient for a long-term S&P 500 investor?',
              format: 'multiple_choice',
              options: [
                'An actively managed large-cap fund at 1.2%',
                'A smart-beta ETF at 0.35%',
                'Fidelity\'s FZROX at 0.00%',
                'A mutual fund of index funds at 0.45%',
              ],
              correctAnswer: 'Fidelity\'s FZROX at 0.00%',
              explanationCorrect:
                'Fidelity\'s ZERO funds charge 0.00% expense ratio — literally no management fee. FZROX (Fidelity ZERO Total Market Index Fund) tracks the entire US stock market. At 0%, every basis point of gross return reaches the investor. This represents the endpoint of the index fund fee-compression revolution.',
              explanationIncorrect:
                'FZROX at 0.00% wins on cost alone. Fidelity launched its ZERO funds to attract investors with no expense ratio at all. The underlying methodology is proprietary (not a licensed index like S&P 500), but the cost advantage over even 0.03% alternatives compounds meaningfully over multi-decade horizons.',
              difficulty: 2,
            },
          ],
        },
        {
          id: 'p2l8c2',
          title: 'Why Index Funds Have Lower Expense Ratios',
          teachingCard: {
            explanation:
              'Actively managed funds employ research analysts, portfolio managers, and traders who constantly evaluate and trade securities. This staffing and trading activity costs money — funded entirely by the expense ratio. Passive index funds mechanically replicate an index with minimal human intervention, almost no active trading, and tiny overhead. The cost savings flow directly to investors as lower fees.',
            example:
              'A large actively managed fund with 20 analysts, frequent trading, and heavy marketing might charge 1.0–1.5% annually. Vanguard\'s S&P 500 ETF (VOO) charges 0.03% — less than 1/30th the cost — because it requires almost no human decision-making to manage.',
          },
          questions: [
            {
              id: 'p2l8c2q1',
              conceptId: 'p2l8c2',
              prompt:
                'Index funds can charge extremely low fees primarily because they require minimal ___ activity.',
              format: 'fill_blank',
              correctAnswer: 'trading',
              explanationCorrect:
                'Index funds only trade when the index itself changes — when a company is added or removed. Active funds trade frequently to implement their investment views, generating transaction costs and requiring a larger team to execute. Lower trading means lower costs.',
              explanationIncorrect:
                'Minimal trading is a key reason index funds are cheap. They only rebalance when the index composition changes — infrequently. Active funds trade constantly, generating transaction costs, bid-ask spread losses, and the management overhead of deciding when to trade.',
              difficulty: 1,
            },
            {
              id: 'p2l8c2q2',
              conceptId: 'p2l8c2',
              prompt:
                'A typical actively managed large-cap mutual fund charges approximately 1.0% per year in expenses. The S&P 500 index fund equivalent from Vanguard charges 0.03%. The active fund\'s manager must outperform the index by at least ___ annually just to match the index fund\'s net return.',
              format: 'fill_blank',
              correctAnswer: '0.97%',
              explanationCorrect:
                '1.0% minus 0.03% = 0.97%. Before the active fund can add any value to investors, it must first overcome its 0.97% fee disadvantage. SPIVA data shows that most active managers fail to even overcome this hurdle consistently, which explains why index funds win over time.',
              explanationIncorrect:
                'The active manager needs to beat the index by 0.97% just to break even with the index fund\'s returns. In practice, most managers fail this test consistently — which is exactly what the SPIVA data documents. The fee hurdle is the primary reason active funds underperform.',
              difficulty: 3,
            },
            {
              id: 'p2l8c2q3',
              conceptId: 'p2l8c2',
              prompt:
                'Lower expense ratios are considered one of the most reliable predictors of fund outperformance because:',
              format: 'multiple_choice',
              options: [
                'Cheaper funds invest in safer assets',
                'Fees are a direct, certain reduction to returns — unlike manager skill, which is unpredictable',
                'Low-cost funds attract smarter investors',
                'The SEC requires low-cost funds to deliver better performance',
              ],
              correctAnswer:
                'Fees are a direct, certain reduction to returns — unlike manager skill, which is unpredictable',
              explanationCorrect:
                'Future market returns are uncertain. Manager skill is uncertain. But fees are a known, guaranteed drag on returns — every basis point in expense ratio comes directly out of your return, every single year, with mathematical certainty. Minimizing the certain cost is the only reliable lever investors control.',
              explanationIncorrect:
                'Fees are the only guaranteed thing about an investment\'s return. You cannot know in advance if a manager will outperform, but you can know the expense ratio will reduce your return by that exact amount every year. This is why Morningstar and Vanguard research consistently identifies low expense ratios as the strongest predictor of fund performance.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p2l8c3',
          title: 'Long-Term Impact of Fees',
          teachingCard: {
            explanation:
              'The compounding nature of investing means that expense ratios affect not just your current balance but all the future growth that balance would have generated. A 1% annual fee on $100,000 does not cost $1,000/year in a flat sense — it costs $1,000 in year one, then the fund earns returns on $1,000 less, and the drag compounds year after year. Over 30 years, the cost of a 1% fee versus 0.03% on a $100,000 starting investment can exceed $150,000.',
            example:
              'Two friends each invest $200,000. One chooses an index fund at 0.03%; the other chooses an actively managed fund at 1.0%. Both earn identical gross returns of 7% over 30 years. At the end, the index fund investor has roughly $1.52M. The active fund investor has roughly $1.28M. The $240,000 difference went entirely to the fund company.',
          },
          questions: [
            {
              id: 'p2l8c3q1',
              conceptId: 'p2l8c3',
              prompt:
                'Over 30 years, expense ratio differences have a compounding effect because fees reduce not just current returns, but also the ___ on those returns.',
              format: 'fill_blank',
              correctAnswer: 'compounding',
              explanationCorrect:
                'When a fee reduces your balance, you earn less in all subsequent periods. A $1,000 fee in year one costs you $1,000 plus all the future growth that $1,000 would have generated over the remaining 29 years. This is why small annual fees become enormous over long holding periods.',
              explanationIncorrect:
                'Fees reduce compounding by starting each new year from a smaller base. You lose the fee itself plus all future growth on that fee. This recursive effect is why a 0.97% annual difference in expense ratios can translate to hundreds of thousands of dollars over a 30-year period.',
              difficulty: 2,
            },
            {
              id: 'p2l8c3q2',
              conceptId: 'p2l8c3',
              prompt:
                'Fidelity, Vanguard, and Schwab have driven S&P 500 index fund expense ratios toward zero through:',
              format: 'multiple_choice',
              options: [
                'Government regulation mandating lower fees',
                'Price competition for retail investor assets',
                'Increased trading activity that lowers per-share costs',
                'Combining multiple funds to share overhead',
              ],
              correctAnswer: 'Price competition for retail investor assets',
              explanationCorrect:
                'The three largest fund companies have competed aggressively for investor assets by cutting fees. Vanguard started the trend; Fidelity matched and eventually went to 0%. Schwab followed. This race to the bottom on fees has been one of the greatest wealth transfers from financial institutions to ordinary investors in history.',
              explanationIncorrect:
                'Competition drove fees to near zero. Fidelity launched 0% funds, Vanguard holds at 0.03%, and Schwab matches at 0.03%. The companies benefit from scale economics and ancillary revenue. Investors benefit from essentially free diversified market exposure. This is one of the most favorable trends retail investors have ever experienced.',
              difficulty: 2,
            },
            {
              id: 'p2l8c3q3',
              conceptId: 'p2l8c3',
              prompt:
                'When comparing two funds that track the same index, the fund with the lower expense ratio will always deliver ___ net returns to investors, all else being equal.',
              format: 'fill_blank',
              correctAnswer: 'higher',
              explanationCorrect:
                'If both funds track the same index, their gross returns (before fees) are essentially identical. The expense ratio is therefore the entire difference in net return. The lower-fee fund always wins for investors — by exactly the difference in expense ratios, compounded year after year.',
              explanationIncorrect:
                'Lower expense ratio = higher net return, guaranteed, when two funds track the same index. The gross returns are identical; only the fees differ. This makes the expense ratio the single most important factor when choosing between funds tracking the same benchmark.',
              difficulty: 1,
            },
          ],
        },
      ],
    },
  ],
};
