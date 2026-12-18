# Pressure Measurement

## Gist

**Pressure = force / area** (**P = F/A**). The SI unit is the **pascal (Pa) = 1 N/m²**, a tiny pressure, so **kPa** is used clinically. **Force** is that which changes or tends to change a body's state of rest or motion: **F = ma**; **1 newton** accelerates **1 kg at 1 m/s²**. Pressures are quoted as **gauge** (relative to atmosphere: BP, cylinder gauges, airway pressure) or **absolute** (relative to vacuum: barometric pressure, gas law calculations): **absolute = gauge + atmospheric**. Pressure is measured by **liquid manometers** (P = ρgh), **barometers**, **Bourdon gauges** (high pressures), **aneroid (bellows/capsule) gauges** and **electronic transducers** (strain gauge + Wheatstone bridge). Force-over-area principles explain **syringe pressures**, **IVRA failure**, **pressure sores**, and the design of **APL valves**, **pressure regulators** and the **oxygen failure alarm**.

| Unit | Equivalent |
|---|---|
| **1 atmosphere (standard)** | **101.325 kPa** = **760 mmHg** = **1033 cmH₂O** = **14.7 psi** = **1.013 bar** |
| **1 bar** | **100 kPa** = **750 mmHg** = **14.5 psi** = 10⁶ dyn/cm² |
| **1 kPa** | **7.5 mmHg** = **10.2 cmH₂O** |
| **1 mmHg** | **0.133 kPa** = **1.36 cmH₂O** (≈ 1 torr) |
| **1 cmH₂O** | **0.098 kPa (98 Pa)** = 0.74 mmHg |
| **1 psi** | 6.9 kPa |

## 1. Definitions
- **Force**: that which changes or tends to change the state of rest or uniform motion of a body. **F = ma**; **1 N = 1 kg·m/s²** (the podcast says "1 kg per square metre": incorrect).
- **Weight**: force due to gravity: **1 kg weight = 9.81 N**; **1 N ≈ 102 g weight**.
- **Pressure**: **force per unit area**; **1 Pa = 1 N/m²**.
- **Gauge pressure**: pressure **above (or below) atmospheric**. Examples: **arterial and venous pressures**, **airway pressures**, **cylinder gauges**, ventilator pressures.
- **Absolute pressure**: referenced to a **perfect vacuum**: **absolute = gauge + atmospheric**. Example: a full O₂ cylinder reads **137 bar gauge** = **~138 bar absolute**; an "empty" cylinder at 0 bar gauge still holds gas at **1 bar absolute**.
- **Atmospheric pressure** is an **absolute** measurement; it depends on air density, **altitude** and **weather** (sea level ~101.3 kPa; ~50 kPa at 5500 m; ~33 kPa on Everest summit).

