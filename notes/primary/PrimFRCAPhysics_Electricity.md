# Electricity

## Gist

Electricity is the movement of **charge**. **Charge (Q)** is measured in **coulombs**; **current (I)** is the rate of flow of charge (**1 A = 1 C/s**); **potential difference (V)** is the energy per unit charge (**1 V = 1 J/C = 1 W/A**). **Resistance (R)** opposes DC flow (**Ohm's law V = IR**), and **impedance (Z)** opposes AC flow, combining resistance with the **frequency-dependent reactance** of **capacitors** and **inductors**. These principles underlie almost every piece of monitoring equipment: **Wheatstone bridges** and **strain gauges** in pressure transducers, **thermistors** and **thermocouples** in temperature probes, **capacitors and inductors** in **defibrillators**, filters and **diathermy**, and **transformers** and **rectifiers** in power supplies. Exam technique: **define with SI units, write the equation, draw the symbol or circuit**, then give a **clinical example**.

| Quantity | Symbol | SI unit | Definition / equation |
|---|---|---|---|
| **Charge** | Q | **coulomb (C)** | Charge passing a point when **1 A flows for 1 s**; 1 C ≈ **6.24 × 10¹⁸ electrons** |
| **Current** | I | **ampere (A)** (base unit) | Rate of flow of charge, I = Q/t. Since 2019 defined by fixing **e = 1.602176634 × 10⁻¹⁹ C** |
| **Potential difference** | V | **volt (V)** | Work per unit charge; 1 V = 1 J/C = **1 W/A** |
| **Resistance** | R | **ohm (Ω)** | R = V/I; R = **ρL/A** |
| **Impedance** | Z | **ohm (Ω)** | Opposition to AC: Z = √(R² + (XL − XC)²) |
| **Capacitance** | C | **farad (F)** | C = Q/V |
| **Inductance** | L | **henry (H)** | EMF induced per rate of change of current |
| **Power** | P | **watt (W)** | P = VI = I²R = V²/R |
| **Energy** | E | **joule (J)** | E = P × t; capacitor E = ½CV² |
| **Frequency** | f | **hertz (Hz)** | Cycles per second |

## 1. Charge and current
- **Charge**: excess electrons give a **negative** charge; a deficit gives a **positive** charge. Like charges repel; unlike attract (**Coulomb's law**).
- **Current**: conventional current flows from **+ to −**; electrons flow the opposite way. In the body, current is carried by **ions**, not electrons.
- **Direct current (DC)**: flows in **one direction**. Sources: **batteries** (cells), **thermocouples** (Seebeck effect), **rectified** AC, solar cells.
- **Alternating current (AC)**: direction reverses periodically (sinusoidal). Easily **transformed** to high voltages for efficient transmission (lower current → lower I²R losses).
- **UK mains**: **50 Hz**, **230 V RMS** (podcast: 240 V; UK harmonised to 230 V +10%/−6% in 1995). **Peak voltage = RMS × √2 ≈ 325 V** (podcast's 340 V corresponds to 240 V RMS). **Peak-to-peak ~650 V**.
- **RMS (root mean square)**: the DC value that would dissipate the **same power** in a resistor.

## 2. Conductors, insulators and semiconductors
| Material | Electron behaviour | Examples | Clinical use |
|---|---|---|---|
| **Conductors** | Loosely bound outer electrons move freely | Metals (copper, silver), carbon, **saline, body fluids** | Wires, electrodes; saline-filled lines carry microshock |
| **Insulators** | Tightly bound electrons | Rubber, plastics, glass, dry air | Cable insulation, Class II equipment |
| **Semiconductors** | Electrons escape with **extra energy** (heat, light); conductivity increased by **doping** (n-type, p-type) | Silicon, germanium, metal oxides | **Thermistors**, **diodes**, **transistors**, **LEDs** and **photodiodes** (pulse oximeter), integrated circuits |
| **Superconductors** | Zero resistance below critical temperature | Niobium–titanium in liquid helium | **MRI magnets** |

- **Thermistor**: semiconductor (metal oxide) whose resistance **falls** with temperature (**negative temperature coefficient**, non-linear). Used in temperature probes and PAC catheters.
- **Diode**: allows current in **one direction** (p–n junction); used in **rectifiers** (AC→DC) and **LEDs**.
- **Transistor**: semiconductor **switch or amplifier**.

## 3. Ohm's law, resistance and analogies
- **Ohm's law**: at **constant temperature**, current through a conductor is **proportional to the potential difference** and **inversely proportional to resistance**: **I = V/R**.
- **Hydraulic analogy**: **Hagen–Poiseuille law** for **laminar flow**: **Q = ΔP/R** with **R = 8ηL/πr⁴**. Pressure ≈ voltage, flow ≈ current, resistance ≈ resistance (podcast "Pusse's law" is **Poiseuille's law**).
- **Resistance arises** from collisions of electrons with the lattice, producing **heat** (I²R heating: the basis of **diathermy**, fuses, electric heaters).
- **Resistance R = ρL/A**: increases with **length** and **resistivity (ρ)**, falls with **cross-sectional area**.
- **Temperature**: **metals**: resistance **rises** with temperature (positive coefficient, near-linear: **platinum resistance thermometer**); **semiconductors**: resistance **falls** (thermistor).
- **Series**: R = R₁ + R₂ + …; **parallel**: 1/R = 1/R₁ + 1/R₂ + ….
- **Kirchhoff's laws**: current into a junction = current out; sum of EMFs = sum of voltage drops around a loop.

## 4. Strain gauge and Wheatstone bridge
- **Strain gauge**: a wire or semiconductor that is **stretched** (longer, thinner) **increases resistance**. Bonded to a **diaphragm** in **invasive pressure transducers**, the pressure-induced deflection changes resistance.
- **Wheatstone bridge**: **four resistors** in a diamond, a **voltage source**, and a **galvanometer** across the middle.
  - **Balanced** when **R₁/R₂ = R₃/R₄**: no current through the galvanometer.
  - Unknown resistance = strain gauge/thermistor; a **variable resistor** is adjusted to balance (**zeroing**).
  - Any later change in the unknown resistance unbalances the bridge; the resulting current (or voltage) is **amplified and displayed**.
  - Modern transducers use **four strain gauges** (two stretched, two compressed) in the four arms to **increase sensitivity** and **compensate for temperature**.
- Also used in **resistance thermometers** and **thermistor** circuits, and in **gas analysers** (katharometer).

## 5. Capacitance
- **Capacitor**: two **conducting plates** separated by an **insulator (dielectric)**. **C = Q/V**; **1 F** stores **1 C** at **1 V**.
- **Capacitance increases with**: larger **plate area**, **smaller distance** between plates (the podcast says distance increases it: **wrong**), higher **dielectric permittivity**: **C = εA/d**.
- **DC**: charges then current stops. **AC**: passes because of continuous charging and discharging. **Capacitive reactance Xc = 1/(2πfC)**: low at **high frequencies**.
- **Uses**: **defibrillator** (stores energy, E = ½CV²), **filters** (high-pass, low-pass), **isolating capacitor** in **diathermy** (high impedance at 50 Hz mains, low at ~0.5–1 MHz), smoothing in power supplies.
- **Stray capacitance** couples 50 Hz mains into patients and leads (ECG interference).

## 6. Inductance
- **Inductance**: an **EMF is induced** in a circuit by a **changing current** in that circuit (**self-inductance**) or a nearby one (**mutual inductance**). **Faraday's law**: EMF ∝ rate of change of magnetic flux; **Lenz's law**: induced EMF **opposes** the change. Unit **henry (H)**; symbol **L**.
- **Inductor**: a **coil of wire** (± iron core). **Inductive reactance XL = 2πfL**: passes **DC and low frequencies**, opposes high frequencies.
- **Uses**: **defibrillator** (prolongs and shapes discharge), **transformers** (mutual induction), **chokes/filters**, **MRI** gradient coils, **electromagnetic flowmeters**.
- **Interference**: magnetic fields around mains cables induce currents in loops formed by ECG leads; minimised by **twisting leads** and reducing loop area.

## 7. Impedance and reactance
- **Impedance (Z)**: total opposition to **AC**, combining **resistance** and **reactance** (from capacitors and inductors); **ohms**; **frequency-dependent**.
- **Z = √(R² + (XL − XC)²)**: a **vector** (phasor) sum, not a simple arithmetic sum as the podcast suggests.
- **Resonance**: when **XL = XC**, impedance is minimal (series) at the **resonant frequency f = 1/(2π√LC)** (links to tuned circuits and filters).
- **Clinical examples**: **diathermy isolating capacitor**, **filters** in monitors, **bioimpedance** cardiac output, **skin impedance** (higher at low frequency).

## 8. Other components and principles
- **Transformer**: two coils on an iron core. **Vs/Vp = Ns/Np**. **Step-up** (defibrillator), **step-down** (SELV Class III), **isolating transformers** (patient and theatre supplies). Works only with **AC**.
- **Rectifier**: diodes converting AC to DC (half-wave, full-wave bridge).
- **Fuse**: thin wire that melts with excessive current.
- **Battery**: chemical energy to DC; capacity in ampere-hours.
- **Electrical symbols to draw**: cell/battery, resistor, variable resistor, capacitor (two parallel lines), inductor (coil/loops), diode (triangle and bar), transformer (two coils with core lines), earth (three decreasing horizontal lines), fuse, switch, galvanometer/ammeter (circle with G/A), AC source (circle with sine wave).

## 9. Compare and contrast
| Feature | Resistor | Capacitor | Inductor |
|---|---|---|---|
| Opposes | Current (DC and AC) | Change in **voltage** | Change in **current** |
| DC | Passes (with resistance) | **Blocks** (after charging) | **Passes** freely |
| High-frequency AC | Same as DC | **Passes easily** (Xc falls) | **Opposes** (XL rises) |
| Energy | Dissipated as heat | Stored in **electric field** (½CV²) | Stored in **magnetic field** (½LI²) |
| Unit | Ohm | Farad | Henry |
| Clinical example | Strain gauge, thermistor | Defibrillator, diathermy isolation, filters | Defibrillator pulse shaping, transformers |

| Feature | AC | DC |
|---|---|---|
| Direction | Reverses (50 Hz UK) | One direction |
| Sources | Mains generators | Batteries, thermocouples, rectified AC |
| Transformable | Yes | No |
| Danger | VF at ~100 mA (50 Hz); tetany | VF threshold higher; single contraction, electrolysis |

## 10. Viva practice
- **Q:** Define the coulomb and the ampere. **A:** The coulomb is the charge passing a point when 1 A flows for 1 s (~6.24 × 10¹⁸ electrons). The ampere is the SI base unit of current (1 C/s), defined since 2019 by fixing the elementary charge.
- **Q:** What are the features of UK mains electricity? **A:** AC, 50 Hz, 230 V RMS, peak about 325 V.
- **Q:** State Ohm's law. **A:** At constant temperature, I = V/R; current is proportional to voltage and inversely proportional to resistance.
- **Q:** What factors affect resistance? **A:** Length, cross-sectional area, resistivity of material and temperature (rises in metals, falls in semiconductors).
- **Q:** Draw and explain a Wheatstone bridge. **A:** Four resistors, a voltage source and a galvanometer. When R₁/R₂ = R₃/R₄ no current flows; changes in an unknown (strain gauge) resistance unbalance it and the current is amplified.
- **Q:** What affects capacitance? **A:** Plate area (↑), separation (↓), dielectric permittivity (↑): C = εA/d.
- **Q:** What is impedance? **A:** The total opposition to AC flow, combining resistance and reactance; Z = √(R² + (XL − XC)²); frequency dependent.
- **Q:** Why do capacitors pass high-frequency current? **A:** Capacitive reactance is 1/(2πfC), so it falls as frequency rises.

## 11. Traps
- **Capacitance increases as plate separation decreases**: the podcast states the opposite.
- **Impedance is a vector (phasor) combination**, not a simple sum of resistance, capacitance and inductance.
- UK mains is **230 V RMS, peak ~325 V** (podcast: 240 V, 340 V).
- **Thermistor** resistance falls with temperature; **metal** resistance rises.
- "Pusse's law" is **Poiseuille's law** (laminar flow only).
- Transformers **do not work with DC**.

## 12. Rapid recall
- 1 C = **6.24 × 10¹⁸** electrons; e = **1.602 × 10⁻¹⁹ C**.
- 1 A = 1 C/s; 1 V = 1 J/C = 1 W/A; 1 Ω = 1 V/A.
- **V = IR**; **P = VI = I²R**; **R = ρL/A**.
- **C = Q/V = εA/d**; **E = ½CV²**.
- **Xc = 1/(2πfC)**; **XL = 2πfL**; **Z = √(R² + (XL − XC)²)**.
- Wheatstone balance **R₁/R₂ = R₃/R₄**.
- Transformer **Vs/Vp = Ns/Np**.
- UK mains **230 V RMS, 50 Hz, peak 325 V**.

## MCQs

### 1. Regarding SI electrical units:
- T :: One coulomb is the charge transferred by 1 A in 1 s :: Q = I × t.
- T :: The ampere is an SI base unit :: It is one of the seven base units.
- F :: One volt equals one ampere per watt :: 1 V = 1 W/A (one watt per ampere).
- T :: The henry is the unit of inductance :: Symbol L.
- F :: The farad is the unit of impedance :: The farad is capacitance; impedance is measured in ohms.

### 2. Electrical resistance:
- T :: Increases when a wire is stretched :: Length increases and cross-sectional area decreases (R = ρL/A).
- T :: Increases with temperature in metals :: Basis of the platinum resistance thermometer.
- F :: Increases with temperature in a thermistor :: Most clinical thermistors have a negative temperature coefficient.
- F :: Depends on the frequency of the current :: Pure resistance is frequency independent; impedance varies with frequency.
- T :: Converts electrical energy to heat :: Power dissipated = I²R.

### 3. Capacitors:
- T :: Consist of two conductors separated by a dielectric :: The insulator prevents direct conduction.
- F :: Store more charge as the plate separation increases :: C = εA/d; capacitance falls with separation.
- T :: Have a reactance that decreases with increasing frequency :: Xc = 1/(2πfC).
- T :: Are used in diathermy circuits to protect against mains-frequency shock :: High impedance at 50 Hz, low at MHz.
- F :: Allow continuous direct current flow :: Current stops once the capacitor is charged.

### 4. The Wheatstone bridge:
- T :: Contains four resistors :: Arranged as two parallel pairs.
- T :: Is balanced when the ratio of resistances in each arm is equal :: R₁/R₂ = R₃/R₄.
- F :: Requires an alternating current supply :: A DC source is typically used.
- T :: Is used in invasive pressure transducers :: Strain gauges form arms of the bridge.
- F :: Shows maximum galvanometer current when balanced :: At balance no current flows through the galvanometer.

### SBA: UK mains supply has an RMS voltage of 230 V. What is its approximate peak voltage?
- A :: 163 V
- B :: 230 V
- C :: 325 V
- D :: 460 V
- E :: 650 V
- Answer :: C :: Peak = RMS × √2 = 230 × 1.414 ≈ 325 V; peak-to-peak ≈ 650 V.

### SBA: Which component allows DC to pass freely but increasingly opposes alternating current as frequency rises?
- A :: Capacitor
- B :: Inductor
- C :: Resistor
- D :: Diode
- E :: Thermistor
- Answer :: B :: Inductive reactance XL = 2πfL rises with frequency and is zero for DC.

### SBA: A strain gauge wire is stretched to twice its length with constant volume. By what factor does its resistance change?
- A :: Halves
- B :: Unchanged
- C :: Doubles
- D :: Quadruples
- E :: Increases eightfold
- Answer :: D :: Length doubles and cross-sectional area halves, so R = ρL/A increases fourfold.

## Flashcards
- Coulomb :: Charge passed by 1 A in 1 s (6.24 × 10¹⁸ electrons).
- Ampere :: SI base unit; 1 C/s.
- Volt :: 1 J/C = 1 W/A.
- Ohm's law :: V = IR at constant temperature.
- Resistance formula :: R = ρL/A.
- UK mains :: 230 V RMS, 50 Hz, peak ~325 V.
- RMS meaning :: DC equivalent giving the same power.
- DC sources :: Batteries, thermocouples, rectified AC.
- Thermistor :: Semiconductor; resistance falls with temperature (NTC).
- Wheatstone bridge balance :: R₁/R₂ = R₃/R₄; no galvanometer current.
- Strain gauge :: Stretching increases resistance; used in pressure transducers.
- Capacitance :: C = Q/V = εA/d; farad.
- Capacitive reactance :: Xc = 1/(2πfC).
- Inductance :: EMF induced by changing current; henry.
- Inductive reactance :: XL = 2πfL.
- Impedance :: Z = √(R² + (XL − XC)²); frequency dependent.
- Transformer equation :: Vs/Vp = Ns/Np; AC only.
- Diode use :: Rectification (AC→DC), LEDs.
