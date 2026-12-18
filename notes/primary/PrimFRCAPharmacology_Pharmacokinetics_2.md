# Pharmacokinetics 2: Models, Clearance, Half-life and Infusions

## Gist

Pharmacokinetic **compartment models** are **mathematical abstractions**: hypothetical volumes with first-order transfer rate constants that **describe how plasma concentration changes with time**. They do not correspond to anatomical spaces.

- **One-compartment model**: instant mixing then **mono-exponential decay**, **C = C₀e^(−kt)**.
- **Two-compartment model** (central + peripheral): **bi-exponential** curve with a fast **distribution (α)** phase and a slow **elimination (β)** phase.
- **Three-compartment model** (central, fast and slow peripheral): **tri-exponential** curve. It describes **propofol, fentanyl** and most IV anaesthetics, and is built into **TCI pumps**.

**Core equations** (memorise):

| Parameter | Equation |
|---|---|
| **Volume of distribution** | **Vd = Dose / C₀** (one compartment, C₀ by back-extrapolation of the log–linear plot) |
| **Clearance** | **Cl = Dose / AUC**; units mL/min (or mL/kg/min) |
| **Rate of elimination** | **= Cl × Cp** |
| **Elimination rate constant** | **k = Cl / Vd** |
| **Time constant** | **τ = 1/k = Vd / Cl** |
| **Half-life** | **t½ = 0.693 × τ = 0.693 × Vd / Cl** (= ln 2 / k) |
| **Loading dose** | **= Cp (target) × Vd** |
| **Maintenance rate** | **= Cp (target) × Cl** |
| **Steady state without loading** | **~4–5 half-lives** (94–97%) |

**First-order kinetics**: a **constant proportion** is eliminated per unit time (rate ∝ concentration); this applies to most drugs. **Zero-order kinetics**: a **constant amount** is eliminated per unit time because enzymes are **saturated**. Examples are **ethanol**, and **phenytoin, salicylate, theophylline and thiopentone at high doses**. Together these are **Michaelis–Menten kinetics**.

**Context-sensitive half-time (CSHT)**: the time for plasma concentration to fall by **50%** after stopping an infusion that maintained a **constant concentration**, as a function of **infusion duration** (the "context"). It reflects **redistribution from peripheral compartments**:

- **remifentanil**: ~3–4 min regardless of duration;
- **propofol**: < 20 min even after 8 h;
- **fentanyl**: rises steeply, > 4 h after 8 h;
- **thiopentone**: very long, so it is unsuitable for infusion;
- **alfentanil**: plateaus at ~50–60 min.

## 1. Exponential processes
- **Exponential function**: a process whose **rate of change is proportional to its current value**: dy/dt = ±ky.
- **Growth**: y = e^(kt) (early bacterial growth, compound interest, uncontrolled chain reactions; ends when resources limit it).
- **Decay (wash-out)**: **y = y₀ e^(−kt)**; gradient ∝ height; never reaches zero; **drug elimination (first order)**, **capacitor discharge**, **lung wash-out of N₂**, **radioactive decay**.
- **Wash-in**: y = y₀(1 − e^(−kt)) (infusion approaching steady state, pre-oxygenation, capacitor charging).
- **Log transformation**: ln C vs t gives a **straight line** with slope −k (semi-log plot).

| Number of time constants (τ) | % remaining (decay) | % completed (wash-in) |
|---|---|---|
| 1 τ | **37%** | 63% |
| 2 τ | 13.5% | 86.5% |
| 3 τ | **5%** | **95%** |
| 4 τ | 1.8% | 98.2% |
| 5 τ | 0.7% | 99.3% |

| Number of half-lives | % remaining | % eliminated |
|---|---|---|
| 1 | 50% | 50% |
| 2 | 25% | 75% |
| 3 | 12.5% | 87.5% |
| 4 | 6.25% | **93.75%** |
| 5 | 3.125% | **96.9%** |

- **Time constant (τ)**: the time it would take for the process to finish **if the initial rate continued**; in reality, after one τ the value has fallen to **37%** (1/e).
- **Relationship**: **t½ = ln 2 × τ = 0.693 τ**; so **1 τ ≈ 1.44 half-lives**.

