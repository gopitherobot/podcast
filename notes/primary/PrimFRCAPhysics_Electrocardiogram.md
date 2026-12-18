# Electrocardiogram

## Gist

The **ECG** records the **potential differences** generated at the skin by **myocardial depolarisation and repolarisation** (~**1 mV**, **0.05–150 Hz**). The monitoring chain is **electrodes (Ag/AgCl) → leads → differential amplifier (high input impedance, high CMRR) → filters → display/storage**. No transducer is needed because the signal is already electrical. **Monitoring mode** (0.5–40 Hz) reduces artefact but **distorts ST segments**; **diagnostic mode** (0.05–150 Hz) preserves them. **Lead II** is best for **rhythm** (aligned with the P wave axis); **CM5** or **V5** is best for **LV ischaemia**. ECG is part of the **minimum monitoring standard** for every anaesthetic (**Association of Anaesthetists 2021**). Interpretation must be **systematic**: details, calibration, rate, rhythm, axis, P, PR, QRS, ST, T, QT, extra waves, patterns.

| Lead | Electrodes (positive vs negative) | View |
|---|---|---|
| **I** | LA (+) vs RA (−) | Lateral (0°) |
| **II** | LL (+) vs RA (−) | Inferior (+60°); **best P waves, rhythm** |
| **III** | LL (+) vs LA (−) | Inferior (+120°) |
| **aVR** | RA vs average of LA + LL | Cavity (−150°) |
| **aVL** | LA vs average of RA + LL | High lateral (−30°) |
| **aVF** | LL vs average of RA + LA | Inferior (+90°) |
| **V1–V2** | Chest vs Wilson central terminal | Septal / right ventricle |
| **V3–V4** | | Anterior |
| **V5–V6** | | Lateral LV |

## 1. Generation of the ECG
- Myocardial cells **depolarise** in sequence (SA node → atria → AV node → His–Purkinje → ventricles). The heart acts as a **dipole** in a **volume conductor** (the body).
- A wave of depolarisation **moving towards** a positive electrode gives an **upward** deflection.
- **P wave** = atrial depolarisation; **QRS** = ventricular depolarisation (atrial repolarisation hidden); **T wave** = ventricular repolarisation; **U wave** = late repolarisation (Purkinje fibres/papillary muscles; prominent in **hypokalaemia**).
- First human ECG through the intact chest: **Augustus Waller, 1887**; **Einthoven** developed the string galvanometer (Nobel Prize 1924) and the **Einthoven triangle** (I + III = II).

## 2. Equipment
- **Components**: **detection** (electrodes) → (no transducer needed) → **amplification** → **signal processing/filtering** → **display** and storage (screen, paper, memory).
- **Electrodes**: **silver/silver chloride (Ag/AgCl)** with **chloride gel** and adhesive. They are **non-polarisable** and produce **stable half-cell potentials**, minimising **baseline drift** and **polarisation artefact**.
- **Polarisation**: metal–electrolyte interfaces form a **cell** with its own potential; current flow redistributes ions and changes it. Ag/AgCl minimises this. After a defibrillator shock through **pads used for monitoring**, polarisation can transiently obscure the ECG.
- **Skin preparation**: clean, dry, shave, gently abrade; avoid bony prominences and muscle; skin disease (psoriasis, erythroderma) or burns complicate placement (use needle electrodes or alternative sites).
- **Amplifier**: **differential** amplifier with **high input impedance** (> 10 MΩ, so electrode impedance has little effect) and **high common-mode rejection ratio** (> 100 dB) to reject mains interference common to both inputs. **Isolated (floating)** patient circuit (**CF** applied part), **defibrillator-protected**.
- **Filters**: **monitoring mode 0.5–40 Hz** (removes baseline wander and muscle noise, but **can create false ST changes**); **diagnostic mode 0.05–150 Hz** (accurate ST analysis); **50 Hz notch filter**.
- **Display**: paper speed **25 mm/s** (1 small square = 0.04 s; 1 large = 0.2 s); calibration **10 mm = 1 mV** (the podcast says "1 mm per cm"; correct is **1 mV produces a 10 mm deflection**).
- **Pacemaker detection**: high sampling rate to detect pacing spikes; spikes can be filtered out or highlighted.
- **Other electrode uses**: BIS/EEG, nerve stimulators, diathermy return electrodes, defibrillator pads (both sensing and delivering current).

