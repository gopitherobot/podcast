# Vaporisers

## Gist

A **vaporiser** converts a **liquid volatile anaesthetic** into **vapour** and adds a **controlled, accurate concentration** to the fresh gas flow (FGF). It is needed because the **saturated vapour pressure (SVP)** of volatile agents at room temperature is far higher than the concentration needed for anaesthesia (e.g. **sevoflurane SVP 22.7 kPa ≈ 22% at 101.3 kPa**; **desflurane 88.5 kPa ≈ 87%**). The standard **plenum** (variable-bypass) vaporiser (e.g. **Tec 5, Tec 7**) **splits** FGF between a **bypass** and a **vaporising chamber** where gas becomes **fully saturated** (wicks, baffles). The **splitting ratio**, set by the dial, determines output. Accuracy is maintained by **temperature compensation** (**bimetallic strip** or **bellows**, plus a **heat sink**), **flow independence** (~0.5–15 L/min), and design features that limit the **pumping effect**. **Desflurane** needs a **heated, pressurised** **dual-gas blender** (**Tec 6**, 39 °C, ~2 atm) because its **boiling point (~23 °C)** is near room temperature. **Draw-over** vaporisers (**OMV**, **EMO**) have **low resistance** and are used in field/low-resource settings. Agent-specific **keyed fillers**, **colour coding** and **interlocks** prevent errors.

| Agent | SVP at 20 °C (kPa) | Max conc. at 1 atm | Boiling point (°C) | Colour code |
|---|---|---|---|---|
| **Halothane** | **32.3** | ~32% | 50.2 | **Red** |
| **Enflurane** | **23.3** | ~23% | 56.5 | **Orange** |
| **Isoflurane** | **31.7–33.2** | ~32% | 48.5 | **Purple** |
| **Sevoflurane** | **22.7** | ~22% | 58.5 | **Yellow** |
| **Desflurane** | **88.5** | ~87% | **22.8–23.5** | **Blue** |

## 1. Key definitions
- **Vapour**: the gaseous phase of a substance **below its critical temperature** (can be liquefied by pressure alone).
- **Saturated vapour pressure (SVP)**: the **partial pressure** exerted by a vapour in **equilibrium** with its liquid in a closed container at a given temperature. Depends **only on temperature** (and the agent), **not on ambient pressure**.
- **Boiling point**: temperature at which **SVP = ambient pressure**.
- **Latent heat of vaporisation**: heat energy required to convert **1 kg** of liquid to vapour **at a given temperature** without temperature change (**J/kg**). Vaporisation **cools** the remaining liquid → **SVP falls** → output falls unless compensated.
- **Specific heat capacity**: energy to raise 1 kg by 1 K; **thermal conductivity**: rate of heat transfer through a material (vaporiser body of **copper/brass/aluminium** acts as a **heat sink**).

## 2. Classification
| By | Types | Examples |
|---|---|---|
| **Resistance / driving force** | **Plenum** (high resistance, driven by positive pressure of gas supply) vs **draw-over** (low resistance, gas drawn through by patient or self-inflating bag) | Plenum: **Tec 5, Tec 7**, Dräger Vapor 2000/3000; Draw-over: **OMV**, **EMO**, **Goldman** |
| **Location** | **Vaporiser outside circle (VOC)** on back bar vs **vaporiser inside circle (VIC)** | VOC: all modern plenum; VIC: Goldman, OMV in circle (historical) |
| **Method of vaporisation** | **Variable bypass** (wicks/baffles), **bubble-through** (measured flow, e.g. **copper kettle**), **injection** (liquid or vapour injected) | Tec series; copper kettle; **Tec 6** (vapour injection), **Maquet** (liquid injection), **GE Aladin** (electronic cassette) |
| **Temperature compensation** | Compensated (bimetallic strip, bellows, electronic) vs uncompensated | Tec 5 vs Goldman |
| **Agent** | **Agent-specific** vs multi-agent | Modern: agent-specific; OMV: multi-agent with scales |
| **Control** | **Mechanical** vs **electronic** | Tec 7 vs Aladin, Dräger DIVA/injection |

