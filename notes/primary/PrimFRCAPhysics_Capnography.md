# Capnography

## Gist

**Capnography** is the continuous measurement **and graphical display** of CO₂ concentration at the airway over the respiratory cycle; **capnometry** is the numerical measurement alone. Most monitors use **infrared (IR) absorption spectroscopy**: CO₂, being a molecule with **two or more dissimilar atoms**, absorbs IR maximally at **~4.26–4.3 µm**. Gas is analysed by a **sidestream** (aspirating, ~150–200 mL/min) or **mainstream** (in-line, heated sapphire window) sensor. The **capnogram** confirms **ventilation of the lungs**, reflects **CO₂ production, pulmonary perfusion and alveolar ventilation**, and detects **equipment faults**. **Continuous waveform capnography is mandatory** for every anaesthetised patient, every intubated patient in any location (**NAP4**), during sedation, in recovery while an airway device is in place and during CPR. **"No trace = wrong place."**

| Feature | Sidestream | Mainstream |
|---|---|---|
| Sampling | Aspirates ~50–250 mL/min (typically 150–200) via fine tube | Sensor sits on the airway adaptor |
| Delay | Transit time + rise time (< 1 s typically if correct tube and flow) | None (real time) |
| Weight / dead space at airway | Minimal | Adds weight and some dead space |
| Water | Water trap; line can block | Window **heated to ~41 °C** to prevent condensation (burn risk) |
| Gases measured | **CO₂, O₂, N₂O, volatile agents** (multigas) | Usually **CO₂ only** |
| Gas loss | Removes gas from circuit (return to circuit or to scavenging); matters in neonates/low flow | No gas loss |
| Small patients | Sample flow may entrain fresh gas, under-reads | Better waveform fidelity |
| Non-intubated / sedation | Nasal cannula sampling possible | Less convenient |

## 1. Definitions
- **Capnography**: continuous measurement and **graphical display** of CO₂ (the **capnogram**).
- **Capnometry**: measurement and **numeric display** of CO₂ only.
- **End-tidal CO₂ (EtCO₂ / PE′CO₂)**: maximum CO₂ at the end of expiration; normally **~4.5–5.5 kPa** in healthy anaesthetised patients, about **0.5–0.8 kPa below PaCO₂**.
- Units: **kPa** (partial pressure) or **%** (at sea level, 1% ≈ 1 kPa).

## 2. Methods of measuring CO₂
| Category | Method | Notes |
|---|---|---|
| **Blood (direct)** | **Severinghaus electrode** | pH electrode behind CO₂-permeable membrane with bicarbonate solution (see pH and CO₂ measurement) |
| | **Van Slyke** apparatus | Historical manometric/volumetric method |
| | **Siggaard-Andersen nomogram** | Derives PCO₂ by equilibration and interpolation (historical) |
| | Transcutaneous CO₂ | Heated Severinghaus electrode on skin (neonates, sleep studies) |
| **Gas (indirect)** | **Infrared absorption spectroscopy** | Standard clinical method |
| | **Mass spectrometry** | Separates by mass/charge ratio; multi-patient central systems (historical) |
| | **Raman scattering** | Laser light scattered with wavelength shift specific to gas |
| | **Photoacoustic spectroscopy** | Pulsed IR causes pressure (sound) waves proportional to absorption |
| | **Gas chromatography** | Laboratory; slow |
| | **Colorimetric** (chemical) detectors | pH-sensitive indicator (purple → yellow, e.g. Easycap) on exposure to CO₂; confirm tracheal placement where waveform capnography is unavailable; **not** quantitative; false readings with acidic contamination |