## 2. Volume of distribution (Vd)
- **Definition**: the **apparent (theoretical) volume** into which a drug would have to distribute to produce the observed plasma concentration: **Vd = amount in body / plasma concentration**.
- **One compartment**: give an IV bolus, plot **ln Cp vs t**, extrapolate the line back to **C₀**: **Vd = dose / C₀**.
- **Multi-compartment**: **V₁** (central, initial), **Vss** (volume at steady state = V₁ + V₂ + V₃: used for loading), **Vβ / Varea** (= Cl / β; terminal phase).
- **Determinants**: **lipid solubility**, **ionisation**, **plasma protein binding** (↓ Vd), **tissue binding** (↑ Vd), molecular size, regional blood flow, patient factors (age, body composition, oedema, pregnancy, critical illness).
- Vd can **far exceed total body water** (e.g. **amiodarone ~60 L/kg**, **fentanyl 4 L/kg**, **propofol 4–6 L/kg**) because drug is **concentrated in tissues**, leaving little in plasma.

## 3. Clearance
- **Definition**: the **volume of plasma completely cleared of drug per unit time** (mL/min); a measure of the **efficiency of elimination**.
- **Calculation**: **Cl = Dose (IV) / AUC₀→∞**; or **Cl = k × Vd**.
- **Total clearance = sum of organ clearances**: Cl_total = Cl_hepatic + Cl_renal + Cl_other (lungs, plasma, tissues).
- **Organ clearance = Q × E** (blood flow × extraction ratio).
- **Rate of elimination = Cl × Cp** (first order: rate falls as Cp falls, but **Cl is constant**).
- **Clearance > hepatic blood flow** implies **extrahepatic** metabolism (**propofol ~30 mL/kg/min**: lungs, kidney; **remifentanil ~40 mL/kg/min**: tissue esterases).
- **Half-life is a dependent variable**: **t½ = 0.693 Vd / Cl**: **↑ Vd or ↓ Cl → longer t½**.

## 4. Dosing equations
- **Loading dose = Cp_target × Vd** (Vss for multi-compartment drugs; dividing by **F** for oral dosing).
- **Maintenance rate = Cp_target × Cl** (÷ F for oral).
- **Without a loading dose**, a constant infusion reaches **~94% of steady state after 4 half-lives** and **~97% after 5**; the time depends only on **t½** (not on infusion rate).
- **Intermittent dosing**: suitable when the **therapeutic index is wide**; dose interval ≈ t½ allows concentrations to stay between the minimum effective and maximum safe levels; **accumulation factor** = 1 / (1 − e^(−kτ)) where τ = dosing interval.
- **Narrow therapeutic index** or **short t½** → **continuous infusion** (and TDM): e.g. **heparin, aminophylline**, catecholamines, remifentanil.

## 5. Compartment models
| Model | Curve (ln Cp vs t) | Equation | Phases |
|---|---|---|---|
| **One compartment** | Straight line | **C = C₀ e^(−kt)** | Elimination only |
| **Two compartment** | Bi-exponential: fast then slow | **C = A e^(−αt) + B e^(−βt)** | **α (distribution)**, **β (elimination)** |
| **Three compartment** | Tri-exponential | **C = A e^(−αt) + B e^(−βt) + G e^(−γt)** (some texts use π, α, β) | **Rapid distribution** (to vessel-rich/muscle), **slow distribution** (fat), **terminal elimination** |

- **Two-compartment model**: drug is given into and **eliminated only from the central compartment (V₁)**; it moves to and from the **peripheral compartment (V₂)** with rate constants **k₁₂** and **k₂₁**; elimination constant **k₁₀**.
  - Early steep fall: **distribution** (and elimination).
  - Later shallow fall: **elimination**, with drug returning from V₂.
  - **Method of residuals** ("curve stripping") separates the exponentials.
- **Three-compartment model**: **V₁** (central: plasma + very well-perfused), **V₂** (**fast peripheral**: muscle, vessel-rich), **V₃** (**slow peripheral**: fat); rate constants k₁₂, k₂₁, k₁₃, k₃₁, k₁₀; **effect-site compartment** (tiny volume) linked by **ke0**.

| Propofol (Marsh, 70 kg) | Value |
|---|---|
| V₁ | ~16 L (0.228 L/kg) |
| k₁₀ | 0.119 min⁻¹ |
| k₁₂ / k₂₁ | 0.112 / 0.055 min⁻¹ |
| k₁₃ / k₃₁ | 0.042 / 0.0033 min⁻¹ |
| ke0 | 0.26 min⁻¹ (Marsh, modified 1.2 min⁻¹) |

## 6. Effect site and hysteresis
- **Effect site**: the hypothetical site of action (brain/biophase) with negligible volume linked to the central compartment by first-order rate constant **ke0**.
- **t½ke0 = 0.693 / ke0**: time for effect-site concentration to reach 50% of a step change in plasma concentration: **remifentanil ~1 min**, **alfentanil ~1 min**, **propofol ~1–3 min**, **fentanyl ~5 min**, **morphine ~15–20 min**.
- **Hysteresis**: plotting effect vs plasma concentration gives a **loop** because effect lags plasma levels.
- **Relationship during an infusion**:

