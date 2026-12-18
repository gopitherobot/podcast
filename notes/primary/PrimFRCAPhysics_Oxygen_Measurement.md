# Oxygen Measurement

## Gist

Oxygen is measured **in gas** (FiO₂, FE′O₂) and **in blood** (PaO₂, SaO₂, content). **Gas-phase** methods specific to O₂: **paramagnetic analysers** (fast, **breath-by-breath**, standard in multigas monitors), **galvanic fuel cells** (slow, self-powered, used for inspired O₂ on machines and ventilators) and **polarographic (Clark) electrodes**. **Non-specific** methods: **mass spectrometry** and **Raman scattering**. **IR absorption cannot measure O₂** (symmetrical diatomic molecule). **Blood** O₂ is measured by the **Clark electrode** (PaO₂, in blood gas analysers), **co-oximetry** and **pulse oximetry** (saturation), **transcutaneous** electrodes, **fibre-optic optodes** (fluorescence quenching) and **NIRS**. **Inspired O₂ monitoring with a low-O₂ alarm is mandatory** during anaesthesia (Association of Anaesthetists 2021).

| Analyser | Principle | Power | Response | Breath-by-breath? | Life / maintenance | Main errors |
|---|---|---|---|---|---|---|
| **Paramagnetic** | O₂ attracted into magnetic field | External | **Fast (< 150 ms)** | **Yes** | Long; calibrate | Water vapour; pressure changes (older); N₂O, NO small effects |
| **Fuel cell (galvanic)** | O₂ reduced at gold cathode; lead anode oxidised | **Self-powered** | **Slow (~20–30 s)** | No | **6–12 months** (anode consumed) | Older cells affected by **N₂O**; temperature |
| **Clark (polarographic)** | O₂ reduced at platinum cathode with **0.6 V** applied | External | Moderate (seconds) | No | Membrane and electrolyte replacement | Temperature, **protein** on membrane, **halothane**, drift |
| **Mass spectrometry** | Ionisation and m/z separation | External | < 100 ms | Yes | Expensive | N₂O/CO₂ mass overlap |
| **Raman** | Inelastic laser scattering | External | Fast | Yes | Moderate | — |

## 1. Classification
- **Gas O₂**:
  - **Specific (physical/electrochemical)**: **paramagnetic**, **fuel cell**, **polarographic (Clark) electrode**.
  - **Non-specific**: **mass spectrometry**, **Raman scattering**, gas chromatography (research).
  - **Not**: infrared absorption (O₂ has no dipole).
- **Blood O₂**:
  - **Tension (PO₂)**: **Clark electrode** (blood gas analyser), **transcutaneous PO₂** (heated Clark), **intravascular optodes** (fluorescence quenching), **conjunctival/tissue** electrodes.
  - **Saturation**: **pulse oximetry** (SpO₂), **co-oximetry** (SaO₂ and dyshaemoglobins), **mixed/central venous oximetry** (fibre-optic reflectance: SvO₂, ScvO₂), **cerebral NIRS** (rSO₂).
  - **Content**: calculated (1.34 × Hb × SaO₂ + 0.023 × PaO₂ kPa) or **Van Slyke** (historical).

## 2. Clark (polarographic) electrode
- **Construction**: **platinum cathode** (often a fine wire in glass) and **silver/silver chloride anode**, in **potassium chloride electrolyte**, separated from the sample by an **O₂-permeable membrane** (polypropylene or **Teflon**). A **polarising voltage of ~0.6 V** is applied.
- **Reactions**:
  - **Cathode**: **O₂ + 4e⁻ + 2H₂O → 4OH⁻**
  - **Anode**: **4Ag + 4Cl⁻ → 4AgCl + 4e⁻**
- **Current ∝ PO₂** at the cathode (at 0.6 V, current is on the plateau of the polarogram where it depends only on O₂ supply, not on voltage).
- **Calibration**: **two-point**, with **O₂-free gas (zero)** and a **known O₂ concentration** (e.g. 12% or 21%); blood gas analysers auto-calibrate.
- **Limitations**:
  - **Temperature-sensitive** (membrane permeability, reaction rates): kept at **37 °C**.
  - **Membrane** fouling by **protein deposits**, damage or puncture → replace regularly.
  - **Consumes O₂** (small samples, stirring).
  - **Halothane** is reduced at the cathode → **falsely high PO₂** (use halothane-impermeable membranes or different voltage).
  - **Drift**, slow-ish response (~20–60 s for gas measurement).
  - **Nitrous oxide** has little effect.