## 3. Principle of infrared absorption
- Molecules with **≥ 2 dissimilar atoms** (CO₂, N₂O, H₂O, volatile agents, CO) absorb IR at characteristic wavelengths (molecular vibration and rotation). **O₂, N₂ and argon** (symmetrical or monatomic) do **not** absorb IR.
- **CO₂ peak absorption ~4.26–4.3 µm**; **N₂O** absorbs close by (~4.5 µm); **water** absorbs widely; **volatile agents** are measured at **~3.3 µm** (C–H bond) or more specifically at 8–12 µm.
- **Beer–Lambert law**: absorbance = ε × c × l. With fixed path length (l) and absorption coefficient (ε), absorbance is proportional to **concentration (c)**. More CO₂ → more IR absorbed → **less reaches the detector**.

## 4. Design of an IR capnometer
- **IR source**: heated **wire/filament** (broadband) → **narrow-band optical filter** (~4.26 µm) → **sample chamber** with **sapphire** windows (sapphire transmits IR; ordinary **glass absorbs IR**) → **lens** → **photodetector** (lead selenide or thermopile).
- **Reference chamber** (CO₂-free gas) in a **double-beam** arrangement corrects for drift in source output, detector sensitivity and window contamination. Many modern units use a **single beam with a chopper** wheel that alternates sample, reference and dark readings.
- **Rotating chopper** wheel (or electronically pulsed source) allows the detector to compare signals and gives multiple measurements per second.
- **Calibration**: zero with room air (or CO₂-free gas), span with a known CO₂ mixture; many monitors auto-zero.

## 5. Sources of error
- **Collision (pressure) broadening**: N₂O (and O₂ to a lesser extent) molecules collide with CO₂, **broadening the CO₂ absorption band**. CO₂ then absorbs over a wider spectrum, so the reading **over-estimates** CO₂ unless the monitor corrects (most monitors compensate using measured N₂O).
- **Overlap of absorption spectra** (N₂O near CO₂): reduced by narrow filters.
- **Water vapour**: absorbs IR and condenses on windows (water trap, Nafion tubing, heated windows).
- **Sampling problems** (sidestream): leaks or **air entrainment** (dilutes, low reading); high sample flow relative to tidal volume in small children (fresh gas entrainment); blocked line; long or wide tubing (delay, damped waveform).
- **Pressure**: readings depend on gas pressure (IPPV, altitude, hyperbaric); monitors correct to ambient pressure.
- **Response time** = **transit time** (gas reaches the analyser) + **rise time** (10–90% response of the analyser). A slow rise time **rounds the waveform** and **under-reads EtCO₂** at high respiratory rates.

## 6. Sidestream and mainstream details
- **Sidestream**: sampling at the **patient end** (catheter mount/HME); fine (~1.2 mm ID) **PTFE (Teflon)** or nylon tubing, impermeable to CO₂ and non-reactive with volatile agents; **moisture trap**; exhaust returned to the circuit (low-flow) or **scavenged**. Microstream technology uses low (~50 mL/min) flows and laser-based IR for neonates and nasal sampling.
- **Mainstream**: sensor clips on a **cuvette** in the airway; heated to ~41 °C; heavier at the airway; CO₂ only; good for neonates and ICU; no sample gas lost.
- **Note**: the podcast says "polytetrafluoroethane"; the correct name is **polytetrafluoroethylene (PTFE)**.

## 7. The normal capnogram (time capnogram)
| Phase | Event | Normal appearance |
|---|---|---|
| **Phase I** | End of inspiration and start of expiration: **anatomical and apparatus dead space** gas exhaled | CO₂ ≈ 0 (baseline) |
| **Phase II** | Mixing of dead space and alveolar gas | **Steep upstroke** |
| **Phase III** | **Alveolar plateau**: alveolar gas | Nearly flat with slight upslope; end point = **EtCO₂** |
| **Phase 0** (older texts: **Phase IV**) | **Inspiration**: fresh gas | Rapid **downstroke** to zero |
| **Phase IV** (modern use) | Terminal upswing at end of phase III | Seen in **pregnancy, obesity**, reduced compliance: late emptying of well-perfused, low-V/Q units |

