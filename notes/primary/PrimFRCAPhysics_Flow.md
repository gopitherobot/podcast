# Flow

## Gist

**Flow** is the **quantity of fluid (gas or liquid) passing a point per unit time** (mass or volume per second; clinically L/min or mL/min). In **laminar** flow, fluid moves in smooth concentric layers with a **parabolic velocity profile**. Flow is governed by the **Hagen–Poiseuille equation**: **Q = πr⁴ΔP / 8ηL**, so **radius (to the 4th power)** dominates and **viscosity** matters. In **turbulent** flow, eddies form; flow is **∝ √ΔP**, **∝ r²** and **∝ 1/√density**, so **density** matters. **Reynolds number** (Re = ρvd/η) predicts the regime: **< 2000 laminar**, **> 4000 turbulent**, transitional between. The **Bernoulli principle** (faster flow → lower pressure) underlies the **Venturi** effect used in **fixed-performance masks**, **nebulisers**, **suction** and **jet ventilation injectors**. The **Coanda effect** explains flow clinging to curved surfaces and **fluidic logic**. **Rotameters** are **constant-pressure, variable-orifice** flowmeters whose calibration depends on **viscosity at low flow** and **density at high flow**.

| Feature | Laminar | Turbulent |
|---|---|---|
| Pattern | Parallel concentric layers | Eddies, vortices |
| Velocity profile | **Parabolic**: centre = **2 × mean**, zero at wall | Flat (blunt) front |
| Governing equation | **Hagen–Poiseuille**: Q = πr⁴ΔP / 8ηL | Q ∝ r² √(ΔP/ρ) (approx.) |
| Q vs ΔP | **Q ∝ ΔP** (linear) | **Q ∝ √ΔP** |
| Q vs radius | **r⁴** | ~**r²** (r^2.5 in some sources) |
| Fluid property that matters | **Viscosity (η)** | **Density (ρ)** |
| Where | Small airways, low flows, smooth straight tubes, blood in most vessels | Upper airway, trachea, bends, constrictions, high flows, orifices, ETT connectors |
| Energy efficiency | Efficient | **Inefficient**: more pressure for same flow, ↑ work of breathing |

## 1. Definitions
- **Flow (Q)**: volume (or mass) of fluid passing a point **per unit time**; SI **m³/s** (clinically L/min, mL/h).
- **Fluid**: any substance that flows: **liquid or gas**.
- **Viscosity (η)**: internal friction/resistance to shear; SI unit **pascal second (Pa·s)** (poise is the cgs unit). Blood viscosity rises with **haematocrit** and falls with temperature rise; blood is **non-Newtonian** (shear-thinning).
- **Newtonian fluid**: viscosity constant regardless of shear rate (water, most gases).
- **Velocity (v)**: distance per unit time (m/s). **Q = v × A** (flow = velocity × cross-sectional area).

## 2. Laminar flow and Hagen–Poiseuille
- **Q = πr⁴ΔP / 8ηL** (for **laminar** flow of a **Newtonian fluid** in a **rigid, straight, uniform tube**).
- **Resistance R = 8ηL / πr⁴** (electrical analogy: **ΔP = Q × R**, like V = IR).
- **Clinical relevance**:
  - **Radius**: doubling radius increases flow **16-fold**; halving it reduces flow to **1/16**. Use a **short, wide-bore cannula** for rapid infusion; **airway narrowing** (secretions in a small ETT, croup, oedema) has a huge effect, especially in **neonates**.
  - **Pressure**: pressure bags, raising the bag height (each 10 cm ≈ 7.4 mmHg).
  - **Length**: short giving sets and cannulae; central lines (long) flow less than short peripheral cannulae of the same gauge.
  - **Viscosity**: crystalloid flows faster than **blood**; **warming** blood reduces viscosity.
- **Velocity profile**: the **centre** moves at **2 × mean velocity**; velocity at the **wall is zero** (no-slip condition). (The podcast says the centre is "twice as fast as the sides": the sides are stationary.)

