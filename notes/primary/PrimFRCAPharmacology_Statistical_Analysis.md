# Statistical Analysis (Hypothesis Testing)

## Gist

Statistical testing asks whether a difference seen between **samples** is likely to reflect a real difference in the **populations** they came from, or could plausibly be due to **chance (sampling error)**.

1. Start with the **null hypothesis (H₀)**: there is **no difference** (the samples come from the same population).
2. Calculate a **test statistic** and its **P value**: the **probability of obtaining a result at least as extreme as the one observed if H₀ were true**. This is **not** the probability that H₀ is true, and it says nothing about effect size.
3. If **P < α** (conventionally **0.05**), **reject H₀**: the result is "statistically significant".

**Errors**:

| | H₀ actually true (no difference) | H₀ actually false (real difference) |
|---|---|---|
| **Reject H₀** | **Type I (α) error: false positive** | Correct (**power, 1 − β**) |
| **Accept (fail to reject) H₀** | Correct | **Type II (β) error: false negative** |

- **α** is conventionally **0.05** and **β** **0.2**, so **power = 1 − β ≥ 0.8** (80%). (The podcast's "power ≤ 0.2" means **β ≤ 0.2**.)
- **Sample size (power) calculation** must be done **before** the study. It depends on **α, power, the minimum clinically important difference** and the **variability (SD)** of the outcome, or the baseline event rate.

**Choosing a test** depends on four questions:

1. **Type of data**: categorical (nominal or ordinal) vs numerical (discrete or continuous).
2. **Distribution**: parametric (normal) vs non-parametric.
3. **Number of groups**: two vs more than two.
4. **Paired or unpaired**.

| | **Two groups, unpaired** | **Two groups, paired** | **> 2 groups, unpaired** | **> 2 groups, paired** |
|---|---|---|---|---|
| **Parametric** (normal, interval/ratio) | **Unpaired (Student's) t-test** | **Paired t-test** | **One-way ANOVA** | **Repeated-measures ANOVA** |
| **Non-parametric** (skewed, ordinal) | **Mann–Whitney U** (Wilcoxon rank-sum) | **Wilcoxon signed-rank** | **Kruskal–Wallis** | **Friedman** |
| **Categorical (nominal)** | **χ² test** / **Fisher's exact** (small expected counts) | **McNemar's test** | **χ² test** (r × c) | Cochran's Q |

## 1. Hypotheses and P values
- **Null hypothesis (H₀)**: no difference between groups (or no association); any observed difference is due to **sampling variation**.
- **Alternative hypothesis (H₁)**: there is a difference (two-tailed: either direction; one-tailed: one direction only, needs justification beforehand).
- **P value**: probability of observing the data (or more extreme) **assuming H₀ is true**.
  - P < 0.05: **reject H₀**: "statistically significant"; **not** proof of a real or important effect.
  - P ≥ 0.05: **fail to reject H₀**: **not** proof of no difference ("absence of evidence is not evidence of absence"), especially if **underpowered**.
- **Podcast corrections**: P is not "the probability of an event occurring", nor "the probability that the difference occurred by chance"; it is conditional on H₀.
- **Statistical vs clinical significance**: a tiny, clinically trivial difference can be "significant" in a huge study; always look at **effect size** and its **confidence interval**.
- **Confidence interval (95% CI)**: the range within which the **true population value** would lie in 95% of repeated samples; for a difference, a **95% CI that excludes 0** (or 1 for ratios: RR/OR) corresponds to **P < 0.05**; CIs show **precision** and **magnitude**.
- **Multiple comparisons**: testing many outcomes inflates **type I error** (with 20 tests, ~1 false positive expected at α 0.05) → **Bonferroni correction** (α / number of tests), pre-specified primary outcome, ANOVA with post-hoc tests rather than multiple t-tests.

## 2. Type I and II errors, power and sample size
| | **Type I (α)** | **Type II (β)** |
|---|---|---|
| Also called | **False positive** | **False negative** |
| Definition | **Rejecting H₀ when it is true** | **Accepting H₀ when it is false** |
| Conventional level | **0.05** (5%) | **0.1–0.2** (10–20%) |
| Reduced by | Lower α (0.01), correcting for multiple testing, avoiding data dredging | **Larger sample size**, larger effect sought, less variability (precise measurement, homogeneous sample), higher α |
| Analogy | Convicting an innocent person | Acquitting a guilty person |

- **Power (1 − β)**: the **probability of detecting a true difference** of a specified size if it exists (usually **80–90%**).
- **Determinants of sample size**: **α** (↓ α → ↑ n), **power** (↑ power → ↑ n), **minimum clinically important difference (δ)** (↓ δ → ↑ n; n ∝ 1/δ²), **variability (SD)** (↑ SD → ↑ n; n ∝ SD²), **baseline event rate** (rare events → ↑ n), **expected drop-out** (inflate n).
- **Formula (two-group means, approx.)**: **n per group ≈ 2 × (z_α/2 + z_β)² × SD² / δ²** (≈ **16 × SD²/δ²** for α 0.05 and power 80%: Lehr's formula).
- **Underpowered negative studies** can only conclude that the sample was too small to detect the difference.

## 3. Types of data
| Type | Subtype | Description | Examples | Summary statistics |
|---|---|---|---|---|
| **Categorical (qualitative)** | **Nominal** | Named categories, no order | Sex, blood group, hair colour, PONV yes/no | Counts, proportions, **mode** |
| | **Ordinal** | Ordered categories, unequal intervals | **ASA grade**, **pain score (VAS/NRS)**, Mallampati, GCS, Likert scale | **Median**, IQR (non-parametric tests) |
| **Numerical (quantitative)** | **Discrete** | Whole-number counts | Number of attempts, children | Mean/median |
| | **Continuous**: **interval** | Equal intervals, **no true zero** | **Temperature in °C**, pH (log), dates | Mean, SD |
| | **Continuous**: **ratio** | Equal intervals, **true zero** | **Weight, BP, HR, temperature in K**, drug dose | Mean, SD; ratios meaningful |

- **Parametric data**: continuous, **normally distributed** (check by histogram, Q–Q plot, Shapiro–Wilk or Kolmogorov–Smirnov), similar variances → **more powerful tests** using means and SDs.
- **Non-parametric**: ordinal, skewed, small samples → **rank-based tests** (fewer assumptions, slightly less power). Skewed data can sometimes be **log-transformed** to normality.

## 4. Tests for categorical data
- **χ² (chi-squared) test**: compares **observed (O)** frequencies with those **expected (E)** if H₀ were true, in a **contingency table**.
  - **Expected count** for each cell = (row total × column total) / grand total.
  - **χ² = Σ (O − E)² / E** across all cells.
  - **Degrees of freedom** = (rows − 1) × (columns − 1) (= 1 for a 2 × 2 table); P from χ² tables.
  - **Assumptions**: independent observations, **expected counts ≥ 5** in ≥ 80% of cells and none < 1.
  - **Yates' continuity correction** for **2 × 2 tables** (makes the test more conservative); when **expected counts < 5**, use **Fisher's exact test**.

| Worked example (PONV) | Vomited | Not vomited | Total |
|---|---|---|---|
| **Drug A** | 5 (E 15) | 45 (E 35) | 50 |
| **Drug B** | 25 (E 15) | 25 (E 35) | 50 |
| **Total** | 30 | 70 | 100 |

- χ² = (5 − 15)²/15 + (25 − 15)²/15 + (45 − 35)²/35 + (25 − 35)²/35 = 6.67 + 6.67 + 2.86 + 2.86 ≈ **19.0**; 1 df → **P < 0.001** (critical value 3.84 at P = 0.05).
- **Fisher's exact test**: calculates the **exact probability** of the observed table (and more extreme ones) given fixed margins (hypergeometric distribution); used for **small samples/2 × 2 tables**; computationally heavy (software).
- **McNemar's test**: **paired** categorical data (same patients before/after).

## 5. Tests for parametric data
- **Student's t-test** (W.S. Gosset, "Student", Guinness brewery):
  - Compares **two means**; **t = difference between means / standard error of the difference**.
  - **Unpaired (independent)**: two different groups; assumes normality and **equal variances** (otherwise **Welch's t-test**).
  - **Paired**: same subjects measured twice (before/after, crossover); analyses **mean of the differences** (more powerful: removes between-subject variation).
  - **Degrees of freedom**: n₁ + n₂ − 2 (unpaired), n − 1 (paired); P from **t-distribution** (approaches normal as n increases).
- **ANOVA (analysis of variance, Fisher)**: compares **≥ 3 group means** in one test by comparing **between-group variance** with **within-group variance**: **F ratio = between-group mean square / within-group mean square**.
  - Significant F → at least one mean differs → **post-hoc tests** (Tukey, Bonferroni, Scheffé, Dunnett) to identify which.
  - **Repeated-measures ANOVA** for paired/serial measurements; **two-way ANOVA** for two factors.
  - **Why not multiple t-tests?** Inflates type I error (with 3 groups, 3 comparisons ≈ 14% chance of a false positive).

## 6. Tests for non-parametric data
| Test | Use | Parametric equivalent |
|---|---|---|
| **Mann–Whitney U** (Wilcoxon rank-sum) | 2 **unpaired** groups (ranks all values, compares rank sums) | Unpaired t-test |
| **Wilcoxon signed-rank** | 2 **paired** groups (ranks differences) | Paired t-test |
| **Kruskal–Wallis** | > 2 **unpaired** groups | One-way ANOVA |
| **Friedman** | > 2 **paired/repeated** groups | Repeated-measures ANOVA |
| **Spearman's rank correlation (ρ)** | Association between ordinal/skewed variables | Pearson's r |
| **Sign test** | Paired, direction only | |

## 7. Correlation and regression (relationships)
- **Correlation**: strength and direction of a **linear association** between two variables: **Pearson's r** (parametric, −1 to +1), **Spearman's ρ** (ranks); **r²** = proportion of variance explained; **correlation ≠ causation**.
- **Regression**: predicts one variable from another: **linear** (y = a + bx), **multiple linear**, **logistic** (binary outcome → **odds ratios**), **Cox proportional hazards** (time-to-event → **hazard ratios**); **Kaplan–Meier** curves with **log-rank test** for survival.
- **Bland–Altman plot**: **agreement** between two measurement methods (difference vs mean; **bias** and **limits of agreement** = bias ± 1.96 SD); correlation is inappropriate for agreement (e.g. comparing cardiac output monitors).

## 8. Flowchart for choosing a test (draw it)
1. **What is the question?** Difference between groups, association, agreement, or survival?
2. **Data type**: categorical → χ²/Fisher/McNemar; numerical/ordinal → step 3.
3. **Distribution**: normal → parametric branch; skewed/ordinal → non-parametric branch.
4. **Number of groups**: 2 → t-test / Mann–Whitney / Wilcoxon; > 2 → ANOVA / Kruskal–Wallis / Friedman.
5. **Paired vs unpaired**: choose the matching version.

## 9. Viva practice
- **Q:** What is a P value? **A:** The probability of obtaining results at least as extreme as those observed if the null hypothesis were true.
- **Q:** What is the null hypothesis? **A:** The assumption that there is no difference between groups (they come from the same population).
- **Q:** Define type I and type II errors. **A:** Type I: rejecting a true null hypothesis (false positive, α). Type II: failing to reject a false null hypothesis (false negative, β).
- **Q:** What is power and what determines it? **A:** 1 − β: the probability of detecting a real difference; increased by larger sample, larger effect, less variability and higher α.
- **Q:** What information do you need for a sample size calculation? **A:** α, power, minimum clinically important difference, outcome variability (or baseline event rate), expected drop-out.
- **Q:** How do you choose a test? **A:** Data type, distribution, number of groups, paired vs unpaired.
- **Q:** Explain the χ² test. **A:** Compares observed vs expected frequencies in a contingency table: χ² = Σ(O − E)²/E; df = (r − 1)(c − 1); use Fisher's exact test if expected counts < 5.
- **Q:** Explain the t-test. **A:** Compares two means using t = difference in means/standard error of the difference; paired or unpaired versions; assumes normal data.
- **Q:** Why use ANOVA rather than multiple t-tests? **A:** Multiple t-tests inflate the type I error; ANOVA tests all groups at once, followed by post-hoc tests.
- **Q:** Which tests for non-parametric data? **A:** Mann–Whitney U (2 unpaired), Wilcoxon signed-rank (2 paired), Kruskal–Wallis (> 2 unpaired), Friedman (> 2 paired).
- **Q:** How would you compare a new cardiac output monitor with thermodilution? **A:** Bland–Altman analysis of bias and limits of agreement, not correlation.

## 10. Traps
- **P value is conditional on H₀** and is not the probability that results are due to chance.
- **Power should be ≥ 0.8** (β ≤ 0.2).
- **Pain scores are ordinal**, so use non-parametric tests (often summarised as medians).
- **Fisher's exact test** is for **small expected frequencies**; **Yates' correction** applies to 2 × 2 χ².
- **Correlation does not measure agreement**.
- **"Not significant" ≠ "no difference"** in an underpowered study.
- A **paired t-test** is more powerful than unpaired for the same data because between-subject variability is removed.

## 11. Rapid recall
- **α 0.05, β 0.2, power 0.8**.
- **Type I** false positive; **type II** false negative.
- **Sample size**: α, power, δ, SD, drop-out.
- **Parametric**: t-test (paired/unpaired), ANOVA (one-way/repeated).
- **Non-parametric**: Mann–Whitney, Wilcoxon, Kruskal–Wallis, Friedman.
- **Categorical**: χ², Fisher's, McNemar.
- **χ² = Σ(O − E)²/E; df = (r − 1)(c − 1)**.
- **Agreement**: Bland–Altman.

## MCQs

### 1. Regarding hypothesis testing:
- T :: A type I error is rejecting a true null hypothesis :: A false positive, with probability α.
- F :: The power of a study is the probability of a type II error :: Power = 1 − β, the probability of avoiding a type II error.
- T :: Increasing sample size increases power :: Smaller standard error makes real differences easier to detect.
- F :: A P value of 0.03 means there is a 3% chance the null hypothesis is true :: It is the probability of the data (or more extreme) if H₀ were true.
- T :: A 95% confidence interval for a difference that excludes zero indicates P < 0.05 :: The two are mathematically linked.

### 2. The appropriate test is:
- T :: Mann–Whitney U for comparing pain scores between two independent groups :: Pain scores are ordinal and non-parametric.
- F :: Paired t-test for comparing PONV incidence (yes/no) between two drugs in different patients :: Categorical unpaired data need χ² or Fisher's exact test.
- T :: One-way ANOVA for comparing normally distributed blood loss in three groups :: Parametric, > 2 unpaired groups.
- T :: Wilcoxon signed-rank for paired ordinal data :: Non-parametric equivalent of the paired t-test.
- F :: Pearson's correlation coefficient to assess agreement between two monitors :: Agreement requires Bland–Altman analysis.

### 3. Sample size requirements increase with:
- T :: A smaller minimum clinically important difference :: n ∝ 1/δ².
- T :: Greater variability of the outcome :: n ∝ SD².
- F :: A larger α (for example 0.1 instead of 0.05) :: A larger α reduces the required sample size.
- T :: Higher desired power :: 90% power needs more patients than 80%.
- F :: A higher expected baseline event rate (for a binary outcome near 50%) :: Common events require fewer patients than rare events.

### SBA: Which test is most appropriate to compare the proportion of patients with a sore throat (yes/no) after LMA versus ETT, with 8 patients in each group?
- A :: Unpaired t-test
- B :: Chi-squared test without correction
- C :: Fisher's exact test
- D :: Mann–Whitney U test
- E :: Paired t-test
- Answer :: C :: Small expected frequencies in a 2 × 2 table call for Fisher's exact test.

### SBA: A study finds no significant difference between two antiemetics (P = 0.4) but enrolled only 30 patients when the power calculation required 300. What is the correct conclusion?
- A :: The drugs are equivalent
- B :: The null hypothesis is proven true
- C :: A type I error has occurred
- D :: The study may have made a type II error and cannot exclude a clinically important difference
- E :: The drugs differ but not significantly
- Answer :: D :: An underpowered negative study cannot conclude no difference.

## Flashcards

- P value? :: Probability of result at least as extreme if H₀ true.
- Null hypothesis? :: No difference between groups.
- Type I error? :: False positive; rejecting true H₀ (α).
- Type II error? :: False negative; accepting false H₀ (β).
- Conventional α and β? :: 0.05 and 0.2.
- Power? :: 1 − β (≥ 0.8).
- Sample size depends on? :: α, power, δ, SD, drop-out.
- Four questions to choose a test? :: Data type, distribution, groups, paired.
- Nominal data example? :: Sex, PONV yes/no.
- Ordinal data example? :: ASA, pain score.
- Interval vs ratio? :: Ratio has true zero.
- Two unpaired parametric groups? :: Unpaired t-test.
- Two paired parametric groups? :: Paired t-test.
- > 2 parametric groups? :: ANOVA.
- Two unpaired non-parametric? :: Mann–Whitney U.
- Two paired non-parametric? :: Wilcoxon signed-rank.
- > 2 unpaired non-parametric? :: Kruskal–Wallis.
- > 2 paired non-parametric? :: Friedman.
- Categorical unpaired? :: χ² or Fisher's exact.
- Categorical paired? :: McNemar's.
- χ² formula? :: Σ(O − E)²/E.
- χ² df? :: (rows − 1)(columns − 1).
- t statistic? :: Difference in means / SE of difference.
- Why not multiple t-tests? :: Inflates type I error.
- Agreement between methods? :: Bland–Altman plot.