- **Uses**: **blood gas analysers**, **transcutaneous PO₂** (electrode heated to ~43–44 °C to arterialise capillary blood: neonates), some inspired O₂ monitors, tissue PO₂ (brain tissue oxygen probes, e.g. Licox).

## 3. Galvanic fuel cell
- **Construction**: **lead anode** and **gold (or silver) mesh cathode** in **potassium hydroxide** electrolyte, behind an O₂-permeable membrane. **No external voltage**: the cell **generates its own current** (like a battery).
- **Reactions**:
  - **Cathode**: **O₂ + 4e⁻ + 2H₂O → 4OH⁻**
  - **Anode**: **Pb + 2OH⁻ → PbO + H₂O + 2e⁻**
- **Current ∝ PO₂**; displayed via a **thermistor-compensated** circuit (output varies with temperature).
- **Calibration**: **room air (21%)** and **100% O₂**.
- **Advantages**: compact, cheap, **no power supply**, reliable for **inspired O₂ monitoring** on anaesthetic machines and ventilators.
- **Disadvantages**: **slow response (~20–30 s)**: not breath-by-breath; **finite life (6–12 months)** because the **lead anode is consumed** in proportion to O₂ exposure; older cells affected by **N₂O** (now resistant); **temperature** dependence; **water** condensation.

## 4. Paramagnetic analysers
- **Paramagnetism**: substances with **unpaired electrons** are **attracted** into a magnetic field. **O₂** (two unpaired electrons) is **strongly paramagnetic**; **nitric oxide (NO)** and **NO₂** are also paramagnetic. **Most other gases** (N₂, CO₂, N₂O, volatiles, He) are **weakly diamagnetic** (repelled).
- **Older design: Pauling (dumbbell) analyser**:
  - Two **nitrogen-filled glass spheres** on a bar, suspended by a **quartz/taut wire** in a **non-uniform magnetic field**.
  - O₂ entering the chamber is drawn into the strongest part of the field, **displacing the spheres** and **rotating** the bar against the wire's torque.
  - Rotation measured by a **light beam reflected from a mirror** on the wire, or a **null-deflection** method: **current through a coil** on the bar needed to keep it stationary (∝ O₂).
  - Slow; sensitive to vibration.
- **Modern design: differential (pressure) paramagnetic analyser**:
  - **Sample** and **reference gas (air)** pass through a gap in an **electromagnet switched on and off rapidly** (~**110 Hz**).
  - O₂ in each stream is attracted into the field, creating a **pressure difference** between the two streams proportional to the **difference in PO₂**.
  - A **differential pressure transducer (microphone)** detects the **alternating pressure signal**.
  - **Fast (< 150 ms)**: **breath-by-breath inspired and expired O₂**; accurate, little drift; used in multigas monitors.
- **Disadvantages**: **water vapour** (dilution and condensation: water traps, **silica gel**/Nafion drying); **N₂O** and other gases have small diamagnetic effects (corrections); requires **calibration** and sampling pump; sensitive to **pressure** changes in older types.

## 5. Other gas methods
- **Mass spectrometry**: O₂ at **m/z 32**; fast, multigas; expensive.
- **Raman scattering**: measures O₂ and N₂ by shifted scattered laser light.
- **Gas chromatography**: TCD detector; research.
- **Zirconia (ceramic) sensors**: hot zirconium oxide conducts O²⁻ ions; used in some ventilators/concentrators.
- **Chemical (Haldane, Scholander)**: volume reduction after O₂ absorption by pyrogallol: historical reference methods.

## 6. Blood oxygen measurement (brief; see Pulse Oximetry)
- **Pulse oximetry**: two LEDs (**660 nm red**, **940 nm infrared**); ratio of pulsatile absorbances; empirical calibration (70–100% accuracy ±2%).
- **Co-oximetry**: multiple wavelengths (≥ 4–6) measure **O₂Hb, HHb, COHb, MetHb** in a haemolysed sample: **true SaO₂**.
- **Transcutaneous PO₂**: heated Clark electrode (43–44 °C); neonates.
- **Optodes**: **fluorescence quenching** by O₂ (Stern–Volmer); intravascular continuous blood gas monitoring.
- **NIRS** (cerebral oximetry): 700–1000 nm; regional saturation (venous-weighted); trends.
- **SvO₂/ScvO₂**: fibre-optic reflectance oximetry in PA catheters or CVCs.