## 3. Turbulent flow and Reynolds number
- **Reynolds number (Re) = ρvd / η** (density × velocity × diameter / viscosity); **dimensionless**.
- **Re < 2000**: laminar; **2000–4000**: **transitional** (either); **> 4000**: turbulent.
- **Turbulence** is more likely with: **high velocity**, **wide tubes** (at the same velocity), **high density**, **low viscosity**, **bends, branches, constrictions, irregular walls**, and **orifices** (where length < radius, flow is always turbulent-like).
- **Turbulent flow**: Q ∝ √ΔP; Q ∝ r²; Q ∝ 1/√ρ. Twice the flow needs ~**4×** the pressure.
- **Critical flow**: the flow above which laminar becomes turbulent for a given tube and gas. **Critical velocity** ≈ Re × η / (ρd). For air in a typical 8 mm tube critical flow is roughly **~10 L/min** (rule of thumb: critical flow (L/min) ≈ diameter (mm) for air).
- **Airways**: flow is **turbulent in the trachea and large bronchi**, **transitional** in medium airways, **laminar** in **small airways** (where total cross-sectional area is huge and velocity low).

## 4. Heliox and work of breathing
- **Heliox** (commonly **79% He / 21% O₂**; also 70:30 and 60:40) has **much lower density** than air or O₂/N₂ (about **one-third** the density of air for 79:21). Its **viscosity is similar** (slightly higher).
- In **turbulent/orifice** flow (upper airway obstruction, stridor, tumours, post-extubation oedema, severe asthma), **lower density** → **lower Re** (more laminar) and **higher flow for the same pressure** → **less work of breathing**.
- **No benefit** if flow is already laminar (small airways), because viscosity is unchanged.
- **Limitation**: the more O₂ is needed, the less helium can be given (benefit falls above FiO₂ ~0.4).
- The podcast states heliox is "30% O₂ in 70% helium, 5 times less dense": standard **Heliox 21:79** has about **one-third** the density of air.
- **Tracheal tube choice**: use the **largest appropriate tube**; resistance rises steeply as tube size falls (r⁴ in laminar flow), which matters most in neonates and infants.

## 5. Cannula flow rates (ISO 10555, water, 110 cm head, 25 cm tube)
| Gauge | Typical flow (mL/min) |
|---|---|
| **22 G** | ~30–36 (podcast: 20–40) |
| **20 G** | ~55–65 (podcast: 40–80) |
| **18 G** | ~90–105 (podcast: 75–120) |
| **16 G** | ~180–220 (podcast: 130–220) |
| **14 G** | ~270–330 |
| **Rapid infusion catheter 8.5 Fr** | > 1000 with pressure |

- **Gauge** derives from the **Standard (Birmingham) Wire Gauge**, based on the number of wires that fit through a standard hole: **higher gauge = smaller diameter**. **French gauge** = **circumference** in mm (Fr ÷ 3 ≈ external diameter in mm).
- Colour codes vary by manufacturer: quote **gauge**, not colour.
- A **14 G peripheral cannula** delivers more than a **long, triple-lumen CVC** lumen (16–18 G, 20 cm).

## 6. Bernoulli principle and the Venturi effect
- **Bernoulli's principle**: for an **ideal (incompressible, non-viscous) fluid** in steady flow, **total energy is constant**: **P + ½ρv² + ρgh = constant** (pressure energy + kinetic energy + potential energy). It is a statement of **conservation of energy** (first law of thermodynamics).
- At a **constriction**, **velocity rises** (continuity: Q = vA), **kinetic energy rises**, so **pressure falls**.
- **Venturi effect**: the **pressure drop** at a constriction in a tube that **narrows then gradually widens**. If the pressure falls below atmospheric, a side port **entrains** surrounding gas or liquid.
- **Clinical uses**:
  - **Venturi (fixed-performance) masks**: O₂ jet through a narrow orifice entrains air in a fixed ratio, giving a **fixed FiO₂ (24–60%)** independent of the patient's breathing pattern, **provided total flow exceeds peak inspiratory flow** (~30–40 L/min at rest; more in tachypnoea).
| Venturi valve | O₂ flow (L/min) | Air:O₂ entrainment ratio | Total flow (L/min) |
|---|---|---|---|
| **24%** | 2 | **25 : 1** | ~52 |
| **28%** | 4 | 10 : 1 | ~44 |
| **31%** | 6 | 7 : 1 | ~47 |
| **35%** | 8 | 5 : 1 | ~45 |
| **40%** | 10 | 3 : 1 | ~41 |
| **60%** | 15 | 1 : 1 | ~30 |
  - **Nebulisers** (liquid entrained and broken into droplets), **suction** devices, **Sanders injector** (manual jet ventilation for rigid bronchoscopy), some **scavenging** and **humidifiers**, **Bain Pethick test**, **gas-driven ejector flowmeters**.
  - **Clinical ventilation**: COPD patients needing controlled O₂ (target SpO₂ **88–92%**, **BTS 2017 oxygen guideline**).