## 2. Clinical examples of force and pressure
- **Syringes**: P = F/A. For the **same thumb force**, a **smaller plunger area** produces a **higher pressure**. Area ∝ r², so halving plunger radius **quadruples** pressure.
  - Thumb force ~**25 N** on a **2 mL syringe** → ~**400–500 kPa** (4–5 atmospheres): risk of **extravasation**, injection injury, and high pressure in **epidural** or **nerve** injections.
  - Same force on a **20 mL syringe** → ~**80–100 kPa**, still **~6×** a systolic pressure of 16 kPa (120 mmHg).
  - **Intravenous regional anaesthesia (Bier's block)**: injection pressure in veins can **exceed tourniquet pressure**, especially if a vein near the cuff is used or injection is rapid, risking **systemic LA toxicity**. Use a distal vein, inject slowly, tourniquet ≥ 100 mmHg above systolic, and keep it inflated ≥ 20 min.
  - **Pressure monitoring of nerve block injections** (opening pressure **< 15 psi / ~100 kPa** suggests extraneural needle tip).
- **Pressure sores**: body weight over a small bony area (sacrum, heels, occiput) creates pressures above **capillary closing pressure (~32 mmHg, ~4.3 kPa)**, causing **ischaemia** and necrosis. (The podcast compares with systolic pressure; the critical value is **capillary pressure**, far lower.) Prevention: pressure-relieving mattresses, padding, repositioning, and avoiding prolonged immobility.
- **Valves balancing spring force against pressure × area**:
  - **APL (adjustable pressure-limiting) valve**: gas pressure acting on the **disc area** lifts it against a **spring**; tightening increases spring force. Fully open: opens at ~**0.1–0.2 kPa (1–2 cmH₂O)**; fully closed limit ~**6 kPa (60–70 cmH₂O)** on modern valves.
  - **Pressure regulators (reducing valves)**: reduce **cylinder pressure (137 bar)** to a constant **~4 bar** (slightly below or about pipeline pressure) by balancing a **diaphragm** (with large area) against a spring; maintain constant outlet pressure as cylinder pressure falls. **Second-stage regulators/flow restrictors** smooth pipeline fluctuations.
  - **Entonox demand valve**: two-stage regulator; patient's inspiratory negative pressure opens the second stage.
  - **Back-bar pressure relief valve** on the machine (~**35–40 kPa**) protects flowmeters and vaporisers from high back pressure.
  - **Oxygen failure warning device (Ritchie whistle)**: oxygen pressure on a **diaphragm** holds a valve closed against a spring. If O₂ supply pressure falls below **~200 kPa (2 bar)**, the spring wins: O₂ flows to a **whistle** (≥ 60 dB, ≥ 7 s) and **N₂O (and air) is cut off** or the breathing system is opened to air. It is **powered by the falling oxygen supply itself** (no electricity) and cannot be switched off.

## 3. Liquid manometers
- **Hydrostatic pressure P = ρgh** (density × gravity × height). The **height** of the column is **independent of the tube's cross-sectional area**.
- **Water manometer**: **10.2 cmH₂O = 1 kPa**; for low pressures (CVP, airway pressure, CSF).
- **Mercury manometer**: mercury is **13.6× denser** than water, so a **shorter** column measures higher pressures: **1 kPa = 7.5 mmHg**. Used for pressures up to ~1 atmosphere (e.g. **sphygmomanometers**). The top is open to air through a **porous disc/filter** to prevent spillage; if blocked, readings are inaccurate.
- **Mercury sphygmomanometers** are being **phased out** (toxicity; **Minamata Convention 2013**; MHRA guidance) in favour of **aneroid** and **electronic oscillometric** devices.
- **Errors**: **meniscus** effects (read at **top of convex mercury** meniscus, **bottom of concave water** meniscus), **parallax**, **surface tension**, temperature (density changes), **inertia and damping** (slow response; not for dynamic BP waveforms).
- **Inclined (sloped) manometer**: tilting the tube means the liquid travels **further along the tube** for the **same vertical height**, magnifying the scale for **sensitive low-pressure** measurements.
- **U-tube manometer**: differential pressure between two limbs.
- **Units of bar and kPa** are **independent** of temperature and gravity; **mmHg and cmH₂O** depend on density and local gravity (strictly).

## 4. Barometers
- **Mercury barometer**: a **closed tube** inverted in a mercury reservoir; above the column is a **Torricellian vacuum** (containing only mercury vapour at its tiny **SVP**). The **height** of the column (~**760 mm at sea level**) measures **absolute atmospheric pressure**.
- **Effect of introducing a volatile liquid** above the column: it evaporates until its **SVP** is reached, **depressing the column** by that amount.
  - **Isoflurane** (SVP ~**31.7 kPa / 238 mmHg** at 20 °C; podcast uses 250 mmHg) → column falls to ~**520 mmHg**.
  - **Sevoflurane** (SVP ~**21 kPa / 160 mmHg**) → ~600 mmHg.
  - **Desflurane** (SVP ~**88.5 kPa / 664 mmHg**) → ~96 mmHg (column nearly collapses; boils at 22.8 °C).
  - **Water** at 20 °C (SVP 2.3 kPa / 17.5 mmHg) → ~742 mmHg.
- **Aneroid barometer**: sealed, partially evacuated **metal capsule (bellows)** that expands and contracts with atmospheric pressure, driving a pointer; portable (altimeters).

## 5. Bourdon gauge
- A **coiled (curved) flattened tube** closed at one end; **increasing pressure** inside tends to **straighten (uncoil)** it, moving a **pointer** via **gears** over a scale.
- Measures **high pressures** (**cylinder contents gauges**, pipelines), where liquid columns would be impractically tall. Also used as a **flowmeter** (Bourdon with an orifice: constant orifice, variable pressure) in transport.
- **Advantages**: robust, no liquid, no power. **Disadvantages**: mechanical inertia; must be **gas-specific** (oil-free for O₂), colour-coded.

## 6. Aneroid and electronic pressure gauges
- **Aneroid gauge**: **bellows or capsule** that expands with pressure; used in **sphygmomanometers** and **anaesthetic machine/ventilator pressure gauges**. Needs periodic calibration.
- **Electronic transducers**: pressure deflects a **diaphragm**; attached **strain gauges** change resistance, measured by a **Wheatstone bridge** (invasive arterial, CVP, ICP and airway pressures). Others: **capacitive**, **piezoelectric**, **fibre-optic** (ICP) transducers. Need **zeroing** (to atmosphere) and **levelling** (to the reference point).
- **Dynamic response** (natural frequency, damping) matters for waveforms (see **Resonance and Damping**, **Blood Pressure Measurement**).

## 7. Differential pressure measurement
- Measures the **difference between two pressures** (two inlet ports, one each side of a **diaphragm**).
- **Uses**: **pneumotachographs** (pressure drop across a resistance → flow), **Pitot tubes**, **filters/HMEs** monitoring, **paramagnetic** analysers (pressure difference), **airway resistance** measurement, **transpulmonary pressure** (airway minus oesophageal pressure).

## 8. Clinically important pressures
| Pressure | Typical value |
|---|---|
| Atmospheric (sea level) | 101.3 kPa (760 mmHg) |
| O₂ cylinder (full) | 13,700 kPa (137 bar) gauge |
| N₂O cylinder | 4400 kPa (44 bar) |
| Pipeline | 400 kPa (4 bar) |
| O₂ failure alarm trigger | ~200 kPa (2 bar) |
| Back-bar relief valve | ~35–40 kPa |
| APL valve maximum | ~6 kPa (60–70 cmH₂O) |
| Systolic BP | ~16 kPa (120 mmHg) |
| Capillary closing pressure | ~4.3 kPa (32 mmHg) |
| CVP | 0.4–1.0 kPa (3–8 mmHg) |
| ICP | 0.7–2 kPa (5–15 mmHg) |
| Vacuum (suction) | ≥ −53 kPa (−400 mmHg) |

## 9. Compare and contrast: pressure measuring devices
| Device | Range | Reference | Principle | Use |
|---|---|---|---|---|
| Water manometer | Low (cmH₂O) | Gauge | ρgh | CVP, CSF |
| Mercury manometer | Up to ~1 atm | Gauge | ρgh | Sphygmomanometer (being phased out) |
| Mercury barometer | ~1 atm | **Absolute** (vacuum above) | ρgh | Atmospheric pressure |
| Bourdon gauge | **High** (bar) | Gauge | Coiled tube uncoils | Cylinders, pipelines |
| Aneroid | Low–moderate | Gauge or absolute | Bellows/capsule | BP, machine gauges, altimeter |
| Strain-gauge transducer | Wide | Gauge (zeroed) | Resistance change, Wheatstone bridge | Invasive BP, ICP, airway |

## 10. Viva practice
- **Q:** Define pressure and the pascal. **A:** Force per unit area; 1 Pa = 1 N/m².
- **Q:** Define a newton. **A:** The force that accelerates 1 kg by 1 m/s² (1 kg·m/s²).
- **Q:** What is the difference between gauge and absolute pressure? **A:** Gauge pressure is relative to atmospheric; absolute is relative to vacuum; absolute = gauge + atmospheric.
- **Q:** Why does a small syringe generate higher pressure? **A:** P = F/A; for the same force, a smaller plunger area gives a higher pressure (∝ 1/r²).
- **Q:** How does the oxygen failure alarm work? **A:** O₂ pressure on a diaphragm holds a valve shut against a spring; below ~2 bar the spring opens the valve, O₂ sounds the whistle (≥ 60 dB, ≥ 7 s) and N₂O is cut off; powered by O₂ itself.
- **Q:** Why is mercury used in manometers? **A:** It is 13.6× denser than water, so a shorter column measures higher pressures; 1 kPa = 7.5 mmHg vs 10.2 cmH₂O.
- **Q:** What happens if isoflurane is introduced above a mercury barometer? **A:** It evaporates to its SVP (~238 mmHg at 20 °C), depressing the column to ~520 mmHg.
- **Q:** How does a Bourdon gauge work? **A:** A coiled tube uncoils with internal pressure, moving a pointer via gears; used for high pressures such as cylinders.

## 11. Traps
- The podcast transcript has no punctuation and several transcription errors: "killer Pascal's" is **kilopascals**; "dimes" is **dynes**; "torn decay" is **tourniquet**; "bed soils" are **bed sores**; "end-to-ox" is **Entonox**; "board on gauge" is **Bourdon gauge**; "toricellian" is **Torricellian**; "Vaseation" is **extravasation**.
- **1 N = 1 kg·m/s²**, not 1 kg/m².
- **1 cmH₂O = 0.098 kPa (98 Pa)**, not 98 kPa.
- **Pressure sore** risk relates to **capillary pressure (~32 mmHg)**, not systolic pressure.
- **BP and cylinder gauges read gauge pressure**; gas law calculations need **absolute pressure**.
- A **barometer** measures **absolute** pressure (vacuum reference); a **manometer** measures **gauge** pressure (open to air).
- Isoflurane SVP at 20 °C is **~238 mmHg (31.7 kPa)**.

## 12. Rapid recall
- **P = F/A**; **1 Pa = 1 N/m²**; **1 N = 1 kg·m/s²**.
- **1 atm = 101.325 kPa = 760 mmHg = 1033 cmH₂O = 14.7 psi**.
- **1 kPa = 7.5 mmHg = 10.2 cmH₂O**.
- Absolute = **gauge + atmospheric**.
- Mercury **13.6×** water density.
- Hydrostatic **P = ρgh**.
- O₂ failure alarm **~2 bar**, whistle **≥ 60 dB, ≥ 7 s**.
- Capillary closing pressure **~32 mmHg**.
- SVPs at 20 °C: isoflurane **238 mmHg**, sevoflurane **160 mmHg**, desflurane **664 mmHg**.

## MCQs

### 1. Units of pressure:
- T :: 1 pascal equals 1 newton per square metre :: SI definition.
- T :: 1 kPa is approximately 7.5 mmHg :: Also 10.2 cmH₂O.
- F :: 1 cmH₂O equals 98 kPa :: It equals 0.098 kPa (98 Pa).
- T :: 1 bar equals 100 kPa :: Slightly less than 1 standard atmosphere.
- F :: 1 standard atmosphere equals 100 mmHg :: It equals 760 mmHg.

### 2. Gauge and absolute pressure:
- T :: Arterial blood pressure is a gauge pressure :: Measured relative to atmosphere.
- T :: An "empty" oxygen cylinder contains gas at about 1 bar absolute :: Gauge reads zero.
- F :: A mercury barometer measures gauge pressure :: It measures absolute pressure with a vacuum above the column.
- T :: Absolute pressure equals gauge plus atmospheric pressure :: Definition.
- F :: Atmospheric pressure is independent of altitude :: It falls with altitude.

### 3. Manometers and gauges:
- T :: The height of a liquid column is independent of tube cross-sectional area :: P = ρgh.
- T :: A Bourdon gauge is used for cylinder pressures :: Coiled tube uncoils with pressure.
- F :: Water manometers are used to measure cylinder pressures :: The column would be impractically tall.
- T :: An inclined manometer increases sensitivity :: Liquid travels further along the tube for the same vertical rise.
- F :: Introducing isoflurane above a mercury barometer raises the column :: Its vapour pressure depresses the column.

### 4. Clinical applications:
- T :: A 2 mL syringe generates higher pressure than a 20 mL syringe for the same force :: Smaller plunger area.
- T :: The oxygen failure alarm is powered by the oxygen supply :: No electrical power needed.
- F :: The oxygen failure alarm triggers at 4 bar :: It triggers at about 2 bar (200 kPa).
- T :: Pressure regulators reduce cylinder pressure to about 4 bar :: Diaphragm and spring balance.
- F :: Pressure sores develop only when tissue pressure exceeds systolic BP :: Capillary closing pressure (~32 mmHg) is the relevant threshold.

### SBA: A thumb force of 20 N is applied to a syringe plunger of area 0.5 cm². What pressure is generated?
- A :: 40 kPa
- B :: 100 kPa
- C :: 200 kPa
- D :: 400 kPa
- E :: 4000 kPa
- Answer :: D :: P = 20 N / 0.5 × 10⁻⁴ m² = 400,000 Pa = 400 kPa.

### SBA: A few drops of sevoflurane (SVP 160 mmHg at 20 °C) are introduced into the vacuum above a mercury barometer reading 760 mmHg. What is the new reading?
- A :: 760 mmHg
- B :: 680 mmHg
- C :: 600 mmHg
- D :: 520 mmHg
- E :: 160 mmHg
- Answer :: C :: 760 − 160 = 600 mmHg.

### SBA: Which device is used to measure gas pressure in a cylinder?
- A :: Water manometer
- B :: Mercury barometer
- C :: Bourdon gauge
- D :: Pitot tube
- E :: Inclined manometer
- Answer :: C :: The Bourdon gauge measures high pressures without a liquid column.

## Flashcards
- Pressure :: Force per unit area (P = F/A).
- Pascal :: 1 N/m².
- Newton :: Force accelerating 1 kg at 1 m/s² (kg·m/s²).
- 1 atmosphere :: 101.325 kPa = 760 mmHg = 1033 cmH₂O = 14.7 psi.
- 1 kPa :: 7.5 mmHg = 10.2 cmH₂O.
- 1 bar :: 100 kPa = 750 mmHg.
- Absolute pressure :: Gauge + atmospheric.
- Hydrostatic pressure :: P = ρgh.
- Mercury density :: 13.6× water.
- Torricellian vacuum :: Vacuum (mercury vapour at SVP) above barometer column.
- Isoflurane in barometer :: Column falls by SVP (~238 mmHg) to ~520 mmHg.
- Bourdon gauge :: Coiled tube uncoils with pressure; high pressures (cylinders).
- O₂ failure alarm :: Triggers ~2 bar; whistle ≥ 60 dB ≥ 7 s; cuts N₂O; O₂-powered.
- APL valve :: Spring vs pressure × disc area; max ~60–70 cmH₂O.
- Pressure regulator :: Diaphragm/spring reduce 137 bar to ~4 bar.
- Syringe pressure :: ∝ 1/area; small syringes generate high pressures.
- Capillary closing pressure :: ~32 mmHg (pressure sores).