## 3. Lead systems
- **3-electrode system** (RA, LA, LL) for basic monitoring: select I, II or III.
- **5-electrode system** (RA, LA, RL ground, LL, one chest lead V): allows 6 limb leads plus one precordial (commonly **V5**). Better for ischaemia detection.
- **12-lead ECG**: **limb leads** (I, II, III bipolar; aVR, aVL, aVF **augmented unipolar**, referred to the average of the other two limbs) and **chest leads V1–V6** (unipolar, referred to **Wilson's central terminal**: the average of RA, LA, LL).
- **Chest positions**: **V1** 4th ICS right sternal edge; **V2** 4th ICS left sternal edge; **V3** between V2 and V4; **V4** 5th ICS mid-clavicular line; **V5** anterior axillary line at V4 level; **V6** mid-axillary line at V4 level.
- **Territories**: **inferior II, III, aVF** (right coronary artery mostly); **anterior/septal V1–V4** (LAD); **lateral I, aVL, V5–V6** (circumflex/diagonal). (The podcast lists I, II, V1, V2 as anterior: **anterior is V1–V4**.)
- **Posterior leads V7–V9** detect **posterior** MI (podcast says RV ischaemia). **Right-sided leads (V4R)** detect **right ventricular infarction**.
- **CM5**: RA electrode on the **manubrium**, LA electrode at **V5**, LL (or neutral) on the left shoulder; select **lead I**. It detects **~80–90%** of LV ischaemia (V5 alone ~75%; V4 + V5 better).
- **CS5** (RA under the right clavicle, LA at V5, select lead I) and **CB5** (RA over the right scapula, LA at V5): alternatives (CB5 good for P waves and ischaemia during thoracic surgery).
- **Derived 12-lead systems**: **EASI** (Philips; 5 electrodes: E lower sternum, A and I left and right mid-axillary, S manubrium, plus ground) derives 12 leads for continuous coronary care monitoring (podcast: "EZ12").
- **Oesophageal ECG** (good for **P waves**, posterior ischaemia), **intracardiac** (via CVC filled with saline: confirm CVC tip position by P wave height), **ambulatory (Holter)** and **implantable loop recorders** (palpitations, syncope, arrhythmia detection).

## 4. Normal values
| Measure | Normal |
|---|---|
| **Rate** | 60–100 /min; **300 / number of large squares** between R waves (or 1500 / small squares) |
| **Axis** | **−30° to +90°** (some use +100/+110°) |
| **P wave** | < 0.12 s, < 2.5 mm; upright in I, II |
| **PR interval** | **0.12–0.20 s** (3–5 small squares) |
| **QRS** | **< 0.12 s** (< 3 small squares) |
| **ST segment** | Isoelectric (within 1 mm) |
| **QTc** | **< 440 ms men, < 460 ms women**; Bazett QTc = QT / √RR |
| **R-wave progression** | R increases V1 → V4/5 (transition V3–V4) |

## 5. Systematic interpretation
1. **Patient details**, date, time, clinical context; **calibration** (10 mm/mV) and **paper speed** (25 mm/s).
2. **Rate**: 300 ÷ large squares (regular); count complexes in 10 s × 6 (irregular).
3. **Rhythm**: regular or irregular; **irregularly irregular** (AF); **regularly irregular** (e.g. Wenckebach, bigeminy); relationship of P to QRS.
4. **Axis**: leads I and aVF (both positive = normal). **LAD**: left anterior fascicular block, inferior MI, LVH (sometimes), WPW, pregnancy and ascites (diaphragm elevation). **RAD**: RVH, PE, left posterior fascicular block, lateral MI, normal in tall/young people, dextrocardia.
5. **P waves**: present? morphology (**P mitrale** bifid, LA enlargement; **P pulmonale** peaked, RA enlargement); flutter waves; absent in AF.
6. **PR interval**: long (heart block); short (**WPW** with **delta wave**, LGL).
7. **QRS**: width (**bundle branch block** ≥ 0.12 s; RBBB RSR′ in V1; LBBB broad notched R in V5–6), amplitude, **pathological Q waves** (> 1 small square wide, > 2 mm deep or > 25% of R: old MI).
   - **LVH**: **Sokolow–Lyon S(V1) + R(V5 or V6) > 35 mm**, with strain pattern.
   - **RVH**: **dominant R wave in V1** (R > S), RAD, deep S in V5–6 (podcast states "positive R in lead I", which is incorrect).
8. **ST segment**: **elevation** (STEMI: ≥ 1 mm limb leads, ≥ 2 mm chest leads in 2 contiguous leads; also pericarditis, LV aneurysm, Brugada, early repolarisation); **depression** (ischaemia, digoxin "reverse tick", LVH strain).
9. **T waves**: inversion (ischaemia, strain, PE, normal in aVR, V1, III); **peaked** (hyperkalaemia); flat (hypokalaemia).
10. **QT/QTc**: long (hypokalaemia, hypomagnesaemia, hypocalcaemia, drugs: **ondansetron, droperidol, haloperidol, macrolides**, congenital LQTS) → risk of **torsade de pointes**; short (hypercalcaemia, digoxin).
11. **Extra waves**: **U waves** (hypokalaemia), **J (Osborn) waves** in **hypothermia** (the podcast says "hyperthermia": **incorrect**), **delta waves** (WPW), **epsilon waves** (ARVC), pacing spikes.
12. **Patterns**: **S1Q3T3** (acute PE, uncommon; sinus tachycardia is the commonest ECG finding in PE), **dextrocardia** (decreasing R waves V1–V6, inverted P in I), **Brugada** (coved ST elevation V1–V2).

## 6. Monitoring standards (current)
- **Association of Anaesthetists: Recommendations for standards of monitoring during anaesthesia and recovery (2021)** (the podcast cites the 4th edition, 2007; it has been replaced).
  - **Induction and maintenance**: **pulse oximetry**, **NIBP**, **ECG**, **airway gases (O₂, CO₂, volatile agent)** and **airway pressure** are essential; **quantitative neuromuscular monitoring** whenever an NMBA is used (from induction to recovery); **processed EEG** when TIVA is used with NMBAs; **temperature** (for all except very short cases).
  - Monitoring must be **applied before induction** and continued until **recovery** from anaesthesia; the anaesthetist must be **present** throughout.
  - **Recovery**: pulse oximetry, NIBP, and **capnography if an airway device is in place**; ECG, nerve stimulator and temperature **immediately available** (and used as needed).
  - **Regional anaesthesia, sedation and transfer**: pulse oximetry, NIBP, ECG as minimum; **capnography** for moderate or deep sedation.
- **Peri-operative ECG** is primarily for **rhythm** and **rate**; ischaemia detection is limited (monitoring filters, lead choice). **Automated ST-segment analysis** can help in high-risk patients.

## 7. Artefacts and interference
| Artefact | Cause | Remedy |
|---|---|---|
| **50 Hz mains** | Capacitive/inductive coupling, poor electrode contact | Shielded twisted leads, CMRR, notch filter, good contact |
| **Baseline wander** | Respiration, movement, drying electrodes | High-pass filter, good electrode placement |
| **Muscle (EMG) noise** | Shivering, tremor | Warmth, place electrodes over bone, low-pass filter |
| **Diathermy** | High-frequency, high-voltage interference | Filters, pause, bipolar diathermy |
| **False ST changes** | Monitoring-mode filter, lead position | Use diagnostic mode |
| **Pacing spikes miscounted** | Double-counting rate | Pacemaker detection mode |

## 8. Compare and contrast: monitoring vs diagnostic mode
| Feature | Monitoring mode | Diagnostic mode |
|---|---|---|
| Bandwidth | **0.5–40 Hz** | **0.05–150 Hz** |
| Baseline wander | Reduced | More |
| ST segment fidelity | **Poor** (can create or hide ST shifts) | **Accurate** |
| Muscle/mains noise | Reduced | More |
| Use | Theatre rhythm monitoring | 12-lead diagnosis, ST analysis |

## 9. Viva practice
- **Q:** What equipment is needed to display an ECG? **A:** Ag/AgCl electrodes, shielded leads, an isolated differential amplifier with high input impedance and CMRR, filters, and a display or recorder; no transducer is needed.
- **Q:** Why silver/silver chloride electrodes? **A:** They are non-polarisable with a stable half-cell potential, so baseline drift and artefact are minimised.
- **Q:** Which lead is best for detecting arrhythmias and why? **A:** Lead II, because it lies along the axis of atrial depolarisation and shows the largest P waves.
- **Q:** Describe CM5. **A:** RA electrode on the manubrium, LA electrode at V5, third electrode on the left shoulder; lead I selected; detects most LV ischaemia.
- **Q:** What is the difference between monitoring and diagnostic modes? **A:** Monitoring 0.5–40 Hz reduces artefact but distorts ST segments; diagnostic 0.05–150 Hz preserves ST and QRS detail.
- **Q:** What are the minimum monitoring standards? **A:** Association of Anaesthetists 2021: SpO₂, NIBP, ECG, airway gases and pressure for all anaesthetics, plus quantitative NMB monitoring with NMBAs, processed EEG with TIVA and NMBAs, temperature; capnography in recovery with an airway device.
- **Q:** Interpret this ECG. **A:** State details, check calibration and speed, then rate, rhythm, axis, P, PR, QRS, ST, T, QT, extra waves and patterns; give a diagnosis and clinical action.

## 10. Traps
- Calibration is **10 mm per mV**, not "1 mm per cm".
- **J waves are seen in hypothermia**, not hyperthermia.
- **RVH** shows a **dominant R in V1**.
- Anterior leads are **V1–V4**; leads I and aVL are high lateral.
- Posterior leads (V7–V9) are for **posterior** MI; **V4R** is for **RV** infarction.
- Lead II's advantage is alignment with the **P-wave axis** (not "across the left atrium").
- The 2007 monitoring standards are superseded by the **2021** edition.
- **Monitoring-mode filtering can create false ST depression/elevation**.

## 11. Rapid recall
- ECG amplitude **~1 mV**; frequency **0.05–150 Hz**.
- Paper **25 mm/s**; **10 mm = 1 mV**; small square **0.04 s**, large **0.2 s**.
- Rate = **300 / large squares**.
- PR **0.12–0.20 s**; QRS **< 0.12 s**; QTc **< 440/460 ms**.
- Axis **−30° to +90°**.
- LVH: **SV1 + RV5/6 > 35 mm**.
- CM5 detects **~80–90%** of LV ischaemia.
- Monitoring standards: **Association of Anaesthetists 2021**.

## MCQs

### 1. ECG equipment:
- T :: Silver/silver chloride electrodes minimise polarisation :: They have a stable half-cell potential.
- F :: An ECG requires a transducer to convert the signal :: The cardiac signal is already electrical.
- T :: A differential amplifier with high CMRR reduces mains interference :: Signals common to both inputs are rejected.
- F :: Monitoring mode has a bandwidth of 0.05–150 Hz :: That is diagnostic mode; monitoring is 0.5–40 Hz.
- T :: Monitoring mode filters can produce false ST changes :: The higher low-frequency cut-off distorts the ST segment.

### 2. ECG leads:
- T :: Lead II is commonly used for arrhythmia detection :: It shows the largest P waves.
- T :: The augmented leads compare one limb electrode with the average of the other two :: aVR, aVL and aVF.
- F :: The anterior leads are I, II, V1 and V2 :: Anterior leads are V1–V4.
- T :: CM5 is displayed by selecting lead I :: RA on manubrium and LA at V5.
- F :: Posterior leads V7–V9 are used to detect right ventricular infarction :: They detect posterior MI; V4R detects RV infarction.

### 3. Normal ECG values:
- T :: The PR interval is 0.12–0.20 s :: Three to five small squares.
- T :: The QRS duration is less than 0.12 s :: Broad complexes suggest bundle branch block or ventricular origin.
- F :: Calibration is 1 mm per mV :: Standard calibration is 10 mm per mV.
- T :: Heart rate can be calculated as 300 divided by the number of large squares between R waves :: At 25 mm/s, 300 large squares pass per minute.
- F :: The normal QRS axis is −90° to −30° :: Normal is −30° to +90°.

### 4. ECG abnormalities:
- T :: J (Osborn) waves occur in hypothermia :: Prominent at the J point.
- F :: U waves are characteristic of hyperkalaemia :: U waves are typical of hypokalaemia; hyperkalaemia gives peaked T waves.
- T :: Delta waves suggest Wolff–Parkinson–White syndrome :: Pre-excitation via an accessory pathway with short PR.
- T :: Droperidol and ondansetron can prolong the QT interval :: Risk of torsade de pointes.
- F :: S1Q3T3 is the commonest ECG finding in pulmonary embolism :: Sinus tachycardia is the commonest.

### SBA: During laparoscopic surgery, a patient's 3-lead monitor shows 2 mm ST depression in lead II. The 12-lead ECG in diagnostic mode is normal. What is the most likely explanation?
- A :: Subendocardial ischaemia
- B :: Monitoring-mode filter artefact
- C :: Hypokalaemia
- D :: Digoxin effect
- E :: Posterior MI
- Answer :: B :: The high-pass filter in monitoring mode (0.5 Hz) can distort the ST segment, producing apparent ST changes not seen in diagnostic mode.

### SBA: Which electrode configuration is best for detecting left ventricular ischaemia with a 3-electrode monitor?
- A :: Standard lead II
- B :: Standard lead III
- C :: CM5 (lead I selected)
- D :: aVR
- E :: Lead I with standard limb positions
- Answer :: C :: CM5 places the positive electrode at V5 and the negative on the manubrium, detecting ~80–90% of LV ischaemia.

### SBA: Which of the following is essential monitoring for all patients during maintenance of general anaesthesia under the 2021 Association of Anaesthetists standards?
- A :: Invasive arterial pressure
- B :: Processed EEG in all patients
- C :: Airway gases including CO₂ and volatile agent
- D :: Central venous pressure
- E :: Cardiac output
- Answer :: C :: Pulse oximetry, NIBP, ECG, airway gases and airway pressure are essential; processed EEG is required for TIVA with NMBAs.

## Flashcards
- ECG signal size and bandwidth :: ~1 mV; 0.05–150 Hz.
- Best electrode material :: Ag/AgCl (non-polarisable).
- Monitoring vs diagnostic bandwidth :: 0.5–40 Hz vs 0.05–150 Hz.
- Calibration and paper speed :: 10 mm/mV; 25 mm/s.
- Lead for rhythm :: Lead II (P wave axis).
- CM5 configuration :: RA manubrium, LA V5, select lead I.
- Inferior / anterior / lateral leads :: II, III, aVF / V1–V4 / I, aVL, V5–V6.
- Posterior leads :: V7–V9 (posterior MI); V4R for RV MI.
- Einthoven's law :: I + III = II.
- Wilson central terminal :: Average of RA, LA and LL: reference for V leads.
- PR / QRS / QTc normal :: 0.12–0.20 s / < 0.12 s / < 440 ms (men), < 460 ms (women).
- LVH voltage criteria :: SV1 + RV5/6 > 35 mm (Sokolow–Lyon).
- RVH sign :: Dominant R in V1, right axis deviation.
- J waves :: Hypothermia.
- U waves :: Hypokalaemia.
- QT-prolonging anaesthetic drugs :: Ondansetron, droperidol, haloperidol, sevoflurane, macrolides.
- Monitoring standards :: Association of Anaesthetists 2021: SpO₂, NIBP, ECG, airway gases, airway pressure; NMB monitoring with NMBAs; pEEG with TIVA + NMBA.
- EASI system :: 5 electrodes deriving a 12-lead ECG.