## 3. Plenum (variable bypass) vaporiser: how it works
1. FGF enters and is **split**: most goes through the **bypass**, a small proportion through the **vaporising chamber**.
2. Gas in the vaporising chamber becomes **fully saturated** via **wicks** (fabric/metal; **capillary action** increases surface area) and **baffles** (direct gas over the liquid surface).
3. Streams **rejoin** at the outlet: output concentration depends on the **splitting ratio** set by the **concentration dial**.
- Example: sevoflurane SVP 22.7 kPa = ~22.4% saturated; to deliver 2%, roughly **1 part** of gas through the chamber per **~10 parts** bypass (also accounting for the added vapour volume).
- **Full saturation is essential** so that output depends only on the splitting ratio, giving **flow independence**.

## 4. Factors affecting output and how they are overcome
| Factor | Problem | Solution |
|---|---|---|
| **Temperature** (latent heat cooling) | SVP falls → output falls | **Bimetallic strip** or **bellows** (liquid with high expansion coefficient) valve increases flow into the chamber as it cools; **heat sink** (copper/brass body) |
| **Flow rate** | Very low flows: poor turbulence/mixing; very high flows: incomplete saturation | **Wicks and baffles**; accurate over ~**0.5–15 L/min**; **outside these limits output is less than dialled** |
| **Pumping effect** | IPPV or O₂ flush causes **back pressure**, compressing gas into the chamber; on release, saturated gas escapes into **both** outlet and **bypass** → **output rises** (worst at low FGF, low dial settings, low fill level) | **Long, narrow inlet tube** (spiral) to the chamber; **pressurising (check) valve** downstream; **equal-volume** bypass and chamber; **baffles**; small chamber volume |
| **Pressurising effect** | High pressure (e.g. back pressure at high flows) reduces vapour output (the fixed SVP becomes a smaller fraction of total pressure) | Usually small; net effect opposite to pumping |
| **Carrier gas composition** | **N₂O** is more soluble in the agent: initial **transient fall**, then small change in output | Minor; not clinically significant in modern designs |
| **Tilting / overfilling** | Liquid enters bypass → **very high output** | **Anti-spill** mechanisms (Tec 5 "transport" setting T on Tec 7/Selectatec), **keyed fillers** prevent overfilling |
| **Wrong agent** | Output error depends on SVP difference | **Keyed (agent-specific) fillers**, colour coding, agent monitoring |
| **Altitude** | See section 6 | Plenum vaporisers need no adjustment (deliver correct partial pressure) |

