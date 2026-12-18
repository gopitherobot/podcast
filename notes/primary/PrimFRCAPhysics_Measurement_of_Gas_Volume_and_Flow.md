# Measurement of Gas Volume and Flow

## Gist

Anaesthetists measure gas **volume** and **flow** to monitor **tidal volume and minute ventilation**, **fresh gas flows** on the machine, and **lung function**. **Volume** can be measured directly (**spirometers**: **Benedict–Roth**, **vitalograph**; **Wright respirometer**), and flow derived from volume over time. **Flow** can be measured directly (**pneumotachographs**: **screen**, **Fleisch**, **hot-wire anemometer**, **Pitot tube**; **ultrasonic**, **variable-orifice**, **turbine**; **rotameters** and **peak flow meters**), and volume obtained by **integrating flow over time**. Key physics: **laminar flow** gives a **linear pressure drop** (Hagen–Poiseuille: ΔP ∝ Q), so **constant-resistance, variable-pressure** devices depend on **viscosity**. **Turbulent/orifice** devices (Pitot, variable orifice) depend on **density** (ΔP ∝ Q²). **Heat transfer** (hot wire) and **ultrasound transit time** provide other approaches.

| Device | Measures | Principle | Key limitation |
|---|---|---|---|
| **Benedict–Roth spirometer** | **Volume** (flow derived) | Inverted **bell in water**; bell rises/falls; CO₂ absorber, O₂ added | Bulky; slow response; inertia |
| **Vitalograph** | **Volume (FEV₁, FVC)** | **Wedge bellows**; pen on moving chart (volume–time) | Expiration only; effort-dependent |
| **Wright respirometer** | **Volume** (unidirectional) | **Vane** rotated by gas directed through tangential slots | **Over-reads at high flow** (inertia), **under-reads at low flow** (friction); water sticks vane |
| **Screen pneumotachograph** | **Flow** | Fine **gauze screen** (constant resistance, laminar) → ΔP ∝ flow | Viscosity, temperature, water condensation |
| **Fleisch pneumotachograph** | **Flow** | Bundle of **parallel fine tubes** (laminar) → ΔP ∝ flow | Bulky; heated to prevent condensation |
| **Hot-wire anemometer** | **Flow** | Gas **cools a heated wire**; current to keep temperature constant ∝ flow | Needs power; temperature/gas composition; direction needs second wire |
| **Pitot tube** (e.g. D-lite) | **Flow** (bidirectional) | **Dynamic pressure** of gas impact; ΔP ∝ **velocity²** | **Density-dependent** (needs gas composition) |
| **Ultrasonic flowmeter** | **Flow** | **Transit time** of ultrasound up- and downstream | Expensive |
| **Variable orifice / peak flow meter** | Flow | Orifice widens with flow; pressure drop | Peak flow only (Wright) |
| **Turbine (electronic respirometer)** | Volume | Rotating vane interrupts light beam | As Wright |
| **Rotameter** | Fresh gas flow | **Constant pressure, variable orifice** | Gas-specific calibration (see Flow) |

## 1. Why measure gas volume and flow?
- **Patient monitoring**: tidal volume (VT), minute ventilation (MV), inspiratory/expiratory flows, **flow–volume and pressure–volume loops**, compliance and resistance, detecting **leaks, disconnection, obstruction, bronchospasm, auto-PEEP**.
- **Machine**: fresh gas flowmeters (rotameters, electronic), ventilator delivery.
- **Pulmonary function tests**: FEV₁, FVC, PEFR, lung volumes, flow–volume loops (preoperative assessment, thoracic surgery).
- **Research**: metabolic measurements (VO₂, VCO₂).

## 2. Volume measurement: spirometers
- **Benedict–Roth spirometer** (podcast: "barometer"):
  - A **light bell** inverted in a **water bath** (water seal) containing known gas (often O₂).
  - The subject breathes via a **mouthpiece** and valves; the bell **falls on inspiration**, **rises on expiration**; movement recorded by a **pen on a rotating drum (kymograph)**.
  - **Soda lime** absorbs CO₂, so a gradual downward drift of the trace = **O₂ consumption** (measure **VO₂**: used for Fick cardiac output).
  - Measures **tidal volume, vital capacity, IRV, ERV**, inspiratory capacity. Cannot measure **residual volume or FRC** directly (needs **helium dilution**, **nitrogen washout** or **body plethysmography**).
  - **Flow** is derived from the **slope** of the volume–time trace.
  - **Limitations**: bulky, **inertia and friction** of bell and water at high flows, slow; corrections (ATPS → BTPS).
