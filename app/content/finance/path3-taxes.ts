import { Path } from '../../types';

export const taxesPaychecks: Path = {
  id: 'path-taxes',
  title: 'Taxes & Paychecks',
  order: 3,
  lessons: [
    // ─── Lesson 1: Withholdings ───────────────────────────────────────────────
    {
      id: 'lesson-withholdings',
      pathId: 'path-taxes',
      title: 'Withholdings',
      order: 1,
      concepts: [
        {
          id: 'p3l1c1',
          title: 'What Withholding Is',
          teachingCard: {
            explanation:
              'Withholding is the money your employer takes out of each paycheck and sends directly to the IRS on your behalf throughout the year. It acts as a prepayment of your estimated annual tax bill, so you don\'t owe a giant lump sum in April. At filing time you reconcile: too much withheld means a refund, too little means you owe.',
            example:
              'If you earn $60,000/year and expect to owe $8,000 in federal income tax, your employer withholds roughly $308 per biweekly paycheck so the IRS receives that $8,000 gradually.',
          },
          questions: [
            {
              id: 'p3l1c1q1',
              conceptId: 'p3l1c1',
              prompt: 'Federal income tax withholding from your paycheck is best described as:',
              format: 'multiple_choice',
              options: [
                'A final tax payment that eliminates any April filing',
                'A prepayment of your estimated annual tax liability sent to the IRS throughout the year',
                'Only required for employees earning over $50,000',
                'The same thing as FICA tax',
              ],
              correctAnswer:
                'A prepayment of your estimated annual tax liability sent to the IRS throughout the year',
              explanationCorrect:
                'Withholding is your own money being held by the IRS as a running advance on your tax bill. At filing, you compare what was withheld to what you actually owe — the difference is a refund or a payment due.',
              explanationIncorrect:
                'Withholding isn\'t a fee or a final settlement — it\'s a prepayment estimate. You still must file a return each year to determine whether the estimate was too high (refund) or too low (you owe).',
              difficulty: 1,
            },
            {
              id: 'p3l1c1q2',
              conceptId: 'p3l1c1',
              prompt:
                'A large tax refund every April means you have been ___-withholding all year.',
              format: 'fill_blank',
              correctAnswer: 'over',
              explanationCorrect:
                'Over-withholding means you gave the IRS an interest-free loan of your own money. Ideally, adjust your W-4 so your refund (or amount owed) is close to zero.',
              explanationIncorrect:
                'A big refund feels good but means you over-withheld — the IRS held excess money you could have used or invested throughout the year.',
              difficulty: 2,
            },
            {
              id: 'p3l1c1q3',
              conceptId: 'p3l1c1',
              prompt:
                'You just got a second part-time job. Each employer withholds as if their job is your only income. This typically causes ___ at tax filing.',
              format: 'fill_blank',
              correctAnswer: 'under-withholding',
              explanationCorrect:
                'Neither employer accounts for your combined income, so both withhold too little. The IRS combines both W-2s and you often owe more than was withheld. Use W-4 Step 2 to correct this.',
              explanationIncorrect:
                'With two jobs each withholding independently, your combined bracket may be higher than either employer assumed — resulting in under-withholding and a tax bill at filing.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l1c2',
          title: 'The W-4 Form',
          teachingCard: {
            explanation:
              'The W-4 (Employee\'s Withholding Certificate) is the form you give your employer to control how much federal income tax is withheld from each paycheck. Allowances were replaced in 2020 — the current form uses dollar amounts and checkboxes. You should update your W-4 after any major life event that changes your tax situation.',
            example:
              'When you get married and your spouse also works, completing W-4 Step 2 ("Multiple Jobs") tells your employer to withhold extra so you don\'t owe at filing.',
          },
          questions: [
            {
              id: 'p3l1c2q1',
              conceptId: 'p3l1c2',
              prompt: 'What does claiming "Exempt" on a W-4 mean?',
              format: 'multiple_choice',
              options: [
                'You pay taxes at a reduced rate',
                'No federal income tax is withheld from your paychecks',
                'You do not need to file a tax return',
                'Only FICA taxes apply to you',
              ],
              correctAnswer: 'No federal income tax is withheld from your paychecks',
              explanationCorrect:
                'Claiming Exempt instructs your employer to withhold zero federal income tax. It is only legal if you owed zero tax the prior year and expect to owe zero this year — typically only valid for very low-income earners.',
              explanationIncorrect:
                'Exempt withholding stops federal income tax from being taken out, but you still owe any actual tax liability at filing. Using it falsely to inflate take-home pay results in underpayment penalties.',
              difficulty: 1,
            },
            {
              id: 'p3l1c2q2',
              conceptId: 'p3l1c2',
              prompt:
                'When should you submit an updated W-4 to your employer?',
              format: 'multiple_choice',
              options: [
                'Only when you start a new job — never change it afterwards',
                'After major life changes such as marriage, divorce, having a child, or getting a second job',
                'Automatically every January, your employer resets it for you',
                'Only if your base salary increases by more than 10%',
              ],
              correctAnswer:
                'After major life changes such as marriage, divorce, having a child, or getting a second job',
              explanationCorrect:
                'Marriage, new dependents, divorce, and additional income sources all shift your tax liability. Updating your W-4 keeps withholding accurate and prevents a surprise bill or an excessive refund.',
              explanationIncorrect:
                'W-4 adjustments are not automatic. Life events change your tax picture substantially, and your employer won\'t know unless you submit a new form.',
              difficulty: 2,
            },
            {
              id: 'p3l1c2q3',
              conceptId: 'p3l1c2',
              prompt:
                'The IRS tool you should use to calculate the right withholding amount when your life situation changes is the Tax Withholding ___.',
              format: 'fill_blank',
              correctAnswer: 'Estimator',
              explanationCorrect:
                'The IRS Tax Withholding Estimator (available at irs.gov) walks you through your income, deductions, and credits to recommend the exact W-4 adjustments that get your withholding close to your actual liability.',
              explanationIncorrect:
                'The IRS Tax Withholding Estimator is the recommended tool — it factors in multiple jobs, credits, and deductions to give you a precise W-4 suggestion.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l1c3',
          title: 'FICA Taxes',
          teachingCard: {
            explanation:
              'FICA stands for the Federal Insurance Contributions Act. It funds Social Security and Medicare through two separate payroll taxes. Employees pay 6.2% for Social Security (on wages up to the annual wage base) and 1.45% for Medicare — a combined 7.65%. Employers match that exact amount, making the total contribution 15.3%.',
            example:
              'On a $1,000 paycheck, you see $62 withheld for Social Security and $14.50 for Medicare. Your employer also pays $62 + $14.50 on your behalf — neither amount shows on your check.',
          },
          questions: [
            {
              id: 'p3l1c3q1',
              conceptId: 'p3l1c3',
              prompt: 'FICA taxes fund which two programs?',
              format: 'multiple_choice',
              options: [
                'Medicare and Medicaid',
                'Social Security and Medicare',
                'Unemployment insurance and Social Security',
                'Medicare and federal income tax',
              ],
              correctAnswer: 'Social Security and Medicare',
              explanationCorrect:
                'FICA = Social Security (6.2% employee + 6.2% employer) + Medicare (1.45% employee + 1.45% employer). These go into dedicated trust funds, not general revenue, and are separate from federal income tax withholding.',
              explanationIncorrect:
                'FICA funds Social Security and Medicare specifically. Medicaid and unemployment insurance are funded differently. FICA taxes also appear on your pay stub separately from income tax withholding.',
              difficulty: 1,
            },
            {
              id: 'p3l1c3q2',
              conceptId: 'p3l1c3',
              prompt:
                'The Social Security portion of FICA only applies to wages up to a certain annual threshold called the Social Security wage ___.',
              format: 'fill_blank',
              correctAnswer: 'base',
              explanationCorrect:
                'Above the wage base ($168,600 in 2024), the 6.2% Social Security tax stops. Medicare\'s 1.45% continues on all wages, and high earners pay an extra 0.9% Additional Medicare Tax above $200K.',
              explanationIncorrect:
                'Social Security has an annual taxable wage base — once your earnings exceed it, Social Security withholding stops for the rest of the year. Medicare tax has no such cap.',
              difficulty: 2,
            },
            {
              id: 'p3l1c3q3',
              conceptId: 'p3l1c3',
              prompt:
                'A W-2 employee pays 7.65% in FICA. A self-employed person pays ___% because they cover both the employee and employer portions.',
              format: 'fill_blank',
              correctAnswer: '15.3',
              explanationCorrect:
                'Self-employed individuals are both employer and employee, so they pay the full 15.3% self-employment tax (12.4% Social Security + 2.9% Medicare). They can deduct half of this as an income tax deduction.',
              explanationIncorrect:
                'When there is no employer to split FICA, the self-employed person owes both sides — 15.3% on net self-employment earnings (before the deduction). This is a key reason freelancers must set aside more of each payment they receive.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l1c4',
          title: 'Quarterly Estimated Taxes',
          teachingCard: {
            explanation:
              'When you receive income that has no withholding — freelance earnings, investment income, rental income — the IRS still expects you to pay taxes as you earn. You do this through quarterly estimated payments due in April, June, September, and January. If you expect to owe $1,000 or more at filing and your withholding won\'t cover enough, you must make these payments or face underpayment penalties.',
            example:
              'A freelancer who earns $80,000 and expects to owe $18,000 in federal taxes should pay roughly $4,500 each quarter rather than writing a single check in April.',
          },
          questions: [
            {
              id: 'p3l1c4q1',
              conceptId: 'p3l1c4',
              prompt: 'Quarterly estimated tax payments are required for people who:',
              format: 'multiple_choice',
              options: [
                'All W-2 employees, in addition to payroll withholding',
                'Self-employed workers and those with significant non-wage income who expect to owe $1,000 or more',
                'Everyone who receives a year-end bonus',
                'People who have ever filed taxes late',
              ],
              correctAnswer:
                'Self-employed workers and those with significant non-wage income who expect to owe $1,000 or more',
              explanationCorrect:
                'Quarterly estimated taxes exist precisely for situations where no employer withholds on your behalf. W-2 employees typically have sufficient withholding already and don\'t need separate quarterly payments.',
              explanationIncorrect:
                'W-2 employees generally don\'t need quarterly payments because withholding handles it. Quarterly payments are for freelancers, business owners, and investors with significant unwithheld income who expect to owe at least $1,000 at filing.',
              difficulty: 1,
            },
            {
              id: 'p3l1c4q2',
              conceptId: 'p3l1c4',
              prompt:
                'Quarterly estimated taxes are due approximately in April, ___, September, and January.',
              format: 'fill_blank',
              correctAnswer: 'June',
              explanationCorrect:
                'The IRS due dates are April 15, June 15, September 15, and January 15 of the following year. Note that Q2 is only two months long, so the spacing is uneven — set calendar reminders.',
              explanationIncorrect:
                'The four due dates are April, June, September, and January — not evenly spaced. Missing a payment triggers a penalty even if you pay the full amount at filing.',
              difficulty: 2,
            },
            {
              id: 'p3l1c4q3',
              conceptId: 'p3l1c4',
              prompt:
                'To avoid underpayment penalties, you can pay at least ___% of last year\'s total tax liability through withholding and/or estimated payments (the "safe harbor" rule).',
              format: 'fill_blank',
              correctAnswer: '100',
              explanationCorrect:
                'The safe harbor rule lets you avoid penalties by paying 100% of last year\'s tax liability in the current year (110% if your prior-year AGI exceeded $150,000). This is useful when this year\'s income is hard to predict.',
              explanationIncorrect:
                'The safe harbor is 100% of last year\'s tax (110% for high earners). If you meet this threshold through withholding and/or estimated payments, you avoid underpayment penalties regardless of what you actually owe at filing.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 2: Deductions vs. Credits ────────────────────────────────────
    {
      id: 'lesson-deductions-credits',
      pathId: 'path-taxes',
      title: 'Deductions vs. Credits',
      order: 2,
      concepts: [
        {
          id: 'p3l2c1',
          title: 'How Deductions Work',
          teachingCard: {
            explanation:
              'A tax deduction reduces the amount of your income that is subject to tax. If you are in the 22% bracket and claim a $1,000 deduction, you save $220 — 22% of the deducted amount. The benefit of a deduction depends on your marginal tax rate: the higher your bracket, the more a deduction saves you.',
            example:
              'Contributing $6,000 to a Traditional IRA gives you a $6,000 deduction. In the 22% bracket that saves $1,320. In the 32% bracket it saves $1,920 — same deduction, bigger benefit for the higher earner.',
          },
          questions: [
            {
              id: 'p3l2c1q1',
              conceptId: 'p3l2c1',
              prompt: 'What does a tax deduction actually reduce?',
              format: 'multiple_choice',
              options: [
                'The amount of tax you owe, dollar-for-dollar',
                'The amount of income that gets taxed',
                'Your effective tax rate directly',
                'The number of tax brackets that apply to you',
              ],
              correctAnswer: 'The amount of income that gets taxed',
              explanationCorrect:
                'A deduction lowers your taxable income first, and only then does that translate into less tax owed — at your marginal rate. It is not a direct dollar-for-dollar reduction of your tax bill.',
              explanationIncorrect:
                'Deductions reduce taxable income, not taxes directly. A $1,000 deduction in the 22% bracket saves $220 in taxes — not $1,000. Dollar-for-dollar reduction of your tax bill describes a credit, not a deduction.',
              difficulty: 1,
            },
            {
              id: 'p3l2c1q2',
              conceptId: 'p3l2c1',
              prompt:
                'The student loan interest deduction (up to $2,500) is an "above the line" deduction, meaning you can claim it even if you take the ___ deduction.',
              format: 'fill_blank',
              correctAnswer: 'standard',
              explanationCorrect:
                'Above-the-line deductions reduce your Adjusted Gross Income before you even choose between standard and itemized. You don\'t have to itemize to benefit — they stack on top of whichever deduction method you choose.',
              explanationIncorrect:
                'Above-the-line deductions (student loan interest, IRA contributions, health insurance for self-employed) reduce AGI regardless of whether you itemize. They are valuable because anyone can claim them.',
              difficulty: 2,
            },
            {
              id: 'p3l2c1q3',
              conceptId: 'p3l2c1',
              prompt:
                'A $1,000 deduction saves a taxpayer in the 24% bracket $___ in actual taxes.',
              format: 'fill_blank',
              correctAnswer: '240',
              explanationCorrect:
                '24% of $1,000 = $240. Deductions always save money at your marginal rate. This is why high earners benefit more from the same deduction than someone in a lower bracket.',
              explanationIncorrect:
                'A deduction of $1,000 saves 24% × $1,000 = $240. It reduces taxable income by $1,000 and the tax savings equals that amount times your marginal rate.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l2c2',
          title: 'How Tax Credits Work',
          teachingCard: {
            explanation:
              'A tax credit directly reduces the amount of tax you owe, dollar for dollar. A $1,000 credit saves exactly $1,000 regardless of your tax bracket. This makes credits generally more valuable than deductions of the same size. Credits come in two forms: nonrefundable (can only reduce tax to zero) and refundable (can exceed your tax bill and result in a payment to you).',
            example:
              'If you owe $500 in taxes and have a $800 nonrefundable credit, your bill drops to $0 — but you lose the remaining $300. With an $800 refundable credit, you get a $300 refund even though you owed nothing.',
          },
          questions: [
            {
              id: 'p3l2c2q1',
              conceptId: 'p3l2c2',
              prompt: 'A tax credit is more valuable than a same-sized deduction because it:',
              format: 'multiple_choice',
              options: [
                'Is available to more taxpayers',
                'Reduces your tax bill dollar-for-dollar rather than reducing taxable income',
                'Grows with inflation each year',
                'Can be carried back to prior tax years',
              ],
              correctAnswer:
                'Reduces your tax bill dollar-for-dollar rather than reducing taxable income',
              explanationCorrect:
                'A credit cuts what you owe directly. A $1,000 credit always saves $1,000. A $1,000 deduction in the 22% bracket only saves $220. Credits are the most powerful tax reduction tool available to individuals.',
              explanationIncorrect:
                'Credits beat deductions because they reduce your actual tax owed, not just the income used to calculate it. In every tax bracket, a $1,000 credit saves exactly $1,000 more than owing nothing for that credit.',
              difficulty: 1,
            },
            {
              id: 'p3l2c2q2',
              conceptId: 'p3l2c2',
              prompt:
                'A refundable tax credit can reduce your tax bill below ___, resulting in money being paid to you.',
              format: 'fill_blank',
              correctAnswer: 'zero',
              explanationCorrect:
                'Refundable credits like the Earned Income Tax Credit can exceed your entire tax liability — the IRS sends you the excess as a refund. This makes them especially impactful for low- and moderate-income workers.',
              explanationIncorrect:
                'Refundable credits go below zero — if the credit exceeds what you owe, the IRS pays you the difference. Nonrefundable credits can only bring your bill to zero, with any remainder lost.',
              difficulty: 2,
            },
            {
              id: 'p3l2c2q3',
              conceptId: 'p3l2c2',
              prompt:
                'The Child Tax Credit in 2024 provides up to $___ per qualifying child under age 17.',
              format: 'fill_blank',
              correctAnswer: '2,000',
              explanationCorrect:
                'The 2024 Child Tax Credit is $2,000 per qualifying child, with up to $1,700 refundable as the Additional Child Tax Credit. It phases out above $200,000 (single) and $400,000 (married filing jointly).',
              explanationIncorrect:
                'The Child Tax Credit is $2,000 per child under 17 in 2024, partially refundable. For a family with two children this can eliminate $4,000 of tax liability — one of the most significant credits for families.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l2c3',
          title: 'Common Deductions to Know',
          teachingCard: {
            explanation:
              'Several valuable deductions are available to ordinary taxpayers. Above-the-line deductions (student loan interest up to $2,500, IRA contributions, health insurance for self-employed) reduce AGI regardless of whether you itemize. Below-the-line deductions (mortgage interest, charitable donations, state taxes) only help if you itemize and your total exceeds the standard deduction.',
            example:
              'A renter who contributed $6,000 to a Traditional IRA and paid $2,500 in student loan interest can deduct $8,500 from their AGI and still take the full standard deduction — no itemizing required.',
          },
          questions: [
            {
              id: 'p3l2c3q1',
              conceptId: 'p3l2c3',
              prompt: 'Which of the following is NOT a deductible expense for most W-2 employees?',
              format: 'multiple_choice',
              options: [
                'Student loan interest (up to $2,500)',
                'Traditional IRA contributions (if within limits)',
                'Daily commuting costs to your regular job',
                'Mortgage interest (when itemizing)',
              ],
              correctAnswer: 'Daily commuting costs to your regular job',
              explanationCorrect:
                'The IRS explicitly classifies ordinary commuting as a personal expense — not deductible for employees. Business travel to temporary work sites may be deductible, but the daily commute is not.',
              explanationIncorrect:
                'Commuting to your regular workplace is the IRS\'s clearest "not deductible" rule for employees. Student loan interest, IRA contributions, and mortgage interest all have deductibility under the right conditions.',
              difficulty: 1,
            },
            {
              id: 'p3l2c3q2',
              conceptId: 'p3l2c3',
              prompt:
                'Medical expenses are only deductible (when itemizing) to the extent they exceed ___% of your Adjusted Gross Income.',
              format: 'fill_blank',
              correctAnswer: '7.5',
              explanationCorrect:
                'Only medical expenses above 7.5% of AGI are deductible. On a $60,000 AGI that means the first $4,500 of medical costs yields nothing — only expenses above that threshold count. This high floor limits the deduction to those with very significant medical bills.',
              explanationIncorrect:
                'The 7.5% AGI floor means most people never reach the threshold to deduct medical expenses. Only substantial, catastrophic medical costs typically exceed this floor.',
              difficulty: 2,
            },
            {
              id: 'p3l2c3q3',
              conceptId: 'p3l2c3',
              prompt:
                'Charitable donations are only deductible when you ___ deductions on your tax return.',
              format: 'fill_blank',
              correctAnswer: 'itemize',
              explanationCorrect:
                'Charitable donations are a below-the-line deduction — they only help if your total itemized deductions exceed the standard deduction. Since about 90% of filers now take the standard deduction, many donors receive no tax benefit without deliberate planning.',
              explanationIncorrect:
                'You must itemize to deduct charitable donations. Since the standard deduction nearly doubled in 2017, most filers take it and get no additional benefit from donations. Bunching several years of donations into one year can allow itemizing in that year.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 3: Tax Brackets ───────────────────────────────────────────────
    {
      id: 'lesson-tax-brackets',
      pathId: 'path-taxes',
      title: 'Tax Brackets',
      order: 3,
      concepts: [
        {
          id: 'p3l3c1',
          title: 'How Progressive Taxation Works',
          teachingCard: {
            explanation:
              'The US uses a progressive tax system — higher income is taxed at higher rates, but only the portion of income within each bracket gets that rate. Moving into a higher bracket does not mean your entire income is taxed at the new rate. Each bracket applies only to the slice of income within its range.',
            example:
              'A single filer with $60,000 in taxable income (2024) pays 10% on the first $11,600, 12% on the next $35,550, and 22% on the remaining $12,850 — not 22% on all $60,000.',
          },
          questions: [
            {
              id: 'p3l3c1q1',
              conceptId: 'p3l3c1',
              prompt:
                'In a progressive tax system, moving into a higher bracket means you pay that higher rate on:',
              format: 'multiple_choice',
              options: [
                'All of your income for the year',
                'Only the income that falls within the new bracket',
                'Your income from the prior year as well',
                'Your income minus the standard deduction only',
              ],
              correctAnswer: 'Only the income that falls within the new bracket',
              explanationCorrect:
                'Each bracket is a range. Only the dollars that land in a given range are taxed at that rate. Your first dollars are always taxed at 10%, and higher rates apply only as your income climbs into those ranges.',
              explanationIncorrect:
                'A common misconception is that a higher bracket raises tax on all your income. In reality, only the marginal dollars crossing into the new bracket are taxed at the higher rate — the rest stays taxed as before.',
              difficulty: 1,
            },
            {
              id: 'p3l3c1q2',
              conceptId: 'p3l3c1',
              prompt:
                'Getting a raise that pushes you into a higher bracket will ___ reduce your after-tax pay from your existing salary.',
              format: 'fill_blank',
              correctAnswer: 'never',
              explanationCorrect:
                'Bracket math is always additive — extra income adds tax, but the tax on existing income never increases. It is impossible for a raise to leave you with less after-tax money.',
              explanationIncorrect:
                'This is the most persistent tax myth. A raise can never leave you worse off after taxes because only the new, additional income is taxed at the higher rate. Your existing earnings remain taxed at their original rates.',
              difficulty: 2,
            },
            {
              id: 'p3l3c1q3',
              conceptId: 'p3l3c1',
              prompt:
                'For a single filer in 2024, the 22% bracket applies to taxable income roughly between $47,150 and $___.',
              format: 'fill_blank',
              correctAnswer: '100,525',
              explanationCorrect:
                'The 2024 single-filer brackets are: 10% to $11,600 → 12% to $47,150 → 22% to $100,525 → 24% to $191,950 and so on. These thresholds adjust for inflation annually.',
              explanationIncorrect:
                'The 22% bracket for single filers in 2024 runs from $47,151 to $100,525. Income above that enters the 24% bracket. Knowing these thresholds helps you plan Roth conversions, deductions, and capital gain timing.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l3c2',
          title: 'Marginal vs. Effective Tax Rate',
          teachingCard: {
            explanation:
              'Your marginal tax rate is the rate applied to your last (highest) dollar of income — it tells you the tax cost of earning one more dollar. Your effective tax rate is total tax paid divided by total income — it reflects your overall tax burden. Effective rates are always lower than marginal rates in a progressive system.',
            example:
              'Earning $100,000 taxable income (single, 2024) puts you in the 22% marginal bracket. But your actual federal tax bill is about $17,400 — an effective rate of 17.4%, because earlier dollars were taxed at 10% and 12%.',
          },
          questions: [
            {
              id: 'p3l3c2q1',
              conceptId: 'p3l3c2',
              prompt: 'Your effective tax rate is:',
              format: 'multiple_choice',
              options: [
                'The highest bracket you fall into',
                'The average of all your applicable bracket rates',
                'Total federal tax paid divided by your total income',
                'Your marginal rate minus your deductions',
              ],
              correctAnswer: 'Total federal tax paid divided by your total income',
              explanationCorrect:
                'Effective rate = total tax ÷ total income. Someone in the 22% marginal bracket earning $100,000 might pay $17,400, giving an effective rate of 17.4%. The effective rate always understates the marginal rate in a progressive system.',
              explanationIncorrect:
                'Effective rate is simply total tax divided by total income — it captures what you actually pay as a percent of everything you earned, blending all the brackets together.',
              difficulty: 1,
            },
            {
              id: 'p3l3c2q2',
              conceptId: 'p3l3c2',
              prompt:
                'For tax planning purposes (e.g., evaluating a deduction), you use your ___ tax rate because it shows the tax saved on each additional or removed dollar.',
              format: 'fill_blank',
              correctAnswer: 'marginal',
              explanationCorrect:
                'Marginal rate drives planning decisions. If you\'re in the 22% bracket, every dollar of deduction saves you 22 cents. Every dollar of additional income costs you 22 cents. Effective rate is useful for understanding overall burden but not for evaluating the next dollar.',
              explanationIncorrect:
                'Marginal rate is the decision-making rate. It tells you the tax impact of adding or removing one dollar of income or deduction. Effective rate describes your past tax burden but doesn\'t guide current decisions.',
              difficulty: 2,
            },
            {
              id: 'p3l3c2q3',
              conceptId: 'p3l3c2',
              prompt:
                'Long-term capital gains (assets held over 1 year) are taxed at 0%, 15%, or 20% — rates that are ___ than your ordinary income marginal rate for most taxpayers.',
              format: 'fill_blank',
              correctAnswer: 'lower',
              explanationCorrect:
                'Long-term capital gains rates are specifically lower than ordinary income rates to incentivize long-term investing. A taxpayer in the 22% ordinary income bracket pays only 15% on long-term gains — a meaningful difference worth planning around.',
              explanationIncorrect:
                'Long-term capital gains rates (0/15/20%) are always lower than or equal to the corresponding ordinary income rate. This gap is why holding investments for more than 12 months before selling is a fundamental tax strategy.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l3c3',
          title: 'The Marriage Penalty & Bonus',
          teachingCard: {
            explanation:
              'Filing jointly as a married couple doesn\'t always mean a lower tax bill. When two spouses earn similar moderate-to-high incomes, combining them can push them into higher brackets faster than they\'d face individually — this is the marriage penalty. Couples with very different incomes often get a marriage bonus because the lower-earning spouse pulls the combined income into lower brackets.',
            example:
              'Two people each earning $100,000 single might each be in the 22% bracket up to $100,525. Married and combined at $200,000, they could face a higher tax on the upper portion than they did individually — a classic marriage penalty scenario.',
          },
          questions: [
            {
              id: 'p3l3c3q1',
              conceptId: 'p3l3c3',
              prompt:
                'The marriage penalty most commonly affects couples where both spouses have:',
              format: 'multiple_choice',
              options: [
                'Very different incomes — one high earner and one low earner',
                'Similar moderate-to-high incomes',
                'Only one source of income between them',
                'Investment income instead of wages',
              ],
              correctAnswer: 'Similar moderate-to-high incomes',
              explanationCorrect:
                'When both spouses earn similar amounts, combining them on one return can hit higher brackets faster than they would individually. Couples with disparate incomes typically get a marriage bonus because the higher earner benefits from the joint brackets.',
              explanationIncorrect:
                'The marriage penalty hits dual-earner couples with similar salaries hardest. Couples with very different incomes often get a marriage bonus — the lower earner pulls down the combined income.',
              difficulty: 1,
            },
            {
              id: 'p3l3c3q2',
              conceptId: 'p3l3c3',
              prompt:
                'The Married Filing Jointly standard deduction in 2024 ($29,200) is ___ times the single standard deduction ($14,600).',
              format: 'fill_blank',
              correctAnswer: 'two',
              explanationCorrect:
                'MFJ brackets and the standard deduction were intentionally designed to be double the single amounts in many income ranges — this eliminates or reduces the marriage penalty for most income levels. The penalty only bites in certain bracket transition zones.',
              explanationIncorrect:
                'The MFJ standard deduction ($29,200) is exactly double the single deduction ($14,600). For the majority of couples this design prevents a marriage penalty, but at certain combined income levels the penalty still exists.',
              difficulty: 2,
            },
            {
              id: 'p3l3c3q3',
              conceptId: 'p3l3c3',
              prompt:
                'Married couples who file ___ each use Single-style brackets, which is almost always worse than filing jointly but can be beneficial for income-driven student loan repayment.',
              format: 'fill_blank',
              correctAnswer: 'separately',
              explanationCorrect:
                'Married Filing Separately (MFS) uses narrower brackets and disqualifies you from many credits, so it costs most couples more in taxes. The narrow exception: borrowers on income-driven student loan repayment whose payments are calculated on individual income.',
              explanationIncorrect:
                'MFS is almost always more expensive because you lose access to favorable joint brackets and key credits. The student loan exception is real — separate filing keeps each spouse\'s individual income lower for repayment calculation, sometimes saving more in payments than is lost in extra taxes.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 4: Self-Employment Basics ─────────────────────────────────────
    {
      id: 'lesson-self-employment',
      pathId: 'path-taxes',
      title: 'Self-Employment Basics',
      order: 4,
      concepts: [
        {
          id: 'p3l4c1',
          title: 'Self-Employment Tax',
          teachingCard: {
            explanation:
              'Self-employed individuals must pay both the employee and employer portions of FICA, called self-employment (SE) tax — a total of 15.3% on net self-employment earnings (12.4% Social Security + 2.9% Medicare). The silver lining: you can deduct half of the SE tax from your taxable income, effectively reducing the net cost.',
            example:
              'A freelancer nets $60,000. SE tax = $60,000 × 92.35% (the adjustment for the deductible half) × 15.3% ≈ $8,478. Half of that ($4,239) is then deducted from income, saving roughly $933 in income tax at the 22% bracket.',
          },
          questions: [
            {
              id: 'p3l4c1q1',
              conceptId: 'p3l4c1',
              prompt:
                'Self-employed people pay the full 15.3% self-employment tax because they cover both the:',
              format: 'multiple_choice',
              options: [
                'Federal and state portions of income tax',
                'Employee and employer portions of Social Security and Medicare',
                'Regular income tax and an extra self-employment surcharge',
                'Federal income tax and the Alternative Minimum Tax',
              ],
              correctAnswer:
                'Employee and employer portions of Social Security and Medicare',
              explanationCorrect:
                'W-2 employees pay 7.65% FICA and employers match it. Self-employed people play both roles, so they owe the full 15.3%. They do get to deduct half of this SE tax from their taxable income, which reduces the effective cost.',
              explanationIncorrect:
                'The 15.3% SE tax is the combined employee (7.65%) and employer (7.65%) share of FICA. When there is no employer, the self-employed person pays both sides. The deduction for half partially offsets this.',
              difficulty: 1,
            },
            {
              id: 'p3l4c1q2',
              conceptId: 'p3l4c1',
              prompt:
                'When pricing freelance work to match a $70,000 W-2 salary in true take-home pay, you should quote a ___ rate to account for SE tax and the lack of employer benefits.',
              format: 'multiple_choice',
              options: [
                'Identical rate — the difference is negligible',
                'Slightly lower rate since you have more deductions',
                'Higher rate — roughly $80,000–$85,000 — to cover extra taxes and benefits',
                'Double the rate to be safe',
              ],
              correctAnswer:
                'Higher rate — roughly $80,000–$85,000 — to cover extra taxes and benefits',
              explanationCorrect:
                'Self-employed workers pay ~7.65% more in FICA than employees and receive no employer health insurance, 401(k) match, or paid leave. To net the same after all costs, contract rates need to be meaningfully higher than an equivalent W-2 salary.',
              explanationIncorrect:
                'Freelancers who price themselves at their prior W-2 salary often end up netting far less because they forget to account for self-employment tax, health insurance, retirement contributions, and unpaid gaps between projects.',
              difficulty: 2,
            },
            {
              id: 'p3l4c1q3',
              conceptId: 'p3l4c1',
              prompt:
                'The deductible portion of self-employment tax equals ___ of the total SE tax amount.',
              format: 'fill_blank',
              correctAnswer: 'half',
              explanationCorrect:
                'You deduct exactly half of SE tax as an above-the-line income deduction. This mirrors the employer share that W-2 employees never see in their taxable income. It reduces your AGI without requiring itemization.',
              explanationIncorrect:
                'The deduction is 50% (half) of your SE tax. Congress designed this to approximate the employer\'s deductible FICA contribution. It reduces your income before the ordinary tax rate is applied.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l4c2',
          title: 'Business Deductions',
          teachingCard: {
            explanation:
              'Self-employed individuals can deduct ordinary and necessary business expenses — costs that are common in their field and helpful for running the business. These deductions reduce net self-employment income before both income tax and SE tax are calculated, making them doubly valuable. Common deductions include home office, business mileage, software, professional development, and health insurance premiums.',
            example:
              'A freelance writer earning $50,000 who deducts $8,000 in legitimate business expenses (home office, software, reference books, internet) pays income and SE tax on only $42,000.',
          },
          questions: [
            {
              id: 'p3l4c2q1',
              conceptId: 'p3l4c2',
              prompt:
                'The IRS test for a deductible business expense requires it to be both ordinary (common in your field) and:',
              format: 'multiple_choice',
              options: [
                'Over $250 in cost',
                'Purchased during business hours',
                'Necessary — helpful and appropriate for the business',
                'Approved in advance by the IRS',
              ],
              correctAnswer: 'Necessary — helpful and appropriate for the business',
              explanationCorrect:
                'The IRS "ordinary and necessary" standard is the gatekeeper. Ordinary means typical for your type of business; necessary means it genuinely helps the business, not just that you want it. Personal expenses disguised as business expenses are a common audit trigger.',
              explanationIncorrect:
                'There is no minimum dollar threshold and no advance approval process. The IRS simply requires expenses to be ordinary (normal in your industry) and necessary (genuinely useful for the business). Personal purchases don\'t qualify.',
              difficulty: 1,
            },
            {
              id: 'p3l4c2q2',
              conceptId: 'p3l4c2',
              prompt:
                'The home office deduction requires the space to be used exclusively and regularly for business. W-2 remote employees ___ claim this deduction.',
              format: 'fill_blank',
              correctAnswer: 'cannot',
              explanationCorrect:
                'The Tax Cuts and Jobs Act of 2017 eliminated the home office deduction for W-2 employees. Only self-employed individuals and independent contractors can claim it. Renters qualify on the same basis as homeowners.',
              explanationIncorrect:
                'Since 2018, W-2 employees working from home cannot deduct home office expenses. The deduction is reserved for self-employed workers whose home space is used exclusively and regularly for business.',
              difficulty: 2,
            },
            {
              id: 'p3l4c2q3',
              conceptId: 'p3l4c2',
              prompt:
                'Self-employed individuals can deduct 100% of their health insurance premiums as an ___ deduction, reducing AGI without itemizing.',
              format: 'fill_blank',
              correctAnswer: 'above-the-line',
              explanationCorrect:
                'Health insurance premiums paid for themselves, their spouse, and dependents are deductible above the line for self-employed workers — reducing AGI directly. This is one of the most impactful deductions available to freelancers and small business owners.',
              explanationIncorrect:
                'The self-employed health insurance deduction is above the line, meaning it reduces AGI regardless of whether you itemize. The deduction is capped at net self-employment income for the year.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l4c3',
          title: 'Retirement Accounts for the Self-Employed',
          teachingCard: {
            explanation:
              'Self-employed workers don\'t have access to an employer 401(k) but have powerful alternatives: a SEP-IRA allows contributions up to 25% of net self-employment income (max $69,000 in 2024); a Solo 401(k) allows both employee ($23,000) and employer contributions up to the same $69,000 total; a SIMPLE IRA has lower limits but is easy to set up. All contributions are pre-tax and reduce taxable income.',
            example:
              'A consultant earning $150,000 net can contribute $30,000 to a SEP-IRA (20% of net profit after the SE tax deduction), cutting their taxable income to $120,000 before other deductions.',
          },
          questions: [
            {
              id: 'p3l4c3q1',
              conceptId: 'p3l4c3',
              prompt:
                'A SEP-IRA allows self-employed individuals to contribute up to approximately 25% of net self-employment income, with a 2024 maximum of:',
              format: 'multiple_choice',
              options: [
                '$7,000',
                '$23,000',
                '$46,000',
                '$69,000',
              ],
              correctAnswer: '$69,000',
              explanationCorrect:
                'The SEP-IRA 2024 limit is the lesser of $69,000 or ~20% of net self-employment income (the calculation accounts for the SE tax deduction). It\'s easy to open at any brokerage and has a deadline that extends to your tax filing due date including extensions.',
              explanationIncorrect:
                '$69,000 is the 2024 SEP-IRA cap. For high-earning freelancers this is far more than the $7,000 Roth/Traditional IRA limit, making the SEP-IRA the most powerful tax-deferral tool for self-employed individuals.',
              difficulty: 1,
            },
            {
              id: 'p3l4c3q2',
              conceptId: 'p3l4c3',
              prompt:
                'A Solo 401(k) allows you to contribute as both employee and ___, maximizing the amount you can shelter from taxes.',
              format: 'fill_blank',
              correctAnswer: 'employer',
              explanationCorrect:
                'The Solo 401(k) lets you make a $23,000 employee deferral (plus $7,500 catch-up if 50+) AND an employer profit-sharing contribution of up to 25% of compensation — the total can reach $69,000 in 2024, same as a SEP-IRA but with more flexibility.',
              explanationIncorrect:
                'The Solo 401(k) has two contribution buckets: employee (up to $23,000) and employer (up to 25% of compensation). Combined they can reach $69,000. This dual structure is especially useful at lower income levels where a SEP-IRA would allow less.',
              difficulty: 2,
            },
            {
              id: 'p3l4c3q3',
              conceptId: 'p3l4c3',
              prompt:
                'SEP-IRA contributions can be made up to the date of your tax return including extensions, giving self-employed workers until ___ 15 of the following year (with extension) to contribute for the prior year.',
              format: 'fill_blank',
              correctAnswer: 'October',
              explanationCorrect:
                'With a six-month filing extension, the SEP-IRA deadline extends to October 15. This gives self-employed people significant flexibility to calculate profits and make contributions after the year ends — even after they know exactly how much they earned.',
              explanationIncorrect:
                'With an extension, SEP-IRA contributions can be made as late as October 15 of the following year. This is a major advantage over the Traditional/Roth IRA deadline of April 15 (no extension available for IRA contributions).',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 5: W-2 vs. 1099 ──────────────────────────────────────────────
    {
      id: 'lesson-w2-1099',
      pathId: 'path-taxes',
      title: 'W-2 vs. 1099',
      order: 5,
      concepts: [
        {
          id: 'p3l5c1',
          title: 'The W-2 Form',
          teachingCard: {
            explanation:
              'Your employer sends a W-2 by January 31 each year reporting your total wages and every dollar withheld for federal income tax, state income tax, and FICA. Because your employer handles withholding and pays half of FICA, your W-2 income is the most straightforward income to file. The IRS receives a copy directly from your employer and matches it against your return.',
            example:
              'Box 1 of your W-2 shows $75,000 in taxable wages. Box 2 shows $12,000 withheld for federal income tax. Box 4 and Box 6 show Social Security and Medicare withholding paid by you.',
          },
          questions: [
            {
              id: 'p3l5c1q1',
              conceptId: 'p3l5c1',
              prompt: 'Receiving a W-2 from an employer means you are classified as a:',
              format: 'multiple_choice',
              options: [
                'Self-employed contractor',
                'Traditional employee',
                'Gig economy worker',
                'Sole proprietor',
              ],
              correctAnswer: 'Traditional employee',
              explanationCorrect:
                'W-2 = employee relationship. Your employer withheld taxes, paid their share of FICA, and reported everything to the IRS. You are legally entitled to employee protections, benefits eligibility, and unemployment insurance.',
              explanationIncorrect:
                'W-2 income is employee income. The employer handles payroll tax obligations and reports to the IRS. Contractors receive 1099s instead and are responsible for their own tax payments.',
              difficulty: 1,
            },
            {
              id: 'p3l5c1q2',
              conceptId: 'p3l5c1',
              prompt:
                'The IRS receives a copy of your W-2 directly from your employer, which means income discrepancies between your W-2 and your return are automatically ___.',
              format: 'fill_blank',
              correctAnswer: 'flagged',
              explanationCorrect:
                'The IRS matching program cross-references every W-2 filed by employers against the returns taxpayers submit. Unreported W-2 income triggers an automatic notice — there is no hiding W-2 income.',
              explanationIncorrect:
                'Because employers send copies directly to the IRS, any mismatch between what your W-2 reports and what you put on your return is caught by automated matching. Always report W-2 income exactly as shown.',
              difficulty: 2,
            },
            {
              id: 'p3l5c1q3',
              conceptId: 'p3l5c1',
              prompt:
                'A W-2 employee\'s share of FICA is ___%, while their employer matches that same amount separately.',
              format: 'fill_blank',
              correctAnswer: '7.65',
              explanationCorrect:
                'Employees pay 6.2% Social Security + 1.45% Medicare = 7.65%. The employer pays an identical 7.65% on top of your wages — this employer contribution never appears on your pay stub but is a real cost of employing you.',
              explanationIncorrect:
                'The employee FICA share is 7.65% (6.2% SS + 1.45% Medicare). The employer pays a matching 7.65%. Total FICA contribution per employee = 15.3% — exactly what a self-employed person pays in self-employment tax.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l5c2',
          title: 'The 1099 Forms',
          teachingCard: {
            explanation:
              'A 1099 is an information return reporting income paid to someone who is not an employee. The most common for freelancers and contractors is the 1099-NEC (Non-Employee Compensation), issued when a client pays you $600 or more during the year. Other 1099s report interest (1099-INT), dividends (1099-DIV), and broker transactions (1099-B). Unlike W-2 income, 1099 income comes with zero withholding — you owe 100% of the taxes yourself.',
            example:
              'A freelance designer receives a 1099-NEC from a client showing $8,000 paid. No withholding was taken. The designer must report this on Schedule C and pay both income tax and self-employment tax on the net profit.',
          },
          questions: [
            {
              id: 'p3l5c2q1',
              conceptId: 'p3l5c2',
              prompt: 'A 1099-NEC is issued to independent contractors paid ___ or more by a single client during the year.',
              format: 'multiple_choice',
              options: [
                '$100',
                '$250',
                '$500',
                '$600',
              ],
              correctAnswer: '$600',
              explanationCorrect:
                'The $600 threshold triggers a client\'s obligation to issue a 1099-NEC and report the payment to the IRS. However, all self-employment income is taxable regardless of amount — even if you don\'t receive a 1099.',
              explanationIncorrect:
                'The $600 threshold determines whether a client must send a 1099-NEC. But this doesn\'t create a $600 exemption — all income is taxable whether or not you receive a form. The IRS expects you to self-report.',
              difficulty: 1,
            },
            {
              id: 'p3l5c2q2',
              conceptId: 'p3l5c2',
              prompt:
                'Even if a client pays you $400 (below the $600 1099 threshold), that income is still ___ and must be reported on your tax return.',
              format: 'fill_blank',
              correctAnswer: 'taxable',
              explanationCorrect:
                'All self-employment income is taxable regardless of amount. The 1099 threshold only determines whether the client is required to file a form — it is not a tax exemption. Income under $600 must still be reported on Schedule C.',
              explanationIncorrect:
                'The $600 threshold is an information reporting requirement for clients, not a tax exemption for workers. Any income you earn from self-employment — even $50 — is taxable and should be reported.',
              difficulty: 2,
            },
            {
              id: 'p3l5c2q3',
              conceptId: 'p3l5c2',
              prompt:
                'Freelance 1099 income is reported on Schedule ___ (Profit or Loss from Business), which is attached to Form 1040.',
              format: 'fill_blank',
              correctAnswer: 'C',
              explanationCorrect:
                'Schedule C is where self-employed individuals report business income and allowable business deductions. Net profit flows to Form 1040 and is subject to income tax; Schedule SE then calculates the self-employment tax owed.',
              explanationIncorrect:
                'Schedule C is the business income form for sole proprietors and single-member LLCs. After subtracting deductible expenses, the net profit is taxed via both Schedule SE (SE tax) and Form 1040 (income tax).',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l5c3',
          title: 'W-2 vs. 1099: Key Differences',
          teachingCard: {
            explanation:
              'The core financial difference between W-2 and 1099 status at the same gross pay is roughly 7.65% in additional self-employment tax for the 1099 worker, who also funds their own benefits (health insurance, retirement). However, the 1099 worker gains access to powerful business deductions and higher retirement contribution limits. Always model both scenarios before accepting or comparing offers.',
            example:
              'Two job offers: $90,000 W-2 vs. $90,000 1099. The 1099 contractor owes ~$6,885 more in SE tax and must pay their own health insurance ($6,000+/year) — meaning the 1099 offer would need to be around $103,000+ to be truly equivalent.',
          },
          questions: [
            {
              id: 'p3l5c3q1',
              conceptId: 'p3l5c3',
              prompt:
                'Compared to a W-2 employee at the same gross pay, a 1099 contractor typically pays ___ in total taxes due to self-employment tax.',
              format: 'multiple_choice',
              options: [
                'Less, because they have more deductions',
                'The same amount',
                'More, roughly 7.65% extra on every dollar earned',
                'Less if they contribute to a SEP-IRA',
              ],
              correctAnswer: 'More, roughly 7.65% extra on every dollar earned',
              explanationCorrect:
                'The 1099 contractor pays the employer share of FICA (7.65%) that a W-2 employer would otherwise cover. On $100,000 gross, that\'s an extra $7,650 in tax before any deductions. Business deductions can partially offset this but rarely eliminate it entirely.',
              explanationIncorrect:
                'The raw tax burden is higher for 1099 workers at the same gross income because no employer covers half of FICA. Deductions help but don\'t fully close the gap — which is why 1099 rates should be higher than comparable W-2 salaries.',
              difficulty: 1,
            },
            {
              id: 'p3l5c3q2',
              conceptId: 'p3l5c3',
              prompt:
                'Can you have both W-2 and 1099 income in the same tax year?',
              format: 'multiple_choice',
              options: [
                'No, you must choose one classification for the entire year',
                'Yes — you can have a W-2 job and do freelance work simultaneously',
                'Only if approved by the IRS',
                'Only if both income sources are in different industries',
              ],
              correctAnswer:
                'Yes — you can have a W-2 job and do freelance work simultaneously',
              explanationCorrect:
                'Having a full-time W-2 job and freelance 1099 income simultaneously is very common. Each income type receives its own tax treatment on your return. Your W-4 withholding may need adjustment to cover taxes on the freelance income.',
              explanationIncorrect:
                'You can absolutely mix W-2 and 1099 income. Many people have a salaried day job and freelance on the side. Your W-4 withholding at the employer won\'t cover the self-employment tax on freelance income — quarterly estimates or extra withholding may be needed.',
              difficulty: 2,
            },
            {
              id: 'p3l5c3q3',
              conceptId: 'p3l5c3',
              prompt:
                'The IRS uses a set of behavioral and financial ___ tests to determine whether a worker should legally be classified as an employee (W-2) rather than an independent contractor (1099).',
              format: 'fill_blank',
              correctAnswer: 'control',
              explanationCorrect:
                'The IRS examines behavioral control (does the company control how you do the work?), financial control (does the company control the business aspects of your work?), and the type of relationship. Misclassifying employees as contractors can result in substantial back taxes and penalties for employers.',
              explanationIncorrect:
                'The IRS control tests (behavioral, financial, and type-of-relationship) determine proper worker classification. Employers who misclassify employees as 1099 contractors to avoid FICA matching can face significant penalties and back tax liability.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 6: Standard vs. Itemized Deductions ───────────────────────────
    {
      id: 'lesson-standard-vs-itemized',
      pathId: 'path-taxes',
      title: 'Standard vs. Itemized Deductions',
      order: 6,
      concepts: [
        {
          id: 'p3l6c1',
          title: 'The Standard Deduction',
          teachingCard: {
            explanation:
              'The standard deduction is a fixed amount that reduces your taxable income automatically — no receipts, no tracking. For 2024 it is $14,600 for single filers, $21,900 for head of household, and $29,200 for married filing jointly. After the 2017 Tax Cuts and Jobs Act nearly doubled these amounts, roughly 90% of taxpayers now take the standard deduction.',
            example:
              'A single filer earning $60,000 takes the $14,600 standard deduction and pays income tax on $45,400. They don\'t need to track any individual deductible expenses.',
          },
          questions: [
            {
              id: 'p3l6c1q1',
              conceptId: 'p3l6c1',
              prompt: 'In 2024, the standard deduction for a single filer is:',
              format: 'multiple_choice',
              options: [
                '$6,350',
                '$12,950',
                '$14,600',
                '$21,900',
              ],
              correctAnswer: '$14,600',
              explanationCorrect:
                'The 2024 standard deduction is $14,600 for single filers. It adjusts for inflation annually. This amount is deducted from gross income before applying tax rates — no documentation required.',
              explanationIncorrect:
                '2024 standard deductions: $14,600 (single), $21,900 (head of household), $29,200 (married filing jointly). $12,950 was the 2022 single amount. Always use the current year\'s figure when planning.',
              difficulty: 1,
            },
            {
              id: 'p3l6c1q2',
              conceptId: 'p3l6c1',
              prompt:
                'Additional standard deduction amounts are available to taxpayers who are 65 or older, or who are legally ___.',
              format: 'fill_blank',
              correctAnswer: 'blind',
              explanationCorrect:
                'In 2024, each qualifying taxpayer (age 65+ or blind) gets an additional $1,550 standard deduction ($1,950 if unmarried and not a surviving spouse). This bonus is automatic — no extra documentation beyond age or medical status.',
              explanationIncorrect:
                'Taxpayers who are 65+ or blind receive an additional standard deduction on top of the base amount. This extra deduction is per qualifying person — a married couple where both are 65+ gets the addition twice.',
              difficulty: 2,
            },
            {
              id: 'p3l6c1q3',
              conceptId: 'p3l6c1',
              prompt:
                'Since the 2017 Tax Cuts and Jobs Act nearly doubled the standard deduction, approximately ___% of US taxpayers now take it instead of itemizing.',
              format: 'fill_blank',
              correctAnswer: '90',
              explanationCorrect:
                'Before 2018, about 30% of filers itemized. The higher standard deduction made itemizing worthwhile for far fewer people. This simplified filing for most Americans but reduced the tax benefit of home ownership and charitable giving for many.',
              explanationIncorrect:
                'Roughly 90% of filers now take the standard deduction. The higher threshold means most people\'s individual deductible expenses (mortgage interest, SALT, donations) don\'t add up to more than the standard amount.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l6c2',
          title: 'Itemized Deductions',
          teachingCard: {
            explanation:
              'Itemizing means listing every qualifying deductible expense individually on Schedule A and claiming the total instead of the standard deduction. You should itemize only when the sum of your qualifying expenses exceeds the standard deduction. Common itemizable deductions: mortgage interest, state and local taxes (SALT, capped at $10,000), charitable donations, and medical expenses above 7.5% of AGI.',
            example:
              'A homeowner with $18,000 in mortgage interest, $10,000 in SALT (at the cap), and $3,000 in charitable donations has $31,000 in itemized deductions — exceeding the $29,200 MFJ standard deduction and making itemizing worthwhile.',
          },
          questions: [
            {
              id: 'p3l6c2q1',
              conceptId: 'p3l6c2',
              prompt: 'You should choose to itemize deductions when:',
              format: 'multiple_choice',
              options: [
                'You own a home — homeowners always benefit from itemizing',
                'Your qualifying deductible expenses in total exceed the standard deduction',
                'You have children who are dependents',
                'Your income is above $100,000',
              ],
              correctAnswer:
                'Your qualifying deductible expenses in total exceed the standard deduction',
              explanationCorrect:
                'The decision is purely mathematical: add up all qualifying itemized deductions. If the total beats the standard deduction, itemize. If not, take the standard. Owning a home with a smaller mortgage often doesn\'t produce enough deductions to beat the current standard deduction.',
              explanationIncorrect:
                'Homeownership doesn\'t automatically make itemizing better. Many homeowners with modest mortgages, low property taxes, and few donations don\'t exceed the $14,600 or $29,200 standard deduction. Always calculate both ways.',
              difficulty: 1,
            },
            {
              id: 'p3l6c2q2',
              conceptId: 'p3l6c2',
              prompt:
                'The SALT deduction (state and local taxes) is capped at $___ per return regardless of how much state income tax and property tax you actually paid.',
              format: 'fill_blank',
              correctAnswer: '10,000',
              explanationCorrect:
                'The 2017 TCJA capped the SALT deduction at $10,000. Before the cap, high earners in high-tax states like California and New York could deduct $30,000–$50,000 in combined state income and property taxes. The cap primarily affects these taxpayers.',
              explanationIncorrect:
                'SALT is capped at $10,000 per return (not per person — a married couple still gets only $10,000). High-tax state residents who paid $20,000+ in state taxes effectively lost a large deduction under the 2017 law.',
              difficulty: 2,
            },
            {
              id: 'p3l6c2q3',
              conceptId: 'p3l6c2',
              prompt:
                'A strategy called "bunching" involves combining two years of charitable donations into one year to push total itemized deductions above the standard deduction threshold, then taking the ___ deduction the alternate year.',
              format: 'fill_blank',
              correctAnswer: 'standard',
              explanationCorrect:
                'Bunching lets taxpayers alternate: itemize in years with large combined donations, take the standard deduction the next year. Over two years, the total deduction claimed is higher than taking the standard deduction both years. A Donor-Advised Fund facilitates this by letting you donate a lump sum in one tax year but distribute to charities over time.',
              explanationIncorrect:
                'Bunching is a deliberate tax strategy: concentrate deductible spending in Year 1 (itemize), take the standard deduction in Year 2. Over two years you claim more than you would by taking the standard both years.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l6c3',
          title: 'Above-the-Line vs. Below-the-Line',
          teachingCard: {
            explanation:
              'Tax deductions are divided into "above the line" (adjustments to income that reduce AGI regardless of how you file) and "below the line" (itemized deductions that only help if you itemize). Above-the-line deductions are almost always worth claiming because they reduce your AGI, which can also lower your tax bracket, increase credit eligibility, and reduce income-based loan payments.',
            example:
              'Contributing $6,000 to a Traditional IRA is above the line — it reduces your AGI from $55,000 to $49,000 even if you take the standard deduction. A $6,000 charitable donation is below the line — it only helps if you itemize.',
          },
          questions: [
            {
              id: 'p3l6c3q1',
              conceptId: 'p3l6c3',
              prompt:
                'Which of the following is an above-the-line deduction that does NOT require itemizing?',
              format: 'multiple_choice',
              options: [
                'Mortgage interest',
                'Charitable donations',
                'Traditional IRA contributions (within income limits)',
                'State and local taxes paid',
              ],
              correctAnswer: 'Traditional IRA contributions (within income limits)',
              explanationCorrect:
                'Traditional IRA contributions are deducted above the line, reducing AGI directly. Mortgage interest, charitable donations, and state taxes are all Schedule A itemized deductions — they only provide a tax benefit if your total itemized deductions exceed the standard deduction.',
              explanationIncorrect:
                'Above-the-line deductions (IRA contributions, student loan interest, HSA contributions, self-employed health insurance) reduce AGI regardless of itemizing. Mortgage interest and charitable donations are itemized (below the line) — you need to itemize to claim them.',
              difficulty: 1,
            },
            {
              id: 'p3l6c3q2',
              conceptId: 'p3l6c3',
              prompt:
                'Lowering your Adjusted Gross Income (AGI) with above-the-line deductions can also help you qualify for more tax ___, since many phase out at higher AGI levels.',
              format: 'fill_blank',
              correctAnswer: 'credits',
              explanationCorrect:
                'Many credits (Child Tax Credit, Earned Income Tax Credit, education credits, Retirement Savings Contribution Credit) phase out as AGI rises. Reducing AGI with above-the-line deductions can restore access to these credits, making those deductions doubly valuable.',
              explanationIncorrect:
                'AGI is the gateway number for dozens of tax benefits. Lower AGI = more credits eligible, higher student loan interest deduction phase-out, better health insurance subsidy eligibility. Above-the-line deductions reduce AGI before any of these tests apply.',
              difficulty: 2,
            },
            {
              id: 'p3l6c3q3',
              conceptId: 'p3l6c3',
              prompt:
                'HSA contributions made directly (not through payroll) are deducted ___ the line, reducing your AGI without requiring itemization.',
              format: 'fill_blank',
              correctAnswer: 'above',
              explanationCorrect:
                'HSA contributions — whether made through payroll (pre-tax) or contributed directly — are above-the-line deductions. Direct contributions reduce AGI on your tax return. This is part of the HSA\'s triple tax advantage: pre-tax contributions, tax-free growth, tax-free qualified withdrawals.',
              explanationIncorrect:
                'Above-the-line HSA deductions reduce AGI on Form 1040 Schedule 1. This is separate from itemizing. Even if you take the standard deduction, your HSA contribution still lowers your taxable income.',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 7: Tax-Advantaged Accounts ────────────────────────────────────
    {
      id: 'lesson-tax-advantaged',
      pathId: 'path-taxes',
      title: 'Tax-Advantaged Accounts',
      order: 7,
      concepts: [
        {
          id: 'p3l7c1',
          title: 'Traditional vs. Roth Accounts',
          teachingCard: {
            explanation:
              'Tax-advantaged retirement accounts come in two main flavors. Traditional accounts (401(k), Traditional IRA) let you contribute pre-tax dollars — you get a deduction now, but pay income tax when you withdraw in retirement. Roth accounts (Roth 401(k), Roth IRA) use after-tax dollars — no deduction now, but withdrawals in retirement are completely tax-free, including all the growth.',
            example:
              'At 25% tax rate: $6,000 contributed to a Traditional IRA saves $1,500 in taxes today. The same $6,000 in a Roth IRA saves nothing now, but if it grows to $40,000, every dollar of that $40,000 comes out tax-free in retirement.',
          },
          questions: [
            {
              id: 'p3l7c1q1',
              conceptId: 'p3l7c1',
              prompt:
                'The key difference between a Traditional IRA and a Roth IRA is when you pay taxes:',
              format: 'multiple_choice',
              options: [
                'Traditional: pay taxes on growth only; Roth: pay taxes on contributions only',
                'Traditional: deduct contributions now, pay taxes on withdrawals; Roth: no deduction now, tax-free withdrawals',
                'Traditional is only for people over 50; Roth is for younger workers',
                'They have identical tax treatment — only the contribution limits differ',
              ],
              correctAnswer:
                'Traditional: deduct contributions now, pay taxes on withdrawals; Roth: no deduction now, tax-free withdrawals',
              explanationCorrect:
                'Traditional = tax break today, tax bill later. Roth = tax bill today (no deduction), tax-free forever after. Choosing between them depends on whether you expect your tax rate to be higher now or in retirement — if higher later, Roth wins; if higher now, Traditional wins.',
              explanationIncorrect:
                'The timing of taxation is the fundamental distinction. Traditional defers taxes into the future; Roth eliminates future taxes. Both grow tax-free while inside the account — the difference is only at the contribution and withdrawal stage.',
              difficulty: 1,
            },
            {
              id: 'p3l7c1q2',
              conceptId: 'p3l7c1',
              prompt:
                'Roth IRAs have no required minimum distributions (RMDs) during the owner\'s lifetime, making them ideal for passing wealth to the next ___ tax-free.',
              format: 'fill_blank',
              correctAnswer: 'generation',
              explanationCorrect:
                'Traditional IRAs and 401(k)s require minimum distributions starting at age 73. Roth IRAs have no RMDs for the original owner, allowing assets to compound tax-free indefinitely and pass to heirs who can then stretch withdrawals over their own lifetimes.',
              explanationIncorrect:
                'RMD rules force Traditional IRA/401(k) withdrawals beginning at 73, generating taxable income even if you don\'t need the money. Roth IRAs have no RMDs, making them superior estate planning vehicles for wealth intended to be left to beneficiaries.',
              difficulty: 2,
            },
            {
              id: 'p3l7c1q3',
              conceptId: 'p3l7c1',
              prompt:
                'A "Roth conversion" involves moving money from a Traditional IRA to a Roth IRA and paying ___ tax on the converted amount in the year of conversion.',
              format: 'fill_blank',
              correctAnswer: 'income',
              explanationCorrect:
                'When you convert Traditional to Roth, you add the converted amount to your taxable income for that year and pay ordinary income tax on it. The strategy is most powerful in low-income years — partial conversions can fill up lower brackets before retirement income arrives.',
              explanationIncorrect:
                'Roth conversions are taxable in the year of conversion — the converted amount is added to your gross income. The long-term payoff is tax-free growth and withdrawals forever after. Optimal years to convert: low-income years, early retirement before Social Security kicks in.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l7c2',
          title: 'HSAs and FSAs',
          teachingCard: {
            explanation:
              'Health Savings Accounts (HSAs) and Flexible Spending Accounts (FSAs) both let you pay medical expenses with pre-tax dollars, but they work very differently. HSAs require a High-Deductible Health Plan (HDHP), roll over indefinitely, can be invested, and have a triple tax advantage. FSAs don\'t require an HDHP but are employer-sponsored and mostly "use-it-or-lose-it" at year end.',
            example:
              'You max out your HSA at $4,150 (single, 2024), invest it in index funds, and pay current medical bills out of pocket. In 30 years that $4,150 could grow to $33,000 in your HSA — all available tax-free for healthcare costs.',
          },
          questions: [
            {
              id: 'p3l7c2q1',
              conceptId: 'p3l7c2',
              prompt:
                'The HSA "triple tax advantage" means contributions are pre-tax, growth inside is tax-free, and qualified withdrawals are:',
              format: 'multiple_choice',
              options: [
                'Also tax-free for medical expenses',
                'Taxed at capital gains rates',
                'Taxed as ordinary income',
                'Penalty-free but still taxable',
              ],
              correctAnswer: 'Also tax-free for medical expenses',
              explanationCorrect:
                'No other account offers three layers of tax benefit. The HSA is often called the best account in the tax code for this reason. After age 65, non-medical withdrawals are taxed as ordinary income (like a Traditional IRA) — but no 20% penalty applies.',
              explanationIncorrect:
                'HSA triple advantage: pre-tax in + tax-free growth + tax-free out (for qualified medical). The only parallel is municipal bonds, which offer a tax-free in/out but no deduction on the way in. Use HSAs aggressively if you have access to one.',
              difficulty: 1,
            },
            {
              id: 'p3l7c2q2',
              conceptId: 'p3l7c2',
              prompt:
                'Unlike HSA funds, FSA funds generally ___ at the end of the plan year if unspent.',
              format: 'fill_blank',
              correctAnswer: 'expire',
              explanationCorrect:
                'FSAs are mostly use-it-or-lose-it. Some plans allow a $640 carryover (2024) or a 2.5-month grace period, but unspent funds beyond that are forfeited. Plan your FSA elections carefully — over-funding results in lost money.',
              explanationIncorrect:
                'FSA funds expire (with limited carryover provisions depending on your plan). This is the key disadvantage vs. HSAs, where funds roll over indefinitely and can compound for decades. If you have both options available, HSA is generally superior.',
              difficulty: 2,
            },
            {
              id: 'p3l7c2q3',
              conceptId: 'p3l7c2',
              prompt:
                'To be eligible to contribute to an HSA, you must be enrolled in a High-Deductible Health Plan (HDHP) and have no other ___ health coverage.',
              format: 'fill_blank',
              correctAnswer: 'disqualifying',
              explanationCorrect:
                'HSA eligibility requires enrollment in an HDHP and no other health coverage that pays medical costs before the deductible (with limited exceptions for dental, vision, and preventive care). A spouse\'s general-purpose FSA can also disqualify you.',
              explanationIncorrect:
                'HSA eligibility is strict: you must be on an HDHP and have no other coverage that would disqualify you. A general-purpose FSA (even someone else\'s covering you) can disqualify HSA contributions. A limited-purpose FSA (dental/vision only) is allowed.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l7c3',
          title: '401(k) and IRA Contribution Limits',
          teachingCard: {
            explanation:
              'In 2024, employees can contribute up to $23,000 to a 401(k) or 403(b), plus a $7,500 catch-up contribution if age 50 or older. IRA contribution limits are $7,000 per year ($8,000 if 50+), shared between Traditional and Roth IRAs. Roth IRA eligibility phases out above certain income levels: $146,000–$161,000 for single filers and $230,000–$240,000 for married filing jointly.',
            example:
              'A 35-year-old earning $90,000 can contribute $23,000 to their 401(k) and another $7,000 to a Roth IRA — sheltering $30,000 from taxes in a single year.',
          },
          questions: [
            {
              id: 'p3l7c3q1',
              conceptId: 'p3l7c3',
              prompt:
                'The 2024 employee contribution limit for a 401(k) is:',
              format: 'multiple_choice',
              options: [
                '$7,000',
                '$15,500',
                '$23,000',
                '$46,000',
              ],
              correctAnswer: '$23,000',
              explanationCorrect:
                'The 2024 employee 401(k)/403(b) deferral limit is $23,000 ($30,500 if age 50+). This does not include employer matching contributions — the total employer + employee cap is $69,000. Always aim to contribute at least enough to capture any employer match first.',
              explanationIncorrect:
                '$23,000 is the 2024 employee 401(k) limit. The $7,000 limit applies to IRAs. $46,000 is not a standard limit. The combined employer + employee cap is $69,000 — but you control only the $23,000 employee portion.',
              difficulty: 1,
            },
            {
              id: 'p3l7c3q2',
              conceptId: 'p3l7c3',
              prompt:
                'If your income is too high to contribute directly to a Roth IRA, you can use the "backdoor Roth" strategy: contribute to a Traditional IRA then ___ it to a Roth.',
              format: 'fill_blank',
              correctAnswer: 'convert',
              explanationCorrect:
                'The backdoor Roth is a legal workaround for high earners above the Roth IRA income phase-out. You make a non-deductible Traditional IRA contribution then convert it to Roth. The conversion is tax-free if no pre-tax IRA money exists (no pro-rata rule complication).',
              explanationIncorrect:
                'The backdoor Roth: contribute non-deductibly to a Traditional IRA → convert to Roth → pay tax only on any earnings between contribution and conversion (usually minimal). This effectively removes the income limit for Roth contributions.',
              difficulty: 2,
            },
            {
              id: 'p3l7c3q3',
              conceptId: 'p3l7c3',
              prompt:
                'The optimal contribution sequence for most workers begins with contributing to the 401(k) up to the employer ___, since this is effectively an instant 100% return.',
              format: 'fill_blank',
              correctAnswer: 'match',
              explanationCorrect:
                'An employer match is free money — a 50% or 100% match instantly doubles part of your contribution before any investment return. Not capturing the full match is the single most expensive financial mistake most workers make.',
              explanationIncorrect:
                'Always get the full employer match first. If your employer matches 50% of contributions up to 6% of salary, not contributing at least 6% means leaving guaranteed free money on the table. After the match, move to HSA then IRA then max 401(k).',
              difficulty: 3,
            },
          ],
        },
      ],
    },

    // ─── Lesson 8: Filing Statuses ────────────────────────────────────────────
    {
      id: 'lesson-filing-status',
      pathId: 'path-taxes',
      title: 'Filing Statuses',
      order: 8,
      concepts: [
        {
          id: 'p3l8c1',
          title: 'The Five Filing Statuses',
          teachingCard: {
            explanation:
              'The IRS recognizes five filing statuses: Single, Married Filing Jointly (MFJ), Married Filing Separately (MFS), Head of Household (HoH), and Qualifying Surviving Spouse (QSS). Your status on December 31 determines your status for the entire tax year. Each status has its own tax brackets, standard deduction, and credit eligibility.',
            example:
              'If you got divorced on December 30, you are "single" for that entire tax year — even though you were married for 364 days. Your December 31 marital status is all that matters.',
          },
          questions: [
            {
              id: 'p3l8c1q1',
              conceptId: 'p3l8c1',
              prompt:
                'Your filing status for a given tax year is determined by your marital status on:',
              format: 'multiple_choice',
              options: [
                'January 1 of the tax year',
                'The date you file your return',
                'December 31 of the tax year',
                'The date you received your last paycheck',
              ],
              correctAnswer: 'December 31 of the tax year',
              explanationCorrect:
                'December 31 is the determining date — no exceptions. Married on 12/31 = file as married. Divorced on 12/31 = file as single (or HoH if you qualify). Got married January 1 of the next year? File as single for this year.',
              explanationIncorrect:
                'The IRS uses December 31 as the snapshot date for filing status. Events earlier in the year (a January marriage, a mid-year divorce) don\'t override the year-end status.',
              difficulty: 1,
            },
            {
              id: 'p3l8c1q2',
              conceptId: 'p3l8c1',
              prompt:
                'The filing status with the widest tax brackets and largest standard deduction is Married Filing ___.',
              format: 'fill_blank',
              correctAnswer: 'Jointly',
              explanationCorrect:
                'MFJ offers the most favorable tax treatment for most couples: a $29,200 standard deduction (2024) and bracket thresholds double those of single filers. Most married couples benefit from filing jointly over any other option.',
              explanationIncorrect:
                'Married Filing Jointly is typically the most advantageous status. The brackets and standard deduction are the most generous of all five statuses for the vast majority of married couples.',
              difficulty: 2,
            },
            {
              id: 'p3l8c1q3',
              conceptId: 'p3l8c1',
              prompt:
                'How many filing statuses does the IRS recognize?',
              format: 'fill_blank',
              correctAnswer: 'five',
              explanationCorrect:
                'Single, Married Filing Jointly, Married Filing Separately, Head of Household, and Qualifying Surviving Spouse. Each has distinct brackets, standard deduction amounts, and credit eligibility rules.',
              explanationIncorrect:
                'There are exactly five IRS filing statuses. Choosing the correct one is critical — using the wrong status (e.g., filing as Head of Household without a qualifying dependent) constitutes filing fraud.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l8c2',
          title: 'Head of Household',
          teachingCard: {
            explanation:
              'Head of Household (HoH) is for unmarried taxpayers who paid more than half the costs of a home that was the main home for a qualifying person (usually a child or qualifying relative) for more than half the year. HoH gets a $21,900 standard deduction (2024) versus $14,600 for single — a $7,300 advantage — and more favorable tax brackets. Many single parents qualify and file as Single by mistake.',
            example:
              'A divorced mother who paid 80% of rent and utilities for an apartment where her 10-year-old lives qualifies as Head of Household, saving over $1,600 in taxes compared to filing as Single (at 22%).',
          },
          questions: [
            {
              id: 'p3l8c2q1',
              conceptId: 'p3l8c2',
              prompt:
                'To file as Head of Household, you must be unmarried AND have paid more than half the cost of a home for a:',
              format: 'multiple_choice',
              options: [
                'Spouse',
                'Qualifying person (typically a dependent child or relative)',
                'Any roommate you support financially',
                'Parent in another home you help pay for',
              ],
              correctAnswer:
                'Qualifying person (typically a dependent child or relative)',
              explanationCorrect:
                'HoH requires: (1) unmarried or considered unmarried on 12/31, (2) paid more than half the home\'s costs, (3) a qualifying person lived in the home more than half the year. Qualifying persons are typically dependent children or qualifying relatives under IRS rules.',
              explanationIncorrect:
                'The HoH "qualifying person" is a specific IRS definition — usually a dependent child who lived with you more than half the year or a qualifying relative. You cannot claim HoH just for financially supporting any adult.',
              difficulty: 1,
            },
            {
              id: 'p3l8c2q2',
              conceptId: 'p3l8c2',
              prompt:
                'Head of Household\'s 2024 standard deduction of $21,900 is $___ more than the single filer standard deduction.',
              format: 'fill_blank',
              correctAnswer: '7,300',
              explanationCorrect:
                '$21,900 − $14,600 = $7,300 extra. In the 22% bracket, that difference saves $1,606 in federal income tax. HoH also has wider brackets than Single, providing additional savings. This is why correctly claiming HoH is one of the most impactful filing decisions for single parents.',
              explanationIncorrect:
                'The HoH advantage is $7,300 more in standard deduction than Single. At a 22% marginal rate this saves about $1,606 in taxes — meaningful money for a single parent. Check your eligibility carefully if you support a dependent.',
              difficulty: 2,
            },
            {
              id: 'p3l8c2q3',
              conceptId: 'p3l8c2',
              prompt:
                'If two divorced parents share custody of a child, only the parent who provided more than ___ of the household costs for the year can claim Head of Household status.',
              format: 'fill_blank',
              correctAnswer: 'half',
              explanationCorrect:
                'The "more than half the cost" rule is absolute — only one parent can qualify as HoH for a given home in a given year. The custodial parent (child lived with more) typically qualifies, but cost of the household is the determining factor.',
              explanationIncorrect:
                'Exactly one parent can claim HoH — the one who paid more than half the home\'s costs. The parents cannot split HoH between them. The dependency exemption (and Child Tax Credit) can sometimes be transferred to the non-custodial parent via Form 8332, but HoH status stays with the qualifying cost payer.',
              difficulty: 3,
            },
          ],
        },
        {
          id: 'p3l8c3',
          title: 'Qualifying Surviving Spouse & MFS',
          teachingCard: {
            explanation:
              'Qualifying Surviving Spouse (QSS) allows a widowed person with a dependent child to use Married Filing Jointly rates and standard deduction for two years after the year of their spouse\'s death. In the year of death, the survivor can still file MFJ. After the QSS period ends, they file as Head of Household (if they have a dependent) or Single. Married Filing Separately (MFS) is usually the most expensive status but has rare valid uses.',
            example:
              'A widow whose spouse died in 2023, who has a qualifying dependent child, files MFJ for 2023, QSS for 2024 and 2025, then switches to Head of Household in 2026.',
          },
          questions: [
            {
              id: 'p3l8c3q1',
              conceptId: 'p3l8c3',
              prompt:
                'Qualifying Surviving Spouse status allows a widowed person with a qualifying dependent to use Married Filing Jointly rates for how many years after the year of their spouse\'s death?',
              format: 'multiple_choice',
              options: [
                'One year',
                'Two years',
                'Three years',
                'Indefinitely',
              ],
              correctAnswer: 'Two years',
              explanationCorrect:
                'QSS provides two years of MFJ tax rates after the death year. In the year of death, the widow/er files MFJ. The next two years they file QSS. Then they transition to HoH (with a dependent) or Single. This eases the financial transition during a difficult period.',
              explanationIncorrect:
                'QSS lasts two years (not counting the year of death itself). Year of death → MFJ. Next two years → QSS. After that → HoH or Single. Failing to claim QSS when eligible and incorrectly filing as Single means paying more tax than required.',
              difficulty: 1,
            },
            {
              id: 'p3l8c3q2',
              conceptId: 'p3l8c3',
              prompt:
                'Married Filing Separately almost always results in a ___ tax bill compared to Married Filing Jointly because you lose access to many credits and face narrower brackets.',
              format: 'fill_blank',
              correctAnswer: 'higher',
              explanationCorrect:
                'MFS disqualifies you from the Earned Income Tax Credit, the Child and Dependent Care Credit, education credits, and the student loan interest deduction. The standard deduction and bracket thresholds are also half of MFJ — resulting in a higher combined tax bill for most couples.',
              explanationIncorrect:
                'MFS is almost universally more expensive because you lose key credits and face single-like (not joint-like) brackets. The primary exception is income-driven student loan repayment where separate income-based payments can outweigh the tax cost.',
              difficulty: 2,
            },
            {
              id: 'p3l8c3q3',
              conceptId: 'p3l8c3',
              prompt:
                'A married taxpayer on an income-driven student loan repayment plan may benefit from filing ___ because loan payments are calculated on individual income rather than combined household income.',
              format: 'fill_blank',
              correctAnswer: 'separately',
              explanationCorrect:
                'Income-Driven Repayment (IDR) plans like SAVE, IBR, and PAYE base payments on AGI. Filing MFS keeps each spouse\'s AGI separate, potentially cutting loan payments significantly — sometimes saving more than the extra tax cost of MFS. Run the numbers both ways each year.',
              explanationIncorrect:
                'The student loan MFS exception is real and valuable. If one spouse has large student loans on IDR repayment, filing separately keeps their AGI (and therefore payment) lower. Whether it\'s worth it depends on the payment savings vs. the extra tax from MFS.',
              difficulty: 3,
            },
          ],
        },
      ],
    },
  ],
};
