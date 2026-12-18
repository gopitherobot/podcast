# Defibrillators

## Gist

A **defibrillator** stores electrical energy in a **capacitor** and releases it across the chest in a **controlled pulse**. The pulse **depolarises a critical mass of myocardium** at once, ending re-entrant circuits (VF, pulseless VT) and letting the **SA node** resume control. Key physics: **capacitance C = Q/V** (farads); **stored energy E = ½QV = ½CV²**; an **inductor** shapes and prolongs the discharge. Modern devices are **biphasic** (current reverses direction mid-pulse), **impedance-compensated**, and defibrillate at **lower energy** with **less myocardial injury** than monophasic devices. **Synchronised cardioversion** times the shock to the **R wave** to avoid the vulnerable T wave. Current practice (**Resuscitation Council UK / ERC 2021**) uses **self-adhesive pads**, a **first biphasic shock of at least 150 J** (escalating if possible), and minimal pauses in compressions.

| Component | Function |
|---|---|
| **Power source** | Mains AC or **battery** |
| **Step-up transformer** | Raises voltage to several **kV** |
| **Rectifier (diodes)** | Converts AC to **DC** |
| **Capacitor** | **Stores charge** (E = ½CV²) |
| **Charge/discharge switch** | Isolates the charging circuit from the patient |
| **Inductor** (monophasic) / **switching circuitry (H-bridge)** (biphasic) | **Shapes and prolongs** the pulse; biphasic reverses polarity |
| **Pads or paddles** | Deliver current; paddle/pad switches complete the discharge circuit |
| **ECG and impedance sensing** | Rhythm analysis (AED), **synchronisation**, **impedance compensation** |

