# Pulse Oximetry

## Gist

A **pulse oximeter** estimates **arterial haemoglobin O₂ saturation (SpO₂)** non-invasively. A probe has **two LEDs**, **red (660 nm)** and **infrared (940 nm)**, and a **photodetector**. **Deoxyhaemoglobin** absorbs more **red** light; **oxyhaemoglobin** absorbs more **infrared**. The oximeter isolates the **pulsatile (AC, arterial)** component from the **non-pulsatile (DC: tissue, venous, capillary)** component and calculates the **ratio of ratios** **R = (AC₆₆₀/DC₆₆₀)/(AC₉₄₀/DC₉₄₀)**. It converts R to SpO₂ using an **empirical calibration curve** from **healthy volunteers** (R ≈ 0.4 → 100%; R = 1 → ~85%). Accuracy is about **±2–3% between 70 and 100%**. Important errors: **poor perfusion and motion**, **dyshaemoglobins** (**COHb over-reads**; **MetHb drives SpO₂ to ~85%**), **dyes** (**methylene blue**), **venous pulsation**, **ambient light**, nail varnish, and **skin pigmentation** (SpO₂ **over-estimates** SaO₂ in darker skin, causing **occult hypoxaemia**; podcast's "skin colour has no effect" is outdated). Pulse oximetry is a **mandatory** monitor for anaesthesia, sedation and recovery.

| Factor | Effect on SpO₂ | Mechanism |
|---|---|---|
| **Carbon monoxide (COHb)** | **Falsely high** (reads COHb as O₂Hb) | COHb absorbs red light like O₂Hb |
| **Methaemoglobin (MetHb)** | **Tends towards 85%** (falsely low when SaO₂ high, high when SaO₂ low) | MetHb absorbs equally at 660 and 940 nm (R → 1) |
| **Methylene blue** | **Falsely low** (marked, transient) | Absorbs strongly at ~660 nm |
| **Indocyanine green, indigo carmine, isosulfan/patent blue** | Falsely low (less than methylene blue) | Absorb near 660–805 nm |
| **Skin pigmentation (darker skin)** | **Over-estimates** (occult hypoxaemia, especially SaO₂ < 88–90%) | Calibration on lighter-skinned volunteers, melanin absorption |
| **Nail varnish (blue, green, black)** | Falsely low (or failure) | Absorbs at 660 nm; place probe sideways or remove |
| **Venous pulsation** (TR, high PEEP, tight probe, dependent limb) | **Falsely low** | Venous blood detected as pulsatile |
| **Low perfusion, vasoconstriction, cold, hypotension** | Unreliable/no signal | Small AC component (normally 1–5% of total) |
| **Motion, shivering** | Artefact (false low) | Noise in AC signal |
| **Ambient light** (fluorescent, xenon, infrared heaters) | Artefact | Detector saturation (corrected by off-phase measurement) |
| **Diathermy** | Interference | Electromagnetic noise |
| **Severe anaemia (Hb < ~5 g/dL)** | Less accurate at low SaO₂ | Low signal |
| **Bilirubin, HbF, polycythaemia, sickle cell (HbS)** | **No significant effect** | Similar absorbance at 660/940 nm |
| **Arrhythmias (AF)** | Irregular signal; may under-read or fail | Variable pulse amplitude |

## 1. Components
- **Probe** (finger, toe, ear lobe, nose, forehead reflectance probes; neonatal wrap probes):
  - **Two LEDs** emitting **660 nm (red)** and **940 nm (infrared)** (narrow bandwidth, not strictly monochromatic).
  - **Photodetector** (photodiode) on the opposite side (**transmission**) or same side (**reflectance**, forehead).
- **Microprocessor**: sequences the LEDs, separates AC/DC components, filters noise, calculates SpO₂ and pulse rate; displays a **plethysmographic waveform**, **SpO₂**, **pulse rate**, often **perfusion index (PI)**.
- **LED sequence**: **red on → infrared on → both off** (ambient light measurement), repeated **hundreds of times per second** (~**480 Hz–1 kHz**) so the signal tracks arterial pulsation and subtracts ambient light.

## 2. Beer–Lambert law
- **Beer's law**: absorbance is **proportional to the concentration** of the absorbing substance (transmitted intensity **falls exponentially** as concentration increases). (The podcast's phrasing "absorption decreases exponentially as concentration increases" is incorrect: **transmitted light** decreases.)
- **Lambert's law**: absorbance is **proportional to path length** (transmitted intensity falls exponentially with distance travelled).
- **Combined**: **I = I₀ e^(−εcd)**; **absorbance A = log(I₀/I) = εcd** (ε = extinction coefficient at that wavelength, c = concentration, d = path length).
- In tissue, light is also **scattered**, so the law is not obeyed exactly. That is why oximeters use **empirical calibration**, not pure Beer–Lambert calculation.

