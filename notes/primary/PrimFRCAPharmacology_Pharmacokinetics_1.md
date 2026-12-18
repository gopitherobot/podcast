# Pharmacokinetics 1: Absorption, Distribution, Metabolism and Excretion

## Gist

**Pharmacokinetics** is **what the body does to a drug**: its **absorption, distribution, metabolism and excretion (ADME)** over time. (Pharmacodynamics is what the drug does to the body.)

- **Absorption** depends on the **route** and on drug, formulation and patient factors. It is summarised by **bioavailability (F)**, the **fraction of an administered dose reaching the systemic circulation unchanged** compared with IV (**F = AUC_route / AUC_IV**, dose-corrected). F is reduced by incomplete absorption and **first-pass metabolism** in the gut wall and liver. Sublingual, buccal, nasal, transdermal, inhaled, parenteral and (partly) rectal routes avoid first-pass metabolism.
- **Distribution** depends on **lipid solubility, ionisation (pKa vs pH), protein binding, molecular size** and **regional blood flow**. Drugs reach the **vessel-rich group** first (brain, heart, kidney, liver, lungs, endocrine glands: ~10% of body mass, ~75% of cardiac output), then **muscle**, then **fat**.
- **Metabolism**, mainly hepatic, converts lipid-soluble drugs to **water-soluble** excretable products. **Phase I** (oxidation, reduction, hydrolysis; mostly **CYP450**) usually precedes **phase II** conjugation (**glucuronidation**, sulfation, acetylation, methylation, glycine and glutathione conjugation). Organ-independent routes include **Hofmann elimination**, **plasma esterases** and **plasma cholinesterase**.
- **Excretion** is mainly **renal**: glomerular filtration, **active proximal tubular secretion** and passive distal reabsorption, which is pH-dependent so **ion trapping** applies. **Biliary** excretion handles larger molecules (MW > ~400–500) and can give **enterohepatic recirculation**. **Elimination** (metabolism + excretion) removes drug from the plasma; **excretion** removes it from the body.

**Hepatic clearance = hepatic blood flow × extraction ratio (Cl_H = Q_H × E_H)**. For **high-extraction** drugs (E > 0.7: **propofol, lidocaine, morphine, fentanyl, propranolol, GTN**) clearance is **flow-limited**. For **low-extraction** drugs (E < 0.3: **warfarin, phenytoin, diazepam, theophylline, paracetamol**) clearance is **capacity-limited**, so it depends on enzyme activity and protein binding.

## 1. Routes of administration
| Route | Features | Bypasses first-pass? |
|---|---|---|
| **Oral (enteral)** | Convenient; variable absorption; first-pass; delayed by ↓ gastric emptying (opioids, trauma, labour, diabetes) | No |
| **Sublingual / buccal** | Rapid; venous drainage to SVC (GTN, buprenorphine, fentanyl, midazolam) | **Yes** |
| **Rectal** | Upper rectum drains via superior rectal vein to **portal** system; lower two-thirds via middle/inferior rectal veins to **IVC** → **partial** avoidance; variable (paracetamol, diclofenac, diazepam) | **Partly** |
| **Intravenous** | F = 1; immediate; risk of rapid toxicity, embolism, infection | **Yes** |
| **Intramuscular** | F ≈ 1 (most); onset depends on **muscle perfusion** (deltoid > vastus lateralis > gluteus); unreliable in shock (**depot then "dumping"** on reperfusion); pain, haematoma, abscess, nerve injury | **Yes** |
| **Subcutaneous** | Slower absorption (heparin, insulin, morphine); affected by perfusion and oedema | **Yes** |
| **Transdermal** | **Lipid-soluble, potent, low-MW** drugs; slow, steady levels (fentanyl, buprenorphine, GTN, hyoscine, nicotine, oestradiol, rivastigmine); depot in skin; slow onset (12–24 h) and offset | **Yes** |
| **Inhalational** | Systemic (volatiles) or local (bronchodilators, steroids, nebulised adrenaline) | **Yes** |
| **Intranasal** | Rapid (diamorphine, fentanyl, midazolam, dexmedetomidine, naloxone, glucagon) | **Yes** |
| **Neuraxial** (epidural, intrathecal) | Direct CNS action; spinal opioids, LAs | Yes |
| **Intraosseous** | Equivalent to IV in emergencies | Yes |
| **Topical** | Local effect (EMLA, eye drops: systemic absorption via nasolacrimal duct, e.g. timolol) | Yes |

