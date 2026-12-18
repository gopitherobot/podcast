# pH and CO₂ Measurement

## Gist

**pH** is the **negative log₁₀ of the hydrogen ion activity (concentration)**: **pH = −log₁₀[H⁺]**. A fall of **1 pH unit** means a **10-fold rise** in [H⁺]; normal arterial pH **7.40 = [H⁺] 40 nmol/L** (range 7.35–7.45 = 45–35 nmol/L). Blood gas analysers measure **pH** with a **glass pH electrode** (an **ion-selective electrode**: H⁺-sensitive glass, internal **Ag/AgCl** electrode in buffer, plus a **reference electrode**, calomel or Ag/AgCl, in KCl). The potential difference follows the **Nernst equation** (~**61.5 mV per pH unit at 37 °C**). **PCO₂** is measured with the **Severinghaus electrode**: a **modified pH electrode** behind a **CO₂-permeable membrane** (PTFE/silicone) with a **bicarbonate** film. CO₂ diffuses in, forms **H₂CO₃ → H⁺ + HCO₃⁻**, and the pH change is proportional to **log PCO₂**. It is **slow (2–3 min)**, needs **37 °C**, **two-point calibration** and **membrane care**. PCO₂ can also be estimated **in vivo** by **transcutaneous** (heated Severinghaus electrode), **intravascular** (optode) and **end-tidal** (capnography) methods.

| Electrode | Measures | Principle | Key details |
|---|---|---|---|
| **Glass pH electrode** | pH | Potential across **H⁺-sensitive glass** | Ag/AgCl internal + calomel/Ag-AgCl reference; 37 °C; buffers 6.841 and 7.383 |
| **Severinghaus** | **PCO₂** | CO₂ → H⁺ via HCO₃⁻; glass pH electrode | **Membrane permeable to CO₂, not H⁺**; 2–3 min |
| **Clark** (polarographic) | **PO₂** | O₂ reduced at **platinum cathode** (−0.6 V) | Current ∝ PO₂ (see Oxygen Measurement) |
| **Transcutaneous** | tcPCO₂ (± tcPO₂) | Heated Severinghaus (± Clark) | Skin **42–45 °C**; burns; slow |

## 1. pH and [H⁺]
| pH | [H⁺] (nmol/L) |
|---|---|
| 6.8 | 160 |
| 7.0 | 100 |
| 7.1 | 80 |
| 7.2 | 63 |
| 7.3 | 50 |
| **7.4** | **40** |
| 7.5 | 32 |
| 7.6 | 25 |
| 8.0 | 10 |
| 9.0 | 1 |
- **Rule of thumb**: between pH 7.2 and 7.5, **[H⁺] ≈ 80 − (decimal digits of pH)** (e.g. pH 7.30 → 50 nmol/L).
- Logarithmic scale **compresses** large changes: pH 7.4 → 7.1 doubles [H⁺].
- **Henderson–Hasselbalch**: **pH = 6.1 + log₁₀([HCO₃⁻] / (0.23 × PCO₂ kPa))** (0.03 if PCO₂ in mmHg). Links pH, PCO₂ and HCO₃⁻ (the analyser **calculates HCO₃⁻** from measured pH and PCO₂).

## 2. The pH (glass) electrode
- **Measuring electrode**: **silver/silver chloride (Ag/AgCl)** wire in a **buffer solution of constant pH**, inside a bulb of **H⁺-sensitive glass** (sodium/lithium silicate glass) in contact with the sample.
- **Reference electrode**: **mercury/mercurous chloride (calomel, Hg/Hg₂Cl₂)** or Ag/AgCl in **saturated KCl**, connected to the sample through a **porous plug/membrane (salt bridge)**; it maintains a **constant potential**.
- **Principle**: H⁺ exchange at the **glass surfaces** creates a **potential difference** across the glass proportional to the **pH difference** between sample and internal buffer (**Nernst equation**: ~**61.5 mV per pH unit at 37 °C**). A **high-impedance voltmeter** measures it.
- **Calibration**: **two-point** with **phosphate buffers** of known pH (typically **pH 6.841** and **7.383**) to set **offset** and **slope**; regular automatic calibration in modern analysers.
- **Problems**:
  - **Temperature**: must be kept at **37 °C** (thermostatically controlled water or metal block). pH of a sample **falls ~0.015 per °C rise**; Nernst slope also temperature dependent.
  - **Protein deposition** on the glass → clean regularly.
  - **Membrane/glass damage**, **air bubbles**, **clotting**.
  - **Sample errors**: **heparin excess** (acidic, dilution → lower PCO₂ and HCO₃⁻), **air bubbles** (PCO₂ falls, PO₂ moves towards ~20 kPa), **delay** (cell metabolism: PO₂ falls, PCO₂ rises, pH falls, especially with **leucocytosis**); analyse within **10–15 min** at room temperature or on ice.