## 1. Capacitance and capacitors
- **Capacitance**: ability to **store charge**; **C = Q / V**. Unit **farad (F)**: 1 F stores **1 coulomb per volt**. Defibrillator capacitors are typically tens to ~200 **µF**.
- **Capacitor**: two **conducting plates separated by an insulator (dielectric)**. Symbol: two parallel lines.
- **Capacitance increases with**: larger **plate area**, **smaller separation**, higher **permittivity** of the dielectric (**C = εA/d**). (The podcast's answer to "what improves storage" is muddled: these are the physical determinants.)
- **DC**: current flows only while the capacitor charges, then stops (**blocks DC**). Charging and discharging are **exponential** with **time constant τ = RC** (63% in one τ; ~99% in 5τ).
- **AC**: continuous charging and discharging, so current flows. **Capacitive reactance Xc = 1/(2πfC)**: capacitors pass **high-frequency** current easily (used in **diathermy** return circuits and **filters**).
- **Energy stored**: **E = ½QV = ½CV² = Q²/2C**. Example: 100 µF at 2500 V stores ½ × 10⁻⁴ × 6.25 × 10⁶ ≈ **312 J**.
- **Clinical capacitance**: **capacitive coupling** between mains cables/theatre lights and the patient (air as dielectric) causes **50 Hz ECG interference**; electrodes, the patient and the ECG amplifier inputs form stray capacitances.

## 2. Inductance and inductors
- **Inductance**: an **EMF is induced** in a circuit by a **changing current** in that circuit (**self-inductance**) or a neighbouring one (**mutual inductance**, the basis of **transformers**). Unit **henry (H)**.
- **Inductor**: a **coil of wire** (often with iron core). Opposes **change in current** (Lenz's law). **Inductive reactance XL = 2πfL**: passes **low frequencies** and **DC**, opposes high frequencies.
- **In a monophasic defibrillator**: the inductor **slows the rise** and **prolongs** the discharge (to ~**4–5 ms**), producing a **damped sinusoidal (Lown/Edmark) waveform**. This improves efficacy and reduces burns and myocardial damage.
- Delivered energy is **less than stored energy** because of losses in the **internal resistance**, inductor and leads (the podcast says the inductor "absorbs" charge; mostly energy is **dissipated as heat** in circuit resistance).

## 3. How a defibrillator works
- **Charging circuit**: power source → **step-up transformer** → **rectifier** → **capacitor** charged to **~2–5 kV DC** (podcast: 5000 V).
- **Discharge circuit**: switch moves from charging to discharge; operator presses **shock buttons** (on both paddles, or on the unit for pads) to complete the circuit through the **patient**.
- **Current through the heart**: only ~**4–25%** of the delivered current crosses the heart; the rest passes through chest wall and lungs.
- **Transthoracic impedance (TTI)**: typically **50–150 Ω** (average ~70–80 Ω). Reduced by **larger pads**, good **contact/gel**, **firm paddle pressure** (~8 kg), shocking at **end-expiration**, removing **chest hair**, and repeated shocks.
- **Current, not energy, defibrillates**. Biphasic devices **measure TTI** before or during the shock and **adjust voltage or pulse duration** (impedance compensation) to deliver the target current.

## 4. Waveforms
| Feature | Monophasic | Biphasic |
|---|---|---|
| Current direction | **One direction** | **Reverses** after first phase |
| Typical waveforms | **Damped sinusoidal (MDS)**, monophasic truncated exponential | **Biphasic truncated exponential (BTE)**, **rectilinear biphasic** |
| Energy (adult) | **360 J** | **150–200 J** first shock (up to 360 J) |
| First-shock success for VF | Lower | **Higher** (~90%) |
| Myocardial injury, burns | More | Less (lower peak current) |
| Impedance compensation | No | Yes |
| Mechanism | Depolarises myocardium | Second phase may **"burp" residual charge**, reducing re-fibrillation; lower defibrillation threshold |

- Biphasic devices (since the late 1990s) are now universal; monophasic devices are no longer manufactured.

## 5. Clinical use (current guidance)
- **Defibrillation (VF/pVT)** (**RCUK/ERC 2021**): continue CPR while charging; **minimise pre-shock pause (< 5 s)**; **first biphasic shock ≥ 150 J** (use manufacturer's recommendation; escalate energy for subsequent shocks if the device allows); **single shocks** with 2 min CPR between rhythm checks.
- **Three stacked shocks** for **witnessed, monitored VF/pVT** when the defibrillator is immediately available (cath lab, **after cardiac surgery**, CCU).
- **Refractory VF**: consider changing pad position (**anterior–posterior**: **vector change**). The **DOSE-VF trial (2022)** found better survival with vector change and with **double sequential external defibrillation (DSED)**; guidance still regards DSED evidence as limited.
- **Paediatrics**: **4 J/kg** (max adult dose).
- **Synchronised cardioversion**: shock timed to the **R wave** to avoid the **relative refractory period (T wave)**, which could induce VF ("R on T"). Used for **AF** (biphasic **120–150 J**, escalating; ERC 2021 suggests up to maximum), **atrial flutter and regular narrow-complex SVT** (**70–120 J**), **VT with a pulse** (120–150 J). Requires **sedation/anaesthesia**, **anticoagulation** for AF > 48 h (or TOE to exclude LA thrombus).
- **Pads vs paddles**: **self-adhesive pads** preferred (hands-free, safer, faster). **Positions**: **sternal-apical** (right infraclavicular and left mid-axillary V6 position), or **anterior–posterior**. Keep pads **≥ 8 cm from implanted devices** (pacemaker/ICD), and avoid placing over the device.
- **AEDs**: analyse rhythm automatically, advise shock; used by lay people; essential for **public-access defibrillation**.
- **Implantable cardioverter-defibrillators (ICDs)**: transvenous or subcutaneous; anti-tachycardia pacing and shocks (~**30–40 J**). **Perioperatively**: deactivate tachy-therapies (or magnet) if diathermy is used, with external pads applied (see pacemakers in Final topics).
- **Internal (open-chest) defibrillation**: paddles directly on the heart, **10–20 J** (start ~10 J biphasic).

## 6. Hazards and safety
- **Staff electrocution**: "**Stand clear, oxygen away**", nobody touching patient/bed; remove **oxygen** to ≥ **1 m** (fire risk from sparks); leave O₂ on a closed circuit/ventilator.
- **Burns** (poor contact, dry pads, GTN patches: remove patches), **myocardial injury**, post-shock **arrhythmias** or asystole, **damage to implanted devices**, **fire**, **muscle injury**.
- The patient **circuit is isolated** (floating); paddle switches prevent inadvertent discharge; internal **dump resistor** discharges the capacitor safely if the shock is cancelled.
- Daily **checking** of defibrillators (battery, self-test, pads in date).

## 7. Viva practice
- **Q:** Define capacitance and give its unit. **A:** The ability to store charge; C = Q/V; farad = 1 coulomb per volt.
- **Q:** Draw a defibrillator circuit. **A:** Power source → step-up transformer → rectifier → capacitor (charging circuit); switch → inductor → paddles and patient (discharge circuit), with paddle switches.
- **Q:** How much energy is stored in a capacitor? **A:** E = ½QV = ½CV².
- **Q:** What is the role of the inductor? **A:** It opposes rapid change in current, prolonging and smoothing the pulse into a damped sinusoid (~5 ms) for effective defibrillation with fewer burns.
- **Q:** Why are biphasic defibrillators better? **A:** Lower energy needed, higher first-shock success, less myocardial damage, impedance compensation.
- **Q:** Why synchronise for cardioversion? **A:** A shock during the T wave (vulnerable period) can induce VF; synchronising to the R wave avoids it.
- **Q:** What factors affect transthoracic impedance? **A:** Pad size and contact, gel, paddle pressure, phase of ventilation, chest hair, body habitus, number of previous shocks.
- **Q:** What energy would you use for AF cardioversion? **A:** Synchronised biphasic 120–150 J, escalating to maximum if needed, after sedation and with appropriate anticoagulation.

## 8. Traps
- The podcast writes "biophasic": the term is **biphasic**.
- **Energy stored > energy delivered** (losses in internal resistance and circuit).
- **Capacitors block DC but pass AC**; **inductors pass DC but oppose high-frequency AC**.
- **Current**, not energy, determines successful defibrillation; impedance compensation matters.
- **Synchronised mode** must be re-selected for each shock on many devices (it often resets after a shock), and must be **off** for VF (no R wave to sync to, so no shock would be delivered).
- **GTN patches** and **oxygen** near pads risk burns or fire.

## 9. Rapid recall
- **C = Q/V**; **E = ½CV²**; **τ = RC**.
- **Xc = 1/(2πfC)**; **XL = 2πfL**.
- Charging voltage **~2–5 kV**; pulse **~4–10 ms**.
- TTI **50–150 Ω**.
- Adult biphasic **≥ 150 J**; monophasic **360 J**; child **4 J/kg**.
- AF **120–150 J** sync; flutter/SVT **70–120 J** sync.
- Internal defibrillation **10–20 J**.
- Pads **≥ 8 cm** from pacemaker/ICD; O₂ **≥ 1 m** away.

## MCQs

### 1. Capacitors:
- T :: Store charge on two plates separated by an insulator :: The dielectric prevents direct conduction between plates.
- T :: Allow alternating current to flow :: Repeated charging and discharging produces current; reactance falls as frequency rises.
- F :: Allow steady direct current to flow continuously :: DC flows only briefly while the capacitor charges.
- T :: Store energy equal to half the capacitance multiplied by the voltage squared :: E = ½CV².
- F :: Have capacitance that increases as the plates are moved apart :: C = εA/d; capacitance falls as separation increases.

### 2. In a defibrillator:
- T :: A rectifier converts AC to DC for charging :: The capacitor must be charged with DC.
- T :: An inductor prolongs the discharge in monophasic devices :: It opposes rapid change in current, producing a damped sinusoidal pulse.
- F :: Delivered energy equals stored energy :: Some energy is lost in internal resistance and circuitry.
- T :: Biphasic waveforms defibrillate at lower energies :: First-shock success is higher at 150–200 J than monophasic at 360 J.
- F :: Most of the delivered current passes through the heart :: Only about 4–25% crosses the myocardium.

### 3. Transthoracic impedance is reduced by:
- T :: Using larger pads :: Larger area lowers impedance and current density.
- T :: Shocking at end-expiration :: Less air in the lungs between electrodes.
- F :: Applying paddles with light pressure :: Firm pressure (~8 kg) reduces impedance.
- T :: Successive shocks :: Impedance falls slightly with repeated shocks.
- F :: Dry skin without conductive gel :: Poor contact increases impedance and burn risk.

### 4. Synchronised cardioversion:
- T :: Times the shock to the R wave :: Avoids the vulnerable period during the T wave.
- F :: Should be used for ventricular fibrillation :: VF has no R wave; unsynchronised defibrillation is needed.
- T :: Is appropriate for unstable VT with a pulse :: Synchronised shock 120–150 J biphasic.
- T :: Requires sedation or anaesthesia in a conscious patient :: The shock is painful.
- F :: Never needs anticoagulation considerations in AF :: AF > 48 h needs anticoagulation or TOE to exclude thrombus.

### SBA: A 100 µF capacitor is charged to 2000 V. How much energy is stored?
- A :: 100 J
- B :: 200 J
- C :: 400 J
- D :: 2000 J
- E :: 20 J
- Answer :: B :: E = ½CV² = 0.5 × 10⁻⁴ × 4 × 10⁶ = 200 J.

### SBA: In a monophasic defibrillator, which component chiefly shapes the waveform into a damped sinusoid lasting several milliseconds?
- A :: Rectifier
- B :: Step-up transformer
- C :: Inductor
- D :: Capacitor
- E :: Fuse
- Answer :: C :: The inductor opposes rapid change in current, smoothing and prolonging the pulse.

### SBA: A patient in VF has had three unsuccessful biphasic shocks via sternal-apical pads. What change is supported by current ERC guidance?
- A :: Switch to monophasic 360 J
- B :: Change to anterior–posterior pad position (vector change)
- C :: Stop CPR during charging
- D :: Use synchronised mode
- E :: Reduce energy to 100 J
- Answer :: B :: For refractory VF, ERC 2021 suggests considering an alternative pad position (e.g. anterior–posterior).

## Flashcards
- Capacitance equation and unit :: C = Q/V; farad (coulomb per volt).
- Energy in capacitor :: E = ½QV = ½CV².
- Determinants of capacitance :: Plate area, separation (inverse), dielectric permittivity: C = εA/d.
- Capacitive reactance :: Xc = 1/(2πfC): falls with frequency.
- Inductive reactance :: XL = 2πfL: rises with frequency.
- Role of inductor in defibrillator :: Shapes and prolongs pulse (damped sinusoid ~5 ms).
- Defibrillator charging voltage :: ~2–5 kV DC.
- Biphasic advantages :: Lower energy, higher first-shock success, less injury, impedance compensation.
- Adult first shock (RCUK 2021) :: Biphasic ≥ 150 J; 360 J monophasic.
- Paediatric defibrillation :: 4 J/kg.
- Why synchronise? :: Avoid shock on T wave (vulnerable period) → VF.
- AF cardioversion energy :: Synchronised biphasic 120–150 J, escalate.
- Flutter/SVT cardioversion energy :: Synchronised 70–120 J.
- Stacked shocks indication :: Witnessed, monitored VF/pVT (cath lab, post-cardiac surgery).
- Transthoracic impedance :: ~50–150 Ω.
- Internal defibrillation energy :: 10–20 J.
- Pad distance from pacemaker :: ≥ 8 cm.