## 2. Bioavailability
- **Definition**: the **fraction of an administered dose that reaches the systemic circulation unchanged**, relative to the same dose given IV (IV F = 1 or 100%).
- **Measurement**: plot plasma concentration vs time after oral (test) and IV doses; **F = AUC_oral / AUC_IV** (× dose_IV / dose_oral if doses differ). The **AUC** is calculated by the **trapezoidal rule** to infinity.
- **Bioequivalence**: two formulations with AUC and Cmax within 80–125% (generic drugs).

| Factors affecting F | Examples |
|---|---|
| **Drug** | Lipid solubility, **pKa** (ionisation in gut), MW, **stability in acid** (benzylpenicillin destroyed), particle size and **formulation** (capsule, modified release, enteric coat) |
| **Physicochemical interactions** | **Tetracyclines with milk/antacids/iron** (chelation), colestyramine binds drugs, charcoal |
| **Gut** | **Gastric emptying** and transit (↓ by opioids, anticholinergics, trauma; ↑ by metoclopramide), surface area (small bowel), **malabsorption** (coeliac, short bowel, Crohn's), **gut wall CYP3A4 and P-gp**, gut flora |
| **First-pass metabolism** | **Gut wall** and **liver** (and lung for some drugs) |
| **Patient** | Food, splanchnic blood flow (shock), vomiting, age, genetics (CYP2D6, CYP2C19) |
| **Interactions** | **Enzyme inducers ↓ F** (rifampicin, phenytoin, carbamazepine, barbiturates); **inhibitors ↑ F** (cimetidine, amiodarone, grapefruit, macrolides) |

- **Examples of oral F**: **GTN ~1%**, **morphine 20–40%**, **lidocaine ~35%** (with toxic metabolites, so not given orally), **propranolol ~30%**, **midazolam ~40%**, **ketamine ~20%**, **paracetamol ~80–90%**, **diazepam ~100%**, **digoxin ~70%**, **metformin ~55%**, **oxycodone ~75%**, **methadone ~80%**.

## 3. First-pass metabolism and hepatic extraction
- **First-pass metabolism**: metabolism of an orally absorbed drug **before it reaches the systemic circulation**: in the **gut lumen** (enzymes, bacteria), **gut wall** (CYP3A4, MAO, esterases, P-gp efflux) and **liver** (via **portal vein**); the **lung** also extracts some drugs (fentanyl, lidocaine, prilocaine, noradrenaline, 5-HT).
- **Hepatic extraction ratio (E_H)**: the fraction of drug in blood entering the liver that is removed in one pass: **E = (C_in − C_out) / C_in**.
- **Hepatic clearance**: **Cl_H = Q_H × E_H** (Q_H ~1.5 L/min).
- **Determinants of E_H**: **hepatic blood flow**, **intrinsic clearance** (enzyme activity, Cl_int), **fraction unbound** (f_u), and hepatocyte uptake.
  - **Well-stirred model**: **Cl_H = Q_H × (f_u × Cl_int) / (Q_H + f_u × Cl_int)**.

| | **High extraction (E > 0.7)** | **Low extraction (E < 0.3)** |
|---|---|---|
| Clearance limited by | **Hepatic blood flow (flow-limited)** | **Enzyme capacity and protein binding (capacity-limited)** |
| Affected by | ↓ CO, β-blockers, volatile agents, hypovolaemia, positive pressure ventilation | **Enzyme induction/inhibition**, liver disease, **protein-binding changes** |
| Oral F | **Low** (large first-pass) | High |
| Examples | **Propofol** (also extrahepatic), **lidocaine**, **morphine**, **fentanyl**, **pethidine**, **propranolol**, **GTN**, verapamil, ketamine, labetalol | **Warfarin**, **phenytoin**, **diazepam**, **theophylline**, **paracetamol**, **rocuronium**, **alfentanil** (intermediate), **methadone** |

- **Avoiding first pass**: sublingual, buccal, intranasal, transdermal, rectal (partly), inhaled, parenteral routes.

## 4. Transdermal absorption
- **Barrier**: the **stratum corneum** (lipid bilayers between keratinocytes) → only **lipid-soluble, un-ionised, small (< 500 Da), potent** drugs cross.
- **Factors**: drug lipid solubility and potency, **concentration gradient** (Fick), **surface area** of patch, **skin thickness** and **site** (scrotum > face > chest > forearm > palm/sole), **skin blood flow** (**heat ↑ absorption**: fever, heated blankets → fentanyl toxicity), skin integrity and hydration, age.
- **Advantages**: avoids first pass, **steady plasma levels**, compliance, useful when oral route unavailable.
- **Disadvantages**: slow onset (**fentanyl patch 12–24 h**), **depot in skin** (levels persist **~17–24 h after removal**), inflexible dosing, skin reactions, **heat-related toxicity**, cost; **not for acute pain** in opioid-naïve patients (MHRA).

## 5. Inhaled drugs: particle size
| Particle (aerodynamic diameter) | Deposition |
|---|---|
| **> 10 µm** | **Nose, oropharynx, larynx** (impaction) → swallowed |
| **5–10 µm** | Trachea and **large bronchi** |
| **1–5 µm** ("respirable fraction") | **Small airways and alveoli** (sedimentation): ideal for bronchodilators/steroids |
| **< 1 µm** | Reach **alveoli** by diffusion, but many are **exhaled** |

- Podcast simplification: nebulisers produce mostly **1–5 µm** droplets; < 1 µm particles reach alveoli but a large proportion is breathed out.
- **Local drugs have systemic effects**: inhaled steroids (adrenal suppression, Cushingoid features, oral candidiasis), high-dose β₂ agonists (**tachycardia, hypokalaemia, lactic acidosis**), ipratropium (urinary retention).

## 6. Distribution
- **Determinants**:
  - **Lipid solubility** (crosses membranes; large Vd), **ionisation** (only un-ionised drug crosses; pKa vs local pH), **molecular size** (large molecules such as **dextran 70, albumin, heparin** stay in plasma).
  - **Plasma protein binding** (only free drug distributes): **albumin** binds **acidic and neutral** drugs (warfarin, NSAIDs, phenytoin, thiopentone, diazepam, propofol); **α₁-acid glycoprotein** binds **basic** drugs (LAs, opioids, propranolol); **lipoproteins**, globulins (hormones).
  - **Tissue binding** (digoxin to muscle Na⁺/K⁺-ATPase; amiodarone, chloroquine to tissues: huge Vd).
  - **Regional blood flow**: **vessel-rich group** (brain, heart, kidney, liver, lungs, endocrine glands) → **muscle** → **fat** (high capacity, low flow) → **vessel-poor** (bone, tendon).
  - **Special barriers**: **BBB**, **placenta**, testes.
- **Volume of distribution (Vd)**: the **apparent** volume into which a drug distributes to give the observed plasma concentration: **Vd = dose / C₀** (see Pharmacokinetics 2).

| Vd | Interpretation | Examples |
|---|---|---|
| **< 0.1 L/kg (~plasma volume)** | Highly protein bound or large/polar | **Warfarin 0.14**, heparin 0.06 |
| **0.2–0.3 L/kg (ECF)** | **Polar, quaternary** (cannot enter cells) | **NDMRs ~0.2–0.3**, aminoglycosides, sux |
| **~0.6 L/kg (TBW)** | Freely distributing, not concentrated | Ethanol, paracetamol 1.0 |
| **> 1 L/kg** | **Tissue binding**, lipid-soluble | **Propofol 4–5**, fentanyl 4, digoxin 6, **amiodarone ~60**, chloroquine > 100 |

- **Protein-binding changes**: **↓ albumin** (critical illness, liver/renal disease, nephrotic syndrome, pregnancy, malnutrition) → ↑ free fraction of acidic drugs (phenytoin: measure **free** levels); **↑ α₁-AGP** after surgery, trauma, inflammation, malignancy → ↓ free LA/opioid; **↓ α₁-AGP** in neonates and pregnancy → ↑ free LA.
- **Displacement** matters for drugs that are **highly bound (> 90%)**, have a **small Vd**, **low TI**, and **saturable** clearance.

## 7. Metabolism (biotransformation)
- **Purpose**: convert **lipid-soluble** drugs into **polar, water-soluble** metabolites for renal or biliary excretion; usually inactivates (but **prodrugs** are activated and some metabolites are **active** or **toxic**).
- **Sites**: **liver** (smooth ER microsomes: CYP450; cytosol), gut wall, lung, kidney, plasma, skin, placenta.

| Phase | Reactions | Enzymes/examples |
|---|---|---|
| **Phase I (non-synthetic / functionalisation)**: introduces or unmasks a polar group (–OH, –NH₂, –COOH) | **Oxidation** (hydroxylation, N-/O-dealkylation, deamination, S-oxidation), **reduction**, **hydrolysis** | **CYP450** (oxidation: most drugs), **MAO** (mitochondrial: catecholamines, 5-HT, tyramine), **COMT** (strictly a methylation), **alcohol/aldehyde dehydrogenase**, **esterases** (remifentanil, esmolol, atracurium), **plasma cholinesterase** (sux, mivacurium, esters), **amidases** (amide LAs), **reductases** (halothane under hypoxia), **epoxide hydrolase** |
| **Phase II (synthetic / conjugation)**: couples drug to an endogenous polar molecule → **inactive**, highly water-soluble | **Glucuronidation** (UGT: **morphine → M3G, M6G (active)**, propofol, paracetamol, lorazepam, bilirubin), **sulfation** (paracetamol, steroids), **acetylation** (N-acetyltransferase: **isoniazid, hydralazine, procainamide, dapsone**: **slow acetylators** → toxicity, drug-induced lupus), **methylation** (COMT, TPMT: azathioprine), **glycine** conjugation (salicylates), **glutathione** conjugation (**NAPQI** from paracetamol) |
| **Organ-independent** | **Hofmann elimination** (atracurium, cisatracurium: pH- and temperature-dependent) | |

- **Prodrugs** (inactive until metabolised): **enalapril → enalaprilat**, **diamorphine → 6-monoacetylmorphine → morphine**, **codeine → morphine** (CYP2D6), **tramadol → O-desmethyltramadol**, **clopidogrel → active thiol** (CYP2C19), **parecoxib → valdecoxib**, **fosphenytoin → phenytoin**, **L-dopa → dopamine**, **PPIs** (acid-activated), **cyclophosphamide**, **dabigatran etexilate**.
- **Active/toxic metabolites**: **M6G** (morphine; renal), **norpethidine** (pethidine: seizures; renal), **desmethyldiazepam**, **3-desacetylvecuronium**, **MEGX** (lidocaine), **NAPQI** (paracetamol), **o-toluidine** (prilocaine), **laudanosine** (atracurium), **compound A / fluoride**, **TFA** (halothane).
- **Factors affecting metabolism**: **age** (neonates: immature CYP and UGT; elderly: ↓ hepatic mass and flow), **genetics** (CYP2D6, CYP2C19, NAT2, plasma cholinesterase, TPMT), **liver disease**, **hepatic blood flow**, **enzyme induction/inhibition**, nutrition, sex, pregnancy (↑ CYP3A4, ↑ UGT), temperature.

## 8. Excretion
- **Elimination** = removal of active drug **from the plasma** by **metabolism + excretion** (redistribution is not elimination, although it ends the effect of single doses of lipid-soluble drugs). **Excretion** = removal **from the body** (urine, bile, lungs, sweat, saliva, breast milk, tears).

| Renal process | Site | Drugs | Notes |
|---|---|---|---|
| **Glomerular filtration** | Glomerulus | **Free (unbound)**, **small (< 20 kDa)** drugs and metabolites | Depends on **GFR** and **protein binding** |
| **Active tubular secretion** | **Proximal tubule** | **OAT** (acids: **penicillins, furosemide, NSAIDs, methotrexate, probenecid**), **OCT** (bases: **morphine, metformin, trimethoprim, cimetidine**), P-gp (digoxin) | Energy-dependent, **against gradient**, saturable, unaffected by protein binding (can strip bound drug); **competition** (probenecid–penicillin) |
| **Passive tubular reabsorption** | **Distal tubule** and collecting duct | **Lipid-soluble, un-ionised** drug diffuses back | **pH-dependent**: **alkaline urine traps weak acids** (aspirin, phenobarbital), **acidic urine traps weak bases** (amphetamine) |

- **Biliary excretion**: **active** transport into **bile canaliculi** (P-gp, MRP2); favoured by **MW > 400–500**, polarity, conjugates (glucuronides); **enterohepatic recirculation** (gut bacteria deconjugate glucuronides → reabsorption: **morphine**, **oestrogens**, **rifampicin**, **digoxin** (some), **rocuronium**, vecuronium) → prolonged action, secondary peaks; interrupted by antibiotics, colestyramine.
- **Lungs**: volatile agents, N₂O, ethanol (breathalyser).
- **Breast milk**: weak bases trapped (milk pH ~7.0); most anaesthetic drugs compatible with breastfeeding (avoid codeine).

## 9. Renal and hepatic impairment
- **Renal impairment**:
  - **Loading dose depends on Vd**: unchanged (or ↑ if fluid overload ↑ Vd).
  - **Maintenance dose ∝ clearance**: ↓ dose or ↑ interval for renally excreted drugs (**gentamicin, vancomycin, digoxin, LMWH, pancuronium, morphine (M6G), pethidine (norpethidine), gabapentin, metformin, DOACs**).
  - **Dose adjustment**: **new dose ≈ usual dose × (patient CrCl / normal CrCl)** for drugs mainly renally cleared (**Cockcroft–Gault**: CrCl = (140 − age) × weight × [1.23 men / 1.04 women] / creatinine µmol/L).
  - Also altered: protein binding (↓ albumin, uraemic displacement), BBB permeability, sensitivity (uraemia), dialysis clearance (small, water-soluble, low Vd, low protein-bound drugs are dialysed).
- **Hepatic impairment**: **no single equivalent of CrCl**:
  - **Synthetic** (albumin, INR), **excretory** (bilirubin), **damage** (transaminases), clinical scores (**Child–Pugh**, MELD) used as guides.
  - **High-extraction drugs**: ↓ hepatic flow and **portosystemic shunting** → ↑ oral F (dramatically) and ↓ clearance.
  - **Low-extraction drugs**: ↓ enzyme capacity, ↓ albumin → ↑ free fraction.
  - ↑ **Sensitivity** to sedatives (encephalopathy), ↑ Vd (ascites) for water-soluble drugs (NMBAs: higher initial dose, prolonged action of aminosteroids).
  - **Glucuronidation is relatively preserved** (lorazepam, oxazepam, temazepam preferred).

## 10. Viva practice
- **Q:** Define pharmacokinetics. **A:** What the body does to a drug: absorption, distribution, metabolism and excretion.
- **Q:** Define and measure bioavailability. **A:** Fraction of the administered dose reaching the systemic circulation unchanged relative to IV; F = AUC_oral/AUC_IV (dose-corrected).
- **Q:** What factors affect bioavailability? **A:** Drug and formulation, physicochemical interactions, gut and patient factors, first-pass metabolism, and drug interactions.
- **Q:** What is first-pass metabolism? **A:** Metabolism of an oral drug in gut lumen, gut wall and liver before it reaches the systemic circulation.
- **Q:** Define hepatic extraction ratio. **A:** (C_in − C_out)/C_in; hepatic clearance = Q_H × E_H; high-E drugs are flow-limited, low-E drugs capacity-limited.
- **Q:** Which drugs are given transdermally and why? **A:** Fentanyl, buprenorphine, GTN, hyoscine, nicotine, oestradiol; lipid-soluble potent drugs; steady levels, avoids first pass.
- **Q:** What determines drug distribution? **A:** Lipid solubility, ionisation, protein and tissue binding, molecular size, regional blood flow and barriers.
- **Q:** Describe phase I and II metabolism. **A:** Phase I adds/unmasks polar groups by oxidation, reduction, hydrolysis (CYP450); phase II conjugates (glucuronide, sulfate, acetyl, methyl, glycine, glutathione) to form inactive water-soluble products.
- **Q:** Elimination vs excretion? **A:** Elimination removes drug from plasma (metabolism + excretion); excretion removes it from the body.
- **Q:** How are drugs excreted by the kidney? **A:** Filtration of free drug, active proximal secretion (OAT/OCT), passive pH-dependent distal reabsorption.
- **Q:** How do you adjust doses in renal failure? **A:** Loading dose by Vd; maintenance reduced in proportion to CrCl (Cockcroft–Gault), or interval extended; monitor levels.

## 11. Traps
- **GTN is inactivated mainly by hepatic first-pass metabolism** (podcast says gastric mucosa); sublingual GTN avoids it.
- **Rectal administration only partly avoids first pass**.
- **Elimination does not include distribution**; redistribution ends effect but doesn't remove drug.
- **High-extraction drugs**: oral F is low and clearance depends on liver blood flow, not enzyme induction.
- **Protein-binding displacement** rarely matters clinically; changes in **free fraction** matter for low-extraction, highly bound drugs (phenytoin).
- **NDMRs** have a Vd ≈ ECF because they are **quaternary**; they reach the NMJ through capillary clefts, not cell membranes.
- **Inhaled particles of 1–5 µm** reach small airways best; very small particles are exhaled.

## 12. Rapid recall
- **ADME**.
- **F = AUC_oral/AUC_IV**.
- **Cl_H = Q_H × E_H**; **high E**: propofol, lidocaine, morphine, propranolol, GTN; **low E**: warfarin, phenytoin, diazepam, theophylline.
- **No first pass**: SL, buccal, nasal, transdermal, inhaled, parenteral; rectal partly.
- **Phase I**: oxidation, reduction, hydrolysis; **phase II**: glucuronidation, sulfation, acetylation, methylation, glycine, glutathione.
- **Renal**: filtration, proximal secretion, distal pH-dependent reabsorption.
- **Renal impairment**: loading dose by Vd; maintenance by CrCl.

## MCQs

### 1. Regarding bioavailability:
- T :: It is calculated as the ratio of AUC after oral and IV doses :: Corrected for any difference in dose.
- T :: It is reduced by first-pass metabolism :: In the gut wall and liver.
- F :: Enzyme inhibitors reduce the oral bioavailability of high-extraction drugs :: Inhibitors reduce first-pass metabolism and increase bioavailability.
- T :: Sublingual GTN avoids first-pass metabolism :: Venous drainage bypasses the portal system.
- F :: Rectal administration completely avoids the portal circulation :: The upper rectum drains to the portal system, so avoidance is only partial.

### 2. Drugs with a high hepatic extraction ratio:
- T :: Have clearance mainly dependent on hepatic blood flow :: Flow-limited clearance.
- F :: Have high oral bioavailability :: Extensive first-pass metabolism gives low oral F.
- T :: Include lidocaine and propranolol :: Both have E > 0.7.
- F :: Include warfarin :: Warfarin has a low extraction ratio; clearance is capacity-limited.
- T :: Have reduced clearance with β-blockade :: ↓ cardiac output and hepatic blood flow.

### 3. Drug metabolism and excretion:
- T :: Glucuronidation is a phase II reaction :: Conjugation with glucuronic acid via UGT.
- F :: Phase II reactions usually produce active metabolites :: Usually inactive; morphine-6-glucuronide is an exception.
- T :: Weak acids are excreted faster in alkaline urine :: Ionised acid is trapped in tubular fluid.
- T :: Probenecid reduces renal tubular secretion of penicillin :: Competition at OAT transporters.
- F :: Only protein-bound drug is filtered at the glomerulus :: Only free drug is filtered.

### SBA: Which drug is a prodrug?
- A :: Morphine
- B :: Enalapril
- C :: Lisinopril
- D :: Fentanyl
- E :: Midazolam
- Answer :: B :: Enalapril is hydrolysed in the liver to the active enalaprilat; lisinopril is active as given.

### SBA: Which statement about renal impairment is correct for a drug that is mostly renally excreted?
- A :: The loading dose must be reduced in proportion to creatinine clearance
- B :: The maintenance dose should be reduced in proportion to creatinine clearance
- C :: The volume of distribution always falls
- D :: Half-life is unchanged
- E :: Protein binding is always increased
- Answer :: B :: Maintenance depends on clearance; the loading dose depends on Vd, which is unchanged or increased.

## Flashcards

- Define pharmacokinetics? :: What the body does to a drug (ADME).
- Define bioavailability? :: Fraction of dose reaching systemic circulation unchanged vs IV.
- How to measure bioavailability? :: AUC oral / AUC IV.
- First-pass sites? :: Gut lumen, gut wall, liver (lung).
- Routes avoiding first pass? :: SL, buccal, nasal, transdermal, inhaled, parenteral; rectal partly.
- Hepatic extraction ratio? :: (C_in − C_out)/C_in.
- Hepatic clearance equation? :: Cl_H = Q_H × E_H.
- High-extraction drugs? :: Propofol, lidocaine, morphine, propranolol, GTN.
- Low-extraction drugs? :: Warfarin, phenytoin, diazepam, theophylline.
- Transdermal drug properties? :: Lipid-soluble, potent, small, un-ionised.
- Particle size for small airways? :: 1–5 µm.
- Vessel-rich group? :: Brain, heart, kidney, liver, lungs, endocrine glands.
- Albumin binds which drugs? :: Acidic (warfarin, NSAIDs, phenytoin).
- α₁-AGP binds which drugs? :: Basic (LAs, opioids).
- Phase I reactions? :: Oxidation, reduction, hydrolysis.
- Phase II reactions? :: Glucuronidation, sulfation, acetylation, methylation, glycine, glutathione.
- Slow acetylator drugs? :: Isoniazid, hydralazine, procainamide.
- Elimination vs excretion? :: Plasma removal (metabolism + excretion) vs removal from body.
- Renal excretion processes? :: Filtration, proximal secretion, distal reabsorption.
- Enterohepatic recirculation drugs? :: Morphine, oestrogens, rifampicin.
- Renal dose adjustment? :: Dose × patient CrCl / normal CrCl.