## 3. The Severinghaus (CO₂) electrode
- **Principle**: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻; the **change in pH** of a bicarbonate solution is proportional to **log PCO₂**.
- **Construction**:
  - **Glass pH electrode** + **Ag/AgCl reference electrode** in one probe.
  - A **nylon mesh (spacer)** soaked in **sodium bicarbonate** solution over the glass.
  - **Outer membrane** (**PTFE/Teflon** or **silicone rubber**) **permeable to CO₂** but **impermeable to H⁺**, HCO₃⁻, cells and plasma. (Otherwise blood pH would be measured directly.)
- **Operation**: CO₂ diffuses from the sample through the membrane into the bicarbonate film → H⁺ produced → glass electrode senses pH change → output **calibrated in kPa**.
- **Advantages**: **accurate** (±0.1 kPa), **stable**.
- **Disadvantages**: **slow response (2–3 min)** because CO₂ must diffuse and hydrate (**carbonic anhydrase** in the bicarbonate solution can speed this); **membrane damage**; protein deposits; **37 °C** required; **two-point calibration with gases** of known PCO₂ (e.g. **5%** and **10% CO₂**).

## 4. In vivo CO₂ measurement
| Method | Principle | Advantages | Disadvantages |
|---|---|---|---|
| **Transcutaneous (tcPCO₂)** | **Heated Severinghaus** electrode on skin (**42–45 °C**) with thermistor; increases capillary blood flow ("arterialises") | **Continuous**, non-invasive; neonates, sleep studies, NIV, sedation | **tcPCO₂ > PaCO₂** (heating raises local CO₂ production and reduces solubility; corrected by algorithm); **burns** (move site every 4–8 h); slow; poor correlation with **shock/vasoconstriction**, oedema, thick skin |
| **Combined SpO₂/tcPCO₂** (e.g. SenTec ear-clip) | As above + oximetry | Continuous ventilation and oxygenation | Calibration, drift |
| **Intravascular** (e.g. Paratrend) | **Fibreoptic optodes**: fluorescent dyes change with pH/PCO₂/PO₂ | Continuous arterial gases | Expensive, clotting, drift; largely discontinued |
| **End-tidal (capnography)** | **Infrared absorption** (4.26 µm) | Continuous, breath-by-breath | **PaCO₂–EtCO₂ gradient** normally **0.3–0.7 kPa**; widens with **dead space** (PE, low cardiac output, COPD, ARDS) |

- **Transcutaneous PO₂** uses a heated **Clark** electrode: accurate in **neonates** (thin skin) but underestimates PaO₂ in adults.

## 5. Temperature correction: alpha-stat vs pH-stat
- Analysers measure at **37 °C**; in a **hypothermic** patient the in vivo **PCO₂ is lower** (higher CO₂ solubility) and **pH higher**.
- **Alpha-stat**: interpret values **uncorrected (at 37 °C)**; keeps the ionisation of **imidazole groups (histidine)** constant, preserving enzyme function and **cerebral autoregulation**. Preferred in **adult** cardiopulmonary bypass with moderate hypothermia.
- **pH-stat**: values **corrected** to patient temperature and kept at pH 7.4/PCO₂ 5.3 kPa by **adding CO₂** → cerebral **vasodilatation**, more even cooling; used in **paediatric** deep hypothermic circulatory arrest.

## 6. Compare and contrast: pH electrode vs Severinghaus electrode
| Feature | pH electrode | Severinghaus electrode |
|---|---|---|
| Measures | [H⁺] of sample | PCO₂ (via H⁺ in bicarbonate film) |
| Contact with sample | **Glass directly in contact** | Separated by **CO₂-permeable membrane** |
| Internal solution | Buffer (constant pH) | **Bicarbonate** in nylon mesh |
| Response time | Fast (seconds) | **Slow (2–3 min)** |
| Calibration | **Two buffer solutions** | **Two gases** of known PCO₂ |
| Output relationship | Linear with pH | Linear with **log PCO₂** |
| Temperature | 37 °C | 37 °C |