- **Entrainment ratio** = **entrained flow / driving flow**.
- **Jet entrainment**: a high-velocity jet drags surrounding gas by **viscous shear (friction)**, adding to the Bernoulli effect. Both contribute in Sanders injectors and Venturi masks.
- **Derive FiO₂ from entrainment ratio**: FiO₂ = (1 × O₂ flow + 0.21 × air flow) / total flow. For 24%: (2 + 0.21 × 50) / 52 ≈ 0.24.

## 7. The Coanda effect
- A **fluid stream** tends to **follow (cling to) an adjacent curved surface**, because a low-pressure region forms between the stream and the wall (entrainment of fluid from that side cannot be replaced), with viscous effects.
- **Clinical relevance**: unequal distribution of gas beyond an airway **constriction at a bifurcation** (**maldistribution** of ventilation); unequal flow at **coronary bifurcations** beyond a stenosis (may contribute to **infarction** in one branch: podcast "infect" means **infarct**); **mitral regurgitant jets** hugging the atrial wall (underestimated on echo).
- **Fluidic logic**: at a **Y-junction**, flow follows one limb; a brief **control jet** from a side port switches it to the other limb, where it stays. This gives **valves and switches with no moving parts**, used in some **fluidic ventilators** and gas-driven controllers.

## 8. Rotameters (variable orifice, constant pressure flowmeters)
- A **bobbin** (or ball) floats in a **tapered tube** (narrow at bottom, wide at top). Gas flows up through the **annular gap** between bobbin and tube wall.
- **Constant pressure difference** across the bobbin (equals bobbin weight / area); the **orifice (annular gap) varies** with flow: **"constant pressure, variable orifice"**.
- **Low flows**: the gap is narrow and **tube-like** (length > diameter) → **laminar** → depends on **viscosity**.
- **High flows**: the gap is wide and **orifice-like** → **turbulent** → depends on **density**.
- Therefore each rotameter is **calibrated for a specific gas** (at 20 °C and 101.3 kPa); using it for another gas gives errors.
- **Reading**: from the **top of a bobbin**, the **centre of a ball**.
- **Sources of inaccuracy**: tube **not vertical**; **static electricity** (bobbin sticks; tubes have **conductive coating/strip**); **dirt**; **back pressure** (e.g. from ventilators, raises reading error); **altitude/temperature** (density changes: at altitude actual flow > indicated at high flows); **cracked tube** (leak).
- **Bobbin** has **flutes (slanted grooves)** so it **rotates**, showing that it is not stuck.
- **Safety features**:
  - **Oxygen added last (most downstream)**, nearest the **common gas outlet**, so a **crack in another tube** leaks N₂O/air, not O₂, preventing a hypoxic mixture.
  - **O₂ control knob** is **larger, fluted** and **white**, positioned at the left (UK).
  - **Mechanical or pneumatic linkage** of N₂O and O₂ (e.g. **Quantiflex**, **link-25** chain system) prevents delivery of **< 25% O₂** with N₂O ("anti-hypoxic device").
  - **Two O₂ flowmeters in series** (fine 0–1 L/min and coarse) in some machines.
  - **Minimum basal O₂ flow** (e.g. 50–250 mL/min) on many machines.
  - **O₂ failure alarm** (Ritchie whistle) and **N₂O cut-off**.
- **Modern machines** increasingly use **electronic flow sensors** (e.g. hot-wire, differential pressure) with **virtual flowmeter displays** and a **mechanical back-up O₂ flowmeter**.

## 9. Compare and contrast: Bernoulli, Venturi, Coanda, jet entrainment
| Principle | Statement | Example |
|---|---|---|
| **Bernoulli** | Velocity ↑ → pressure ↓ (energy conservation) | Aerofoil lift, pressure drop at stenosis |
| **Venturi** | Constriction then gradual expansion → pressure drop → entrainment | Venturi mask, nebuliser |
| **Jet entrainment** | High-velocity jet drags surrounding fluid by shear | Sanders injector, jet ventilation |
| **Coanda** | Stream clings to a curved surface | Fluidic logic, airway/coronary maldistribution |

