import { Path } from '../../types';

export const advancedConcepts: Path = {
  id: 'path-advanced',
  title: 'Advanced Concepts',
  order: 4,
  lessons: [
    // ─── Lesson 1: Inflation & Hedging ─────────────────────────────────────────
    {
      id: 'lesson-inflation',
      pathId: 'path-advanced',
      title: 'Inflation & Hedging',
      order: 1,
      concepts: [
        {
          id: 'p4l1c1',
          title: 'What Inflation Is',
          teachingCard: {
            explanation:
              'Inflation is the rate at which the general price level of goods and services rises over time, which means each dollar buys less than it used to. The Federal Reserve targets 2% annual inflation as healthy — low enough to avoid price instability but high enough to discourage hoarding cash. At 3% annual inflation, something that costs $100 today will cost $181 in 20 years.',
            example:
              'A $5 coffee in 2024 at 3% annual inflation would cost $6.72 in 2034. If your savings earn less than 3%, your purchasing power is shrinking even though your bank balance is growing.',
          },
          questions: [
            {
              id: 'p4l1c1q1',
              conceptId: 'p4l1c1',
              prompt: 'Inflation primarily means that over time:',
              format: 'multiple_choice',
              options: [
                'Stock prices always rise',
                'Interest rates set by the Fed increase',
                'Each dollar buys less — the purchasing power of money declines',
                'The economy is growing faster than average',
              ],
              correctAnswer:
                'Each dollar buys less — the purchasing power of money declines',
              explanationCorrect:
                'Inflation erodes what a dollar can purchase. A 3% inflation rate means you need $1.03 next year to buy what $1.00 buys today. Over decades this compounds — at 3% you need $1.81 in 20 years to match today\'s $1.00.',
              explanationIncorrect:
                'Inflation is specifically about purchasing power declining, not stock prices or interest rates (though both react to inflation). The Federal Reserve\'s primary job is keeping inflation at a stable, low level.',
              difficulty: 1,
            },
            {
              id: 'p4l1c1q2',
              conceptId: 'p4l1c1',
              prompt:
                'The Consumer Price Index (CPI) measures inflation by tracking the change in prices of a fixed ___ of commonly purchased goods and services.',
              format: 'fill_blank',
              correctAnswer: 'basket',
              explanationCorrect:
                'The CPI basket includes food, housing, medical care, transportation, apparel, and other everyday expenses. The Bureau of Labor Statistics tracks prices monthly and publishes the change — this number drives Social Security cost-of-living adjustments and TIPS principal adjustments.',
              explanationIncorrect:
                'The CPI tracks a representative basket of goods. "Core CPI" excludes food and energy (more volatile) to reveal underlying inflation trends. The Fed watches Core PCE (Personal Consumption Expenditures) most closely for monetary policy decisions.',
              difficulty: 2,
            },
            {
              id: 'p4l1c1q3',
              conceptId: 'p4l1c1',
              prompt:
                'Your "real return" on an investment equals your nominal return ___ the inflation rate.',
              format: 'fill_blank',
              correctAnswer: 'minus',
              explanationCorrect:
                'Real return = nominal return − inflation rate. If your portfolio returns 8% and inflation is 3%, your real return is ~5% — that\'s the actual increase in purchasing power. Always evaluate long-term investment goals using real returns, not nominal.',
              explanationIncorrect:
                'Real return subtracts inflation from the nominal return. A 9% nominal return during 7% inflation yields only ~2% real return — barely keeping pace with rising costs. Nominal returns can be misleading; real returns tell you how much richer you\'re actually getting.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l1c2',
          title: 'Inflation Hedges',
          teachingCard: {
            explanation:
              'An inflation hedge is an asset expected to hold or increase its real value when inflation rises. Common hedges include equities (companies can raise prices, growing revenues with inflation), real estate (rents and property values tend to rise with prices), commodities (the raw materials inflation actually measures), and TIPS (Treasury bonds whose principal adjusts with the CPI). Each hedge has trade-offs.',
            example:
              'In the 1970s when US inflation averaged over 7%, the S&P 500 delivered poor real returns while gold and commodities surged. But over 50-year periods, equities have dramatically outpaced inflation.',
          },
          questions: [
            {
              id: 'p4l1c2q1',
              conceptId: 'p4l1c2',
              prompt:
                'TIPS (Treasury Inflation-Protected Securities) protect purchasing power by:',
              format: 'multiple_choice',
              options: [
                'Paying unusually high fixed interest rates',
                'Adjusting the bond\'s principal value upward with the CPI so real value is preserved',
                'Being backed by physical gold reserves',
                'Locking in today\'s prices for future purchases',
              ],
              correctAnswer:
                'Adjusting the bond\'s principal value upward with the CPI so real value is preserved',
              explanationCorrect:
                'TIPS principal grows with CPI inflation. A $10,000 TIPS at 4% inflation becomes $10,400 in principal after one year, and interest is paid on the adjusted amount. At maturity you receive the greater of the original or inflation-adjusted principal.',
              explanationIncorrect:
                'TIPS use an inflation adjustment mechanism, not higher rates. The coupon rate is low, but the principal grows with inflation. This makes TIPS a reliable real-return vehicle, though they\'re less attractive when inflation is low.',
              difficulty: 1,
            },
            {
              id: 'p4l1c2q2',
              conceptId: 'p4l1c2',
              prompt:
                'Over long periods (20+ years), ___ have historically been the best-performing asset class for outpacing inflation with ~7% average real returns.',
              format: 'fill_blank',
              correctAnswer: 'equities',
              explanationCorrect:
                'Stocks outpace inflation over long periods because companies earn revenue and raise prices along with the economy. The US stock market has returned roughly 10% nominal and ~7% real annually over 100+ years — far above any other asset class.',
              explanationIncorrect:
                'Equities (stocks) are the best long-run inflation hedge. Companies can raise prices, so revenues grow with or ahead of inflation. Cash and short-term bonds barely keep pace. Gold preserves purchasing power but doesn\'t create real wealth over time.',
              difficulty: 2,
            },
            {
              id: 'p4l1c2q3',
              conceptId: 'p4l1c2',
              prompt:
                'Gold is often called an inflation hedge because it preserves ___ power over centuries, though it produces no income or earnings growth.',
              format: 'fill_blank',
              correctAnswer: 'purchasing',
              explanationCorrect:
                'Gold maintains purchasing power across very long time horizons — roughly an ounce of gold bought a fine toga in ancient Rome and buys a fine suit today. But it doesn\'t grow in real terms, pays no dividend, and has long stretches of underperformance. It hedges extreme scenarios rather than typical inflation.',
              explanationIncorrect:
                'Gold preserves purchasing power over centuries but doesn\'t grow it. Unlike stocks (which compound earnings) or bonds (which pay interest), gold just sits there. Its value comes from scarcity and historical trust, not productivity.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l1c3',
          title: 'How the Fed Fights Inflation',
          teachingCard: {
            explanation:
              'The Federal Reserve\'s primary tool for controlling inflation is the federal funds rate — the overnight interest rate banks charge each other. Raising this rate makes borrowing more expensive throughout the economy, slowing spending, business investment, and hiring. Less demand for goods and services puts downward pressure on prices. The Fed\'s dual mandate is maximum employment and stable prices (around 2% inflation).',
            example:
              'When inflation reached 9% in 2022, the Fed raised the federal funds rate from near 0% to over 5% in 18 months — the fastest tightening cycle in 40 years — causing bond prices to fall sharply and slowing the housing market.',
          },
          questions: [
            {
              id: 'p4l1c3q1',
              conceptId: 'p4l1c3',
              prompt:
                'When the Federal Reserve raises interest rates to fight inflation, it primarily aims to:',
              format: 'multiple_choice',
              options: [
                'Increase the money supply to boost the economy',
                'Reduce borrowing and spending in the economy, decreasing demand for goods and services',
                'Strengthen the dollar by printing less currency',
                'Lower stock market valuations directly',
              ],
              correctAnswer:
                'Reduce borrowing and spending in the economy, decreasing demand for goods and services',
              explanationCorrect:
                'Higher rates make mortgages, car loans, and business loans more expensive. People buy less on credit, businesses invest less, hiring slows. Less demand means sellers can\'t raise prices as easily — inflation cools. The Fed accepts slower growth to control prices.',
              explanationIncorrect:
                'Rate hikes fight inflation by cooling demand, not by printing money or directly targeting stocks. Higher borrowing costs ripple through the economy: consumers spend less, businesses invest less, and inflationary pressure eases as supply and demand rebalance.',
              difficulty: 1,
            },
            {
              id: 'p4l1c3q2',
              conceptId: 'p4l1c3',
              prompt:
                'Rising interest rates hurt existing bond prices because new bonds paying higher rates make older, lower-rate bonds less ___.',
              format: 'fill_blank',
              correctAnswer: 'attractive',
              explanationCorrect:
                'Bond price and yield move inversely. When new bonds offer 5%, nobody wants to pay full price for an existing bond paying 3% — its price falls until its effective yield matches the market rate. This is why 2022\'s rate hikes caused large bond portfolio losses.',
              explanationIncorrect:
                'Higher rates make existing bonds less attractive, so their market prices fall. Longer-duration bonds fall more because you\'re locked into below-market rates for longer. This inverse relationship is the fundamental rule of bond math.',
              difficulty: 2,
            },
            {
              id: 'p4l1c3q3',
              conceptId: 'p4l1c3',
              prompt:
                'The Fed\'s target inflation rate is approximately ___%, chosen because it provides a buffer against deflation while keeping prices stable.',
              format: 'fill_blank',
              correctAnswer: '2',
              explanationCorrect:
                'A 2% target allows the Fed room to cut rates during downturns (if inflation were at 0%, deflation could take hold easily). It also gives wages space to rise without alarming businesses. Deflation — falling prices — is actually more economically dangerous than mild inflation because it causes consumers to delay purchases.',
              explanationIncorrect:
                'The 2% inflation target is deliberate. Zero inflation risks tipping into deflation (falling prices = consumers wait to buy, businesses cut, recession deepens). 2% is low enough to feel stable but high enough to act as a buffer against that deflationary trap.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 2: Short Selling ──────────────────────────────────────────────
    {
      id: 'lesson-shorting',
      pathId: 'path-advanced',
      title: 'Short Selling',
      order: 2,
      concepts: [
        {
          id: 'p4l2c1',
          title: 'How Short Selling Works',
          teachingCard: {
            explanation:
              'Short selling is a way to profit from a falling stock price. You borrow shares from a broker, sell them immediately at the current price, then wait and hope the price falls. When you\'re ready to close the position, you buy the shares back at (ideally) a lower price, return them to the broker, and keep the difference as profit. If the stock rises instead, you lose money — with theoretically unlimited downside.',
            example:
              'You short 100 shares of XYZ at $80. The price falls to $50. You buy 100 shares at $50, return them to the broker, and profit $3,000 (minus borrowing fees). If XYZ had risen to $120, you\'d have lost $4,000.',
          },
          questions: [
            {
              id: 'p4l2c1q1',
              conceptId: 'p4l2c1',
              prompt: 'Shorting a stock means:',
              format: 'multiple_choice',
              options: [
                'Buying a stock and holding it for a short period',
                'Borrowing shares, selling them now, and buying them back later hoping for a lower price',
                'Purchasing a small number of shares in a company',
                'Selling shares you already own at a loss',
              ],
              correctAnswer:
                'Borrowing shares, selling them now, and buying them back later hoping for a lower price',
              explanationCorrect:
                'Short selling reverses the usual "buy low, sell high" sequence. You sell high first (borrowed shares), then buy low later to close the position. The profit is the difference between the initial sale price and the repurchase price.',
              explanationIncorrect:
                'Shorting is not about holding period or position size — it\'s a specific mechanism: borrow → sell → wait → buy back → return. It is a directional bet that a price will fall.',
              difficulty: 1,
            },
            {
              id: 'p4l2c1q2',
              conceptId: 'p4l2c1',
              prompt:
                'When you buy (go long) a stock, your maximum possible loss is ___% of your investment. When you short a stock, your potential loss is theoretically unlimited.',
              format: 'fill_blank',
              correctAnswer: '100',
              explanationCorrect:
                'Long investors can only lose what they put in — a stock can only fall to zero. Short sellers have no such floor: a shorted stock can rise to any price. GameStop rising from $20 to $483 in 2021 caused billions in losses for short sellers.',
              explanationIncorrect:
                'Going long: maximum loss = 100% (stock goes to zero). Going short: maximum loss = unlimited (stock could theoretically rise without bound). This asymmetric risk profile makes short selling fundamentally more dangerous than buying.',
              difficulty: 2,
            },
            {
              id: 'p4l2c1q3',
              conceptId: 'p4l2c1',
              prompt:
                'Short sellers pay a ___ fee to the broker for borrowing shares, which accrues daily and reduces their profit.',
              format: 'fill_blank',
              correctAnswer: 'borrow',
              explanationCorrect:
                'The stock borrow fee (stock loan rate) varies by how hard shares are to borrow. Popular shorts have high demand to borrow, driving up fees — sometimes to 50%+ annualized on highly shorted stocks. This fee erodes profit and adds urgency to close the position.',
              explanationIncorrect:
                'Stock borrow fees are an often-overlooked cost of short selling. Easy-to-borrow large-cap stocks might cost 0.3% annually. Heavily shorted small-cap stocks can cost 30–100%+ annually — making a slow decline unprofitable even if you\'re right directionally.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l2c2',
          title: 'Short Squeeze',
          teachingCard: {
            explanation:
              'A short squeeze occurs when a heavily shorted stock begins rising, forcing short sellers to buy shares to limit their losses. This wave of forced buying pushes the price even higher, which forces more shorts to cover, creating a self-reinforcing loop. Short squeezes can produce violent, rapid price spikes that seem disconnected from company fundamentals. The 2021 GameStop squeeze is the most famous recent example.',
            example:
              'GameStop had 140% of its float sold short. When retail buyers coordinated to push the price up, short sellers scrambled to buy back shares to limit losses — which pushed the price from $20 to $483 in days, costing some hedge funds billions.',
          },
          questions: [
            {
              id: 'p4l2c2q1',
              conceptId: 'p4l2c2',
              prompt: 'A short squeeze is triggered when:',
              format: 'multiple_choice',
              options: [
                'A company announces strong earnings, reducing the short thesis',
                'A heavily shorted stock rises, forcing short sellers to buy shares to cover losses, which pushes the price even higher',
                'Regulators halt short selling on a specific stock',
                'A company buys back its own shares to squeeze short sellers out deliberately',
              ],
              correctAnswer:
                'A heavily shorted stock rises, forcing short sellers to buy shares to cover losses, which pushes the price even higher',
              explanationCorrect:
                'The squeeze is a feedback loop: price rises → shorts face margin calls → they buy to cover → buying pushes price higher → more shorts forced to cover → price spikes further. Strong earnings can trigger one, but so can any unexpected buying pressure.',
              explanationIncorrect:
                'Short squeezes are a mechanical phenomenon driven by forced buying from short sellers. Any catalyst — earnings, news, or coordinated retail buying — can trigger the loop if enough shares are sold short.',
              difficulty: 1,
            },
            {
              id: 'p4l2c2q2',
              conceptId: 'p4l2c2',
              prompt:
                '"Short interest" of 20% on a stock means 20% of the stock\'s freely tradeable ___ has been sold short.',
              format: 'fill_blank',
              correctAnswer: 'float',
              explanationCorrect:
                'Short interest is expressed as a percentage of the float (freely tradeable shares — total shares minus insider and restricted holdings). A 20% short interest is elevated; above 30–40% the stock is extremely vulnerable to a squeeze. You can find short interest data on NASDAQ, Finviz, or financial data providers.',
              explanationIncorrect:
                'Short interest = percent of float sold short. Float is the pool of shares available for trading. High short interest means many investors are betting against the stock — and any upward price move creates proportionally more forced buyers.',
              difficulty: 2,
            },
            {
              id: 'p4l2c2q3',
              conceptId: 'p4l2c2',
              prompt:
                'The "days to cover" ratio divides a stock\'s total short interest by its average daily ___ volume, estimating how long a short squeeze could last.',
              format: 'fill_blank',
              correctAnswer: 'trading',
              explanationCorrect:
                'Days to cover (or "short ratio") = total shares short ÷ average daily volume. A ratio of 10 means it would take 10 days of average trading just to cover all short positions. Higher days-to-cover = more sustained squeeze potential if it gets going.',
              explanationIncorrect:
                'Days to cover = shares sold short ÷ average daily trading volume. A high days-to-cover signals that short sellers can\'t all exit quickly — which prolongs and intensifies a squeeze because they can\'t all buy back at once without moving the price dramatically.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l2c3',
          title: 'Short Exposure Without Short Selling',
          teachingCard: {
            explanation:
              'Most individual investors should not directly short stocks due to the complexity, margin requirements, and unlimited loss potential. However, there are simpler ways to gain bearish exposure: inverse ETFs deliver the opposite of an index\'s daily return without borrowing shares; put options give the right to sell at a fixed price and have a defined maximum loss; and simply reducing equity allocation in your portfolio is the most basic "bearish" move.',
            example:
              'Instead of shorting the S&P 500 (complex, unlimited downside), an investor can buy SH (ProShares Short S&P 500 ETF), which gains about 1% for each 1% the index falls — with no borrowing requirement and loss limited to the amount invested.',
          },
          questions: [
            {
              id: 'p4l2c3q1',
              conceptId: 'p4l2c3',
              prompt:
                'Inverse ETFs deliver bearish exposure by using derivatives to produce approximately the ___ of an index\'s daily return.',
              format: 'multiple_choice',
              options: [
                'Double',
                'Opposite',
                'Square root',
                'Average',
              ],
              correctAnswer: 'Opposite',
              explanationCorrect:
                'A -1x inverse ETF targets a return of −1× the index\'s daily return. If the index falls 2%, the inverse ETF rises ~2%. Leveraged inverse ETFs (-2x, -3x) amplify both the inverse return and the volatility. These are designed for short-term tactical use, not long-term holding.',
              explanationIncorrect:
                'Inverse ETFs use futures and swaps to flip the sign of the daily return. They\'re straightforward to buy in any brokerage account — no borrowing, no margin calls. The catch: daily rebalancing causes "volatility decay" that erodes their value in choppy sideways markets.',
              difficulty: 1,
            },
            {
              id: 'p4l2c3q2',
              conceptId: 'p4l2c3',
              prompt:
                'Inverse ETFs are designed for short-term hedging, not long-term holding, because daily rebalancing creates a drag called volatility ___.',
              format: 'fill_blank',
              correctAnswer: 'decay',
              explanationCorrect:
                'Volatility decay (also called "beta slippage") erodes inverse ETF returns in volatile, sideways markets. Even if an index ends flat after large up-and-down moves, an inverse ETF can lose significant value. The problem worsens with leveraged inverse ETFs.',
              explanationIncorrect:
                'Volatility decay means inverse ETFs lose value over time in volatile markets even when the underlying index is flat. This mechanical erosion makes them unsuitable for long-term holds. Use them for tactical short-term hedges only.',
              difficulty: 2,
            },
            {
              id: 'p4l2c3q3',
              conceptId: 'p4l2c3',
              prompt:
                'Buying a put option is a bearish strategy with a defined maximum loss equal to the ___ paid for the option.',
              format: 'fill_blank',
              correctAnswer: 'premium',
              explanationCorrect:
                'Unlike direct short selling (unlimited loss), a put buyer\'s worst outcome is losing the premium paid. The put gains value as the underlying falls below the strike price. This defined-risk structure makes puts more suitable than short selling for most investors seeking downside exposure.',
              explanationIncorrect:
                'Put options are the defined-risk alternative to short selling. Maximum loss = premium paid. Maximum profit = substantial (if the stock falls far below the strike). The premium is the price of this asymmetric payoff.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 3: Options Basics ──────────────────────────────────────────────
    {
      id: 'lesson-options',
      pathId: 'path-advanced',
      title: 'Options Basics',
      order: 3,
      concepts: [
        {
          id: 'p4l3c1',
          title: 'Calls and Puts',
          teachingCard: {
            explanation:
              'An option is a contract that gives you the right — but not the obligation — to buy or sell 100 shares of a stock at a predetermined price (the strike price) before an expiration date. A call option gives the right to buy; a put option gives the right to sell. You pay a premium upfront for this right. Options can be used to speculate, hedge, or generate income.',
            example:
              'Apple is at $180. You buy a call with a $185 strike for $3 premium (cost: $300 per contract for 100 shares). If Apple rises to $200 before expiration, you can buy at $185 and immediately sell at $200 — a $15/share gain minus the $3 premium = $12/share profit.',
          },
          questions: [
            {
              id: 'p4l3c1q1',
              conceptId: 'p4l3c1',
              prompt: 'A call option gives the buyer the right to:',
              format: 'multiple_choice',
              options: [
                'Sell 100 shares at the strike price before expiration',
                'Buy 100 shares at the strike price before expiration',
                'Receive dividends on 100 shares',
                'Short 100 shares at the current market price',
              ],
              correctAnswer: 'Buy 100 shares at the strike price before expiration',
              explanationCorrect:
                'Call = right to buy. Calls profit when the stock rises above the strike price. If you hold a call with a $50 strike and the stock is at $70, you can buy at $50 — $20 below market. The option is "in the money" and has intrinsic value.',
              explanationIncorrect:
                'Calls give you the right to buy at the strike. You profit if the stock rises above strike + premium paid. If it stays below the strike, you let the option expire and lose only the premium.',
              difficulty: 1,
            },
            {
              id: 'p4l3c1q2',
              conceptId: 'p4l3c1',
              prompt:
                'A put option gains value when the underlying stock price ___ below the strike price.',
              format: 'fill_blank',
              correctAnswer: 'falls',
              explanationCorrect:
                'Puts are bearish — they gain intrinsic value when the stock falls below the strike price. A put with a $100 strike when the stock is at $75 has $25 of intrinsic value. Put buyers profit from declining prices; put sellers profit if the stock stays above the strike.',
              explanationIncorrect:
                'Put = right to sell. A put with a $100 strike gains value as the stock price falls below $100. It\'s used either to speculate on a decline or to hedge (insure) against losses on shares you already own.',
              difficulty: 2,
            },
            {
              id: 'p4l3c1q3',
              conceptId: 'p4l3c1',
              prompt:
                'One standard options contract controls ___ shares of the underlying stock.',
              format: 'fill_blank',
              correctAnswer: '100',
              explanationCorrect:
                'Options prices are quoted per share but each contract represents 100 shares. A $3.00 premium means $300 per contract. This creates leverage: $300 controls $18,000 of Apple stock (at $180/share). That leverage amplifies both gains and losses.',
              explanationIncorrect:
                'Every standard option contract = 100 shares. Premium quoted at $2.50 means you pay $250 per contract. This 100x multiplier is the source of options leverage and why percentage returns on options can be extreme in either direction.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l3c2',
          title: 'Key Options Concepts: Premium & Expiration',
          teachingCard: {
            explanation:
              'The options premium (price) has two components: intrinsic value (how far in the money the option is) and time value (the extra amount paid for the possibility the option moves further in the money before expiration). Time value decays to zero at expiration — this decay, called theta, accelerates as expiration approaches. Options buyers fight time decay; options sellers collect it.',
            example:
              'A call with a $50 strike on a $52 stock has $2 of intrinsic value. If the option costs $4, the remaining $2 is time value. One week before expiration, that time value might be $0.50 — time has eaten $1.50 of what you paid.',
          },
          questions: [
            {
              id: 'p4l3c2q1',
              conceptId: 'p4l3c2',
              prompt:
                'An option\'s "theta" measures its daily time decay — the amount of value lost each day purely due to:',
              format: 'multiple_choice',
              options: [
                'Changes in the stock price',
                'Passing time as the expiration date approaches',
                'Changes in implied volatility',
                'Dividend payments by the underlying company',
              ],
              correctAnswer: 'Passing time as the expiration date approaches',
              explanationCorrect:
                'Theta is the daily erosion of an option\'s time value. An option with theta = -0.05 loses $5 per contract per day (all else equal). This decay accelerates near expiration and is highest for at-the-money options. Time works against option buyers and in favor of option sellers.',
              explanationIncorrect:
                'Theta = time decay. Options are wasting assets — their value erodes daily regardless of what the stock does. Options sellers profit from theta; buyers must overcome it with favorable stock price movement.',
              difficulty: 1,
            },
            {
              id: 'p4l3c2q2',
              conceptId: 'p4l3c2',
              prompt:
                'An option that expires worthless causes the buyer to lose ___% of the premium paid, while the seller keeps that premium as profit.',
              format: 'fill_blank',
              correctAnswer: '100',
              explanationCorrect:
                'When an option expires out of the money, it is worth exactly zero. The buyer\'s entire premium is lost. This is why the statistic "over 70% of options expire worthless" is often cited — and why options sellers (who collect premium) have a statistical edge in many strategies.',
              explanationIncorrect:
                'An expired worthless option = 100% loss of premium for the buyer. The seller keeps the entire premium as profit. This is the core dynamic: buyers pay for the possibility of a large directional move; sellers collect premium for taking the other side.',
              difficulty: 2,
            },
            {
              id: 'p4l3c2q3',
              conceptId: 'p4l3c2',
              prompt:
                '"Implied volatility" (IV) in options pricing represents the market\'s expectation of how much the underlying stock will ___ before expiration.',
              format: 'fill_blank',
              correctAnswer: 'move',
              explanationCorrect:
                'Higher IV means the market expects larger price swings, making options more expensive (more time value). IV spikes around earnings or news events. Buying options during high IV and seeing it collapse after the event is called "IV crush" — a common trap for new options traders.',
              explanationIncorrect:
                'Implied volatility reflects market consensus about future price movement magnitude. High IV = expensive options. Buying options before earnings (high IV) and watching IV collapse after the announcement can result in losses even if the stock moved in your direction.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l3c3',
          title: 'Common Options Strategies',
          teachingCard: {
            explanation:
              'Covered calls and protective puts are the two most conservative and widely used options strategies. A covered call: you own 100 shares and sell a call against them, collecting premium income but capping upside. A protective put: you own 100 shares and buy a put, paying premium to insure against a large decline. Both strategies involve options as a complement to existing stock positions rather than pure speculation.',
            example:
              'You own 100 shares of Microsoft at $350. You sell a $380 call expiring in one month for $5 (collect $500). If MSFT stays below $380, you keep the $500 and repeat. If it rises above $380, your shares are "called away" at $380 — you profit from the rise but forgo gains above $380.',
          },
          questions: [
            {
              id: 'p4l3c3q1',
              conceptId: 'p4l3c3',
              prompt: 'A covered call involves:',
              format: 'multiple_choice',
              options: [
                'Buying call options without owning the underlying stock',
                'Selling call options against stock you already own to generate premium income',
                'Buying both a call and a put simultaneously on the same stock',
                'Covering losses from a failed call option with shares',
              ],
              correctAnswer:
                'Selling call options against stock you already own to generate premium income',
              explanationCorrect:
                'Covered calls generate income from existing holdings. The "covered" means you own the shares — so if the call is exercised and you must sell, you already have the shares to deliver. The trade-off: you cap your upside at the strike price in exchange for collecting premium.',
              explanationIncorrect:
                'A covered call = own shares + sell call. You collect premium and agree to potentially sell your shares at the strike price. If the stock rockets above the strike, you participate up to the strike only — the call buyer gets the upside above it.',
              difficulty: 1,
            },
            {
              id: 'p4l3c3q2',
              conceptId: 'p4l3c3',
              prompt:
                'A protective put acts like insurance for a stock position — you buy a put option so that if the stock drops sharply, the put ___ in value and offsets your stock losses.',
              format: 'fill_blank',
              correctAnswer: 'gains',
              explanationCorrect:
                'As your stock falls below the put\'s strike price, the put gains intrinsic value dollar-for-dollar below the strike. This caps your downside. The cost is the put premium — the "insurance premium" — which reduces your overall return if the stock doesn\'t fall.',
              explanationIncorrect:
                'A protective put gains value as the stock falls below the strike, offsetting portfolio losses. It\'s portfolio insurance: pay a premium, define your worst-case loss. If the stock rises, you lose only the premium paid.',
              difficulty: 2,
            },
            {
              id: 'p4l3c3q3',
              conceptId: 'p4l3c3',
              prompt:
                'Selling a "naked" (uncovered) call option — without owning the underlying shares — carries theoretically ___ risk because the stock could rise to any price.',
              format: 'fill_blank',
              correctAnswer: 'unlimited',
              explanationCorrect:
                'A naked call seller must deliver shares at the strike price if assigned, but doesn\'t own them. They must buy them at whatever the market price is — which could be far above the strike. This theoretically unlimited loss makes naked calls one of the riskiest options strategies.',
              explanationIncorrect:
                'Naked call selling = selling a call without owning the underlying shares. If the stock surges, you must buy shares at market price and sell at the strike — the potential loss has no ceiling. Most brokers restrict this strategy to experienced, well-capitalized traders.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 4: Bonds & Yield ──────────────────────────────────────────────
    {
      id: 'lesson-bonds',
      pathId: 'path-advanced',
      title: 'Bonds & Yield',
      order: 4,
      concepts: [
        {
          id: 'p4l4c1',
          title: 'What Bonds Are',
          teachingCard: {
            explanation:
              'A bond is a debt security: when you buy a bond, you are lending money to a government or corporation. The borrower promises to pay you a fixed interest rate (the coupon) periodically and return the full principal (face value) at the maturity date. Bonds are called "fixed income" because the payment schedule is predetermined. US Treasury bonds are the safest; corporate junk bonds offer higher yields for higher default risk.',
            example:
              'You buy a 10-year US Treasury bond with a $10,000 face value and a 4.5% annual coupon. You receive $450 per year for 10 years, plus $10,000 back at the end. Total return: $14,500 on a $10,000 investment (if held to maturity).',
          },
          questions: [
            {
              id: 'p4l4c1q1',
              conceptId: 'p4l4c1',
              prompt:
                'When you buy a bond, you are acting as a:',
              format: 'multiple_choice',
              options: [
                'Shareholder — entitled to a portion of profits',
                'Lender — providing money in exchange for interest payments and return of principal',
                'Guarantor — insuring the issuer against default',
                'Co-owner of the issuing organization',
              ],
              correctAnswer:
                'Lender — providing money in exchange for interest payments and return of principal',
              explanationCorrect:
                'Bondholders are creditors, not owners. You lend your money and have a legal claim to interest and principal. Stockholders own a slice of the company and share in profits — but bonds take priority in bankruptcy: bondholders get paid before stockholders.',
              explanationIncorrect:
                'Bonds = lending. Stocks = owning. As a bondholder you have no equity interest but you have a senior claim — in bankruptcy, bondholders are repaid before stockholders (often at a loss, but still ahead of equity holders who may get nothing).',
              difficulty: 1,
            },
            {
              id: 'p4l4c1q2',
              conceptId: 'p4l4c1',
              prompt:
                'The coupon rate on a bond is the annual interest payment as a percentage of the bond\'s ___ (face) value.',
              format: 'fill_blank',
              correctAnswer: 'par',
              explanationCorrect:
                'Coupon rate = annual interest ÷ par (face) value. A bond with $1,000 par and a 5% coupon pays $50/year. The coupon rate is fixed at issuance; the bond\'s market price fluctuates, which changes the effective yield but not the coupon amount.',
              explanationIncorrect:
                'The coupon rate is set at issuance relative to par value ($1,000 for most bonds). A 5% coupon = $50/year. As the bond\'s market price moves above or below par, the actual yield (return) diverges from the coupon rate.',
              difficulty: 2,
            },
            {
              id: 'p4l4c1q3',
              conceptId: 'p4l4c1',
              prompt:
                'Municipal bonds are attractive to investors in high tax brackets because their interest income is generally exempt from ___ income tax.',
              format: 'fill_blank',
              correctAnswer: 'federal',
              explanationCorrect:
                'Municipal bond interest is exempt from federal income tax and often from state tax in the issuing state. For an investor in the 37% bracket, a 3.5% muni yield is equivalent to a ~5.5% taxable yield — making munis competitive despite lower nominal rates.',
              explanationIncorrect:
                'Munis are tax-advantaged: interest is federal-tax-free and often state-tax-free for in-state bonds. The benefit grows with your tax bracket — lower-bracket investors often find taxable bonds offer better after-tax returns than munis.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l4c2',
          title: 'Bond Prices and Yields',
          teachingCard: {
            explanation:
              'Bond prices and yields move in opposite directions — this is the most fundamental rule in fixed income. When market interest rates rise, existing bonds with lower coupon rates become less attractive, so their prices fall until their effective yield matches the new market rate. The yield to maturity (YTM) is the annualized total return if you hold the bond to maturity, accounting for the current price, coupon payments, and par value received at maturity.',
            example:
              'You paid $950 for a bond with a $1,000 face value paying $40/year coupon. Your YTM is higher than the 4% coupon rate because you get $40/year AND a $50 price gain at maturity — the YTM reflects both.',
          },
          questions: [
            {
              id: 'p4l4c2q1',
              conceptId: 'p4l4c2',
              prompt:
                'When interest rates in the economy rise, the prices of existing bonds:',
              format: 'multiple_choice',
              options: [
                'Also rise, to match the higher interest environment',
                'Fall, because newly issued bonds offer higher yields making older bonds less attractive',
                'Stay the same — prices are fixed at issuance',
                'Become unpredictable with no clear relationship',
              ],
              correctAnswer:
                'Fall, because newly issued bonds offer higher yields making older bonds less attractive',
              explanationCorrect:
                'Rate-price inverse relationship: when new bonds offer 6%, why would anyone pay full price for a bond paying 4%? The older bond\'s price must fall until its effective yield equals 6%. This is exactly why bond funds fell 15–25% in 2022 when rates spiked rapidly.',
              explanationIncorrect:
                'Prices and yields move opposite to each other — this is immutable bond math. Rates up = bond prices down. Rates down = bond prices up. The relationship is stronger for longer-duration bonds, which are more sensitive to rate changes.',
              difficulty: 1,
            },
            {
              id: 'p4l4c2q2',
              conceptId: 'p4l4c2',
              prompt:
                'A bond trading below its face value is said to trade at a ___, and its yield to maturity is higher than its coupon rate.',
              format: 'fill_blank',
              correctAnswer: 'discount',
              explanationCorrect:
                'A bond at a discount (price below $1,000 par) offers the coupon payments PLUS a built-in price appreciation gain at maturity — so its YTM exceeds the coupon rate. A bond at a premium (above par) has a YTM below the coupon rate.',
              explanationIncorrect:
                'Discount bond = price below par = YTM above coupon rate. Premium bond = price above par = YTM below coupon rate. YTM is the apples-to-apples comparison metric between bonds trading at different prices.',
              difficulty: 2,
            },
            {
              id: 'p4l4c2q3',
              conceptId: 'p4l4c2',
              prompt:
                'A bond\'s "duration" measures its sensitivity to interest rate changes — longer duration bonds ___ more in price when rates move.',
              format: 'fill_blank',
              correctAnswer: 'change',
              explanationCorrect:
                'Duration (measured in years) quantifies price sensitivity: a bond with duration of 7 loses approximately 7% in price for every 1% rise in rates. Long-term (30-year) bonds have much higher duration than short-term (2-year) bonds, making them far more volatile when rates shift.',
              explanationIncorrect:
                'Duration = rate sensitivity. A 10-year Treasury (duration ~8 years) will lose roughly 8% in price for a 1% rate increase. A 2-year Treasury (duration ~2) loses only 2%. Understanding duration helps manage bond portfolio risk.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l4c3',
          title: 'The Yield Curve',
          teachingCard: {
            explanation:
              'The yield curve plots interest rates for US Treasury bonds across different maturities from 3 months to 30 years. Normally it slopes upward — longer-term bonds yield more because investors demand compensation for locking up money longer and bearing more uncertainty. An inverted yield curve (short-term rates higher than long-term) has historically preceded every US recession since 1955, making it one of the most watched economic indicators.',
            example:
              'In 2022–2023, the 2-year Treasury yield rose above the 10-year yield — an inversion that persisted for nearly two years. Historically this inversion has preceded a recession within 6–18 months with remarkable consistency.',
          },
          questions: [
            {
              id: 'p4l4c3q1',
              conceptId: 'p4l4c3',
              prompt:
                'A normal yield curve slopes upward because investors require higher yields for:',
              format: 'multiple_choice',
              options: [
                'Shorter maturities — money lent short-term is riskier',
                'Longer maturities — locking up money for longer carries more uncertainty and inflation risk',
                'Government bonds vs. corporate bonds',
                'Bonds issued during recessions',
              ],
              correctAnswer:
                'Longer maturities — locking up money for longer carries more uncertainty and inflation risk',
              explanationCorrect:
                'Longer time horizons carry more risk: more chances for inflation to erode real returns, more economic uncertainty, and more time for circumstances to change. Investors demand extra yield (term premium) to commit money for longer periods.',
              explanationIncorrect:
                'The upward slope reflects time and uncertainty premiums. More years = more things that can go wrong = more yield demanded. When this normal relationship inverts, it signals unusual risk perceptions that historically point to recession.',
              difficulty: 1,
            },
            {
              id: 'p4l4c3q2',
              conceptId: 'p4l4c3',
              prompt:
                'An inverted yield curve — where short-term rates exceed long-term rates — has historically been a reliable predictor of an upcoming ___.',
              format: 'fill_blank',
              correctAnswer: 'recession',
              explanationCorrect:
                'The 2-year / 10-year Treasury inversion has preceded every US recession since 1955 with a lag of 6–18 months. The economic interpretation: short-term rates are elevated (Fed fighting inflation) while long-term rates reflect low growth expectations ahead.',
              explanationIncorrect:
                'An inverted yield curve has been one of the most reliable recession predictors over 70 years of data. It signals that the market expects the Fed to eventually cut rates (due to slowing growth or recession), pulling long-term yields below short-term.',
              difficulty: 2,
            },
            {
              id: 'p4l4c3q3',
              conceptId: 'p4l4c3',
              prompt:
                'Bond credit ratings below BBB- (Moody\'s: Ba1) are classified as "high yield" or ___ bonds because they carry elevated default risk and must pay higher interest to attract buyers.',
              format: 'fill_blank',
              correctAnswer: 'junk',
              explanationCorrect:
                'The investment grade / junk divide is at BBB- (S&P/Fitch) or Baa3 (Moody\'s). Junk bonds carry higher default risk and therefore must pay higher yields to compensate. Many institutional investors (pension funds, insurance companies) are prohibited from holding junk bonds by regulation.',
              explanationIncorrect:
                'Junk bonds (also called "high yield") are rated below investment grade. The higher coupon compensates for the real possibility of default. The 2008 financial crisis exposed that some securities rated AAA were secretly junk — a failure of the rating agencies\' models.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 5: Market Cycles ──────────────────────────────────────────────
    {
      id: 'lesson-market-cycles',
      pathId: 'path-advanced',
      title: 'Market Cycles',
      order: 5,
      concepts: [
        {
          id: 'p4l5c1',
          title: 'Bull & Bear Markets',
          teachingCard: {
            explanation:
              'A bull market is a sustained rise of 20% or more from a recent low, typically accompanied by economic growth and investor optimism. A bear market is a 20%+ decline from a recent high. A correction is a 10–19% pullback. Historically, the US stock market spends far more time in bull markets than bear markets — the average bull market since WWII has lasted 4–5 years versus about 10 months for the average bear.',
            example:
              'The 2020 COVID bear market was the fastest in history — a 34% drop in 33 days. It was also one of the shortest, with markets recovering in about 6 months. The subsequent bull market ran until early 2022.',
          },
          questions: [
            {
              id: 'p4l5c1q1',
              conceptId: 'p4l5c1',
              prompt:
                'A bear market is conventionally defined as a decline of ___ or more from a recent market high.',
              format: 'multiple_choice',
              options: [
                '5%',
                '10%',
                '15%',
                '20%',
              ],
              correctAnswer: '20%',
              explanationCorrect:
                'The 20% threshold is the standard definition for a bear market. A 10–19% decline is a "correction." These thresholds are conventions, not rules of nature, but they\'re universally used to communicate the severity of a decline.',
              explanationIncorrect:
                'Bear market = 20%+ decline from peak. Correction = 10–19% drop. The 5% threshold is just routine volatility. Corrections happen roughly once per year; bear markets are rarer and more severe, typically associated with recessions or major financial shocks.',
              difficulty: 1,
            },
            {
              id: 'p4l5c1q2',
              conceptId: 'p4l5c1',
              prompt:
                'On average, bear markets last approximately ___ months, compared to much longer bull markets.',
              format: 'fill_blank',
              correctAnswer: '10',
              explanationCorrect:
                'The average US bear market since WWII has lasted about 10–12 months and produced a loss of about 35%. Bull markets average 4–5 years and gain far more. This asymmetry — short painful bears vs. long rewarding bulls — is why long-term buy-and-hold investing works.',
              explanationIncorrect:
                'Bear markets average roughly 10 months. The longest (the 2000–2002 dot-com bust) lasted about 2.5 years. The shortest was the 2020 COVID bear at about 2 months. Staying invested through them captures the much longer bull market recoveries.',
              difficulty: 2,
            },
            {
              id: 'p4l5c1q3',
              conceptId: 'p4l5c1',
              prompt:
                'JP Morgan research shows that missing just the 10 best single trading days in a 20-year period can roughly ___ your total portfolio return.',
              format: 'fill_blank',
              correctAnswer: 'halve',
              explanationCorrect:
                'The best trading days often occur during or right after bear markets — when many investors have already sold in panic. Missing 10 days out of ~5,000 can cut your 20-year return approximately in half. This is why "time in the market beats timing the market."',
              explanationIncorrect:
                'Missing the 10 best days in a 20-year period roughly halves your return. The problem with market timing: the best and worst days cluster together near market bottoms. Selling after a crash means being in cash for the violent recovery.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l5c2',
          title: 'Economic Cycles',
          teachingCard: {
            explanation:
              'The economic cycle has four phases: expansion (growing GDP, falling unemployment, rising corporate earnings), peak (maximum output, often rising inflation), contraction/recession (declining GDP, rising unemployment), and trough (bottom before recovery begins). The National Bureau of Economic Research (NBER) officially dates US recessions and expansions, usually months after the fact. Stock markets typically lead the economy by 6–12 months in both directions.',
            example:
              'In 2007, the NBER eventually declared that a recession began in December 2007 — but the S&P 500 had already peaked in October 2007. Similarly, the market bottomed in March 2009 while the recession officially ended in June 2009.',
          },
          questions: [
            {
              id: 'p4l5c2q1',
              conceptId: 'p4l5c2',
              prompt:
                'Recessions in the United States are officially declared by the:',
              format: 'multiple_choice',
              options: [
                'Federal Reserve Board',
                'US Treasury Department',
                'National Bureau of Economic Research (NBER)',
                'Congressional Budget Office',
              ],
              correctAnswer: 'National Bureau of Economic Research (NBER)',
              explanationCorrect:
                'The NBER\'s Business Cycle Dating Committee determines recession start and end dates using multiple economic indicators — employment, income, spending, and industrial production — not just GDP. They typically announce recession dates months after the fact.',
              explanationIncorrect:
                'The NBER dates recessions retroactively, often 6–12 months after they begin. The popular "two consecutive quarters of negative GDP" is a shorthand, not the official NBER definition. The 2020 recession was only 2 months by NBER dating — the shortest in US history.',
              difficulty: 1,
            },
            {
              id: 'p4l5c2q2',
              conceptId: 'p4l5c2',
              prompt:
                'Stock markets typically ___ the economy, peaking before the recession starts and bottoming before the economic recovery is visible in the data.',
              format: 'fill_blank',
              correctAnswer: 'lead',
              explanationCorrect:
                'Markets are forward-looking: investors price in anticipated future earnings, not current data. Historically the S&P 500 peaks 6–12 months before a recession begins and troughs 6–12 months before the official economic recovery — which is why "buy when there\'s blood in the streets" often works for long-term investors.',
              explanationIncorrect:
                'Stock markets lead the economy. By the time a recession is officially confirmed, markets have often already fallen substantially. Similarly, markets often recover sharply while the economy still looks terrible — waiting for "clear skies" to invest means missing the early bull market.',
              difficulty: 2,
            },
            {
              id: 'p4l5c2q3',
              conceptId: 'p4l5c2',
              prompt:
                'The Shiller CAPE ratio compares stock prices to 10-year average inflation-adjusted earnings, and a persistently high reading historically suggests ___ future long-term returns.',
              format: 'fill_blank',
              correctAnswer: 'lower',
              explanationCorrect:
                'High CAPE = expensive market relative to earnings history = historically lower returns over the next 10 years. Low CAPE = cheap market = historically higher future returns. CAPE is a poor short-term predictor but has reasonable signal for 10-year forward return estimates.',
              explanationIncorrect:
                'High CAPE signals an expensive market — stocks are priced at many times their long-run average earnings. Historically this has been followed by below-average 10-year returns. However, CAPE has been "elevated" since the 1990s, so it\'s better for calibrating expectations than timing exits.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l5c3',
          title: 'Dollar-Cost Averaging Through Cycles',
          teachingCard: {
            explanation:
              'Dollar-cost averaging (DCA) means investing a fixed dollar amount at regular intervals regardless of market price. When prices are high you buy fewer shares; when prices are low you automatically buy more. This disciplined approach removes the temptation to time the market and ensures you participate in recoveries. Most investors do this automatically through payroll deductions into a 401(k).',
            example:
              'Investing $500/month: in month 1, shares are $50 so you buy 10. In month 2, shares fall to $25 and you buy 20. In month 3, shares recover to $40 and you buy 12.5. Your average cost is $37.50 — lower than the starting price of $50.',
          },
          questions: [
            {
              id: 'p4l5c3q1',
              conceptId: 'p4l5c3',
              prompt:
                'Dollar-cost averaging works by investing a fixed amount at regular intervals, which means you automatically buy ___ shares when prices are low.',
              format: 'multiple_choice',
              options: [
                'Fewer',
                'The same number of',
                'More',
                'No',
              ],
              correctAnswer: 'More',
              explanationCorrect:
                'Fixed dollar amount ÷ lower price = more shares purchased. DCA mathematically increases your share count during market downturns without you having to make any active decision. This lowers your average cost basis over time.',
              explanationIncorrect:
                'DCA inverts the typical emotional response: when prices are low (scary), you buy more shares with your fixed amount. When prices are high (exciting), you buy fewer. This systematic behavior is the opposite of the "buy high, sell low" pattern most emotional investors follow.',
              difficulty: 1,
            },
            {
              id: 'p4l5c3q2',
              conceptId: 'p4l5c3',
              prompt:
                'Most workers already practice DCA automatically through regular ___ contributions to their 401(k) each paycheck.',
              format: 'fill_blank',
              correctAnswer: 'payroll',
              explanationCorrect:
                'Every time you receive a paycheck and a percentage goes into your 401(k), you\'re buying market exposure at whatever the current price is — buying more when the market is down and less when it\'s up. Decades of consistent payroll DCA is a primary driver of retirement wealth.',
              explanationIncorrect:
                'Automatic payroll deductions into a 401(k) are DCA in action. You don\'t need to think about it — the system buys market exposure every two weeks regardless of whether markets are up or down. Consistency over decades is the key.',
              difficulty: 2,
            },
            {
              id: 'p4l5c3q3',
              conceptId: 'p4l5c3',
              prompt:
                'Lump sum investing (deploying all available capital at once) historically ___ dollar-cost averaging about two-thirds of the time because markets rise more often than they fall.',
              format: 'fill_blank',
              correctAnswer: 'outperforms',
              explanationCorrect:
                'Vanguard research shows lump sum investing beats DCA in about 67% of 12-month windows because markets trend upward — waiting to deploy capital means missing expected positive returns. DCA\'s advantage is psychological: it reduces regret if markets drop right after you invest a large sum.',
              explanationIncorrect:
                'Lump sum investing beats DCA most of the time statistically because markets have an upward bias. But DCA wins when markets fall in the period after deployment. For most people without a large windfall, DCA is the default because that\'s how income arrives — periodically.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 6: Dividend Investing ─────────────────────────────────────────
    {
      id: 'lesson-dividends',
      pathId: 'path-advanced',
      title: 'Dividend Investing',
      order: 6,
      concepts: [
        {
          id: 'p4l6c1',
          title: 'Dividends Explained',
          teachingCard: {
            explanation:
              'A dividend is a portion of a company\'s earnings distributed to shareholders, typically as a quarterly cash payment. Not all companies pay dividends — growth-focused companies like Amazon and Google reinvest profits instead. Mature companies in stable industries (consumer staples, utilities, financials) tend to pay dividends. Dividends provide real cash return without requiring you to sell any shares.',
            example:
              'You own 200 shares of Johnson & Johnson, which pays $4.76/share annually in dividends. You receive $952/year ($238/quarter) in cash deposits — regardless of whether J&J\'s stock price goes up or down that year.',
          },
          questions: [
            {
              id: 'p4l6c1q1',
              conceptId: 'p4l6c1',
              prompt:
                'Dividends are payments made from a company\'s ___ to its shareholders, typically on a quarterly schedule.',
              format: 'multiple_choice',
              options: [
                'Debt obligations',
                'Asset sales',
                'Earnings or retained cash',
                'Bond issuances',
              ],
              correctAnswer: 'Earnings or retained cash',
              explanationCorrect:
                'Dividends are funded from company profits or accumulated retained earnings. A company that pays more in dividends than it earns is either drawing down reserves or borrowing — both unsustainable. Sustainable dividends come from genuine business profitability.',
              explanationIncorrect:
                'Dividends come from earnings. Companies that pay out more than they earn ("dividend coverage ratio" below 1) are at risk of cutting the dividend. Always check that a dividend is funded by real business income, not debt.',
              difficulty: 1,
            },
            {
              id: 'p4l6c1q2',
              conceptId: 'p4l6c1',
              prompt:
                'Dividend ___ is calculated by dividing annual dividends per share by the current stock price, expressed as a percentage.',
              format: 'fill_blank',
              correctAnswer: 'yield',
              explanationCorrect:
                'Yield = annual dividend ÷ share price. A $4 annual dividend on a $100 stock = 4% yield. If the stock price falls to $50 while the dividend stays at $4, the yield rises to 8% — which might signal either a bargain or a company in trouble. Context matters.',
              explanationIncorrect:
                'Dividend yield = annual dividend / stock price. As prices rise, yield falls (assuming constant dividend). Very high yields (8%+) can be a "yield trap" — the price may have dropped because the market expects a dividend cut.',
              difficulty: 2,
            },
            {
              id: 'p4l6c1q3',
              conceptId: 'p4l6c1',
              prompt:
                'A "Dividend Aristocrat" is an S&P 500 company that has increased its dividend payment for at least ___ consecutive years.',
              format: 'fill_blank',
              correctAnswer: '25',
              explanationCorrect:
                'Dividend Aristocrats include companies like Procter & Gamble, Coca-Cola, and Johnson & Johnson that have increased dividends through multiple recessions. The 25-year streak demonstrates exceptional financial discipline and earnings consistency.',
              explanationIncorrect:
                '25+ consecutive years of dividend increases earns the Aristocrat label. These companies maintained and grew dividends through the 2008 financial crisis, the COVID pandemic, and other downturns — demonstrating genuine financial resilience.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l6c2',
          title: 'Dividend Reinvestment & Compounding',
          teachingCard: {
            explanation:
              'A Dividend Reinvestment Plan (DRIP) automatically uses your dividend cash to purchase additional shares of the same stock, including fractional shares. Over long periods, dividend reinvestment dramatically boosts total return through compounding — you earn dividends on an ever-growing number of shares. Research shows reinvested dividends have historically accounted for roughly 40% of the S&P 500\'s total long-run return.',
            example:
              'You own 100 shares paying a 3% annual dividend. DRIP buys 3 more shares each year. After 20 years at a constant share price, you\'d own ~180 shares — 80% more than you started with, purely from reinvested dividends.',
          },
          questions: [
            {
              id: 'p4l6c2q1',
              conceptId: 'p4l6c2',
              prompt:
                'A DRIP (Dividend Reinvestment Plan) automatically:',
              format: 'multiple_choice',
              options: [
                'Sends dividend cash to a high-yield savings account',
                'Uses dividend payments to purchase additional shares of the same stock',
                'Donates dividends to the charity of your choice',
                'Converts dividends into bonds',
              ],
              correctAnswer:
                'Uses dividend payments to purchase additional shares of the same stock',
              explanationCorrect:
                'DRIP converts cash dividends back into shares — including fractional shares. This compounding mechanism means your dividend base grows with each payment, accelerating wealth accumulation. Most brokerages offer DRIP for free on eligible stocks.',
              explanationIncorrect:
                'DRIP reinvests dividends into more shares. Each share bought generates future dividends, which buy more shares. Over decades, this compounding effect becomes enormous — turning a modest initial investment into a self-growing machine.',
              difficulty: 1,
            },
            {
              id: 'p4l6c2q2',
              conceptId: 'p4l6c2',
              prompt:
                'Historically, reinvested dividends have accounted for approximately ___% of the S&P 500\'s total long-run return, making them a critical component of wealth-building.',
              format: 'fill_blank',
              correctAnswer: '40',
              explanationCorrect:
                'Research from Vanguard and Hartford Funds shows reinvested dividends contributed roughly 40% of the S&P 500\'s total return from 1930 to recent periods. Taking dividends as cash rather than reinvesting significantly reduces long-term wealth accumulation.',
              explanationIncorrect:
                'About 40% of historical S&P 500 total return came from reinvested dividends. The other ~60% came from price appreciation. Investors who took dividends as cash missed this compounding engine — especially impactful over 20–40 year horizons.',
              difficulty: 2,
            },
            {
              id: 'p4l6c2q3',
              conceptId: 'p4l6c2',
              prompt:
                'Qualified dividends are taxed at the lower long-term capital gains rate (0%, 15%, or 20%) rather than at ordinary income rates — but REIT dividends are typically taxed as ___ income.',
              format: 'fill_blank',
              correctAnswer: 'ordinary',
              explanationCorrect:
                'Most stock dividends are "qualified" and get preferential tax treatment. REIT dividends don\'t qualify because REITs pay out income from rent, not corporate profits — they\'re taxed as ordinary income. This makes REITs especially tax-efficient in tax-advantaged accounts.',
              explanationIncorrect:
                'REIT dividends are ordinary income (not qualified) because of how REITs are structured — they pass through rental income rather than corporate earnings. Hold REITs in IRAs or 401(k)s to avoid the higher ordinary income tax on their distributions.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l6c3',
          title: 'Dividend Safety & Payout Ratio',
          teachingCard: {
            explanation:
              'Not every dividend is safe. The payout ratio — dividends paid as a percentage of earnings — is the primary metric for dividend sustainability. A payout ratio above 80–90% leaves little margin for error; any earnings decline could force a cut. A ratio below 50% suggests a company comfortably covers the dividend and may grow it. Dividend cuts are usually accompanied by sharp stock price declines.',
            example:
              'Company A earns $10/share and pays $3/share in dividends — a 30% payout ratio. Company B earns $4/share and pays $3.80/share — a 95% payout ratio. Company A has a much safer dividend even if both yield the same.',
          },
          questions: [
            {
              id: 'p4l6c3q1',
              conceptId: 'p4l6c3',
              prompt:
                'A payout ratio of 90% means a company is paying out 90% of its earnings as dividends, leaving only 10% for:',
              format: 'multiple_choice',
              options: [
                'Management bonuses',
                'Reinvestment in the business, debt reduction, or building a cash buffer',
                'Paying federal income taxes',
                'Acquiring competitors',
              ],
              correctAnswer:
                'Reinvestment in the business, debt reduction, or building a cash buffer',
              explanationCorrect:
                'A 90% payout ratio is fragile — a modest earnings decline could force a dividend cut, which typically triggers a large stock price drop. Companies need retained earnings to invest in growth and withstand economic downturns. High payout ratios sacrifice that flexibility.',
              explanationIncorrect:
                'High payout ratios leave little retained earnings for the business. Companies need cash to invest in growth, manage debt, and survive downturns. A 90% payout is a warning sign that the dividend may be prioritized over financial health.',
              difficulty: 1,
            },
            {
              id: 'p4l6c3q2',
              conceptId: 'p4l6c3',
              prompt:
                'A dividend cut announcement typically causes the stock price to ___ sharply because it signals financial stress and disappoints income-seeking investors.',
              format: 'fill_blank',
              correctAnswer: 'fall',
              explanationCorrect:
                'Dividend cuts are severe market events. The price decline often exceeds the proportional dividend reduction because it signals broader financial weakness and forces income-focused investors to sell. General Electric\'s 2009 cut from $1.24 to $0.40 caused the stock to plunge.',
              explanationIncorrect:
                'Dividend cuts send two negative signals: earnings are under pressure AND management is prioritizing survival over shareholder returns. The market punishes this swiftly. Identifying cut risk before it happens (via payout ratio, free cash flow coverage) is key dividend investing skill.',
              difficulty: 2,
            },
            {
              id: 'p4l6c3q3',
              conceptId: 'p4l6c3',
              prompt:
                'For REITs and other capital-intensive businesses, dividend sustainability is better evaluated using ___ cash flow rather than earnings, since depreciation heavily distorts reported profits.',
              format: 'fill_blank',
              correctAnswer: 'free',
              explanationCorrect:
                'REITs and utilities use large amounts of depreciation that reduces GAAP earnings but doesn\'t represent real cash outflows. Free cash flow (or Funds From Operations for REITs) more accurately shows whether there\'s enough actual cash to sustain the dividend.',
              explanationIncorrect:
                'For capital-intensive sectors, earnings can be distorted by depreciation and amortization. Free cash flow or FFO (Funds From Operations for REITs) strips out these non-cash charges to reveal the actual dividend coverage. Always use the right metric for the industry.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 7: Sector Diversification ────────────────────────────────────
    {
      id: 'lesson-sector-div',
      pathId: 'path-advanced',
      title: 'Sector Diversification',
      order: 7,
      concepts: [
        {
          id: 'p4l7c1',
          title: 'The 11 GICS Sectors',
          teachingCard: {
            explanation:
              'The Global Industry Classification Standard (GICS) divides the global stock market into 11 sectors: Information Technology, Health Care, Financials, Consumer Discretionary, Communication Services, Industrials, Consumer Staples, Energy, Utilities, Real Estate, and Materials. Each sector behaves differently across economic cycles, which is why owning companies across multiple sectors reduces portfolio volatility. A total market index fund holds all 11 automatically in market-cap proportion.',
            example:
              'Technology often represents 25–30% of the S&P 500 by market cap. An investor who owns only tech stocks is highly concentrated — when tech fell 30–50% in 2022, a diversified portfolio lost far less because other sectors (energy, healthcare) held up.',
          },
          questions: [
            {
              id: 'p4l7c1q1',
              conceptId: 'p4l7c1',
              prompt:
                'The GICS system divides the global stock market into how many sectors?',
              format: 'multiple_choice',
              options: [
                '5',
                '8',
                '11',
                '15',
              ],
              correctAnswer: '11',
              explanationCorrect:
                'GICS has 11 sectors: IT, Health Care, Financials, Consumer Discretionary, Communication Services, Industrials, Consumer Staples, Energy, Utilities, Real Estate, and Materials. Understanding these sectors helps you identify whether your portfolio is overweight in any single area.',
              explanationIncorrect:
                'There are exactly 11 GICS sectors. Each has its own ETF (XLK for tech, XLV for healthcare, XLU for utilities, etc.) if you want targeted sector exposure. Total market index funds own all 11 automatically.',
              difficulty: 1,
            },
            {
              id: 'p4l7c1q2',
              conceptId: 'p4l7c1',
              prompt:
                'Consumer ___ stocks (food, household products, beverages) are classified as "defensive" because demand remains stable regardless of economic conditions.',
              format: 'fill_blank',
              correctAnswer: 'Staples',
              explanationCorrect:
                'Consumer Staples companies sell things people buy in every economic environment — Procter & Gamble, Coca-Cola, Walmart. Revenue is resilient during recessions. This stability makes Staples stocks less volatile but also slower-growing during bull markets.',
              explanationIncorrect:
                'Consumer Staples = toothpaste, soap, food, beverages. People buy these in good times and bad. Contrast with Consumer Discretionary (restaurants, luxury goods, travel) which suffers when consumers tighten budgets during downturns.',
              difficulty: 2,
            },
            {
              id: 'p4l7c1q3',
              conceptId: 'p4l7c1',
              prompt:
                'REITs (Real Estate Investment Trusts) are classified in the Real Estate sector and must by law distribute at least ___% of taxable income as dividends.',
              format: 'fill_blank',
              correctAnswer: '90',
              explanationCorrect:
                'The 90% distribution requirement is why REITs consistently offer high dividend yields. This mandatory payout leaves little retained earnings for growth, so REITs often fund expansion through debt and equity issuances. Hold REITs in tax-advantaged accounts since their dividends are taxed as ordinary income.',
              explanationIncorrect:
                'REITs must distribute 90% of taxable income to maintain their tax pass-through status. This is why they pay high dividends but can\'t rely on retained earnings for growth. They trade higher yields for less reinvestment flexibility.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l7c2',
          title: 'Cyclical vs. Defensive Sectors',
          teachingCard: {
            explanation:
              'Cyclical sectors move with the economic cycle — they outperform during expansions and underperform during recessions. Consumer Discretionary, Energy, Financials, Industrials, and Materials are cyclical. Defensive sectors (Consumer Staples, Utilities, Health Care) provide goods and services people need regardless of conditions, so they hold up better during downturns. Rotating between them based on the business cycle is called "sector rotation."',
            example:
              'During the 2008 recession, the Consumer Discretionary sector fell over 40% while Consumer Staples fell only about 15% — people stopped buying new cars and restaurants, but kept buying food and soap.',
          },
          questions: [
            {
              id: 'p4l7c2q1',
              conceptId: 'p4l7c2',
              prompt:
                'Cyclical sectors tend to outperform during economic ___ but underperform during recessions.',
              format: 'multiple_choice',
              options: [
                'Contractions',
                'Expansions',
                'Stagnation periods',
                'Inflation spikes',
              ],
              correctAnswer: 'Expansions',
              explanationCorrect:
                'During expansions, consumers and businesses spend more — benefiting discretionary, industrial, and energy companies. During contractions, these sectors get hurt first and hardest. Defensive sectors do the reverse: relatively stable in downturns, lagging in bull markets.',
              explanationIncorrect:
                'Cyclical sector performance tracks economic activity. Strong economy = strong discretionary spending, more industrial output, higher energy demand. Weak economy = the opposite. Understanding this cycle helps explain why not all stocks move together.',
              difficulty: 1,
            },
            {
              id: 'p4l7c2q2',
              conceptId: 'p4l7c2',
              prompt:
                'Utility stocks tend to be negatively affected by rising interest rates because their high dividend yields become less attractive compared to ___ bonds.',
              format: 'fill_blank',
              correctAnswer: 'government',
              explanationCorrect:
                'Utilities are "bond proxies" — valued for their predictable dividends. When Treasury bond yields rise above utility dividend yields, income investors sell utilities and buy bonds instead. Rising rates also increase utilities\' borrowing costs since they carry significant debt.',
              explanationIncorrect:
                'Utilities fall when interest rates rise because income-seeking investors shift to safer government bonds offering competing yields. Utilities are also capital-intensive borrowers, so higher rates raise their costs directly.',
              difficulty: 2,
            },
            {
              id: 'p4l7c2q3',
              conceptId: 'p4l7c2',
              prompt:
                'Growth stocks (concentrated in the Technology and Consumer Discretionary sectors) tend to fall more sharply when interest rates rise because their value depends heavily on ___ cash flows that are discounted more aggressively.',
              format: 'fill_blank',
              correctAnswer: 'future',
              explanationCorrect:
                'Growth stocks are valued for earnings expected years or decades into the future. Higher discount rates (driven by higher interest rates) reduce the present value of those future earnings more than for mature companies with current earnings. This is why tech fell 60–80% in the 2022 rate-hike cycle.',
              explanationIncorrect:
                'Growth stock valuation relies on distant future cash flows. Rising rates increase the discount rate, which mathematically compresses the present value of those future earnings more than for companies generating profits today. Higher rates are growth stocks\' biggest enemy.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l7c3',
          title: 'Factor Investing',
          teachingCard: {
            explanation:
              'Factor investing (also called "smart beta") targets specific characteristics of stocks that academic research has linked to historically higher returns: value (cheap relative to fundamentals), momentum (recent outperformers tend to keep outperforming short-term), quality (high profitability and low leverage), size (small caps have historically outperformed large caps long-term, with more volatility), and low volatility (lower-risk stocks sometimes outperform higher-risk ones). Each factor has multi-year dry periods.',
            example:
              'The "value factor" — buying stocks cheap relative to book value or earnings — outperformed significantly from 1930–1990 and again 2000–2007, but significantly underperformed during the 2010–2020 growth stock dominance. Factor investors must maintain conviction through these dry spells.',
          },
          questions: [
            {
              id: 'p4l7c3q1',
              conceptId: 'p4l7c3',
              prompt:
                'Factor investing attempts to systematically capture return premiums associated with specific stock characteristics. Which of the following is NOT a recognized investment factor?',
              format: 'multiple_choice',
              options: [
                'Value (stocks cheap relative to earnings or book value)',
                'Momentum (recent outperformers continuing to outperform)',
                'IPO recency (recently public companies)',
                'Quality (high profitability and financial strength)',
              ],
              correctAnswer: 'IPO recency (recently public companies)',
              explanationCorrect:
                'The established factors with academic backing are value, momentum, quality, size, and low volatility. IPO recency is not an established factor — in fact, research generally shows that recently public companies often underperform the market in the years following their IPO.',
              explanationIncorrect:
                'Recognized factors include value, momentum, quality, size (small cap), and low volatility. IPO recency is not a factor with positive expected returns — data suggest newly public companies often underperform as post-IPO lockup expirations and early investor selling suppress prices.',
              difficulty: 1,
            },
            {
              id: 'p4l7c3q2',
              conceptId: 'p4l7c3',
              prompt:
                'The "small-cap premium" refers to the historical tendency of smaller companies to generate ___ long-term returns than large-cap stocks, though with higher volatility.',
              format: 'fill_blank',
              correctAnswer: 'higher',
              explanationCorrect:
                'Small-cap stocks have historically outperformed large caps over long periods (the Fama-French size factor). The premium is compensation for higher risk: smaller companies have less financial cushion, less analyst coverage, and higher failure rates. The premium is realized over decades, not years.',
              explanationIncorrect:
                'Small-cap stocks have historically offered a return premium over large caps in exchange for higher volatility and risk. This doesn\'t happen every year — large caps dominated 2014–2023 — but over 50+ year periods, small-cap indices have outperformed.',
              difficulty: 2,
            },
            {
              id: 'p4l7c3q3',
              conceptId: 'p4l7c3',
              prompt:
                'A value stock trades at a low price relative to its ___, earnings, or cash flow — suggesting the market undervalues the company\'s fundamentals.',
              format: 'fill_blank',
              correctAnswer: 'book value',
              explanationCorrect:
                'Value metrics include Price-to-Book (P/B), Price-to-Earnings (P/E), and Price-to-Free-Cash-Flow. Low values suggest the market is pricing in pessimism. The value premium (Fama-French 1992) has been one of the most studied factors in finance and was the original basis of Warren Buffett\'s investment approach.',
              explanationIncorrect:
                'Value stocks have low Price-to-Book, low P/E, or low P/FCF ratios relative to the market. The value premium (low-multiple stocks outperforming) has robust historical evidence but has had extended dry spells, particularly during the 2010s growth stock dominance.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 8: International Investing ────────────────────────────────────
    {
      id: 'lesson-intl-investing',
      pathId: 'path-advanced',
      title: 'International Investing',
      order: 8,
      concepts: [
        {
          id: 'p4l8c1',
          title: 'Why International Diversification Matters',
          teachingCard: {
            explanation:
              'The US stock market represents roughly 60–65% of global stock market capitalization, meaning about 35–40% of investable equity is outside the US. US stocks have dominated international peers over the past decade, but historical cycles show leadership rotates — international stocks outperformed US stocks significantly from 2000–2010. Owning international stocks reduces dependence on any single country\'s economic and political conditions.',
            example:
              'Japan\'s Nikkei 225 was the world\'s best-performing major market in the 1980s, peaking in 1989. It didn\'t recover to that peak until 2024 — 35 years later. Investors concentrated in Japan suffered while US-diversified investors fared far better.',
          },
          questions: [
            {
              id: 'p4l8c1q1',
              conceptId: 'p4l8c1',
              prompt:
                'The US stock market represents approximately what percentage of global stock market capitalization?',
              format: 'multiple_choice',
              options: [
                '25–30%',
                '40–45%',
                '60–65%',
                '80–85%',
              ],
              correctAnswer: '60–65%',
              explanationCorrect:
                'The US represents roughly 62–65% of world market cap despite being one country among many large economies. This dominance reflects the global scale of US technology companies. Owning only US stocks means ignoring 35–40% of the world\'s investable equity.',
              explanationIncorrect:
                'The US = ~62% of global market cap. This disproportionate share versus US GDP share (~25% of world GDP) reflects the outsized global reach of US technology and consumer brands. True global diversification requires deliberately adding non-US exposure.',
              difficulty: 1,
            },
            {
              id: 'p4l8c1q2',
              conceptId: 'p4l8c1',
              prompt:
                '"Home country bias" refers to the tendency of investors to ___ their own country\'s stocks relative to that country\'s share of global market capitalization.',
              format: 'fill_blank',
              correctAnswer: 'overweight',
              explanationCorrect:
                'Home country bias is universal: US investors hold far more than the 62% market-cap-weight in US stocks; Japanese investors overweight Japan; UK investors overweight UK. The bias is psychologically comfortable (familiar companies, no currency risk) but reduces diversification.',
              explanationIncorrect:
                'Every investor cohort globally overweights their home market. For US investors this has happened to work out well recently, but it\'s a cognitive bias rather than a strategy — future market leadership may shift to other regions.',
              difficulty: 2,
            },
            {
              id: 'p4l8c1q3',
              conceptId: 'p4l8c1',
              prompt:
                'From 2000 to 2010, international developed market stocks ___ US stocks, demonstrating that US dominance is not permanent.',
              format: 'fill_blank',
              correctAnswer: 'outperformed',
              explanationCorrect:
                'The 2000s were a "lost decade" for US stocks — the S&P 500 ended the decade roughly flat. International developed markets (EAFE index) significantly outperformed over this same period. Return leadership between US and international rotates over long cycles.',
              explanationIncorrect:
                'International stocks outperformed US stocks in the 2000s. US stocks dominated the 2010s. These cycles demonstrate why owning both provides more consistent long-term returns than betting on either one exclusively.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l8c2',
          title: 'Developed vs. Emerging Markets',
          teachingCard: {
            explanation:
              'International stocks are categorized into developed markets (Western Europe, Japan, Australia, Canada — stable economies with strong investor protections) and emerging markets (China, India, Brazil, South Korea, Taiwan — faster-growing economies with higher political, regulatory, and currency risks). Emerging markets have outperformed developed markets over multi-decade horizons but with far more volatility.',
            example:
              'India\'s stock market has grown dramatically as its middle class expanded from 2000–2024. But China\'s market, after rapid growth, fell sharply in 2021–2022 when the government cracked down on technology and education companies — demonstrating the regulatory risk unique to emerging markets.',
          },
          questions: [
            {
              id: 'p4l8c2q1',
              conceptId: 'p4l8c2',
              prompt:
                'Emerging markets offer higher growth potential than developed markets but also carry greater:',
              format: 'multiple_choice',
              options: [
                'Dividend yields — emerging companies pay more dividends',
                'Political, regulatory, currency, and liquidity risks',
                'Correlation with the US market — they move more in sync',
                'Analyst coverage — more research is available',
              ],
              correctAnswer:
                'Political, regulatory, currency, and liquidity risks',
              explanationCorrect:
                'Emerging markets carry multiple extra risk layers: governments can nationalize industries, change regulations overnight (China 2021), impose capital controls, or experience political instability. Currency volatility and lower liquidity amplify these risks for foreign investors.',
              explanationIncorrect:
                'Emerging markets = higher growth ceiling + higher risk floor. Government intervention, weaker property rights, currency volatility, and political instability are the key extra risks. The higher long-run return potential is compensation for bearing these risks.',
              difficulty: 1,
            },
            {
              id: 'p4l8c2q2',
              conceptId: 'p4l8c2',
              prompt:
                'Currency risk in international investing means your returns are affected by ___ rate changes between the foreign currency and your home currency.',
              format: 'fill_blank',
              correctAnswer: 'exchange',
              explanationCorrect:
                'If you own European stocks and the euro weakens against the dollar by 10%, your dollar-denominated returns fall by about 10% — even if the stocks performed well in euros. Currency risk works both ways: a weakening dollar boosts your international returns.',
              explanationIncorrect:
                'Exchange rate movements add a second source of return (or loss) beyond stock performance. A European stock gaining 8% in euros loses value to a US investor if the euro weakens 10% vs. the dollar — resulting in a -2% dollar return despite positive stock performance.',
              difficulty: 2,
            },
            {
              id: 'p4l8c2q3',
              conceptId: 'p4l8c2',
              prompt:
                'The MSCI Emerging Markets index classifies approximately ___ countries as emerging markets, including China, India, Brazil, and South Korea.',
              format: 'fill_blank',
              correctAnswer: '24',
              explanationCorrect:
                'MSCI classifies 24 countries as emerging markets based on criteria including economic development, market accessibility, and institutional quality. China and India together represent a large share of the EM index. South Korea is sometimes reclassified as developed.',
              explanationIncorrect:
                'MSCI\'s EM index covers approximately 24 countries. The composition changes over time as markets develop — South Korea and Taiwan are sometimes reclassified. A single EM ETF (like VWO or EEM) gives you exposure across all of them automatically.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p4l8c3',
          title: 'Global Investing Vehicles',
          teachingCard: {
            explanation:
              'Individual investors access international stocks primarily through ETFs and mutual funds. Total world ETFs like VT (Vanguard Total World Stock) hold thousands of stocks across US, developed international, and emerging markets in one fund. International-only funds like VXUS (Vanguard Total International Stock) cover everything outside the US. Some investors also access specific regions (EFA for developed international, VWO for emerging markets) or countries (EWJ for Japan, INDA for India).',
            example:
              'VT holds approximately 9,800 stocks from 47 countries at a 0.07% expense ratio — the simplest way to own global equity at near-zero cost. Its allocation automatically reflects each country\'s market-cap weight, rebalancing itself as markets move.',
          },
          questions: [
            {
              id: 'p4l8c3q1',
              conceptId: 'p4l8c3',
              prompt:
                'A "total world" ETF like VT provides exposure to US, developed international, AND emerging market stocks in a single fund, covering approximately what percentage of global investable equity?',
              format: 'multiple_choice',
              options: [
                '50%',
                '70%',
                '85%',
                '98%',
              ],
              correctAnswer: '98%',
              explanationCorrect:
                'VT tracks the FTSE Global All Cap Index, capturing approximately 98% of the world\'s investable equity market cap across ~9,800 companies in 47 countries. It\'s the closest thing to owning "all stocks" in one fund.',
              explanationIncorrect:
                'A total world fund like VT holds ~98% of global investable equity. The remaining ~2% consists of very small or illiquid companies not cost-effective to hold. For most investors, VT alone provides adequate global equity diversification.',
              difficulty: 1,
            },
            {
              id: 'p4l8c3q2',
              conceptId: 'p4l8c3',
              prompt:
                'Currency-___ international funds add derivatives contracts to eliminate exchange rate risk, providing pure foreign stock market returns in your home currency.',
              format: 'fill_blank',
              correctAnswer: 'hedged',
              explanationCorrect:
                'Currency-hedged ETFs (denoted "H" in the ticker, like HEFA) use forward contracts to neutralize currency movements. You get the foreign stock return without currency volatility. Hedging adds cost (~0.3–0.5%/year) and over long periods currencies tend to mean-revert, so hedging is most valuable for short-term holdings.',
              explanationIncorrect:
                'Hedged funds lock in today\'s exchange rate for future conversions, eliminating currency risk but adding cost. Unhedged funds expose you to currency fluctuations that can add or subtract from returns. For long-term investors, the hedging cost often outweighs the benefit.',
              difficulty: 2,
            },
            {
              id: 'p4l8c3q3',
              conceptId: 'p4l8c3',
              prompt:
                'American Depositary Receipts (ADRs) allow US investors to buy shares of ___ companies on US exchanges, denominated in dollars, without needing foreign brokerage accounts.',
              format: 'fill_blank',
              correctAnswer: 'foreign',
              explanationCorrect:
                'ADRs represent ownership in foreign company shares held by a US depositary bank. They trade on NYSE or NASDAQ in dollars, pay dividends in dollars, and follow US settlement rules. Major companies like Samsung, ASML, and Nestlé are accessible via ADRs.',
              explanationIncorrect:
                'ADRs make foreign company investing accessible through US brokerages in USD. The depositary bank handles currency conversion and foreign share custody. ADRs are convenient but may have slightly different tax treatment and additional depositary fees compared to direct share ownership.',
              difficulty: 3,
            },
          ],
        },
      ],
    },
  ],
};