- **α angle** (between phases II and III, normally ~100–110°) increases with airway obstruction (V/Q mismatch, different time constants).
- **β angle** (between phase III and the downstroke, normally ~90°) increases with **rebreathing**.
- The podcast calls inspiration "phase I" and the downstroke "phase IV". Current consensus (e.g. Bhavani-Shankar and Kodali) uses **phase I = dead space exhalation** and **phase 0 = inspiratory downstroke**.
- **Volumetric capnography** (CO₂ against exhaled volume) allows calculation of **dead space** (Fowler/Bohr) and CO₂ elimination (V̇CO₂).

## 8. Abnormal capnograms
| Appearance | Cause |
|---|---|
| **No trace / flat line** | **Oesophageal intubation**, disconnection, **circuit or tube obstruction**, apnoea, **cardiac arrest with no CPR**, monitor/sampling fault |
| **Decaying trace over a few breaths to zero** | **Oesophageal intubation** after gastric CO₂ (bag-mask ventilation, carbonated drinks): **up to ~6 breaths** |
| **Sudden fall to low value** | **Massive PE** (thrombus, air, fat, CO₂, amniotic), sudden **fall in cardiac output**, partial disconnection/leak, cuff leak |
| **Gradual fall** | Hyperventilation, **hypothermia**, **falling cardiac output** (haemorrhage), increasing alveolar dead space, high PEEP |
| **Gradual rise** | Hypoventilation, **rising temperature**, **malignant hyperthermia** (rapid rise despite increased ventilation), **CO₂ insufflation** (laparoscopy), release of tourniquet/clamp, bicarbonate, ROSC |
| **Raised baseline (inspired CO₂ > 0)** | **Rebreathing**: **exhausted soda lime**, **incompetent unidirectional valve** (expiratory), insufficient FGF in Mapleson system, Bain inner tube fault |
| **Sloping phase III ("shark fin")** | **Bronchospasm**, **COPD**, asthma, kinked tube, foreign body: different time constants |
| **Cleft in plateau ("curare cleft")** | **Spontaneous respiratory effort** against IPPV: inadequate neuromuscular block or anaesthesia |
| **Cardiogenic oscillations** | Heartbeat moving gas at low respiratory rate (normal) |
| **Rounded waveform, low EtCO₂, at high rates** | Slow rise time, long sample line, small tidal volumes (children) |
| **Prolonged downstroke** | Incompetent **inspiratory** valve; slow inspiration |
| **Plateau with dip ("camel" / dual plateau)** | **Single lung transplant**, **lateral position**, large leak in sidestream line, severe kyphoscoliosis |
| **Elevated plateau with a step up in phase III** | Partial obstruction or V/Q effects; check for leaks in sampling line |

