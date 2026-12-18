# Agonists and Antagonists

## Gist

A drug acting at a receptor is described by **affinity** (how avidly it **binds**: the "key fits the lock"; measured by the **dissociation constant K_D**, the concentration occupying 50% of receptors) and **intrinsic activity / efficacy** (the **response produced once bound**, scaled **−1 to +1**). **Potency** is the dose needed for a given effect (depends on affinity and efficacy: **EC50**).

| Drug type | Affinity | Intrinsic activity | Example |
|---|---|---|---|
| **Full agonist** | Yes | **1** | Morphine/fentanyl (μ), adrenaline (β), ACh |
| **Partial agonist** | Yes | **0 < α < 1** | **Buprenorphine** (μ), pindolol, **clonidine** (α2), varenicline |
| **Antagonist** | Yes | **0** | Naloxone, atracurium, propranolol |
| **Inverse agonist** | Yes | **−1 < α < 0** (opposite effect; needs **constitutive receptor activity**) | **β-carbolines** (GABA-A benzodiazepine site), **H₂ blockers** (cimetidine, famotidine), some β-blockers (propranolol, metoprolol), atropine at muscarinic receptors (in some systems) |

**Antagonists**: **reversible competitive** (same site; surmountable; **parallel right shift** of log dose–response curve; e.g. **NDMRs, β-blockers, naloxone**), **non-competitive** (allosteric or channel block; **↓ maximum response**; e.g. **ketamine** at NMDA, an **uncompetitive open-channel block**), **irreversible** (covalent; **↓ maximum**, recovery needs new receptor synthesis; e.g. **phenoxybenzamine**, aspirin on COX). Also **physiological/functional** (opposing effects via different receptors: adrenaline vs histamine) and **chemical** antagonism (**sugammadex**–rocuronium, **protamine**–heparin, chelators).

**Curves**: dose–response is a **rectangular hyperbola**; plotting **log dose** gives a **sigmoid** curve whose middle (20–80%) is **near-linear**, making **EC50, potency and maximum** easy to compare. **Dose ratio** = agonist concentration needed with antagonist ÷ without for the same response; **Schild equation**: **DR − 1 = [B]/K_B**; **pA₂** = −log of antagonist concentration giving DR = 2.

## 1. Key definitions
| Term | Definition |
|---|---|
| **Receptor** | Macromolecule (usually protein) that binds a ligand and transduces a signal to produce a response |
| **Ligand** | Molecule that binds a receptor |
| **Affinity** | Strength of binding (tendency to form drug–receptor complex); **K_D = k₋₁/k₊₁** (low K_D = high affinity) |
| **Intrinsic activity (efficacy)** | Ability of the drug–receptor complex to produce a response (0–1 scale; relative to full agonist) |
| **Potency** | Amount of drug needed for a given effect (EC50 / ED50); depends on affinity and efficacy, PK |
| **Efficacy (clinical)** | **Maximum response** achievable (E_max) |
| **EC50 / ED50** | Concentration/dose producing **50% of maximum response** |
| **Spare receptors (receptor reserve)** | Maximum response achieved with < 100% occupancy (e.g. **NMJ: ~75% occupancy before block appears**, ~90–95% for complete block) |
| **Therapeutic index** | **LD50/ED50** (or TD50/ED50): safety margin |
| **Tachyphylaxis** | Rapid ↓ response with repeated doses (ephedrine, GTN, suxamethonium phase II) |
| **Tolerance** | Gradual ↓ response over longer exposure (opioids) |

## 2. Drug–receptor interaction: law of mass action
- **D + R ⇌ DR → response**; at equilibrium: **K_D = [D][R]/[DR]**.
- **Fractional occupancy** = [DR]/R_total = **[D]/([D] + K_D)** (**Hill–Langmuir equation**) → a **rectangular hyperbola**; at **[D] = K_D, occupancy = 50%**.
- **Clark's occupation theory**: response ∝ occupancy (assumes all receptors equivalent, one drug molecule per receptor, maximum response at 100% occupancy). **Limitations**: spare receptors, partial agonists, signal amplification, non-linear coupling (**Stephenson** introduced efficacy; **operational model** of Black and Leff).
- **Two-state model**: receptors exist in **inactive (R)** and **active (R\*)** states in equilibrium; **agonists** stabilise R\*, **inverse agonists** stabilise R, **neutral antagonists** bind both equally (no change in constitutive activity). Explains **constitutive activity** and inverse agonism.