## 10. Viva practice
- **Q:** Define flow. **A:** The quantity of fluid passing a point per unit time.
- **Q:** State the Hagen–Poiseuille equation and its clinical relevance. **A:** Q = πr⁴ΔP/8ηL for laminar flow; radius dominates (r⁴), so use short wide cannulae; pressure bags; blood flows slower than crystalloid due to viscosity.
- **Q:** What determines whether flow is laminar or turbulent? **A:** Reynolds number ρvd/η; < 2000 laminar, > 4000 turbulent; also geometry: bends, branches, constrictions, orifices.
- **Q:** Why does heliox help in upper airway obstruction? **A:** Flow there is turbulent and density-dependent; heliox has a third of the density of air, reducing Re and resistance and work of breathing.
- **Q:** Explain the Venturi mask. **A:** O₂ passes through a narrow jet; the pressure drop and jet entrainment draw in air through side ports in a fixed ratio, giving a fixed FiO₂ as long as total flow exceeds peak inspiratory flow.
- **Q:** How does a rotameter work and why is it gas-specific? **A:** A bobbin floats in a tapered tube with constant pressure drop and variable annular orifice; low flows are laminar (viscosity), high flows turbulent (density), so calibration is for a particular gas.
- **Q:** What safety features prevent a hypoxic mixture at the flowmeters? **A:** O₂ added last (downstream), linked N₂O/O₂ controls (≥ 25% O₂), O₂ failure alarm and N₂O cut-off, oxygen analyser.
- **Q:** What is the Coanda effect? **A:** A fluid jet attaches to an adjacent curved wall, so flow at a bifurcation goes down one limb; used in fluidic logic and explains maldistribution after a stenosis.

## 11. Traps
- Podcast errors: "Hagen-Possil" is **Hagen–Poiseuille**; "the current flow is much more inefficient" means **turbulent flow**; "sanders" is **Sanders**; "mild distribution" is **maldistribution**; "infect" is **infarct**; "rotometer/rotor meeting" is **rotameter**.
- The **centre velocity is twice the mean**, and the wall velocity is zero.
- Re **2000–4000** is **transitional**, not "usually turbulent".
- **Heliox** benefits only **turbulent** flow (density-dependent); it does not help laminar small-airway flow.
- In the rotameter bank, oxygen enters **closest to the common gas outlet** (most downstream), whatever its physical position on the panel.
- **Venturi masks** become **variable-performance** if the patient's peak inspiratory flow exceeds the total mask flow.
- **Orifice flow** is always effectively turbulent (density-dependent).

## 12. Rapid recall
- **Q = πr⁴ΔP / 8ηL**; R = 8ηL / πr⁴.
- **Re = ρvd / η**: < 2000 laminar; > 4000 turbulent.
- Laminar: viscosity; turbulent: density; Q ∝ √ΔP.
- Double radius → **16×** flow (laminar).
- **P + ½ρv² + ρgh = constant** (Bernoulli).
- Venturi 24% = 2 L/min, ratio 25:1; 60% = 15 L/min, 1:1.
- Heliox 79:21 ≈ **1/3** density of air.
- Rotameter: read **top of bobbin**, **centre of ball**; O₂ **last**.
- 14 G ≈ **300 mL/min**; 16 G ≈ **200**; 18 G ≈ **100**; 20 G ≈ **60**; 22 G ≈ **35**.

## MCQs

### 1. Laminar flow through a tube:
- T :: Is proportional to the fourth power of the radius :: Hagen–Poiseuille: Q = πr⁴ΔP/8ηL.
- T :: Is inversely proportional to viscosity :: Viscosity appears in the denominator.
- F :: Is proportional to the square root of the pressure gradient :: In laminar flow Q ∝ ΔP; Q ∝ √ΔP applies to turbulent flow.
- T :: Has a central velocity twice the mean velocity :: The profile is parabolic.
- F :: Depends mainly on fluid density :: Density is the key factor in turbulent flow.

### 2. Reynolds number:
- T :: Is dimensionless :: The units cancel.
- T :: Increases with fluid density :: Re = ρvd/η.
- F :: Above 2000 always indicates turbulent flow :: 2000–4000 is transitional.
- T :: Falls when heliox replaces air :: Lower density reduces Re.
- F :: Increases with viscosity :: Viscosity is in the denominator.