## 3. Absorption spectra and isosbestic points
- **At 660 nm (red)**: **deoxyhaemoglobin (HHb) absorbs ~10× more** than oxyhaemoglobin (O₂Hb). Oxygenated blood looks red because it transmits red light.
- **At 940 nm (infrared)**: **O₂Hb absorbs more** than HHb.
- **Isosbestic point**: wavelength at which two substances have the **same absorbance**. For O₂Hb and HHb: **805 nm** (near-infrared; the main one quoted) and several in the visible range (~**506, 522, 548, 569, 586–590 nm**). (The podcast states 519 nm is "in the red spectrum": wavelengths around 520 nm are **green**.)
- **Use**: absorbance at an isosbestic point is **independent of saturation** and depends only on **total Hb**. It was used as a reference in **older oximeters** and in **dye dilution** (indocyanine green at 805 nm), and for total Hb measurement.

## 4. How SpO₂ is calculated
- Total absorbance = **DC** (constant: tissue, bone, venous and capillary blood, non-pulsatile arterial blood) + **AC** (pulsatile arterial blood, ~**1–5%** of signal).
- The oximeter computes the **ratio of ratios**: **R = (AC₆₆₀/DC₆₆₀) / (AC₉₄₀/DC₉₄₀)**. Normalising by DC cancels skin, tissue and path-length effects.
- **Calibration**: R is converted to SpO₂ with a **lookup table** derived from **healthy volunteers** breathing hypoxic mixtures down to **SaO₂ ~70–75%** (co-oximetry reference). **R ≈ 0.4–0.5 → ~100%**, **R = 1.0 → ~85%**, **R ≈ 2.0 → ~50%** (extrapolated).
- **Functional saturation** (what pulse oximeters estimate) = O₂Hb / (O₂Hb + HHb). **Fractional saturation** (co-oximetry) = O₂Hb / total Hb including COHb and MetHb.
- **Averaging**: readings averaged over **~3–15 s** (configurable).

## 5. Advantages
- **Non-invasive**, **continuous**, **simple**, cheap, portable, no calibration by user, **pulse rate** and **perfusion** information (waveform).
- Detects **hypoxaemia** before cyanosis (cyanosis needs ~**50 g/L deoxygenated Hb**, i.e. SaO₂ ~80–85% at normal Hb).
- **Mandatory** monitoring: **Association of Anaesthetists 2021** (anaesthesia, sedation, recovery, transfer); **WHO Surgical Safety Checklist** (Lifebox).
- **Plethysmographic variability** (PVI) can indicate fluid responsiveness in ventilated patients.

## 6. Limitations
- **Accuracy**: **±2–3%** (1 standard deviation; ISO 80601-2-61 requires A_rms ≤ 4%) for **SaO₂ 70–100%**; **unreliable below ~70%** because calibration is extrapolated.
- **Measures saturation, not oxygenation or delivery**: no information about **PaO₂** on the flat part of the ODC (PaO₂ can fall from 60 to 12 kPa with SpO₂ still ~97%), **Hb concentration**, **cardiac output** or **tissue O₂ delivery**; does not detect **hypoventilation** when receiving supplemental O₂ (use capnography).
- **Lag**: response time depends on site and averaging: **ear lobe ~10–20 s**, **finger ~30–60 s** or longer with vasoconstriction (podcast: > 60 s). Reflects **central** desaturation late.
- **Signal problems**: low perfusion, **motion**, **arrhythmia**, **venous pulsation**, ambient light, **diathermy**, **MRI** (special probes).
- **Dyshaemoglobins and dyes**: see table. **CO poisoning**: SpO₂ normal or high despite severe hypoxia; use **co-oximetry** or **multiwavelength SpCO** devices.
- **Skin pigmentation**: **over-estimation** in patients with darker skin, more marked in **hypoxaemia** (**Sjoding et al., NEJM 2020**: occult hypoxaemia ~3× more frequent in Black patients). **UK Independent Review of Equity in Medical Devices (2024)**, **NHS Race and Health Observatory**, **MHRA** and **FDA** guidance: be aware, check **arterial blood gases** when decisions depend on SpO₂ (e.g. targeted O₂ therapy, ICU admission), and use **trends**.
- **Probe hazards**: **pressure injury**, **burns** (especially neonates, poor perfusion, MRI with non-compatible probes); rotate sites regularly.
- **Severe anaemia** reduces accuracy at low saturations.