## 7. Viva practice
- **Q:** Define pH. **A:** The negative logarithm to base 10 of the hydrogen ion concentration (activity); pH 7.4 = 40 nmol/L.
- **Q:** Draw and describe a pH electrode. **A:** Ag/AgCl electrode in buffer inside H⁺-sensitive glass, plus a calomel reference in KCl; a potential proportional to the pH difference across the glass is measured (~61.5 mV/pH unit at 37 °C).
- **Q:** How is it calibrated? **A:** Two-point with buffers of known pH (6.841 and 7.383).
- **Q:** What is the Severinghaus electrode? **A:** A modified pH electrode with a bicarbonate film behind a CO₂-permeable, H⁺-impermeable membrane; the pH change is proportional to log PCO₂.
- **Q:** Why is it slow? **A:** CO₂ must diffuse through the membrane and hydrate to carbonic acid; carbonic anhydrase speeds this.
- **Q:** How else can CO₂ be measured in vivo? **A:** Transcutaneous heated Severinghaus electrode, intravascular optodes, and end-tidal infrared capnography.
- **Q:** Why must the electrodes be at 37 °C? **A:** Gas solubility, dissociation constants and the Nernst slope are temperature dependent.
- **Q:** What are common sampling errors? **A:** Air bubbles, excess heparin, delayed analysis, venous contamination.

## 8. Traps
- Podcast transcription errors: "severing house" is **Severinghaus**, "Artorial" is **arterial**, "by carbonate" is **bicarbonate**, "calmed dioxide" is **carbon dioxide**, "carbonic and hydrates" is **carbonic anhydrase**.
- The podcast's calibration description is muddled: calibration uses **two buffers of known pH** to set the **offset and slope**.
- The Severinghaus membrane is **impermeable to H⁺**; only CO₂ crosses.
- **Transcutaneous PCO₂ reads higher** than PaCO₂; modern devices correct for this.
- Hypothermia **lowers** in vivo PCO₂ and **raises** pH (higher CO₂ solubility).
- Bicarbonate on a blood gas is **calculated**, not measured.
- **Normal PaCO₂–EtCO₂ gradient** is about **0.5 kPa**, increasing with dead space.

## 9. Rapid recall
- pH 7.4 = **40 nmol/L**; pH 7.0 = **100**; pH 7.1 = **80**.
- Nernst slope **~61.5 mV/pH unit** at 37 °C.
- pH calibration buffers **6.841** and **7.383**.
- Severinghaus response **2–3 min**; calibration gases **5% and 10% CO₂**.
- Transcutaneous electrode **42–45 °C**.
- pH falls **~0.015/°C** rise in sample temperature.
- Henderson–Hasselbalch: pH = **6.1 + log(HCO₃⁻ / 0.23 PCO₂)** (kPa).

## MCQs

### 1. Regarding pH:
- T :: pH 7.4 corresponds to a hydrogen ion concentration of 40 nmol/L :: Normal arterial value.
- T :: A fall of one pH unit is a tenfold rise in hydrogen ion concentration :: Logarithmic scale.
- F :: pH 7.1 corresponds to 60 nmol/L :: It is about 80 nmol/L.
- T :: pH is the negative log₁₀ of hydrogen ion activity :: Definition.
- F :: Bicarbonate is directly measured by a blood gas analyser :: It is calculated from pH and PCO₂.

### 2. The glass pH electrode:
- T :: Contains a silver/silver chloride electrode in a buffer solution :: Measuring electrode.
- T :: Uses a calomel or Ag/AgCl reference electrode :: In KCl solution.
- F :: Has a membrane permeable to CO₂ but not H⁺ :: That is the Severinghaus electrode.
- T :: Must be maintained at 37 °C :: Temperature affects the measured potential.
- T :: Is calibrated with two buffer solutions of known pH :: Two-point calibration.

### 3. The Severinghaus electrode:
- T :: Is a modified pH electrode :: Measures H⁺ from CO₂ hydration.
- T :: Contains a bicarbonate solution in a nylon mesh :: Spacer.
- T :: Has a response time of 2–3 minutes :: Diffusion and hydration.
- F :: Has a membrane permeable to hydrogen ions :: It is impermeable to H⁺.
- T :: Is calibrated with two gases of known PCO₂ :: E.g. 5% and 10% CO₂.