### 3. Venturi (fixed-performance) masks:
- T :: Use a jet of oxygen to entrain air :: Bernoulli pressure drop plus jet entrainment.
- T :: The 24% device has an air:oxygen entrainment ratio of about 25:1 :: Total flow about 52 L/min at 2 L/min O₂.
- F :: Deliver a fixed FiO₂ whatever the patient's peak inspiratory flow :: If inspiratory flow exceeds total mask flow, room air is drawn in and FiO₂ falls.
- T :: Are useful in COPD with hypercapnic respiratory failure :: Controlled oxygen targeting SpO₂ 88–92%.
- F :: Deliver 100% oxygen at 15 L/min :: The 60% device is the highest; a non-rebreathe mask is needed for high FiO₂.

### 4. Rotameters:
- T :: Are constant-pressure, variable-orifice flowmeters :: The bobbin rises until the annular gap balances the pressure drop with its weight.
- T :: Depend on viscosity at low flows :: The narrow annulus behaves like a tube with laminar flow.
- T :: Depend on density at high flows :: The wide annulus behaves like an orifice with turbulent flow.
- F :: Can be used interchangeably for different gases :: They are calibrated for one gas.
- F :: Are read at the bottom of the bobbin :: Read at the top of a bobbin or the centre of a ball.

### SBA: Which change would most increase flow through an intravenous cannula, assuming laminar flow?
- A :: Doubling the pressure bag pressure
- B :: Halving the length of the cannula
- C :: Doubling the internal radius
- D :: Warming the fluid to reduce viscosity by 20%
- E :: Raising the bag by 20 cm
- Answer :: C :: Flow ∝ r⁴: doubling radius increases flow 16-fold; doubling pressure or halving length only doubles it.

### SBA: A patient with a tracheal tumour has stridor. Why does heliox (79:21) reduce work of breathing?
- A :: Helium has a lower viscosity than nitrogen
- B :: Helium increases oxygen diffusion
- C :: Lower density reduces resistance in turbulent flow
- D :: Helium is a bronchodilator
- E :: It converts small-airway flow to turbulent flow
- Answer :: C :: Flow across a stenosis is turbulent and density-dependent; heliox's low density lowers Re and resistance.

### SBA: Oxygen enters the rotameter manifold last (most downstream) because:
- A :: Oxygen is the most viscous gas
- B :: It allows faster changes in FiO₂
- C :: A leak in an upstream tube then loses N₂O or air rather than oxygen
- D :: It ensures an oxygen flush works
- E :: It improves vaporiser accuracy
- Answer :: C :: If another tube cracks, oxygen is not lost through the leak, reducing the risk of a hypoxic mixture.

## Flashcards
- Flow definition :: Quantity of fluid passing a point per unit time.
- Hagen–Poiseuille :: Q = πr⁴ΔP / 8ηL (laminar, Newtonian).
- Laminar flow depends on :: Viscosity (and r⁴).
- Turbulent flow depends on :: Density; Q ∝ √ΔP, ∝ r².
- Reynolds number :: ρvd/η; < 2000 laminar, > 4000 turbulent.
- Laminar centre velocity :: 2 × mean; zero at wall.
- Heliox benefit :: Low density reduces turbulent resistance; no effect on laminar flow.
- Bernoulli equation :: P + ½ρv² + ρgh = constant.
- Venturi effect :: Constriction → velocity ↑ → pressure ↓ → entrainment.
- 24% Venturi :: 2 L/min O₂; 25:1 air:O₂; ~52 L/min total.
- Entrainment ratio :: Entrained flow / driving flow.
- Coanda effect :: Fluid jet clings to a curved surface; basis of fluidic logic.
- Rotameter principle :: Constant pressure, variable orifice; laminar (viscosity) at low flow, turbulent (density) at high flow.
- Rotameter reading :: Top of bobbin; centre of ball.
- Rotameter O₂ position :: Last/most downstream, nearest common gas outlet.
- Anti-hypoxic link :: N₂O/O₂ linkage ensures ≥ 25% O₂.
- 14 G / 16 G / 18 G flows :: ~300 / ~200 / ~100 mL/min.
- French gauge :: Circumference in mm; ÷3 = diameter.