| Phase | Relationship |
|---|---|
| **Induction** (rising) | **Cp > Ce** |
| **Steady state** | **Cp ≈ Ce** |
| **Emergence** (falling) | **Ce > Cp** |

## 7. Context-sensitive half-time (CSHT) and decrement times
- **Definition** (Hughes 1992): the time for the **plasma (central compartment) concentration to fall by 50%** after **stopping an infusion** designed to **maintain a constant plasma concentration**; the **context** is the **duration of the infusion**.
- **Why it rises**: during infusion, peripheral compartments fill; after stopping, drug **returns from peripheral stores** and slows the fall. The effect depends on the **ratio of distribution to elimination clearance** and the size of peripheral volumes, **not simply on elimination t½**.

| Drug | CSHT after 1 h | After 4 h | After 8 h |
|---|---|---|---|
| **Remifentanil** | **~3 min** | ~3–4 min | ~3–4 min (context-insensitive: rapid ester hydrolysis, small Vd) |
| **Sufentanil** | ~10 min | ~30 min | ~60 min |
| **Alfentanil** | ~45 min | ~55 min | **~60 min** (plateau: small Vd) |
| **Propofol** | ~10 min | ~20 min | **< 40 min** |
| **Fentanyl** | ~20 min | **~260 min** | ~300 min |
| **Thiopentone** | ~60 min | ~150 min | **> 300 min** |
| **Midazolam** | ~30 min | ~60 min | ~80 min |

- **Decrement time**: the time for a **specified % fall** (e.g. **80% decrement**) in plasma or **effect-site** concentration; more clinically useful (waking may need > 50% fall); TCI pumps display **predicted time to reach a set "wake-up" concentration**.
- **CSHT ≠ elimination t½**: fentanyl's elimination t½ (~4 h) is shorter than its 8-h CSHT; propofol's elimination t½ (hours) far exceeds its CSHT.

## 8. TIVA and target-controlled infusion (TCI)
- **TIVA**: anaesthesia maintained with **IV agents only** (usually propofol + remifentanil).

| Advantages | Disadvantages |
|---|---|
| **↓ PONV** (propofol antiemetic) | **No end-tidal monitoring** of concentration → ↑ **awareness** risk (**NAP5**: drug errors, disconnections, tissued cannula): use **processed EEG (BIS)** with NMBs (AAGBI/SIVA 2018 guidelines) |
| **No MH trigger**, safe in myopathies | Requires dedicated line, visible cannula, anti-siphon/anti-reflux valves |
| Smoother, faster emergence (remifentanil), clear-headed recovery | **Pharmacokinetic variability** (obese, elderly, children) |
| **Airway procedures** (bronchoscopy, jet ventilation, laryngeal surgery, shared airway) | **Propofol infusion syndrome** (prolonged high doses) |
| **Neuroanaesthesia**: ↓ CMRO₂ and ICP, preserved autoregulation, compatible with **evoked potential monitoring** (SSEP/MEP) | Remifentanil **hyperalgesia**, rebound pain (plan analgesia) |
| **No pollution** (environment; no volatile GWP), no theatre exposure | Cost, waste propofol (environmental via water) |
| Transfers, MRI, remote sites, **possibly ↓ cancer recurrence** (observational; CAN, VAPOR-C trials pending) | |

- **TCI**: a **microprocessor-controlled syringe driver** programmed with a **population PK model** that calculates the infusion rates needed to **achieve and maintain a chosen target concentration** in **plasma (Cpt)** or **effect site (Cet)** (**BET**: **B**olus to fill V₁, **E**limination replacement, **T**ransfer to peripheral compartments).

| Drug | Models | Covariates |
|---|---|---|
| **Propofol** | **Marsh** (weight only; plasma targeting usual), **Schnider** (age, weight, height, sex (LBM); effect-site targeting; poor in obesity: LBM formula fails > BMI 35–40), **Eleveld** (2018: universal model for children to elderly and obese), **Paedfusor**, **Kataria** (children) | Weight, age, height, sex |
| **Remifentanil** | **Minto** (age, LBM); **Eleveld** remifentanil | |
| **Others** | Sufentanil (Gepts), alfentanil (Maitre), dexmedetomidine (Hannivoort), ketamine (Domino) | |

