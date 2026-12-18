# Electrical Safety

## Gist

Electrical injury happens when a person **completes a circuit** between two points at **different potentials**, usually **live mains (230 V, 50 Hz)** and **earth**. Harm depends on the **current** (Ohm's law: **I = V/Z**), its **pathway**, **current density**, **frequency**, **duration** and whether it is **AC or DC**. **Macroshock** (current applied to the skin) causes VF at about **100 mA**. **Microshock** (current delivered **directly to the heart** via a catheter or pacing wire) can cause VF at **50–100 µA**. Protection comes from **equipment design** (**Class I, II, III**; **Type B, BF, CF** under **IEC 60601-1**), **supply safeguards** (**fuses, RCDs, isolating transformers, line isolation monitors**), **patient isolation** (floating circuits), and **good practice** (maintenance, no fluids on equipment, correct diathermy plate use).

| Current (50 Hz AC, hand to hand, 1 s) | Effect |
|---|---|
| **10 µA** | Maximum allowable leakage for **CF** equipment (normal condition) |
| **50–100 µA** | **Microshock VF** if applied directly to the myocardium |
| **1 mA** | **Threshold of perception** (tingling) |
| **5 mA** | Pain; often quoted as the maximum "harmless" current |
| **10–20 mA** | **"Let-go" threshold**: tonic contraction, cannot release the conductor |
| **50 mA** | Severe pain, **respiratory muscle paralysis**, possible asphyxia, mechanical injury |
| **100 mA** | **Ventricular fibrillation** (macroshock) |
| **> 5–6 A** | Sustained myocardial contraction (as in defibrillation), **burns**, tissue destruction |

## 1. Basic definitions
- **Current (I)**: rate of flow of **charge** past a point; **ampere** (1 A = 1 coulomb per second).
- **Potential difference (V)**: work done per unit charge between two points; **volt**.
- **Resistance (R)**: opposition to **DC** flow; **ohm**; **independent of frequency**.
- **Ohm's law**: **V = IR**.
- **Impedance (Z)**: total opposition to **AC** flow (resistance + **reactance**); **ohm**; **frequency dependent**.
  - **Capacitors**: reactance **Xc = 1/(2πfC)** → pass **high** frequency easily.
  - **Inductors**: reactance **XL = 2πfL** → pass **low** frequency/DC easily.
- **Power**: P = VI = I²R (watts). **Energy** = power × time (joules).
- **Current density**: current per unit area (A/m²). Determines heating and burns.

## 2. Mains electricity and earthing
- **UK mains**: **230 V RMS** (harmonised from 240 V in 1995; peak ~325 V), **50 Hz**.
- **Live**: carries current at mains potential; **neutral**: connected to **earth at the substation**, so it is near zero potential.
- **Earth wire** connects exposed metal casings to earth. Because neutral is earthed, **anyone touching live and earth completes a circuit**.
- **Fuses** on live (in plug and equipment) melt if a fault sends large current to earth through the earth wire.
- **Equipotential earthing**: all metalwork in a cardiac theatre or ICU bed space is bonded to a common earth point so no potential differences exist between touchable surfaces (important for microshock).

## 3. Interference in biological signals (link to Biological Signals)
- **External (mains)**:
  - **Capacitive coupling**: a live cable or lamp and the patient form capacitor plates separated by air; 50 Hz current is induced in the patient and seen on the ECG.
  - **Inductive coupling**: changing magnetic fields around mains cables/transformers induce currents in loops formed by ECG leads.
  - **Reduction**: distance; **screened (shielded) leads** with earthed mesh; **twisted leads**; **differential amplifier** with high **common-mode rejection ratio (CMRR)**; **notch filters** (50 Hz); high input impedance.
- **Patient**: muscle activity (shivering, movement), **diathermy**, electrode problems (drying, poor skin prep).

## 4. Factors determining injury
| Factor | Explanation |
|---|---|
| **Amount of current** | **I = V/Z**: depends on voltage and impedance |
| **Impedance** | **Skin** is the main resistance: **dry ~100 kΩ–1 MΩ**, **wet** only ~1 kΩ; mucosa and internal tissues ~500 Ω |
| **Type and frequency** | **AC 50–60 Hz** is most dangerous: muscle tetany ("can't let go") and VF. **DC** VF threshold is higher (several hundred mA) but causes single contraction and electrolysis. Risk falls above ~**1 kHz**; **diathermy (> 300 kHz)** does not excite tissue |
| **Pathway** | **Hand to hand** or **hand to foot** crosses the heart (most dangerous) |
| **Current density** | Small contact area → high density → burns; current concentrated through the heart → VF |
| **Duration** | Longer contact increases VF risk and burns (VF threshold falls with duration > one cardiac cycle) |

- **Effects of current**: **electrical** (depolarisation of nerves and muscle → tetany, VF, asystole, respiratory arrest), **thermal** (burns, I²R heating), **chemical** (electrolysis with DC), **mechanical** (falls, fractures from tetany).
- The podcast says "above 100 Hz there is no fibrillatory potential": this is wrong. **Fibrillation risk persists into the low kHz range**, falling progressively; tissue excitation stops at **> ~100 kHz**.

## 5. Macroshock and microshock
- **Macroshock**: current applied **externally**; only a small fraction reaches the heart; VF at **~100 mA**.
- **Microshock**: current delivered **directly to the myocardium** via a **low-resistance conducting path**: **pacing wires**, **saline-filled CVC/PAC**, **oesophageal temperature/ECG probes** in the lower oesophagus, intracardiac catheters. Very high current density at a small area of endocardium → VF with **50–100 µA** (some sources say as little as **10–60 µA**).
- **Scenario**: staff member touches **faulty equipment with leakage current** and simultaneously a **pacing wire**; the current flows through the heart to earth.
- **Prevention**: **CF equipment** (≤ 10 µA leakage), **equipotential earthing**, **insulate pacing wire ends**, **gloves**, avoid touching patient leads and equipment at the same time, battery-powered devices, avoid conducting fluids in intracardiac lines where possible.

## 6. Equipment classification (IEC 60601-1)
### Class (protection against electric shock)
| Class | Protection | Symbol |
|---|---|---|
| **Class I** | **Basic insulation** + **protective earth** to accessible metal casing; **fuses** on live (and neutral) | None specific (earth symbol at terminal) |
| **Class II** | **Double or reinforced insulation**; **no earth** needed | **Two concentric squares** |
| **Class III** | **Safety extra-low voltage (SELV)**: **≤ 24 V AC or 50 V DC** (battery or isolating step-down transformer) | **Diamond with III** |

- **Class I** relies on the earth: a fault connecting live to the casing sends a large current down the earth wire and **blows the fuse**. If the earth wire is broken, the casing becomes live.
- **Class III** has no macroshock risk, but **microshock** is still possible if leakage reaches the heart.

### Type (degree of protection of patient-applied parts)
| Type | Description | Max patient leakage (normal / single fault) | Symbol |
|---|---|---|---|
| **B** (body) | Applied part may be **earthed**; not for direct cardiac connection | **100 µA / 500 µA** | **Small figure (person)** |
| **BF** (body floating) | Applied part **isolated (floating)** from other parts and earth | **100 µA / 500 µA** | **Person in a square** |
| **CF** (cardiac floating) | **Floating** applied part, **safe for direct cardiac connection** | **10 µA / 50 µA** | **Heart in a square** |

- **Defibrillator-proof** applied parts have the symbol **enclosed between capacitor plates** (two short vertical bars either side): they withstand a defibrillator discharge without damage or passing hazardous energy to the operator.
- Examples: **CF**: ECG electrodes in many monitors, IBP transducers, PAC thermistors, pacing systems. **BF**: NIBP, pulse oximeters, temperature probes. **B**: operating tables, theatre lights.

## 7. Safety features: supply and patient
### Supply (mains) side
- **Fuses and circuit breakers** (MCBs): protect against **overload/short circuit**; do not protect from shock at small currents.
- **Residual current device (RCD)** / **earth leakage circuit breaker**: compares current in **live and neutral** (via the **magnetic flux** in a toroidal coil). Any imbalance (current leaking to earth, e.g. through a person) of **≥ 30 mA** trips within **~30 ms**. (The podcast separates "RCD" and "ELCB"; in modern UK usage these terms describe the same function.)
- **Isolating transformer**: supply to theatre/equipment comes from a secondary coil that is **not earthed**, so touching one side does not complete a circuit to earth. Used in some theatres (IT systems), and within equipment to make applied parts floating.
- **Line isolation monitor** (LIM): continuously measures impedance from each isolated line to earth and **alarms** if the potential for leakage rises (first fault), before a second fault makes the system dangerous.
- **Uninterruptible power supplies (UPS)** and **emergency generators** maintain critical equipment (not a shock-protection measure, but part of electrical safety in theatre).

### Patient side
- **Floating (isolated) patient circuits** (BF, CF) with **isolation transformers** or **optical isolation** within monitors.
- **Patient not in contact with earthed metal** (table, drip stands).
- **Battery-powered equipment** where possible.
- **Diathermy**: correctly applied **patient return electrode** (large area, good contact, over muscle, away from metal and bony prominences); **isolated output** with **capacitor** in the return circuit (high impedance at 50 Hz, low at ~0.5–1 MHz); **bipolar** preferred near pacemakers.
- **Equipotential earthing** in cardiac areas.

## 8. Prevention of electrical incidents in theatre
- **Equipment**: CE/UKCA-marked; routine **electrical safety testing** and **planned preventive maintenance** (MHRA "Managing medical devices", 2021); remove faulty equipment; avoid multi-socket extension leads (cumulative leakage, overloading).
- **Environment**: keep **fluids off** electrical equipment and cables off wet floors; dry hands; appropriate **footwear**.
- **Staff training** and **incident reporting** (MHRA Yellow Card for devices).
- **Fire**: electrical faults, diathermy and lasers in the presence of **O₂/N₂O** and **alcohol skin prep** (allow to dry).

## 9. Static electricity and anti-static precautions
- **Static charge** builds up when insulating materials rub together; discharge causes **sparks** that historically ignited **flammable agents** (**ether, cyclopropane**) in oxygen.
- **Precautions** (historical "zone of risk" within ~25 cm of the breathing system):
  - **Relative humidity > 50%**, temperature **> 20 °C**.
  - **Anti-static (carbon-impregnated) rubber** for tubing and bags (**black with yellow labels**).
  - **Conductive floors** (e.g. **terrazzo**) of controlled resistance: low enough to leak charge, high enough to prevent mains electrocution via the floor (podcast: **20 kΩ–5 MΩ** between electrodes **60 cm** apart).
  - **Conductive wheels**, **anti-static footwear**, **cotton** rather than wool, nylon, silk.
- **Current view**: flammable agents are no longer used, and modern ignition sources are **diathermy and lasers** rather than static. Many anti-static requirements have been relaxed, though theatre humidity control continues for other reasons.

## 10. Compare and contrast
| Feature | Macroshock | Microshock |
|---|---|---|
| Route | Skin surface | Direct to heart (catheter, pacing wire) |
| VF threshold | ~100 mA | ~50–100 µA |
| Main protection | Earthing, fuses, RCD, Class II/III, isolation | CF equipment, equipotential earthing, insulating wires, gloves |
| Who is at risk | Anyone | Patients with intracardiac conductors |

| Device | What it detects | Protects against |
|---|---|---|
| Fuse / MCB | Excess current (overload, short) | Fire, equipment damage; macroshock only via earthed Class I fault |
| RCD | Live–neutral imbalance ≥ 30 mA | Macroshock to earth |
| Isolating transformer | (none; removes earth reference) | Shock by single contact with live |
| Line isolation monitor | Rising leakage potential to earth | Warns of first fault |

## 11. Viva practice
- **Q:** Define impedance. **A:** Total opposition to AC flow, including resistance and reactance; measured in ohms; frequency dependent.
- **Q:** What determines the severity of an electric shock? **A:** Current magnitude (voltage and impedance), AC vs DC and frequency, pathway, current density and duration.
- **Q:** What is microshock? **A:** VF caused by small currents (50–100 µA) applied directly to the heart via a low-resistance path such as a pacing wire or saline-filled catheter.
- **Q:** Classify electrical equipment. **A:** By class (I earthed casing and fuses; II double insulated; III SELV) and by type (B, BF, CF with leakage limits 100, 100, 10 µA).
- **Q:** How does an RCD work? **A:** Live and neutral pass through a toroidal coil; normally the currents cancel. Leakage to earth creates an imbalance, induces current in a sensing coil, and trips the supply at ~30 mA within ~30 ms.
- **Q:** What does the CF symbol between capacitor plates mean? **A:** Cardiac floating applied part that is defibrillator-proof.
- **Q:** How do you prevent electrical injury in theatre? **A:** Maintained, tested equipment; correct class/type for use; floating patient circuits; no patient contact with earthed metal; correct diathermy plate; fluids away; RCDs and isolation; equipotential earthing; training and reporting.
- **Q:** Are anti-static precautions still needed? **A:** Largely not, since flammable agents are obsolete; fire risks now come from diathermy, lasers, O₂ and alcohol preps.

## 12. Traps
- **Resistance is frequency independent; impedance is frequency dependent.**
- **Capacitors pass high** frequency; **inductors pass low** frequency and DC.
- **CF** leakage limit is **10 µA** normal condition (**50 µA single fault**); B and BF **100 µA** (500 µA single fault).
- **Class III** still allows **microshock**.
- UK mains is **230 V** (podcast: 240 V).
- "8 mA causes burns" (podcast) is not a standard threshold: burns depend on **current density and duration**, not a single value.
- "Ensuring cracked humidity" in the podcast means **correct humidity** (> 50%).

## 13. Rapid recall
- Thresholds: **1 mA** feel; **5 mA** pain; **10–20 mA** let-go; **50 mA** respiratory paralysis; **100 mA** VF; **6 A** sustained contraction.
- Microshock VF **50–100 µA**; CF limit **10 µA**.
- B/BF **100 µA**; CF **10 µA** (single fault 500/50).
- SELV **≤ 24 V AC / 50 V DC**.
- RCD trips at **30 mA** in **~30 ms**.
- Mains **230 V, 50 Hz**.
- Anti-static: humidity **> 50%**, temp **> 20 °C**.

## MCQs

### 1. Regarding electrical shock:
- T :: Alternating current at 50 Hz is more dangerous than DC of the same magnitude :: AC causes tetany and VF at lower currents.
- T :: About 1 mA is the threshold of perception :: Tingling is felt at around 1 mA.
- F :: Ventricular fibrillation from macroshock occurs at about 100 µA :: Macroshock VF needs about 100 mA; 100 µA is the microshock threshold.
- T :: Wet skin increases the risk of injury :: Skin impedance falls dramatically when wet.
- F :: The risk of VF is greatest with diathermy frequencies :: At > 300 kHz, tissue is not excited.

### 2. Equipment classification:
- T :: Class I equipment has an earthed casing :: Faults blow the fuse via the earth wire.
- F :: Class II equipment requires an earth wire :: It has double or reinforced insulation and no earth.
- T :: Class III equipment uses safety extra-low voltage :: ≤ 24 V AC or 50 V DC.
- F :: Type BF equipment is safe for direct cardiac connection :: Only CF is safe for direct cardiac connection.
- T :: Type CF equipment has a maximum leakage current of 10 µA under normal conditions :: 50 µA under single fault condition.

### 3. Microshock:
- T :: Can occur via an external pacing wire :: It provides a low-resistance path to the myocardium.
- T :: Can cause VF with currents below 100 µA :: Current density at the endocardium is very high.
- F :: Is prevented by Class III equipment alone :: Leakage current can still reach the heart.
- T :: Is reduced by equipotential earthing :: No potential differences between touchable metal surfaces.
- F :: Requires mains voltage to be applied to the skin :: It involves small leakage currents applied internally.

### 4. Residual current devices:
- T :: Compare current flowing in live and neutral conductors :: Imbalance indicates current leaking to earth.
- T :: Typically trip at about 30 mA :: Fast enough (~30 ms) to prevent VF from macroshock.
- F :: Protect against microshock :: 30 mA is far above microshock thresholds.
- F :: Need the equipment to be earthed to work :: They detect any leakage path, including through a person.
- T :: Use a toroidal transformer to detect imbalance :: Unbalanced magnetic flux induces a current in the sensing coil.

### SBA: Which equipment type is required for a device whose applied part is connected directly to the heart?
- A :: Type B
- B :: Type BF
- C :: Type CF
- D :: Class II
- E :: Class III
- Answer :: C :: Type CF (cardiac floating) has a leakage limit of 10 µA and is suitable for direct cardiac connection.

### SBA: A theatre nurse touches a faulty infusion pump casing while adjusting a patient's epicardial pacing wire. The patient develops VF. What is the mechanism?
- A :: Macroshock
- B :: Capacitive coupling
- C :: Microshock
- D :: Static discharge
- E :: Diathermy burn
- Answer :: C :: Leakage current passes through the nurse and the pacing wire directly to the myocardium, causing VF at microampere levels.

### SBA: Which device detects a leakage current through a person to earth and disconnects the supply?
- A :: Fuse
- B :: Isolating transformer
- C :: Residual current device
- D :: Line isolation monitor
- E :: Uninterruptible power supply
- Answer :: C :: An RCD detects live–neutral imbalance of ~30 mA and trips the supply; a LIM only alarms.

## Flashcards
- Ohm's law :: V = IR.
- Resistance vs impedance :: Resistance = DC opposition, frequency independent; impedance = AC opposition, frequency dependent.
- Capacitive vs inductive reactance :: Xc = 1/(2πfC) (passes high f); XL = 2πfL (passes low f).
- Most dangerous mains frequency :: 50–60 Hz.
- Factors in electrical injury :: Current size, AC/DC and frequency, pathway, current density, duration.
- Current effects ladder :: 1 mA feel; 5 mA pain; 10–20 mA let-go; 50 mA resp paralysis; 100 mA VF.
- Microshock threshold :: 50–100 µA direct to heart.
- Class I / II / III :: Earthed casing + fuse / double insulation / SELV ≤ 24 V AC.
- Type B / BF / CF leakage :: 100 µA / 100 µA / 10 µA (normal condition).
- CF symbol :: Heart in a square; between capacitor plates = defibrillator-proof.
- BF symbol :: Figure in a square.
- RCD trip :: 30 mA, ~30 ms; senses live–neutral imbalance.
- Isolating transformer :: Unearthed secondary; single contact with live does not complete a circuit.
- Line isolation monitor :: Alarms when leakage potential to earth rises.
- Equipotential earthing :: Bonding all metal in cardiac areas to one earth point (microshock prevention).
- Anti-static humidity and temperature :: > 50% RH, > 20 °C.
- UK mains :: 230 V RMS, 50 Hz.