## 3. Agonists
- **Full agonist**: affinity + **intrinsic activity 1** → maximum response the system can produce (may need only partial occupancy).
- **Partial agonist**: affinity + **intrinsic activity 0–1** → **submaximal response even at 100% occupancy**.
  - **Alone or with low-dose full agonist**: acts as an **agonist** (additive).
  - **With high-dose full agonist**: acts as a **competitive antagonist** (occupies receptors, ↓ total response to its own E_max): e.g. **buprenorphine** can **precipitate withdrawal** in opioid-dependent patients and **reduces** the effect of additional full agonists; high μ **affinity** and slow dissociation → **naloxone reversal difficult** (needs high doses/infusion).
  - **Ceiling effect**: buprenorphine on **respiratory depression** (but not reliable when combined with other depressants).
  - Other examples: **pindolol, oxprenolol** (β-blockers with **intrinsic sympathomimetic activity**: less bradycardia), **nalbuphine/butorphanol** (κ agonist, μ partial/antagonist: "**agonist–antagonists**"), **clonidine** (partial α2), **aripiprazole** (D₂), **varenicline** (nicotinic α4β2).
- **Inverse agonist**: binds the same receptor as an agonist but produces the **opposite** effect by reducing **constitutive (baseline) activity** (stabilises the inactive state); intrinsic activity **negative**. Needs receptors with spontaneous activity (GABA-A, H₂, β, cannabinoid CB1, 5-HT). Examples: **β-carbolines** (anxiogenic, proconvulsant at the benzodiazepine site), **cimetidine/ranitidine/famotidine** (H₂), **metoprolol/propranolol** (β), **rimonabant** (CB1). **Flumazenil** is a **neutral antagonist** (weak partial agonist) at the benzodiazepine site.
- (The podcast's "atropine and acetylcholine" example: atropine shows **inverse agonism at muscarinic receptors** in experimental systems, but in clinical teaching it is a **competitive antagonist**; use β-carbolines or H₂ blockers in the exam.)

## 4. Inverse agonist vs competitive antagonist
| | **Inverse agonist** | **Competitive (neutral) antagonist** |
|---|---|---|
| Intrinsic activity | **Negative** | **Zero** |
| Effect alone | **Opposite effect** to agonist (↓ constitutive activity) | **No effect** alone |
| Requirement | Constitutively active receptors | Endogenous agonist present for effect to show |
| Effect on agonist curve | Right shift + ↓ baseline | Parallel right shift |
| Can be blocked by | Neutral antagonist | — |

## 5. Classification of antagonism
| Type | Mechanism | Effect on log D–R curve of agonist | Examples |
|---|---|---|---|
| **Reversible competitive** | Same binding site (orthosteric), dynamic equilibrium; **surmountable** | **Parallel right shift**, **same E_max** | **NDMRs** (nicotinic ACh), **β-blockers**, **naloxone**, atropine, flumazenil, ondansetron |
| **Irreversible competitive** | Same site, **covalent** or very slow dissociation; **insurmountable** | Right shift then **↓ E_max** (once spare receptors used) | **Phenoxybenzamine** (α, covalent alkylation), organophosphates (enzyme), **aspirin** (COX acetylation), **omeprazole** (H⁺/K⁺-ATPase) |
| **Reversible non-competitive** (allosteric) | **Different site** → conformational change stops activation; **insurmountable** | **↓ E_max**; EC50 often unchanged | **Ketamine** (NMDA: **uncompetitive open-channel block** at the PCP site; needs agonist to open the channel first), magnesium (NMDA channel) |
| **Physiological (functional)** | Two agonists act on **different receptors** with **opposing effects** | — | **Adrenaline vs histamine** (anaphylaxis), glucagon vs insulin |
| **Chemical** | Drug **binds the agonist** directly | — | **Sugammadex**–rocuronium, **protamine**–heparin, **idarucizumab**–dabigatran, **andexanet**, chelators (desferrioxamine, EDTA), digoxin Fab |
| **Pharmacokinetic** | ↓ concentration of agonist at site (induction, ↓ absorption) | — | Enzyme inducers (rifampicin) |
| **Indirect** | Acts at a different step in the pathway | — | Neostigmine (↑ ACh to compete with NDMR) |

- **Uncompetitive** antagonism (ketamine, memantine, Mg²⁺): antagonist binds only to the **agonist-activated receptor** (open channel) → **use-dependent**.

## 6. Dose–response curves
- **Linear dose–response (rectangular hyperbola)**: response rises steeply then plateaus at E_max; hard to read E_max and compare drugs.
- **Log dose–response (sigmoid)**: compresses high doses, expands low doses; **20–80% section approximately linear**; **EC50** at the **inflection point**; easy comparison of **potency** (horizontal position), **efficacy** (height), **slope** (Hill coefficient).
- **Quantal dose–response**: proportion of a population responding (all-or-none endpoint) vs log dose → ED50, LD50, **therapeutic index**.
| Situation | Change to agonist log D–R curve |
|---|---|
| **More potent agonist** (same efficacy) | **Parallel left shift**, same height |
| **Less potent agonist** | **Parallel right shift**, same height |
| **Competitive reversible antagonist** | **Parallel right shift**, **same E_max** (surmountable) |
| **Non-competitive or irreversible antagonist** | **↓ E_max** (± right shift: irreversible with spare receptors first shifts right, then depresses) |
| **Partial agonist alone** | Curve with **lower maximum** (± any EC50) |
| **Partial agonist + full agonist** | Full agonist curve shifted right; at low full-agonist doses, baseline raised to partial agonist's E_max |
| **Inverse agonist** | Response falls below baseline |

## 7. Dose ratio and Schild analysis
- **Dose ratio (DR)** = **concentration of agonist needed for a given response with antagonist ÷ without antagonist** (measures the rightward shift).
- **Schild equation**: **DR − 1 = [B]/K_B** (B = antagonist concentration, K_B = antagonist dissociation constant).
- **Schild plot**: **log(DR − 1)** vs **log[B]** → straight line with **slope 1** for **pure competitive** antagonism; **x-intercept = log K_B = −pA₂**.
- **pA₂** = −log₁₀ of the molar antagonist concentration that requires **doubling** the agonist dose (DR = 2): a measure of **antagonist affinity** (higher pA₂ = more potent antagonist).
- **Clinical relevance**: degree to which an agonist dose must rise to overcome a competitive block (e.g. large doses of **opioid** needed in patients on **naltrexone**; ↑ catecholamine doses in β-blocked patients).

## 8. Receptor types (for context)
| Type | Speed | Example |
|---|---|---|
| **Ligand-gated ion channels** (ionotropic) | **Milliseconds** | Nicotinic ACh, **GABA-A**, glycine, 5-HT₃, **NMDA/AMPA** |
| **G-protein-coupled receptors** | Seconds | Adrenoceptors, muscarinic, opioid, dopamine |
| **Enzyme-linked (tyrosine kinase)** | Minutes | **Insulin**, growth factors |
| **Intracellular/nuclear receptors** | Hours | **Steroids**, thyroid hormone |
| Non-receptor targets | — | Enzymes (neostigmine, NSAIDs), ion channels (LAs), carriers (digoxin, PPIs), physicochemical (antacids, mannitol) |

## 9. Clinical examples to quote
- **Buprenorphine**: high-affinity **partial μ agonist** + κ antagonist; **sublingual/transdermal**; precipitates withdrawal; perioperative continuation now favoured (add full agonists as needed); naloxone reversal needs high doses.
- **Naloxone**: competitive μ > κ > δ antagonist; short half-life (~60 min) → **renarcotisation**.
- **NDMRs**: competitive at **α subunits** of nicotinic receptor; **reversed by ↑ ACh** (neostigmine) = surmounting competitive block; **sugammadex** = chemical antagonism.
- **Phenoxybenzamine**: **irreversible α** blocker for **phaeochromocytoma** (duration ~days; new receptor synthesis).
- **Ketamine**: **non-competitive** (uncompetitive) NMDA antagonist.
- **β-blockers with ISA** (pindolol): partial agonist; less resting bradycardia.

## 10. Viva practice
- **Q:** Define affinity and intrinsic activity. **A:** Affinity: strength of binding (K_D); intrinsic activity: ability to produce a response once bound (0–1).
- **Q:** What is a partial agonist? **A:** Affinity with intrinsic activity between 0 and 1; submaximal response at full occupancy; antagonises full agonists at high doses (buprenorphine).
- **Q:** What is an inverse agonist? **A:** Binds and reduces constitutive activity, producing the opposite effect (negative efficacy): β-carbolines, H₂ blockers.
- **Q:** Classify antagonists. **A:** Reversible competitive, non-competitive (allosteric/uncompetitive), irreversible; plus physiological, chemical, pharmacokinetic.
- **Q:** Draw the effect of a competitive antagonist. **A:** Parallel right shift on log D–R curve, same maximum.
- **Q:** And a non-competitive antagonist? **A:** Reduced maximum response.
- **Q:** Why use log dose? **A:** Sigmoid; linear 20–80%; easier comparison of potency, efficacy and EC50 over wide dose range.
- **Q:** What is the dose ratio? **A:** Agonist dose with antagonist / without for same effect; Schild: DR − 1 = [B]/K_B; pA₂.

## 11. Traps
- Confusing **potency** (position on x-axis) with **efficacy** (maximum height).
- Calling an inverse agonist an antagonist (antagonist has zero efficacy).
- Saying a partial agonist **never** antagonises.
- Saying **flumazenil** is an inverse agonist (it is a competitive antagonist with negligible activity).
- Forgetting **spare receptors** at the NMJ (block appears only at ~75% occupancy).
- Calling ketamine a competitive antagonist.

## 12. Rapid recall
- **Agonist** IA = 1; **partial** 0–1; **antagonist** 0; **inverse** < 0.
- Occupancy = **[D]/([D] + K_D)**; 50% at **[D] = K_D**.
- **Competitive**: parallel right shift; **non-competitive/irreversible**: ↓ E_max.
- **Schild**: DR − 1 = [B]/K_B; slope 1 = competitive.
- **pA₂**: −log [antagonist] giving DR = 2.
- **Therapeutic index** = LD50/ED50.

## MCQs

### 1. Agonists:
- T :: A partial agonist cannot produce a maximal response even at full receptor occupancy :: Intrinsic activity is less than 1.
- T :: Buprenorphine can precipitate withdrawal in a patient dependent on morphine :: It acts as an antagonist in the presence of a full agonist.
- F :: An inverse agonist has an intrinsic activity of zero :: Its intrinsic activity is negative.
- T :: Inverse agonism requires a receptor with constitutive activity :: It reduces the baseline activity.
- F :: Potency describes the maximum effect a drug can produce :: That is efficacy; potency is the dose needed for a given effect.

### 2. Antagonists and curves:
- T :: A reversible competitive antagonist causes a parallel rightward shift of the log dose–response curve :: Maximum response is unchanged.
- F :: A non-competitive antagonist can be overcome by increasing the agonist dose :: Its effect is insurmountable.
- T :: Phenoxybenzamine is an irreversible α-adrenoceptor antagonist :: It alkylates the receptor covalently.
- T :: A Schild plot slope of 1 indicates competitive antagonism :: x-intercept gives log K_B.
- F :: Sugammadex is a competitive antagonist at the nicotinic receptor :: It is a chemical antagonist that encapsulates rocuronium.

### SBA: In the presence of a fixed concentration of drug X, the log dose–response curve of an agonist shows a reduced maximum response. Drug X is most likely:
- A :: A competitive reversible antagonist
- B :: A more potent full agonist
- C :: A non-competitive antagonist
- D :: A chemical antagonist of an unrelated drug
- E :: An enzyme inducer acting on a different drug
- Answer :: C :: Insurmountable antagonism depresses the maximum.

### SBA: Which is the best example of physiological antagonism?
- A :: Naloxone reversing morphine
- B :: Adrenaline reversing histamine-induced bronchospasm
- C :: Protamine reversing heparin
- D :: Atropine blocking acetylcholine at M2 receptors
- E :: Sugammadex reversing rocuronium
- Answer :: B :: Opposing effects through different receptors.

## Flashcards

- Affinity? :: Strength of drug–receptor binding (K_D).
- Intrinsic activity? :: Ability to produce a response once bound (0–1 relative to full agonist).
- Partial agonist example? :: Buprenorphine (μ), clonidine (α2), pindolol (β).
- Inverse agonist examples? :: β-carbolines (GABA-A BZ site), H₂ blockers, some β-blockers.
- Competitive antagonist effect on curve? :: Parallel right shift, same maximum.
- Non-competitive antagonist effect on curve? :: Reduced maximum response.
- Irreversible antagonist example? :: Phenoxybenzamine (α).
- Ketamine antagonism type? :: Non-competitive (uncompetitive open-channel) NMDA block.
- Chemical antagonism examples? :: Sugammadex, protamine, idarucizumab, chelators.
- Hill–Langmuir equation? :: Occupancy = [D]/([D] + K_D).
- Why log dose–response? :: Sigmoid curve, linear 20–80%, easy comparison of potency/efficacy.
- Dose ratio? :: Agonist concentration with antagonist ÷ without, for the same response.
- Schild equation? :: DR − 1 = [B]/K_B.
- pA₂? :: −log of antagonist concentration giving DR = 2.
- Spare receptors at NMJ? :: ~75% occupancy before any block; ~90–95% for complete block.
- Therapeutic index? :: LD50/ED50.
