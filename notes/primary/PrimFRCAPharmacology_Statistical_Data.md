# Statistical Data (Descriptive Statistics)

## Gist

**Descriptive statistics** summarise data. **Inferential statistics** (see Statistical Analysis) test hypotheses about populations. **Classify data first**:

- **Qualitative/categorical**: **nominal** (no order: blood group, type of surgery) or **ordinal** (ordered, unequal steps: **ASA, pain scores, GCS**).
- **Quantitative/numerical**: **discrete** (counts) or **continuous**, which is either **interval** (no true zero: **°C**) or **ratio** (true zero: **HR, BP, weight, kelvin**).

**Display** categorical data with **frequency tables, bar charts and pie charts**, and numerical data with **histograms, box-and-whisker plots, dot plots and scatter plots**.

**Summarise**:

- **normally distributed (parametric)** data with **mean ± standard deviation (SD)**;
- **skewed or ordinal** data with **median and interquartile range (IQR)**;
- **nominal** data with the **mode** and **proportions**.

**Normal (Gaussian) distribution**: symmetrical and bell-shaped, with **mean = median = mode**. **68.3% of values lie within ±1 SD**, **95% within ±1.96 SD** (95.4% within ±2 SD) and **99.7% within ±3 SD**.

**Skew**: in **positive (right) skew** the tail points right, so **mean > median > mode**. In **negative (left) skew**, mean < median < mode.

- **Variance**: s² = Σ(x − x̄)² / (n − 1).
- **SD** = √variance, which describes **scatter of individual values**.
- **Standard error of the mean (SEM) = SD / √n**, which describes **precision of the sample mean** as an estimate of the population mean.
- **95% confidence interval = mean ± 1.96 × SEM**.

## 1. Types of data
| Class | Type | Definition | Anaesthetic examples | Central tendency / spread |
|---|---|---|---|---|
| **Qualitative (categorical)** | **Nominal** | Named categories, mutually exclusive, **no order** | Hair colour, blood group, sex, type of operation, PONV (yes/no: **binary/dichotomous**) | **Mode**, proportions |
| | **Ordinal** | Categories with **intrinsic order** but **unequal/undefined intervals** | **ASA grade**, **pain score (VAS/NRS)**, Mallampati, **GCS**, Likert, cancer stage | **Median**, **IQR**, range |
| **Quantitative (numerical)** | **Discrete** | Only certain values (integers), counts | Number of children, intubation attempts, cigarettes per day | Mean or median |
| | **Continuous** | Any value within a range (limited only by measurement precision) | Height, BP, HR, age, Hb | Mean (SD) if normal |
| | **Interval** (continuous subtype) | Equal intervals, **zero is arbitrary** (ratios meaningless) | **Temperature in °C/°F**, calendar year, pH (log scale) | |
| | **Ratio** (continuous subtype) | Equal intervals **and a true zero** (ratios meaningful) | **HR, BP, height, weight, temperature in kelvin**, drug dose | |

- **Note**: the podcast lists pain scores as qualitative; they are **ordinal** (numbers used as ranked labels), so analyse with **non-parametric** methods.