- **Increasing target**: pump gives a **rapid bolus** (overshoot of Cp for effect-site targeting) then a higher maintenance rate.
- **Decreasing target**: pump **stops** until the model predicts the new concentration, then restarts at a lower rate.
- **Typical targets**: propofol **Ce 2–6 µg/mL** (with remifentanil 2–6 ng/mL); sedation 0.5–1.5 µg/mL.

## 9. First- and zero-order kinetics
| | **First order** | **Zero order** |
|---|---|---|
| Definition | **Constant proportion** eliminated per unit time | **Constant amount** eliminated per unit time |
| Rate | ∝ concentration | Independent of concentration (maximal) |
| Mechanism | Enzymes/transporters **not saturated** (substrate ≪ Km) | **Saturated** (substrate ≫ Km) |
| Plot Cp vs t | **Exponential decay** | **Straight line** |
| Plot ln Cp vs t | **Straight line** | Curve (concave down) |
| Half-life | **Constant** | **Increases with dose** (not constant) |
| Dose–level relationship | Proportional (linear kinetics) | Disproportionate ↑ with dose (risk of toxicity) |
| Examples | **Most drugs** | **Ethanol** (~10 g/h), **phenytoin** (within therapeutic range), **aspirin/salicylate** (high dose), **theophylline**, **thiopentone** (large/infusion doses), heparin (partly) |

- **Michaelis–Menten**: **rate = Vmax × C / (Km + C)**: first order when C ≪ Km, zero order when C ≫ Km; **mixed (saturable) kinetics** in between (phenytoin: small dose increases cause large level rises).

## 10. Viva practice
- **Q:** What is a compartment model? **A:** A mathematical model dividing the body into hypothetical compartments with first-order transfer rates to describe plasma concentration over time.
- **Q:** Describe a one-compartment model. **A:** Instant uniform distribution into one volume with first-order elimination: C = C₀e^(−kt); never truly occurs.
- **Q:** Define an exponential process. **A:** One whose rate of change is proportional to its current value.
- **Q:** Define and calculate Vd. **A:** The apparent volume relating amount in body to plasma concentration; Vd = dose/C₀ from back-extrapolation.
- **Q:** Define clearance. **A:** Volume of plasma completely cleared of drug per unit time; Cl = dose/AUC; rate of elimination = Cl × Cp.
- **Q:** Define half-life and time constant. **A:** t½: time for concentration to halve; τ: time to fall to 37% (time to completion if the initial rate continued); t½ = 0.693τ = 0.693 Vd/Cl.
- **Q:** How do you calculate loading and maintenance doses? **A:** Loading = Cp × Vd; maintenance = Cp × Cl.
- **Q:** How long to reach steady state without a loading dose? **A:** 4–5 half-lives.
- **Q:** Describe the two- and three-compartment models. **A:** Central compartment exchanges with one or two peripheral compartments; elimination only from central; bi- or tri-exponential decay curves (α, β, γ phases).
- **Q:** Define context-sensitive half-time. **A:** Time for plasma concentration to fall 50% after stopping an infusion that maintained a constant concentration, as a function of infusion duration.
- **Q:** Why is remifentanil context-insensitive? **A:** Rapid hydrolysis by non-specific tissue and plasma esterases (high clearance) and small Vd; little peripheral accumulation.
- **Q:** What is TCI? **A:** A computer-controlled pump using a PK model to achieve a target plasma or effect-site concentration, adjusting rates automatically.
- **Q:** Compare first- and zero-order kinetics. **A:** Constant proportion vs constant amount eliminated; exponential vs linear decline; constant vs dose-dependent t½; examples: most drugs vs ethanol, phenytoin, high-dose salicylate.

## 11. Traps
- **Clearance is constant in first-order kinetics**; the **amount** removed per minute falls as concentration falls.
- **Half-life depends on both Vd and clearance**: a drug can have a long t½ despite high clearance if Vd is huge.
- **CSHT is not the same as elimination half-life**, and is about plasma concentration falling **50%** (waking may need more).
- **Steady-state time depends on t½ only**, not on infusion rate.
- **At induction Cp > Ce**; at emergence **Ce > Cp**.
- **The Marsh model** uses weight only; **Schnider** fails in morbid obesity (LBM formula); **Eleveld** handles a wider population.
- **Thiopentone becomes zero order** at high doses (infusions for status/ICP), so recovery is very prolonged.
- After **4 half-lives, 93.75%** has been eliminated (the podcast rounds to 94%).