## 7. Advanced and multi-wavelength oximetry
- **Signal extraction technology (Masimo SET)**: adaptive filtering to reduce motion and low-perfusion artefact.
- **Multi-wavelength (Rainbow) pulse co-oximetry**: **SpCO**, **SpMet**, **SpHb** (total Hb; limited accuracy).
- **Perfusion index (PI)**: AC/DC × 100 (normal ~0.2–20%); rises with **sympathectomy** (successful regional block).
- **Pleth variability index (PVI)**: respiratory variation in pleth amplitude (fluid responsiveness).
- **Reflectance oximetry** (forehead): less affected by peripheral vasoconstriction.
- **Cerebral oximetry (NIRS)**: regional saturation (venous-weighted), different principle (spatial resolution).

## 8. Compare and contrast: pulse oximetry vs co-oximetry
| Feature | Pulse oximetry | Co-oximetry (blood gas analyser) |
|---|---|---|
| Invasive | No | Yes (blood sample) |
| Continuous | Yes | No |
| Wavelengths | 2 (660, 940 nm) | 4–128 |
| Measures | **Functional** SpO₂ | **Fractional** SaO₂, O₂Hb, HHb, COHb, MetHb |
| COHb | Reads as O₂Hb (over-reads) | Measured accurately |
| MetHb | Drives reading to ~85% | Measured |
| Skin pigmentation | Over-estimates in dark skin | Not affected |
| Use | Monitoring | Diagnosis, gold standard |

## 9. Viva practice
- **Q:** What are the components of a pulse oximeter? **A:** A probe with two LEDs (660 nm red, 940 nm infrared) and a photodetector, plus a microprocessor and display.
- **Q:** State Beer's and Lambert's laws. **A:** Beer: absorbance ∝ concentration; Lambert: absorbance ∝ path length; combined A = εcd (transmitted intensity falls exponentially).
- **Q:** How does the oximeter calculate saturation? **A:** It sequences the LEDs, measures pulsatile (AC) and non-pulsatile (DC) absorbance at each wavelength, computes R = (AC/DC)₆₆₀/(AC/DC)₉₄₀ and converts it to SpO₂ with an empirical calibration curve.
- **Q:** What is an isosbestic point? **A:** A wavelength at which O₂Hb and HHb absorb equally (805 nm and several visible points ~590 nm); absorbance there is independent of saturation.
- **Q:** What are the limitations? **A:** Accuracy only ±2–3% above 70%; poor perfusion, motion, arrhythmia; dyshaemoglobins and dyes; venous pulsation; ambient light; skin pigmentation over-estimation; lag; does not measure PaO₂, content or delivery; probe burns.
- **Q:** What happens with CO poisoning and methaemoglobinaemia? **A:** COHb reads as O₂Hb, so SpO₂ is falsely high. MetHb absorbs equally at both wavelengths (R ≈ 1), so SpO₂ tends towards 85%.
- **Q:** Is it a fast monitor? **A:** No: averaging and circulation time mean finger probes lag 30–60 s or more behind central desaturation; ear probes respond faster.

## 10. Traps
- Podcast errors: "isobestic" is **isosbestic**; "519 nm in the red spectrum" (green light); "Hypopofusion" is **hypoperfusion**; "pores with both diodes off" is **pause**; "crackly" is **quickly**; "pressure source" is **pressure sores**.
- **Skin colour does affect accuracy** (over-estimation in darker skin): the podcast's statement is outdated.
- **Beer's law**: transmitted intensity, not absorbance, decreases exponentially with concentration.
- **MetHb** gives SpO₂ ~**85%**, not simply "falsely low".
- **Bilirubin, HbF, sickle cell** do not significantly affect SpO₂.
- **Normal SpO₂ with supplemental O₂ does not exclude hypoventilation**.

## 11. Rapid recall
- LEDs **660 nm (red)** and **940 nm (IR)**.
- HHb absorbs more at **660**; O₂Hb more at **940**.
- Isosbestic **805 nm** (also ~590 nm and others in visible).
- R ≈ **0.4 → 100%**; **R = 1 → 85%**.
- Accuracy **±2–3%** for **70–100%**.
- AC component **1–5%** of signal.
- Finger lag **30–60 s**; ear **10–20 s**.
- COHb → falsely **high**; MetHb → **85%**; methylene blue → falsely **low**.
- Cyanosis at ~**50 g/L** deoxy-Hb.

## MCQs