## 2. Presenting data
| Data type | Display |
|---|---|
| **Nominal / ordinal** | **Frequency table** (counts and %), **bar chart** (gaps between bars), **pie chart** (proportions of a whole) |
| **Continuous** | **Histogram** (no gaps; area ∝ frequency), **frequency polygon**, **box-and-whisker plot** (median, IQR box, whiskers to range or 1.5 × IQR, outliers), **dot plot**, stem-and-leaf |
| **Relationship between two continuous variables** | **Scatter plot** (± regression line) |
| **Change over time** | Line graph, **Kaplan–Meier** survival curves |
| **Agreement** | **Bland–Altman plot** |
| **Meta-analysis** | **Forest plot** (each study's effect and CI; diamond = pooled estimate), **funnel plot** (publication bias) |

## 3. Measures of central tendency
| Measure | Definition | Use | Affected by outliers? |
|---|---|---|---|
| **Mean** (x̄) | Sum of values / n | **Normally distributed** data | **Yes** (pulled toward tail) |
| **Median** | **Middle value** of ordered data (50th centile) | **Skewed** or **ordinal** data | No (robust) |
| **Mode** | **Most frequent** value (peak of distribution) | **Nominal** data, bimodal distributions | No |

## 4. Distributions
- **Normal (Gaussian) distribution**: symmetrical, bell-shaped, defined entirely by **mean (μ)** and **SD (σ)**; **mean = median = mode**; arises from many small independent influences (height, measurement error, many lab values).

| Range | % of values |
|---|---|
| **μ ± 1 SD** | **68.3%** |
| **μ ± 1.96 SD** | **95%** |
| **μ ± 2 SD** | 95.4% (the podcast rounds to "96%") |
| **μ ± 2.58 SD** | **99%** |
| **μ ± 3 SD** | **99.7%** |

- **Reference ("normal") ranges** of lab tests are typically mean ± 1.96 SD of a healthy population → **5% of healthy people fall outside** by definition.
- **Standard normal distribution**: mean 0, SD 1; **z-score = (x − μ) / σ**.
- **Skewed distributions**:

| | **Positive (right) skew** | **Negative (left) skew** |
|---|---|---|
| Tail | **Long tail to the right** (high values) | Long tail to the left |
| Order | **Mode < median < mean** | **Mean < median < mode** |
| Examples | **Length of hospital stay**, income, plasma drug levels, **triglycerides**, time to extubation | **Age at death** in developed countries, gestational age at birth, exam scores near ceiling |

- **Bimodal**: two peaks (e.g. age of Hodgkin's lymphoma, **acetylator status**, plasma cholinesterase genotypes).
- **Other distributions**: **binomial** (number of successes in n trials), **Poisson** (rare event counts per time), **t-distribution** (small samples; wider tails), **χ²**, log-normal.
- **Checking normality**: histogram, **Q–Q plot**, mean ≈ median, **mean > 2 SD from zero** for positive-only variables, formal tests (**Shapiro–Wilk**, Kolmogorov–Smirnov).

## 5. Measures of spread (dispersion)
| Measure | Definition | Use |
|---|---|---|
| **Range** | Maximum − minimum | Simple; very sensitive to outliers |
| **Interquartile range (IQR)** | **25th to 75th centile** (middle 50% of data) | **Skewed/ordinal** data (with median) |
| **Variance (s²)** | **Σ(x − x̄)² / (n − 1)** | Basis for SD and ANOVA; units squared |
| **Standard deviation (SD, s)** | **√variance** | **Scatter of individual observations** about the mean (same units as data) |
| **Coefficient of variation** | SD / mean × 100% | Compares variability between measures/assays |

- **Calculating variance (show understanding)**:
  1. Calculate the **mean**.
  2. Subtract the mean from each value (**deviation**).
  3. **Square** each deviation (removes negative signs; otherwise they sum to zero).
  4. **Sum** the squares (**sum of squares**).
  5. Divide by **degrees of freedom (n − 1)** for a sample (n for a whole population). Using n − 1 (**Bessel's correction**) corrects the bias from estimating the mean from the same data.
- **Worked example**: values 3, 5, 7: mean 5; deviations −2, 0, +2; squares 4, 0, 4; sum 8; variance 8/2 = 4; **SD = 2**.

## 6. Standard error and confidence intervals
- **Standard error of the mean (SEM) = SD / √n** (the podcast uses √(n − 1): the correct denominator is **√n**).
  - Describes the **precision of the sample mean** as an estimate of the **population mean**; it is the **SD of the sampling distribution of means** (the means of many samples of size n).
  - **↓ SEM** with **larger n** and **smaller SD**.
  - **Central limit theorem**: sample means are approximately **normally distributed** for large n even if the underlying data are not.
- **SD vs SEM**:

| | **SD** | **SEM** |
|---|---|---|
| Describes | Variability of **individual observations** | Precision of the **sample mean** |
| Changes with n? | No (estimates population SD) | **Falls as n rises** (∝ 1/√n) |
| Use | Describing a sample (mean ± SD) | Inference: **confidence intervals**, tests |
| Pitfall | | Quoting mean ± SEM makes data look less variable (misleading) |

- **95% confidence interval (CI) for the mean = x̄ ± 1.96 × SEM** (± t × SEM for small samples).
  - **Interpretation**: if the study were repeated many times, **95% of such intervals would contain the true population mean** (informally, we are 95% confident the true mean lies within it).
  - **Confidence limits** are the upper and lower values; they are in the **same units** as the data, so easy to interpret clinically.
  - **Narrower CI** with larger n, smaller SD, lower confidence level (90%).
- **Non-parametric data**: SD and SEM are inappropriate (skewed data are not described by mean and SD); use **median and IQR**; CIs for medians can be calculated by rank-based methods or bootstrapping.

## 7. Clinical measures of effect (high-yield additions)
- **2 × 2 table** (exposure/treatment vs outcome):

| | Outcome + | Outcome − |
|---|---|---|
| **Treatment (or exposed)** | a | b |
| **Control (or unexposed)** | c | d |

| Measure | Formula | Notes |
|---|---|---|
| **Event rate (risk)** | EER = a/(a+b); CER = c/(c+d) | |
| **Relative risk (RR)** | EER / CER | Cohort studies and RCTs; RR 1 = no effect |
| **Relative risk reduction (RRR)** | (CER − EER) / CER | Sounds impressive (marketing) |
| **Absolute risk reduction (ARR)** | **CER − EER** | Clinically meaningful |
| **Number needed to treat (NNT)** | **1 / ARR** | e.g. ARR 5% → NNT 20; **NNH** for harms |
| **Odds** | a/b (events/non-events) | |
| **Odds ratio (OR)** | **(a/b)/(c/d) = ad/bc** | **Case–control** studies, logistic regression; ≈ RR when outcome is rare |

- **Diagnostic test accuracy** (test result vs true disease):

| | Disease + | Disease − |
|---|---|---|
| **Test +** | TP | FP |
| **Test −** | FN | TN |

| Measure | Formula | Meaning |
|---|---|---|
| **Sensitivity** | **TP / (TP + FN)** | Proportion of diseased correctly identified ("**SnNout**": a negative highly sensitive test rules out) |
| **Specificity** | **TN / (TN + FP)** | Proportion of healthy correctly identified ("**SpPin**": a positive highly specific test rules in) |
| **Positive predictive value (PPV)** | **TP / (TP + FP)** | Probability of disease if test positive (**depends on prevalence**) |
| **Negative predictive value (NPV)** | **TN / (TN + FN)** | Probability of no disease if negative (depends on prevalence) |
| **Likelihood ratio (+)** | Sensitivity / (1 − specificity) | Independent of prevalence; > 10 strong rule-in |
| **Accuracy** | (TP + TN) / total | |
| **ROC curve** | Sensitivity vs (1 − specificity) at different cut-offs | Area under curve (AUC) 0.5 = useless, 1.0 = perfect |

- **Anaesthetic example**: bedside airway tests (Mallampati) have **low sensitivity and modest PPV** because difficult intubation is uncommon (low prevalence).

## 8. Study design and evidence (brief)
| Design | Features | Measure |
|---|---|---|
| **Randomised controlled trial** | Randomisation (↓ selection bias, balances confounders), concealment, blinding, **intention-to-treat** analysis | RR, ARR, NNT |
| **Cohort** (prospective/retrospective) | Exposed vs unexposed followed for outcomes; incidence | RR |
| **Case–control** | Cases with outcome vs controls; look back at exposure; good for **rare diseases** | OR |
| **Cross-sectional** | Snapshot; prevalence | |
| **Case series/reports** | Hypothesis generating | |
| **Systematic review/meta-analysis** | Pooled evidence; heterogeneity (I²); forest and funnel plots | Pooled OR/RR |

- **Bias**: selection, performance, detection (blinding), attrition, reporting/publication; **confounding** (a third variable associated with both exposure and outcome).
- **Hierarchy (Oxford CEBM/GRADE)**: systematic reviews of RCTs > RCTs > cohort > case–control > case series > expert opinion; **GRADE** rates certainty of evidence.

## 9. Viva practice
- **Q:** What types of data are there? **A:** Qualitative (nominal, ordinal) and quantitative (discrete, continuous: interval and ratio).
- **Q:** Give an example of interval vs ratio data. **A:** Temperature in °C (no true zero) vs heart rate or temperature in kelvin (true zero).
- **Q:** How would you display qualitative data? **A:** Frequency table, bar chart or pie chart with percentages.
- **Q:** How do you describe quantitative data? **A:** Normal: mean and SD; skewed: median and IQR.
- **Q:** Describe a normal distribution. **A:** Symmetrical bell curve; mean = median = mode; 68% within 1 SD, 95% within 1.96 SD, 99.7% within 3 SD.
- **Q:** Describe skewed data. **A:** Positive skew: tail to right, mean > median > mode (length of stay); negative skew: tail to left, mean < median < mode.
- **Q:** How do you calculate variance? **A:** Sum of squared deviations from the mean divided by n − 1.
- **Q:** What is the standard error of the mean? **A:** SD/√n; the precision with which the sample mean estimates the population mean; falls with larger samples.
- **Q:** What is a 95% confidence interval? **A:** Mean ± 1.96 SEM; the range that would contain the true population mean in 95% of repeated samples.
- **Q:** Can you use SEM for non-parametric data? **A:** No; describe with median and interquartile range.
- **Q:** Define sensitivity, specificity, PPV and NPV. **A:** TP/(TP+FN), TN/(TN+FP), TP/(TP+FP), TN/(TN+FN); predictive values depend on prevalence.
- **Q:** What is NNT? **A:** 1/ARR: the number of patients treated for one to benefit.

## 10. Traps
- **SEM = SD/√n**, not √(n − 1).
- **95% of values lie within 1.96 SD**, not "96% within 2 SD".
- **Pain scores and ASA grades are ordinal** (not interval) data.
- **Mean ± SEM** is not a description of data spread.
- **In positive skew, the mean is pulled towards the tail** (mean > median).
- **PPV falls as prevalence falls**, even with the same sensitivity and specificity.
- **Relative risk reduction overstates benefit** when baseline risk is low; quote ARR and NNT.

## 11. Rapid recall
- **Data**: nominal, ordinal, discrete, continuous (interval, ratio).
- **Normal**: mean ± SD; **skewed**: median (IQR); **nominal**: mode/%.
- **1 SD 68%; 1.96 SD 95%; 3 SD 99.7%**.
- **Variance = Σ(x − x̄)²/(n − 1); SD = √variance; SEM = SD/√n; 95% CI = x̄ ± 1.96 SEM**.
- **Positive skew**: mode < median < mean.
- **NNT = 1/ARR; OR = ad/bc**.
- **Sens = TP/(TP+FN); Spec = TN/(TN+FP)**.

## MCQs

### 1. Regarding types of data:
- T :: ASA grade is ordinal data :: Ordered categories with unequal intervals.
- F :: Temperature in degrees Celsius is ratio data :: It is interval data because 0 °C is not a true zero.
- T :: Blood group is nominal data :: Categories without order.
- T :: The number of intubation attempts is discrete data :: Counts can only take whole numbers.
- F :: Visual analogue pain scores should be summarised with a mean and standard deviation :: They are ordinal and usually summarised with median and IQR.

### 2. In a normal distribution:
- T :: The mean, median and mode are equal :: The distribution is symmetrical.
- T :: About 95% of values lie within 1.96 standard deviations of the mean :: By definition of the standard normal curve.
- F :: About 99% of values lie within 2 standard deviations of the mean :: About 95.4% lie within 2 SD; 99.7% within 3 SD.
- T :: About 68% of values lie within 1 standard deviation of the mean :: 68.3%.
- F :: The distribution is described adequately by the median and range :: It is fully described by mean and SD.

### 3. The standard error of the mean:
- T :: Equals the standard deviation divided by the square root of the sample size :: SEM = SD/√n.
- T :: Decreases as sample size increases :: Larger samples estimate the population mean more precisely.
- F :: Describes the variability of individual observations :: That is the SD; SEM describes precision of the mean.
- T :: Is used to calculate a 95% confidence interval for the mean :: Mean ± 1.96 SEM.
- F :: Is appropriate for describing skewed data :: Skewed data are described by median and IQR.

### SBA: Postoperative length of stay has a long tail of patients staying many weeks. Which summary is most appropriate?
- A :: Mean and standard deviation
- B :: Mean and standard error
- C :: Median and interquartile range
- D :: Mode and range
- E :: Mean and 95% confidence interval
- Answer :: C :: Positively skewed data are best summarised by the median and IQR.

### SBA: A new drug reduces PONV from 30% to 20%. What is the number needed to treat?
- A :: 3
- B :: 5
- C :: 10
- D :: 20
- E :: 33
- Answer :: C :: ARR = 0.30 − 0.20 = 0.10; NNT = 1/0.10 = 10.

## Flashcards

- Two main data types? :: Qualitative and quantitative.
- Nominal data? :: Unordered categories (blood group).
- Ordinal data? :: Ordered categories (ASA, pain score).
- Discrete data? :: Counts (whole numbers).
- Interval data? :: Equal intervals, no true zero (°C).
- Ratio data? :: Equal intervals with true zero (HR, kelvin).
- Display qualitative data? :: Frequency table, bar or pie chart.
- Summarise normal data? :: Mean and SD.
- Summarise skewed data? :: Median and IQR.
- % within 1 SD? :: 68%.
- % within 1.96 SD? :: 95%.
- % within 3 SD? :: 99.7%.
- Positive skew order? :: Mode < median < mean.
- Variance formula? :: Σ(x − x̄)²/(n − 1).
- SD? :: √variance.
- SEM? :: SD/√n.
- 95% CI? :: Mean ± 1.96 SEM.
- IQR? :: 25th to 75th centile.
- NNT? :: 1/ARR.
- Odds ratio? :: ad/bc.
- Sensitivity? :: TP/(TP + FN).
- Specificity? :: TN/(TN + FP).
- PPV depends on? :: Prevalence.