## 12. Rapid recall
- **Vd = Dose/C₀; Cl = Dose/AUC; t½ = 0.693 Vd/Cl; τ = Vd/Cl**.
- **1 τ → 37% left; 3 τ → 5% left**.
- **Loading = Cp × Vd; maintenance = Cp × Cl**.
- **Steady state ≈ 5 half-lives**.
- **CSHT** (8 h): remifentanil ~4 min, propofol < 40 min, alfentanil ~60 min, fentanyl ~5 h, thiopentone > 5 h.
- **TCI models**: propofol Marsh, Schnider, Eleveld; remifentanil Minto.
- **Zero order**: ethanol, phenytoin, salicylate, theophylline, thiopentone (high dose).

## MCQs

### 1. Regarding pharmacokinetic parameters:
- T :: Half-life equals 0.693 multiplied by the time constant :: t½ = ln2 × τ.
- T :: After one time constant, concentration falls to about 37% of its initial value :: e⁻¹ = 0.37.
- F :: A larger volume of distribution shortens elimination half-life :: t½ = 0.693 Vd/Cl, so larger Vd prolongs t½.
- T :: Loading dose equals target concentration multiplied by volume of distribution :: Divided by F for oral dosing.
- F :: Time to reach steady state depends on infusion rate :: It depends on half-life only (~4–5 half-lives).

### 2. Context-sensitive half-time:
- T :: Is the time for plasma concentration to fall by 50% after stopping a constant-concentration infusion :: The context is infusion duration.
- F :: Is identical to the elimination half-life :: It also reflects redistribution from peripheral compartments.
- T :: For remifentanil is about 3–4 min regardless of infusion duration :: Due to rapid esterase metabolism.
- T :: For fentanyl increases markedly with infusion duration :: Large peripheral compartment refills plasma.
- F :: For alfentanil keeps rising indefinitely with infusion duration :: It plateaus at about 60 min owing to its small Vd.

### 3. Zero-order kinetics:
- T :: Describe elimination of a constant amount of drug per unit time :: Enzymes are saturated.
- T :: Apply to ethanol at most blood concentrations :: Alcohol dehydrogenase saturates at low levels.
- F :: Produce a straight line on a plot of log concentration against time :: The linear plot is concentration vs time.
- T :: Can apply to phenytoin within its therapeutic range :: Small dose increases cause large rises in level.
- F :: Have a constant half-life :: Apparent half-life increases with concentration.

### SBA: A drug has Vd 70 L and clearance 700 mL/min. What is its elimination half-life?
- A :: 10 min
- B :: 69 min
- C :: 100 min
- D :: 144 min
- E :: 7 min
- Answer :: B :: τ = Vd/Cl = 70,000/700 = 100 min; t½ = 0.693 × 100 ≈ 69 min.

### SBA: During a TCI propofol anaesthetic, how do plasma and effect-site concentrations relate as the patient is waking?
- A :: Plasma greater than effect site
- B :: Effect site greater than plasma
- C :: Always equal
- D :: Effect site zero
- E :: Plasma equals twice effect site
- Answer :: B :: The effect site lags the falling plasma concentration, so Ce > Cp during emergence.

## Flashcards

- Compartment model? :: Mathematical hypothetical volumes describing Cp vs time.
- One-compartment equation? :: C = C₀e^(−kt).
- Two-compartment equation? :: C = Ae^(−αt) + Be^(−βt).
- Exponential definition? :: Rate of change ∝ current value.
- Vd equation? :: Dose / C₀.
- Clearance equation? :: Dose / AUC.
- Rate of elimination? :: Cl × Cp.
- Time constant? :: Vd/Cl; time to fall to 37%.
- Half-life equation? :: 0.693 × Vd/Cl.
- % remaining after 3 τ? :: 5%.
- % eliminated after 5 half-lives? :: ~97%.
- Loading dose? :: Cp × Vd.
- Maintenance rate? :: Cp × Cl.
- Time to steady state? :: 4–5 half-lives.
- CSHT definition? :: Time for 50% fall in Cp after stopping constant-concentration infusion.
- Remifentanil CSHT? :: ~3–4 min, context-insensitive.
- Propofol CSHT 8 h? :: < 40 min.
- Fentanyl CSHT 4 h? :: ~260 min.
- ke0? :: Rate constant linking plasma to effect site.
- Cp vs Ce at induction? :: Cp > Ce.
- Propofol TCI models? :: Marsh, Schnider, Eleveld.
- Remifentanil TCI model? :: Minto.
- Zero-order drugs? :: Ethanol, phenytoin, salicylate, theophylline, thiopentone (high dose).
- Michaelis–Menten equation? :: Rate = Vmax·C/(Km + C).