## 9. EtCO₂ and PaCO₂
- **Normal gradient**: PaCO₂ − EtCO₂ ≈ **0.5–0.8 kPa** (podcast's "arterial plateau pressure" means **arterial partial pressure**).
- **Why PaCO₂ > PACO₂**: **venous admixture/shunt** (blood from unventilated alveoli with high PCO₂ mixes into arterial blood), but CO₂ shunt effect is small because the CO₂ dissociation curve is steep and near-linear.
- **Why EtCO₂ < PACO₂**: **alveolar dead space** (ventilated, unperfused alveoli contribute CO₂-free gas), **apparatus/anatomical dead space** mixing, sampling problems.
- **Gradient increases** with: **↑ alveolar dead space** (PE, low cardiac output, hypotension, high PEEP, lateral position, emphysema, age), **V/Q mismatch**, rapid shallow breathing, sampling errors.
- **Gradient narrows or reverses** (EtCO₂ ≥ PaCO₂) in: **pregnancy** (↑ CO, ↓ FRC), **children**, **large tidal volumes with slow rates**, **exercise**, high CO₂ production.
- **Bohr equation**: VD/VT = (PaCO₂ − PE̅CO₂) / PaCO₂ (Enghoff modification uses PaCO₂ in place of PACO₂).

## 10. Clinical uses and current standards
- **Confirm tracheal intubation**: a sustained waveform over **≥ 6 breaths** (sustained, not decaying). **NAP4 (2011)**: missing or misinterpreted capnography contributed to most **ICU airway deaths**; continuous capnography for all intubated patients in all locations (ICU, ED, transfer).
- **Difficult Airway Society (DAS) 2015 guidelines** and the **Association of Anaesthetists monitoring standards (2021)**: capnography is **mandatory** from induction until recovery of consciousness; also for **moderate and deep sedation** and in **recovery** while an airway device is in place. The **2021 standards** require capnography wherever patients are anaesthetised, including transfers.
- **"No Trace = Wrong Place"** campaign (Royal College of Anaesthetists, 2017): during **cardiac arrest**, effective CPR produces a trace; a **flat trace usually means the tube is in the oesophagus**, not just "no circulation".
- **Resuscitation Council UK (2021)**: waveform capnography to **confirm tube placement**, monitor **CPR quality**, and detect **ROSC** (abrupt rise in EtCO₂). Low EtCO₂ after 20 min CPR is associated with poor prognosis but must not be used **alone** to stop resuscitation.
- **Monitoring**: ventilation adequacy, rebreathing, disconnection, airway obstruction, MH, PE, cardiac output trends, return of spontaneous breathing, sedation in non-intubated patients (nasal sampling), procedural sedation, **neurocritical care** (targeting normocapnia), **laparoscopy** (CO₂ absorption), **one-lung ventilation**.

## 11. Compare and contrast: rise and fall in EtCO₂
| Mechanism | ↑ EtCO₂ | ↓ EtCO₂ |
|---|---|---|
| **Production** | Fever, **MH**, thyrotoxic storm, sepsis, shivering, bicarbonate, laparoscopic CO₂, tourniquet release | Hypothermia, deep anaesthesia, hypometabolism |
| **Ventilation** | Hypoventilation (low RR or VT), increased apparatus dead space, respiratory depression | Hyperventilation |
| **Transport (perfusion)** | ↑ cardiac output (after ROSC, transient) | ↓ cardiac output, **PE**, hypotension, cardiac arrest |
| **Equipment** | Rebreathing (exhausted soda lime, valve fault, inadequate FGF) | Disconnection, leak, oesophageal intubation, obstruction, sampling dilution |

## 12. Viva practice
- **Q:** What is the difference between capnometry and capnography? **A:** Capnometry measures and displays a number; capnography continuously measures and displays the waveform over time.
- **Q:** Explain how an infrared capnometer works. **A:** A heated filament emits IR, which is filtered to ~4.26 µm and passes through a sapphire-windowed sample chamber. CO₂ absorbs IR in proportion to concentration (Beer–Lambert). A photodetector measures transmitted IR, compared with a reference chamber (double beam) or chopper reference, and the output is processed to give PCO₂.
- **Q:** Why sapphire and not glass? **A:** Glass absorbs infrared radiation; sapphire transmits it.
- **Q:** What is collision broadening? **A:** Collisions between N₂O (or O₂) and CO₂ molecules widen the CO₂ absorption band, so CO₂ is over-read unless the monitor corrects for N₂O.
- **Q:** Draw and label a normal capnogram. **A:** Phase I (dead space, zero), phase II (steep upstroke, mixing), phase III (alveolar plateau ending in EtCO₂), phase 0 (inspiratory downstroke); α angle ~100–110°, β ~90°.
- **Q:** EtCO₂ falls suddenly from 5 to 2 kPa during hip arthroplasty. **A:** Think embolism (cement, fat, air), sudden fall in cardiac output, partial disconnection/leak; check patient (BP, SpO₂, ECG) and equipment, treat as per cause.
- **Q:** The baseline is raised. **A:** Rebreathing: exhausted soda lime, faulty expiratory valve, inadequate FGF in a Mapleson system; increase FGF and check equipment.
- **Q:** Why is EtCO₂ less than PaCO₂? **A:** Alveolar dead space dilutes end-tidal gas; small shunt effect raises PaCO₂; normal gradient 0.5–0.8 kPa, larger with V/Q mismatch, PE and low cardiac output.

## 13. Traps
- Podcast transcription errors: "calm dark side" is **carbon dioxide**; "severing house" is **Severinghaus**; "rayman" is **Raman**; "calimetric" is **colorimetric**; "Sigard Anderson" is **Siggaard-Andersen**; "double bean" is **double beam**; "prongous spasm" is **bronchospasm**; "malignant hyperparexia" is **hyperpyrexia (hyperthermia)**.
- Phase numbering: podcast uses an older convention (inspiration = phase I, downstroke = phase IV). Modern texts: **phase I = dead-space exhalation, phase 0 = inspiration**, **phase IV = terminal upswing**.
- A **flat trace in cardiac arrest** is not "expected": good CPR gives an EtCO₂ of ~1.5–2.5 kPa. A flat trace means **oesophageal intubation until proven otherwise**.
- The **colorimetric** detector does not exclude **endobronchial** intubation and can be fooled by gastric acid or adrenaline contamination.
- **Capnography detects oesophageal intubation, but not endobronchial intubation** reliably.
- **Mainstream** heated windows can cause **burns**; **sidestream** removes gas from the circuit (important at very low flows and in neonates).

## 14. Rapid recall
- CO₂ IR peak **4.26–4.3 µm**; N₂O ~4.5 µm; agents ~3.3 µm.
- Sapphire windows; glass absorbs IR.
- Sidestream flow **~150–200 mL/min** (50 mL/min microstream).
- Mainstream heated to **~41 °C**.
- PaCO₂ − EtCO₂ = **0.5–0.8 kPa**.
- **6 breaths** of sustained trace confirm tracheal intubation.
- **NAP4 2011**; Association monitoring standards **2021**; RCUK **2021** ALS.
- Collision broadening → **over-read** of CO₂ with N₂O.

## MCQs

### 1. Infrared capnography:
- T :: Depends on CO₂ having two dissimilar atoms in its molecule :: Polyatomic molecules with dissimilar atoms absorb IR; O₂ and N₂ do not.
- F :: Uses a glass sample chamber :: Glass absorbs IR; the windows are sapphire.
- T :: Obeys the Beer–Lambert law :: Absorbance is proportional to concentration for a fixed path length.
- F :: Under-reads CO₂ in the presence of nitrous oxide because of collision broadening :: Collision broadening widens the CO₂ absorption band and causes over-reading unless corrected.
- T :: Can be made to measure volatile agents at different wavelengths :: Agents absorb at ~3.3 µm and 8–12 µm.

### 2. Sidestream compared with mainstream capnographs:
- T :: Sidestream analysers can measure several gases simultaneously :: Multigas analysis of CO₂, O₂, N₂O and agents is possible.
- T :: Mainstream analysers have no transit delay :: The sensor sits on the airway adaptor.
- F :: Mainstream sensors are unheated :: They are heated to ~41 °C to prevent condensation, which risks burns.
- T :: Sidestream analysers remove gas from the breathing system :: Typically 150–200 mL/min; return or scavenge the exhaust.
- F :: Sidestream sampling is unaffected by tidal volume :: In small children the sampling flow may entrain fresh gas and under-read EtCO₂.

### 3. A raised inspired (baseline) CO₂ may be caused by:
- T :: Exhausted soda lime :: CO₂ is no longer absorbed in a circle system.
- T :: An incompetent expiratory unidirectional valve :: Expired gas is drawn back into the inspiratory pathway.
- F :: Hyperventilation :: This lowers EtCO₂ and does not raise inspired CO₂.
- T :: Inadequate fresh gas flow in a Bain circuit :: Mapleson systems depend on FGF to prevent rebreathing.
- F :: Pulmonary embolism :: PE lowers EtCO₂ by increasing alveolar dead space.

### 4. The arterial to end-tidal CO₂ gradient:
- T :: Is normally about 0.5–0.8 kPa :: Due to alveolar dead space and a small shunt effect.
- T :: Increases with pulmonary embolism :: Ventilated but unperfused alveoli dilute end-tidal gas.
- F :: Is increased in pregnancy :: It is reduced or even negative in pregnancy.
- T :: Increases with low cardiac output :: Alveolar dead space increases as perfusion falls.
- F :: Is unaffected by lateral positioning :: Lateral position and one-lung ventilation increase V/Q mismatch and the gradient.

### SBA: Ten minutes after induction, a patient's EtCO₂ rises from 5.0 to 8.5 kPa despite doubling minute ventilation; temperature is rising and there is masseter rigidity. What is the most likely diagnosis?
- A :: Exhausted soda lime
- B :: Malignant hyperthermia
- C :: Endobronchial intubation
- D :: Bronchospasm
- E :: CO₂ insufflation
- Answer :: B :: An unexplained rise in EtCO₂ despite increased ventilation, with rigidity and rising temperature, is classic MH; treat with dantrolene.

### SBA: During cardiac arrest, a newly intubated patient has a completely flat capnograph trace despite good-quality chest compressions. What is the most appropriate action?
- A :: Continue CPR; a flat trace is expected in cardiac arrest
- B :: Give adrenaline and reassess the trace
- C :: Assume oesophageal intubation, remove the tube and oxygenate by mask or supraglottic airway
- D :: Change to a colorimetric detector
- E :: Check the arterial blood gas
- Answer :: C :: "No trace = wrong place": effective CPR produces exhaled CO₂, so a flat trace indicates oesophageal intubation until proven otherwise.

### SBA: A capnogram shows a sloping phase III with an increased α angle. Which is the most likely cause?
- A :: Exhausted soda lime
- B :: Bronchospasm
- C :: Hypothermia
- D :: Disconnection
- E :: Incompetent inspiratory valve
- Answer :: B :: Expiratory obstruction gives unequal time constants and a "shark fin" upsloping plateau.

## Flashcards
- Capnography vs capnometry :: Capnography = continuous waveform display; capnometry = number only.
- Peak IR absorption of CO₂ :: ~4.26–4.3 µm.
- Why sapphire windows? :: Sapphire transmits IR; glass absorbs it.
- Beer–Lambert law :: Absorbance = ε × c × l (concentration × path length).
- Collision broadening :: N₂O widens CO₂ absorption band → over-read; also called pressure broadening.
- Sidestream sampling flow :: ~150–200 mL/min (microstream ~50 mL/min).
- Mainstream window temperature :: ~41 °C (burn risk).
- Capnogram phases (modern) :: I dead space; II upstroke; III alveolar plateau (EtCO₂); 0 inspiration; IV terminal upswing (pregnancy/obesity).
- Normal PaCO₂ − EtCO₂ :: 0.5–0.8 kPa.
- Raised baseline :: Rebreathing (soda lime exhausted, valve fault, low FGF).
- Shark-fin trace :: Bronchospasm / COPD / obstruction.
- Curare cleft :: Spontaneous breaths during IPPV (wearing-off block).
- Sudden fall in EtCO₂ :: PE/embolism, sudden low cardiac output, disconnection/leak.
- Oesophageal intubation after carbonated drink :: Up to ~6 decaying breaths; sustained trace over 6 breaths confirms tracheal placement.
- "No trace = wrong place" :: Flat trace during CPR = oesophageal intubation until proven otherwise.
- NAP4 capnography lesson :: Continuous capnography for all intubated patients in all locations, including ICU.
- Capnography in cardiac arrest (RCUK 2021) :: Confirm tube, monitor CPR quality, detect ROSC; don't use low value alone to stop CPR.
- Colorimetric detector colour change :: Purple → yellow with CO₂; qualitative only.