- **Vitalograph**:
  - **Wedge-shaped bellows**; expired gas expands the bellows; the top plate pivots and moves a pen across a chart that starts moving automatically when expiration begins → **volume–time curve**.
  - Measures **FVC, FEV₁, FEV₁/FVC**; flow derived (e.g. **FEF₂₅₋₇₅**).
  - **Advantages**: portable, simple, cheap. **Disadvantages**: **expiration only**; **effort/technique dependent**; mechanical inertia.
  - Modern **electronic spirometers** (pneumotachograph or turbine based) produce **flow–volume loops**.

## 3. Wright respirometer
- **Construction**: inlet and outlet ports; gas passes through **tangential slots** in a cylindrical stator ring, directing flow to spin a **light mica vane** (podcast: "vein"); the vane drives **gears** to a pointer (dial reads volume; small dial for 1 L increments).
- **Measures volume** of **unidirectional** gas flow (tidal or minute volume over 1 min); flow is derived.
- **Placement**: in the **expiratory limb** close to the patient (expired volume, includes leaks downstream).
- **Accuracy**: about **±5–10%** over normal flows (~**4–24 L/min**).
  - **Over-reads at high flows** (momentum/**inertia** keeps vane spinning).
  - **Under-reads at low flows** (**friction** and gas slipping past the vane).
- **Problems**: **water condensation** sticks the vane; only one direction (reverse flow does not register); no electrical output (original mechanical type). **Electronic Wright** (turbine with light-interruption or magnetic pickup) gives electrical output.
- **Wright peak flow meter**: a different device (variable orifice; spring-loaded vane) measuring **PEFR**.

## 4. Pneumotachographs (flow measurement)
### Screen pneumotachograph
- **Constant resistance, variable pressure** flowmeter: a fine **mesh/gauze screen** (podcast "gore") provides a small, constant resistance with **laminar flow** through the pores.
- **Pressure drop across the screen ∝ flow** (Hagen–Poiseuille). Pressure ports either side connect to a **differential pressure transducer**; output is **flow**; **integrating flow over time gives volume**.
- **Bidirectional**, **fast response**, small dead space.
- **Errors**: **viscosity** changes (gas composition: N₂O, helium, volatile agents); **temperature** (affects viscosity); **water condensation** on the screen (raises resistance, causes turbulence). Solutions: **heated** screen (above dew point), calibration for gas mixture, BTPS correction.
### Fleisch pneumotachograph
- **Bundle of parallel fine-bore tubes** ensures laminar flow; pressure drop ∝ flow. Heated to prevent condensation. More **bulky**, larger dead space; classical laboratory standard.
### Hot-wire anemometer
- A **heated platinum wire** in the gas stream is **cooled** by flowing gas; **heat loss ∝ flow** (King's law: roughly ∝ √velocity). In **constant-temperature** mode, the **current needed to keep the wire at a set temperature** is measured; changes in wire resistance are detected with a **Wheatstone bridge**.
- A **second wire** compensates for gas **temperature**; wires placed at different positions (or a downstream wire) detect **flow direction**.
- **Advantages**: small, fast, low resistance, low dead space; used in **ventilators** and **neonatal** flow sensors.
- **Disadvantages**: needs power; affected by **gas composition and humidity** (thermal conductivity), secretions; fragile.
### Pitot tube
- **Two pressure ports** in the gas stream: one **facing upstream** (measures **total pressure** = static + **dynamic** from gas impact) and one **facing downstream** (or perpendicular; measures **static** pressure). The **difference = dynamic pressure = ½ρv²**.
- So **ΔP ∝ velocity² ∝ flow²**, hence **flow ∝ √ΔP**: non-linear, and **density-dependent**, so the monitor uses **gas composition** from the gas analyser to correct.
- **Bidirectional** (two opposite-facing ports), small, light, cheap, little dead space: used in **sidestream spirometry** sensors (e.g. **GE D-lite**), which also give **airway pressure** and **pressure–volume/flow–volume loops**.
- (The podcast's description of "upstream port measures the full impact pressure, downstream port static pressure" is correct.)

## 5. Other flow devices
- **Ultrasonic flowmeters**: ultrasound pulses sent **diagonally** across the gas stream **with and against** flow; the **difference in transit time** ∝ **velocity**. Accurate, no moving parts, independent of gas composition (mostly), bidirectional. Also **vortex-shedding** flowmeters (count vortices from a strut).
- **Variable orifice (flap) sensors**: a flexible flap opens with flow; pressure drop measured. Used in some ventilators.
- **Rotameters (fresh gas flow)**: **constant pressure, variable orifice**; laminar (viscosity) at low flow, turbulent (density) at high flow; gas-specific (see **Flow** topic; the podcast says they are covered in the vaporiser podcast).
- **Electronic flow sensors** on modern machines (hot wire or differential pressure) with **virtual flowmeters**.
- **Water/peak flow and bobbin meters**, **bubble flowmeters** (calibration).

## 6. Derived measurements
- **Volume = ∫ flow dt** (electronic integration of flow signal).
- **Flow = dV/dt** (slope of volume–time trace).
- **Compliance = ΔV/ΔP**; **resistance = ΔP/flow**.
- **Flow–volume loops**: fixed upper airway obstruction (flattened inspiratory and expiratory limbs), variable extrathoracic (flattened inspiratory), variable intrathoracic (flattened expiratory), obstructive disease (scooped expiratory limb), restrictive (small, tall loop).
- **Volume correction**: spirometer **ATPS** to **BTPS** (lung volumes) or **STPD** (gas exchange).

## 7. Compare and contrast: laminar vs turbulent principle devices
| Feature | Laminar resistor devices (screen, Fleisch) | Orifice / impact devices (Pitot, variable orifice) | Thermal (hot wire) |
|---|---|---|---|
| Relationship | ΔP ∝ Q (linear) | ΔP ∝ Q² (non-linear) | Heat loss ∝ (velocity)^½ |
| Depends on | **Viscosity** | **Density** | Thermal conductivity, specific heat |
| Correction needed | Gas composition (viscosity), temperature | Gas composition (density) | Temperature, gas composition |
| Water | Condensation alters resistance | Less sensitive | Cools wire |
| Use | Lung function lab | Anaesthetic monitors (D-lite) | Ventilators, neonates |

## 8. Viva practice
- **Q:** Why do we measure gas flow and volume? **A:** To monitor patient ventilation (VT, MV, loops, leaks), machine fresh gas flow, and for lung function testing.
- **Q:** Describe the Benedict–Roth spirometer. **A:** A light bell in a water seal, rising and falling with breathing; a pen records volume on a drum; CO₂ absorbed so drift reflects O₂ uptake; measures volumes, flow derived from slope; cannot measure RV or FRC.
- **Q:** What are the limitations of the Wright respirometer? **A:** Unidirectional; ±5–10%; over-reads at high flows (inertia), under-reads at low flows (friction); water can stick the vane; mechanical output.
- **Q:** How does a pneumotachograph work? **A:** A constant laminar resistance (screen or tubes) creates a pressure drop proportional to flow (Hagen–Poiseuille), measured by a differential transducer; volume is derived by integration.
- **Q:** What affects its accuracy? **A:** Gas viscosity (composition), temperature and water condensation (heated), turbulence at high flows.
- **Q:** How does a Pitot tube flowmeter work? **A:** Opposing ports measure total and static pressure; the difference (dynamic pressure, ½ρv²) gives flow ∝ √ΔP; density correction using gas analysis; bidirectional.
- **Q:** How does a hot-wire anemometer work? **A:** Gas flow cools a heated wire; the current needed to maintain its temperature (Wheatstone bridge) relates to flow; a second wire corrects for temperature and direction.

## 9. Traps
- Podcast errors: "Benedict Roth's barometer" is the **Benedict–Roth spirometer**; "vein" is **vane**; "gore screen" is **gauze screen**; "fleash" is **Fleisch**; "Hagen-Persselle" is **Hagen–Poiseuille**; "pitotubes" are **Pitot tubes**; "flow single" is **flow signal**.
- **Wright**: **over-reads high**, **under-reads low** flows.
- **Spirometers** cannot measure **residual volume**, **FRC** or **TLC** directly.
- **Laminar pneumotachographs** depend on **viscosity**; **Pitot tubes** depend on **density**.
- Volume from a flow sensor is obtained by **integration**.

## 10. Rapid recall
- Wright respirometer accuracy **±5–10%**, flows **4–24 L/min**.
- Pneumotachograph: **constant resistance, variable pressure**; rotameter: **constant pressure, variable orifice**.
- Pitot: ΔP = **½ρv²**; flow ∝ **√ΔP**.
- Laminar: ΔP ∝ **Q**; turbulent: ΔP ∝ **Q²**.
- Volume = **∫ flow dt**.

## MCQs

### 1. The Wright respirometer:
- T :: Measures the volume of gas passing in one direction :: Unidirectional vane device.
- T :: Over-reads at high flow rates :: Inertia keeps the vane spinning.
- F :: Over-reads at low flow rates :: It under-reads due to friction.
- T :: Can be affected by water condensation :: The vane can stick.
- F :: Directly measures instantaneous flow :: It measures volume; flow is derived.

### 2. Pneumotachographs:
- T :: The screen type relies on laminar flow through a constant resistance :: Pressure drop ∝ flow.
- T :: Are affected by changes in gas viscosity :: Laminar flow depends on viscosity.
- T :: Are heated to prevent water condensation :: Condensation changes resistance.
- F :: Measure volume directly :: They measure flow; volume is obtained by integration.
- F :: The Fleisch type uses a single wide-bore tube :: It uses a bundle of fine parallel tubes.

### 3. Pitot tube flow sensors:
- T :: Measure the difference between total (impact) and static pressure :: Dynamic pressure = ½ρv².
- T :: Have a non-linear relationship between pressure difference and flow :: Flow ∝ √ΔP.
- F :: Are independent of gas density :: Dynamic pressure depends on density; correction is needed.
- T :: Can measure flow in both directions :: Two ports facing opposite ways.
- F :: Add a large dead space to the breathing system :: They are small with minimal dead space.

### 4. Spirometers:
- T :: The Benedict–Roth spirometer can be used to measure oxygen consumption :: CO₂ is absorbed; the trace drifts down as O₂ is consumed.
- F :: Spirometry can measure functional residual capacity directly :: FRC needs helium dilution, N₂ washout or plethysmography.
- T :: The vitalograph measures forced expiratory volumes :: FEV₁ and FVC.
- F :: Vitalograph results are independent of patient effort :: They are effort-dependent.
- T :: Flow can be derived from the slope of a volume–time trace :: Flow = dV/dt.

### SBA: A ventilated patient's monitor uses a Pitot-tube sensor. Heliox (79:21) is started. If no gas composition correction is applied, what happens to displayed tidal volume?
- A :: Unchanged
- B :: Over-reads
- C :: Under-reads
- D :: Reads zero
- E :: Becomes negative
- Answer :: C :: Lower density gives a smaller dynamic pressure for the same velocity, so uncorrected flow and volume under-read.

### SBA: Which device measures gas flow by the cooling of a heated element?
- A :: Wright respirometer
- B :: Fleisch pneumotachograph
- C :: Hot-wire anemometer
- D :: Benedict–Roth spirometer
- E :: Pitot tube
- Answer :: C :: Flow cools the wire; the current required to maintain its temperature indicates flow.

### SBA: A Wright respirometer is used in a patient with a minute volume of 40 L/min. How will it likely perform?
- A :: Accurate
- B :: Under-read due to friction
- C :: Over-read due to inertia
- D :: Fail to rotate
- E :: Read in reverse
- Answer :: C :: At high flows the vane's momentum causes over-reading.

## Flashcards
- Benedict–Roth spirometer :: Bell in water seal; volume; VO₂ from drift; flow from slope.
- Vitalograph :: Wedge bellows; FEV₁/FVC; expiration only; effort-dependent.
- Wright respirometer :: Vane volume meter; ±5–10%; over-reads high, under-reads low flows.
- Pneumotachograph principle :: Constant resistance, variable pressure; laminar ΔP ∝ flow.
- Screen vs Fleisch :: Gauze screen vs bundle of fine tubes; both heated.
- Pneumotachograph errors :: Viscosity (gas composition), temperature, condensation.
- Hot-wire anemometer :: Flow cools heated wire; Wheatstone bridge; second wire for temperature/direction.
- Pitot tube :: Total − static pressure = ½ρv²; flow ∝ √ΔP; density-dependent; bidirectional.
- Ultrasonic flowmeter :: Transit time difference with and against flow.
- Rotameter :: Constant pressure, variable orifice.
- Volume from flow :: Integrate flow over time.
- What spirometry cannot measure :: RV, FRC, TLC.
- ATPS → BTPS :: Correct measured volumes to body conditions (~10% larger).