## 7. Clinical requirements
- **Inspired O₂ monitoring** with **low-O₂ alarm** (usually set ≥ 30%) is **essential** whenever anaesthetic gases are delivered (**Association of Anaesthetists 2021**), and **expired O₂** helps detect pre-oxygenation adequacy (**FE′O₂ ≥ 0.9**), low-flow O₂ depletion and leaks.
- **Analyser location**: **inspiratory limb** (or Y-piece with sidestream multigas).
- **Daily machine check (Association 2019)**: confirm the **O₂ analyser** reads 21% in air and ~100% with O₂ flush.
- **Hypoxic mixture prevention** relies on O₂ analysis plus machine safeguards (O₂ failure alarm, N₂O/O₂ linkage).
- **Pre-oxygenation endpoint**: **FE′O₂ ≥ 0.9** (paramagnetic, breath-by-breath).

## 8. Compare and contrast: Clark electrode vs fuel cell
| Feature | Clark electrode | Fuel cell |
|---|---|---|
| Anode | **Ag/AgCl** | **Lead** |
| Cathode | **Platinum** | **Gold mesh** |
| Electrolyte | **KCl** | **KOH** |
| External voltage | **0.6 V** | **None (self-powered)** |
| Cathode reaction | O₂ + 4e⁻ + 2H₂O → 4OH⁻ | Same |
| Anode reaction | Ag + Cl⁻ → AgCl + e⁻ | Pb + 2OH⁻ → PbO + H₂O + 2e⁻ |
| Main use | **Blood PO₂** | **Inspired gas O₂** |
| Life | Long (maintain membrane) | **6–12 months** |
| Response | Seconds | ~20–30 s |
| Interference | Halothane, protein | N₂O (older cells) |

## 9. Viva practice
- **Q:** How can you measure O₂ concentration in a gas mixture? **A:** Specific: paramagnetic (most common in monitors, fast), fuel cell (machine inspired O₂), Clark electrode. Non-specific: mass spectrometry, Raman. Not IR.
- **Q:** Draw and explain the Clark electrode. **A:** Pt cathode and Ag/AgCl anode in KCl behind an O₂-permeable membrane; 0.6 V applied; O₂ + 4e⁻ + 2H₂O → 4OH⁻ at the cathode; current proportional to PO₂.
- **Q:** What are its limitations? **A:** Temperature dependence (kept at 37 °C), membrane fouling, O₂ consumption, halothane reduction (false high), drift.
- **Q:** How does a fuel cell differ? **A:** Lead anode and gold cathode in KOH; produces its own current; slow (~20 s); life 6–12 months; calibrated with air and 100% O₂.
- **Q:** Explain the paramagnetic analyser. **A:** O₂ has unpaired electrons and is drawn into a magnetic field; modern analysers switch the field (~110 Hz) and measure the resulting pressure difference between sample and reference with a transducer; fast enough for breath-by-breath.
- **Q:** Why can't IR measure O₂? **A:** O₂ is a symmetrical diatomic molecule with no dipole moment, so it does not absorb IR.

## 10. Traps
- Podcast errors: "clock/clark polarographic" is **Clark polarographic**; "mass-specific spectrometry" is **mass spectrometry**.
- **Fuel cells are self-powered**; **Clark electrodes need 0.6 V**.
- **Fuel cell anode = lead**; **Clark anode = silver/silver chloride**.
- **Paramagnetic analysers** are the **only** common O₂ analysers fast enough for **breath-by-breath** measurement.
- **Nitric oxide is also paramagnetic** (relevant with inhaled NO therapy).
- **Halothane** gives **falsely high** Clark electrode readings.

## 11. Rapid recall
- Clark: **Pt cathode**, **Ag/AgCl anode**, **KCl**, **0.6 V**.
- Fuel cell: **Pb anode**, **Au cathode**, **KOH**, self-powered, **20–30 s**, **6–12 months**.
- Cathode reaction (both): **O₂ + 4e⁻ + 2H₂O → 4OH⁻**.
- Paramagnetic: switched field **~110 Hz**; response **< 150 ms**.
- Pre-oxygenation endpoint: **FE′O₂ ≥ 0.9**.
- Transcutaneous electrode: **43–44 °C**.

## MCQs