### 1. Pulse oximetry:
- T :: Uses light at 660 nm and 940 nm :: Red and infrared LEDs.
- T :: Deoxyhaemoglobin absorbs more red light than oxyhaemoglobin :: About ten times more at 660 nm.
- F :: Measures fractional saturation :: It estimates functional saturation; co-oximetry measures fractional saturation.
- T :: Uses an empirically derived calibration curve :: From healthy volunteers.
- F :: Is accurate down to 30% saturation :: Accuracy is poor below about 70%.

### 2. Causes of a falsely high or misleading SpO₂ include:
- T :: Carbon monoxide poisoning :: COHb is read as oxyhaemoglobin.
- T :: Darker skin pigmentation :: SpO₂ over-estimates SaO₂, causing occult hypoxaemia.
- F :: Methylene blue :: It causes a falsely low reading.
- F :: Hyperbilirubinaemia :: Bilirubin does not significantly affect SpO₂.
- T :: Methaemoglobinaemia when true saturation is low :: SpO₂ tends towards 85% whatever the true value.

### 3. The Beer–Lambert law:
- T :: States that absorbance is proportional to concentration :: Beer's law.
- T :: States that absorbance is proportional to path length :: Lambert's law.
- F :: Is followed exactly in tissue :: Scattering means empirical calibration is required.
- T :: Implies transmitted intensity falls exponentially :: I = I₀e^(−εcd).
- F :: Means absorbance is independent of wavelength :: The extinction coefficient depends on wavelength.

### 4. Isosbestic points:
- T :: Are wavelengths where oxy- and deoxyhaemoglobin absorb equally :: Definition.
- T :: Include 805 nm :: Near-infrared isosbestic point.
- F :: Are used as the main measuring wavelengths in modern pulse oximeters :: Modern devices use 660 and 940 nm; isosbestic points served as references in older devices.
- T :: Absorbance at an isosbestic point depends on total haemoglobin :: Independent of saturation.
- F :: Occur only in the ultraviolet spectrum :: They occur in the visible and near-infrared ranges.

### SBA: A patient rescued from a house fire has SpO₂ 99% on air but is confused. What is the most appropriate next investigation?
- A :: Repeat pulse oximetry on the ear
- B :: Arterial blood gas with co-oximetry
- C :: Chest X-ray
- D :: CT head
- E :: Capnography
- Answer :: B :: COHb is read as O₂Hb; co-oximetry measures COHb and true O₂Hb.

### SBA: After methylene blue is given during parathyroid surgery, SpO₂ falls from 99% to 88% with normal capnography and airway pressures. What is the most likely explanation?
- A :: Bronchospasm
- B :: Pulmonary embolism
- C :: Dye interference with the oximeter
- D :: Methaemoglobinaemia from local anaesthetic
- E :: Oesophageal intubation
- Answer :: C :: Methylene blue absorbs at 660 nm, transiently giving a falsely low SpO₂.

### SBA: A patient with dapsone-induced methaemoglobinaemia (MetHb 30%) has SpO₂ of about:
- A :: 100%
- B :: 95%
- C :: 85%
- D :: 70%
- E :: 50%
- Answer :: C :: MetHb absorbs equally at 660 and 940 nm, driving R towards 1 and SpO₂ towards 85%.

## Flashcards
- Pulse oximeter wavelengths :: 660 nm (red) and 940 nm (infrared).
- Which Hb absorbs more at 660 nm? :: Deoxyhaemoglobin.
- Which Hb absorbs more at 940 nm? :: Oxyhaemoglobin.
- Beer–Lambert law :: A = εcd; transmitted light falls exponentially with concentration and path length.
- Ratio of ratios :: R = (AC/DC)₆₆₀ / (AC/DC)₉₄₀; R ≈ 0.4 → 100%, R = 1 → 85%.
- Isosbestic point :: Wavelength of equal absorbance (805 nm; ~590 nm).
- Accuracy :: ±2–3% for SaO₂ 70–100%.
- Pulsatile component :: ~1–5% of total signal.
- Both LEDs off phase :: Measures and subtracts ambient light.
- COHb effect :: Falsely high SpO₂.
- MetHb effect :: SpO₂ → ~85%.
- Methylene blue :: Falsely low SpO₂.
- Skin pigmentation :: Over-estimates SpO₂ (occult hypoxaemia; Sjoding 2020).
- No effect on SpO₂ :: Bilirubin, HbF, HbS, polycythaemia.
- Functional vs fractional saturation :: O₂Hb/(O₂Hb + HHb) vs O₂Hb/total Hb.
- Response time :: Ear 10–20 s; finger 30–60 s or more.
- Cyanosis threshold :: ~50 g/L deoxygenated Hb.