### 4. Transcutaneous CO₂ monitoring:
- T :: Uses a heated electrode :: 42–45 °C.
- T :: Usually reads higher than arterial PCO₂ :: Corrected by algorithm.
- T :: Carries a risk of skin burns :: Change site regularly.
- F :: Is accurate in shocked, vasoconstricted patients :: Poor skin perfusion reduces accuracy.
- T :: Provides continuous monitoring :: Useful in neonates and NIV.

### 5. Sampling errors in blood gas analysis:
- T :: Air bubbles lower PCO₂ :: Equilibration with air.
- T :: Excess liquid heparin lowers PCO₂ and bicarbonate :: Dilution.
- F :: Delayed analysis at room temperature raises PO₂ :: Cell metabolism lowers PO₂.
- T :: Leucocytosis accelerates fall in PO₂ in the syringe :: Leucocyte larceny.
- T :: Hypothermia without correction overestimates the patient's in vivo PCO₂ :: Analysed at 37 °C.

### SBA: Which feature allows the Severinghaus electrode to measure PCO₂ rather than blood pH?
- A :: Platinum cathode
- B :: Membrane permeable to CO₂ but not H⁺
- C :: Calomel reference electrode
- D :: Heating to 44 °C
- E :: Infrared light source
- Answer :: B :: Only CO₂ crosses; H⁺ is generated in the internal bicarbonate film.

### SBA: A blood gas shows pH 7.10. What is the approximate hydrogen ion concentration?
- A :: 40 nmol/L
- B :: 50 nmol/L
- C :: 63 nmol/L
- D :: 80 nmol/L
- E :: 100 nmol/L
- Answer :: D :: pH 7.1 ≈ 80 nmol/L.

### SBA: During adult cardiopulmonary bypass at 28 °C, alpha-stat management means:
- A :: Adding CO₂ to keep corrected PCO₂ at 5.3 kPa
- B :: Interpreting gases measured at 37 °C without temperature correction
- C :: Correcting pH to the patient's temperature
- D :: Increasing ventilation to lower PaCO₂
- E :: Using transcutaneous monitoring only
- Answer :: B :: Alpha-stat keeps histidine ionisation constant and preserves cerebral autoregulation.

### SBA: Why is the Severinghaus electrode slower than the pH electrode?
- A :: It is kept at a lower temperature
- B :: CO₂ must diffuse across a membrane and be hydrated to form H⁺
- C :: It uses a polarising voltage
- D :: It requires daily membrane replacement
- E :: It measures oxygen simultaneously
- Answer :: B :: Diffusion and the hydration reaction take 2–3 min; carbonic anhydrase speeds it.

## Flashcards
- Definition of pH :: Negative log₁₀ of hydrogen ion concentration (activity)
- pH 7.4 :: [H⁺] 40 nmol/L
- pH 7.0 :: [H⁺] 100 nmol/L
- pH electrode measuring electrode :: Ag/AgCl in buffer inside H⁺-sensitive glass
- pH reference electrode :: Calomel (Hg/Hg₂Cl₂) or Ag/AgCl in KCl
- Nernst slope :: ~61.5 mV per pH unit at 37 °C
- pH calibration :: Two buffers: pH 6.841 and 7.383
- Severinghaus electrode principle :: CO₂ hydrates in bicarbonate film; pH change ∝ log PCO₂
- Severinghaus membrane :: PTFE/silicone; permeable to CO₂, impermeable to H⁺
- Severinghaus response time :: 2–3 minutes
- Severinghaus calibration :: Two gases, e.g. 5% and 10% CO₂
- Transcutaneous CO₂ electrode :: Heated Severinghaus at 42–45 °C; reads above PaCO₂
- Henderson–Hasselbalch :: pH = 6.1 + log(HCO₃⁻ / 0.23 × PCO₂ kPa)
- Alpha-stat :: Uncorrected gases; preserves autoregulation; adult bypass
- pH-stat :: Temperature-corrected; add CO₂; paediatric deep hypothermia
- Effect of air bubble on sample :: PCO₂ falls; PO₂ moves towards ~20 kPa
- Normal PaCO₂–EtCO₂ gradient :: About 0.5 kPa