### 1. The Clark electrode:
- T :: Has a platinum cathode :: O₂ is reduced at the cathode.
- T :: Requires an applied voltage of about 0.6 V :: It is a polarographic cell.
- F :: Has a lead anode :: The anode is silver/silver chloride; lead is the fuel cell anode.
- T :: Can give falsely high readings with halothane :: Halothane is reduced at the cathode.
- F :: Is unaffected by temperature :: It must be maintained at 37 °C.

### 2. The fuel cell:
- T :: Generates its own current :: No external power supply.
- T :: Has a slow response time of about 20–30 seconds :: Unsuitable for breath-by-breath analysis.
- F :: Has an indefinite lifespan :: The lead anode is consumed; life 6–12 months.
- T :: Is calibrated with room air and 100% oxygen :: Two-point calibration.
- F :: Uses a potassium chloride electrolyte :: It uses potassium hydroxide.

### 3. Paramagnetic oxygen analysis:
- T :: Depends on unpaired electrons in the oxygen molecule :: O₂ is attracted into a magnetic field.
- T :: Allows breath-by-breath measurement in modern analysers :: Response < 150 ms.
- F :: Nitrogen is strongly paramagnetic :: Nitrogen is weakly diamagnetic.
- T :: Nitric oxide is also paramagnetic :: It has an unpaired electron.
- F :: Is unaffected by water vapour :: Water vapour causes errors; samples are dried.

### 4. Oxygen measurement:
- F :: Infrared absorption is the standard method for measuring oxygen :: O₂ does not absorb IR.
- T :: Mass spectrometry can measure oxygen :: O₂ at m/z 32.
- T :: Co-oximetry measures carboxyhaemoglobin :: Multiple wavelengths measure Hb species.
- F :: Transcutaneous PO₂ electrodes operate at room temperature :: They are heated to 43–44 °C.
- T :: Inspired O₂ monitoring is mandatory during anaesthesia :: Association of Anaesthetists 2021.

### SBA: Which oxygen analyser is fast enough to confirm an end-tidal oxygen fraction of 0.9 during pre-oxygenation?
- A :: Fuel cell
- B :: Clark electrode
- C :: Paramagnetic analyser
- D :: Infrared analyser
- E :: Pulse oximeter
- Answer :: C :: Only paramagnetic (or mass spectrometry/Raman) analysers measure breath by breath; fuel cells are too slow.

### SBA: The anaesthetic machine's inspired O₂ sensor no longer reads 100% with the oxygen flush and drifts low after 14 months' use. What is the most likely cause?
- A :: Water vapour in the paramagnetic cell
- B :: Exhausted fuel cell
- C :: Halothane interference
- D :: Collision broadening
- E :: Membrane protein deposition
- Answer :: B :: Fuel cells have a finite life (6–12 months) as the lead anode is consumed.

### SBA: In the Clark electrode, which reaction occurs at the cathode?
- A :: Ag + Cl⁻ → AgCl + e⁻
- B :: Pb + 2OH⁻ → PbO + H₂O + 2e⁻
- C :: O₂ + 4e⁻ + 2H₂O → 4OH⁻
- D :: CO₂ + H₂O → H₂CO₃
- E :: 2H₂O → O₂ + 4H⁺ + 4e⁻
- Answer :: C :: Oxygen is reduced to hydroxyl ions at the platinum cathode.

## Flashcards
- Gas O₂ analysers :: Paramagnetic, fuel cell, Clark electrode (+ mass spec, Raman).
- Why IR can't measure O₂ :: Symmetrical diatomic, no dipole moment.
- Clark electrode :: Pt cathode, Ag/AgCl anode, KCl, 0.6 V; current ∝ PO₂.
- Cathode reaction :: O₂ + 4e⁻ + 2H₂O → 4OH⁻.
- Clark limitations :: Temperature, membrane protein, O₂ consumption, halothane (false high).
- Fuel cell :: Pb anode, Au mesh cathode, KOH; self-powered; slow; 6–12 months life.
- Fuel cell anode reaction :: Pb + 2OH⁻ → PbO + H₂O + 2e⁻.
- Fuel cell calibration :: Room air and 100% O₂.
- Paramagnetism :: Unpaired electrons → attraction into magnetic field (O₂, NO).
- Modern paramagnetic analyser :: Switched field ~110 Hz; pressure transducer; breath-by-breath.
- Pauling dumbbell :: N₂-filled spheres rotate in field; mirror/null-current reading.
- Transcutaneous PO₂ :: Heated (43–44 °C) Clark electrode.
- Optode :: Fluorescence quenching by O₂.
- Pre-oxygenation target :: FE′O₂ ≥ 0.9.