## 5. Wrong agent in the wrong vaporiser
- Output **%** depends on the **SVP** of the agent actually in the vaporiser.
- **Higher-SVP agent in a lower-SVP vaporiser** → **overdose** (e.g. **desflurane in a sevoflurane vaporiser**: **dangerously high**; desflurane may also **boil**).
- **Lower-SVP agent in a higher-SVP vaporiser** → **underdose** (e.g. sevoflurane in an isoflurane vaporiser).
- **Isoflurane in a halothane vaporiser**: similar SVPs (**31.7 vs 32.3 kPa**) so concentration in **volume %** is similar, but isoflurane is **less potent** (MAC 1.17 vs 0.75), so **anaesthetic effect** differs by about **50%** in **MAC terms** (the podcast's "difference of 0.4 kPa" leads to this).
- **Prevention**: **keyed fillers** (e.g. **Quik-Fil** for sevoflurane, **Saf-T-Fil** for desflurane, **Easy-Fil/Key-Fil** for others), **colour coding**, **end-tidal agent monitoring** (identifies the agent).

## 6. Altitude and hyperbaric conditions
- **SVP depends only on temperature**, so the **partial pressure** of vapour leaving a plenum vaporiser is **unchanged** at altitude.
- At lower ambient pressure the same partial pressure is a **larger % of total pressure**.
- Example: at **760 mmHg**, 1% = **7.6 mmHg**; at **380 mmHg** the vaporiser delivers **2%**, still **7.6 mmHg**.
- Anaesthetic effect depends on **partial pressure** (MAC is a partial pressure), so **plenum vaporisers need no adjustment** at altitude or in hyperbaric chambers (approximately).
- **Exception: Tec 6 (desflurane)** delivers a fixed **volume %**, not a fixed partial pressure. At altitude the **dial must be increased**: required setting = **desired % × (760 / ambient pressure in mmHg)**.

## 7. The desflurane vaporiser (Tec 6, D-Tec)
- Desflurane: **SVP 88.5 kPa** at 20 °C, **boiling point ~23 °C** (near room temperature). Small temperature changes cause **large SVP changes**, and it can **boil** in a standard vaporiser. Its **low potency (MAC ~6%)** would also need very large bypass flows.
- **Design**: an electrically **heated, pressurised sump** at **39 °C** gives SVP **~194 kPa (~2 atm)**. A **pressure-regulating valve** reduces vapour pressure; a **differential pressure transducer** matches vapour pressure to the **FGF pressure**; a **rotary control valve** (dial) meters vapour **injected** into the FGF. FGF **does not pass through** the sump: it is a **dual-circuit gas–vapour blender**.
- **Features**: needs **mains power**; **warm-up** time; **alarms** (low level, power failure, tilt); **battery** backup for alarms only; **no output if tilted or power lost**; filled with **Saf-T-Fil** bottle during use.
- **Output** independent of FGF over its range but in **volume %** (adjust at altitude).
- Note: **NHS England decommissioned desflurane** from routine use in **2024** for environmental reasons (GWP ~2540).

## 8. Draw-over vaporisers
- **Low internal resistance**; carrier gas (usually **air**, ± O₂ supplementation) drawn through by **spontaneous breathing** or a **self-inflating bag/bellows** with **non-rebreathing valve**.
- **OMV (Oxford Miniature Vaporiser)**: 50 mL capacity, glycol-filled jacket as heat sink, **multi-agent** with interchangeable scales; not temperature compensated.
- **EMO (Epstein Macintosh Oxford)**: ether; **water-jacket heat sink**; temperature compensated by a **bellows/ether-filled** capsule.
- **Goldman**: halothane; small, used **inside the circle** (VIC); low output.
- **Uses**: **military**, **field**, **disaster** and **low-resource** settings (e.g. **Glostavent**, triservice apparatus), as they need **no compressed gas**.

## 9. Vaporiser inside vs outside the circle
| Feature | VOC (plenum on back bar) | VIC (draw-over in circle) |
|---|---|---|
| Resistance | High (driven by gas supply) | **Must be low** |
| Inspired concentration | **≤ dialled**; **slow** change at low FGF | Can **exceed** dialled (recirculating gas passes repeatedly); rises with ventilation |
| Effect of ↑ ventilation | Little | **Increases** concentration (danger with IPPV) |
| Effect of ↑ FGF | Faster approach to dialled concentration | **Dilutes** (reduces) concentration |
| Accuracy | High | Low |
| Modern use | **Standard** | Historical |

## 10. Safety features of modern vaporisers
- **Agent-specific**, **keyed filling** ports and bottles; **colour coding**; **level indicator window**.
- **Interlock** (Selectatec back bar): only **one vaporiser** can be turned on at a time; prevents vaporisers being used in **series**.
- **Anti-spill** (Tec 5) or **transport (T)** setting (Tec 7) to isolate the chamber.
- **Non-return valves** and design against **pumping**.
- **Dial lock**: must press release to turn on from zero.
- **Machine check** (Association of Anaesthetists 2019): check vaporisers are **seated, locked, filled**, ports closed, **no leak** with vaporiser on and off.
- **End-tidal agent monitoring** (**mandatory**) detects wrong agent, empty vaporiser or failure.

## 11. Compare and contrast: plenum vs draw-over vs Tec 6
| Feature | Plenum (Tec 5/7) | Draw-over (OMV/EMO) | Tec 6 (desflurane) |
|---|---|---|---|
| Driving gas | Pressurised FGF | Patient effort/bag | Pressurised FGF |
| Resistance | High | Low | High |
| Mechanism | Variable bypass, wicks | Variable bypass | **Heated, pressurised vapour injection** |
| Temperature compensation | Bimetallic strip/bellows | Heat sink ± bellows | **Heated to 39 °C** |
| Power needed | No | No | **Yes** |
| Output at altitude | Correct partial pressure | Correct partial pressure | **Fixed vol %: increase dial** |
| Agents | Agent-specific | Multi-agent (OMV) | Desflurane only |

## 12. Viva practice
- **Q:** Why do we need a vaporiser? **A:** SVPs of volatile agents at room temperature produce concentrations far higher than needed (sevoflurane ~22%, desflurane ~87%), so a controlled small fraction must be added to FGF.
- **Q:** Define SVP. **A:** The partial pressure of a vapour in equilibrium with its liquid at a given temperature; it depends only on temperature.
- **Q:** How does a plenum vaporiser work? **A:** FGF is split between bypass and a vaporising chamber where it becomes fully saturated (wicks, baffles); streams rejoin; the splitting ratio set by the dial determines output.
- **Q:** How is temperature compensation achieved? **A:** A bimetallic strip or bellows valve increases flow to the chamber as it cools; a high-conductivity metal body acts as a heat sink.
- **Q:** What is the pumping effect and how is it prevented? **A:** IPPV back pressure forces saturated gas into the bypass, increasing output; prevented by a long inlet tube, check valve, equal-volume channels and baffles.
- **Q:** How is the desflurane vaporiser different? **A:** Heated to 39 °C and pressurised to ~2 atm; vapour is injected into FGF via a pressure-regulating valve and a differential pressure transducer; needs power; is a gas–vapour blender.
- **Q:** What happens at altitude? **A:** Plenum vaporisers deliver the same partial pressure, so effect is unchanged; Tec 6 delivers volume %, so the dial must be increased.
- **Q:** What if desflurane is put in a sevoflurane vaporiser? **A:** Massive overdose (and boiling of desflurane); prevented by keyed fillers.

## 13. Traps
- Podcast transcription errors: "siva fluorine" is **sevoflurane**, "planum" is **plenum**, "homemade attack Mark" is **Ohmeda Tec Mark**, "hallophane" is **halothane**, "pressureizing valve" is **pressurising valve**, "see the flurane" is **sevoflurane**.
- In the altitude example, 1% of 760 mmHg is **0.01** × 760 = 7.6 mmHg (podcast says 0.1).
- **SVP is independent of ambient pressure**; boiling point is not.
- The **Tec 6 is the exception** for altitude correction.
- Outside **0.5–15 L/min**, plenum vaporisers deliver **less** than dialled.
- **Pumping** increases output; it is worse at **low flows** and **low dial settings** and **low fill**.
- Halothane SVP **32.3 kPa** and isoflurane **31.7 kPa** (some texts 32.5 and 33.2 kPa): similar volume %, but different potency.

## 14. Rapid recall
- SVP at 20 °C (kPa): halothane **32.3**, isoflurane **~32**, enflurane **23.3**, sevoflurane **22.7**, desflurane **88.5**.
- Desflurane boiling point **~23 °C**; Tec 6 heats to **39 °C**, ~**2 atm**.
- Plenum accurate **0.5–15 L/min**.
- Colours: sevo **yellow**, iso **purple**, des **blue**, halothane **red**, enflurane **orange**.
- Tec 6 at altitude: dial = desired % × **760/P_ambient**.

## MCQs

### 1. Saturated vapour pressure:
- T :: Depends on temperature :: Rises with temperature.
- F :: Falls at altitude :: It is independent of ambient pressure.
- T :: Equals ambient pressure at the boiling point :: Definition of boiling point.
- T :: Of desflurane is about 88 kPa at 20 °C :: Near-atmospheric.
- F :: Of sevoflurane is greater than that of isoflurane :: Sevoflurane 22.7 vs isoflurane ~32 kPa.

### 2. Plenum vaporisers:
- T :: Split fresh gas between a bypass and a vaporising chamber :: Variable bypass.
- T :: Use wicks to increase surface area for vaporisation :: Capillary action.
- F :: Have low internal resistance suitable for draw-over use :: Plenum vaporisers have high resistance.
- T :: Use a bimetallic strip for temperature compensation :: Adjusts the splitting ratio.
- F :: Deliver more than the dialled concentration at flows above 15 L/min :: They deliver less (incomplete saturation).

### 3. The pumping effect:
- T :: Increases vaporiser output :: Saturated gas enters the bypass.
- T :: Is caused by intermittent back pressure such as IPPV :: Or oxygen flush.
- T :: Is greatest at low fresh gas flows :: And low dial settings.
- F :: Is prevented by a short, wide inlet tube :: A long, narrow (spiral) inlet tube helps.
- T :: Is reduced by a downstream check valve :: Pressurising valve.

### 4. The Tec 6 desflurane vaporiser:
- T :: Heats desflurane to 39 °C :: Producing about 2 atm vapour pressure.
- T :: Requires electrical power :: Heating and electronics.
- F :: Passes fresh gas through a vaporising chamber with wicks :: Vapour is injected into FGF.
- T :: Requires a higher dial setting at altitude :: It delivers a fixed volume %.
- T :: Uses a differential pressure transducer :: Matches vapour and FGF pressures.

### 5. At an altitude where ambient pressure is 380 mmHg, a sevoflurane plenum vaporiser set at 2%:
- T :: Delivers approximately 4% by volume :: Same partial pressure as 2% at sea level.
- T :: Delivers the same partial pressure as at sea level :: SVP is unchanged.
- F :: Requires the dial to be doubled :: No adjustment is needed for plenum vaporisers.
- T :: Produces the same anaesthetic effect as at sea level :: MAC is a partial pressure.
- F :: Behaves like a Tec 6 vaporiser :: Tec 6 delivers fixed volume %.

### SBA: Desflurane is accidentally poured into a sevoflurane vaporiser. What will happen?
- A :: No anaesthetic will be delivered
- B :: The delivered concentration will be much lower than dialled
- C :: The delivered concentration will be much higher than dialled
- D :: The output will be correct because both are fluorinated ethers
- E :: Compound A will be produced
- Answer :: C :: Desflurane's SVP is about four times that of sevoflurane; keyed fillers prevent this.

### SBA: Which feature of a modern plenum vaporiser compensates for cooling caused by vaporisation?
- A :: Wicks
- B :: Bimetallic strip valve
- C :: Long inlet tube
- D :: Interlock system
- E :: Keyed filler
- Answer :: B :: It increases flow to the vaporising chamber as temperature falls.

### SBA: A team is providing anaesthesia in a field hospital without compressed gases. Which vaporiser is most suitable?
- A :: Tec 6
- B :: Tec 7 on a back bar
- C :: Oxford Miniature Vaporiser in a draw-over system
- D :: Copper kettle
- E :: Electronic cassette vaporiser
- Answer :: C :: Draw-over vaporisers have low resistance and need no pressurised gas or power.

### SBA: With a vaporiser inside the circle, increasing minute ventilation will:
- A :: Decrease inspired agent concentration
- B :: Have no effect
- C :: Increase inspired agent concentration
- D :: Reduce resistance to breathing
- E :: Reduce CO₂ absorption
- Answer :: C :: Gas passes repeatedly through the vaporiser, adding more vapour.

## Flashcards
- Why vaporisers are needed :: SVPs give far higher concentrations than needed
- Saturated vapour pressure :: Partial pressure of vapour in equilibrium with its liquid; temperature dependent only
- Latent heat of vaporisation :: Energy to vaporise 1 kg of liquid at a given temperature (J/kg)
- Plenum vaporiser principle :: Variable bypass; splitting ratio; full saturation in chamber
- Wicks and baffles :: Ensure full saturation by increasing surface area and contact
- Temperature compensation :: Bimetallic strip or bellows valve + heat sink
- Flow independence range :: About 0.5–15 L/min
- Pumping effect :: Back pressure forces saturated gas into bypass, raising output
- Pumping effect prevention :: Long narrow inlet, check valve, equal volumes, baffles
- SVP of sevoflurane :: 22.7 kPa at 20 °C
- SVP of desflurane :: 88.5 kPa at 20 °C; boiling point ~23 °C
- Tec 6 design :: Heated to 39 °C, ~2 atm; vapour injected; needs power
- Altitude and plenum vaporisers :: Same partial pressure delivered; no adjustment
- Altitude and Tec 6 :: Increase dial: desired % × 760/P_ambient
- Draw-over vaporisers :: Low resistance; OMV, EMO; field use
- Vaporiser colour codes :: Sevo yellow, iso purple, des blue, halothane red, enflurane orange
- Interlock purpose :: Only one vaporiser on at a time
- VIC with IPPV :: Inspired concentration can rise above dial setting
