# Measurement of Anaesthetic Agents

## Gist

Modern anaesthetic gas monitors measure **O₂, CO₂, N₂O and volatile agents** breath by breath, usually by **sidestream sampling** (~150–200 mL/min). **O₂** is measured by **paramagnetic analysers** (fast, breath-by-breath), **fuel cells** or **polarographic (Clark) electrodes**. **CO₂, N₂O and volatiles** are measured by **infrared (IR) absorption spectroscopy**, because molecules with **two or more dissimilar atoms** absorb IR at characteristic wavelengths (**Beer–Lambert law**). Other methods include **mass spectrometry**, **Raman scattering**, **piezoelectric (quartz crystal) oscillation**, **photoacoustic spectroscopy**, **UV absorption** (halothane), **gas chromatography**, **refractometry** and **thermal conductivity (katharometer)**. These are mainly historical or research tools. Monitoring of inspired O₂, end-tidal CO₂ and agent concentration is **mandatory** (**Association of Anaesthetists 2021**), and **end-tidal agent concentration** guides **MAC-based dosing**.

| Method | Gases measured | Principle | Clinical status |
|---|---|---|---|
| **Infrared absorption** | **CO₂, N₂O, volatiles** (not O₂, N₂, He) | Polyatomic dissimilar molecules absorb specific IR wavelengths | **Standard** |
| **Paramagnetic** | **O₂** | O₂ is attracted into a magnetic field (unpaired electrons) | **Standard** (fast) |
| **Fuel cell (galvanic)** | O₂ | O₂ reduced at cathode generates current | Machine/ventilator inspired O₂ |
| **Polarographic (Clark) electrode** | O₂ (blood or gas) | O₂ reduced at platinum cathode with applied voltage | Blood gases |
| **Mass spectrometry** | All gases (and water) | Ionisation and separation by **mass/charge ratio** | Historical shared systems; research |
| **Raman scattering** | O₂, N₂, CO₂, N₂O, volatiles | Laser light re-emitted at shifted wavelength | Historical (e.g. Rascal) |
| **Piezoelectric (quartz)** | Volatile agents (non-specific) | Lipophilic coating absorbs agent → resonant frequency changes | Historical |
| **Photoacoustic** | CO₂, N₂O, volatiles, O₂ (magnetoacoustic) | Pulsed IR absorption → pressure (sound) waves | Some monitors (Brüel & Kjær) |
| **UV absorption** | **Halothane** | Absorbs ultraviolet (~200 nm) | Historical |
| **Gas chromatography** | Any (separated) | Differential solubility in a stationary phase | **Research**, toxicology |
| **Refractometry (Rayleigh)** | Any single vapour | Change in refractive index | **Vaporiser calibration** |
| **Katharometer** | He, CO₂ (single gas in carrier) | **Thermal conductivity** | Lung function (helium dilution) |
| **Ultrasound velocity** | Binary mixtures (e.g. O₂ in He) | Speed of sound depends on gas composition | Specialist |

## 1. Infrared absorption analysers
- **Principle**: molecules with **≥ 2 dissimilar atoms** have **dipole moments** and absorb IR energy at wavelengths matching their bond vibrations. **O₂, N₂, He, Ar** (symmetrical or monatomic) do **not** absorb IR.
- **Absorption peaks**:
| Gas | Peak wavelength |
|---|---|
| **Volatile agents (C–H bond)** | **~3.3 µm**; agent-specific peaks in the **8–12 µm** "fingerprint" region (C–F, C–O–C bonds) |
| **N₂O** | **~3.9 µm** and **~4.5 µm** |
| **CO₂** | **~4.3 µm** (4.26 µm) |
| **Water** | Broad absorption (several bands; interferes) |
| **Alcohols (ethanol)** | ~3.3 µm (interfere with agent readings at 3.3 µm) |
- **Beer–Lambert law**: absorbance ∝ concentration × path length × absorption coefficient, so more gas → less IR reaches the detector.
- **Construction**: **IR source** (heated filament) → **narrow-band filters** (a **rotating filter wheel** with windows for each gas allows multiple gases in one chamber) → **sample chamber** (sapphire or other IR-transparent windows) → **detector** (photodetector, thermopile, lead selenide) → signal processing and display. **Reference chamber** or **chopper** reference (**double beam**) compensates for drift in source and detector.
- **Agent identification**: **single-wavelength (3.3 µm)** analysers **cannot distinguish** agents (must be told which agent is used; mixtures give errors). **Multi-wavelength (8–12 µm)** analysers automatically **identify** each agent and detect **mixtures**.
- **Problems**:
  - **Collision (pressure) broadening**: N₂O and O₂ molecules colliding with CO₂ broaden its absorption band → over-reading; corrected by software.
  - **Interference** from overlapping spectra: N₂O with CO₂; **water vapour**; **alcohol**, **acetone**, **methane** (with 3.3 µm sensors).
  - **Water**: water traps, **Nafion** tubing (water-permeable), hydrophobic filters; chosen wavelengths away from water peaks.
  - **Source/detector drift**: double-beam/reference, auto-zero with room air.
  - **Response time**: transit time (sidestream) + rise time; under-reads with rapid respiratory rates or small tidal volumes.
  - **Pressure effects**: positive pressure ventilation and altitude.

## 2. Oxygen analysers (summary; see Oxygen Measurement)
| Type | Response | Notes |
|---|---|---|
| **Paramagnetic** | **Fast** (< 150 ms): breath-by-breath, inspired and expired O₂ | O₂ is **paramagnetic** (two unpaired electrons) so is drawn into a magnetic field: **dumbbell** or **differential pressure** (switched field) designs; needs calibration; water vapour affects readings |
| **Fuel cell** | Slow (~20–30 s) | Lead anode, gold mesh cathode, KOH electrolyte; **self-powered**; finite life (~1 year); affected by N₂O (older types) |
| **Polarographic (Clark)** | Moderate | Platinum cathode, Ag/AgCl anode, **0.6 V** polarising voltage; mainly **blood PO₂** |

## 3. Mass spectrometry
- **Fast response** (< 100 ms), measures **all gases** including N₂, Ar, water; **expensive, bulky**; historically shared between theatres (multiplexed).
- **Steps**:
  1. **Sample** drawn into a low-pressure (vacuum) chamber; a small amount leaks into the **ionisation chamber**.
  2. **Ionisation**: an **electron beam** (cathode to anode) knocks electrons from molecules, forming **positive ions**.
  3. **Acceleration**: ions are accelerated by a **negatively charged plate**.
  4. **Separation** by **mass-to-charge ratio (m/z)**:
     - **Magnetic sector**: a magnetic field bends ions; **lighter ions deflect most**; up to ~6 fixed **collector plates** detect each species simultaneously.
     - **Quadrupole**: four rods with combined DC and RF voltages; only ions of one m/z pass at a time; voltages scanned to measure each species sequentially (single detector).
  5. **Detection**: ion current proportional to concentration.
- **Problems**: **N₂O and CO₂ both have mass 44**. Solution: measure a **fragment**: **N₂O → NO⁺ (m/z 30)**, and CO₂ → C⁺ (m/z 12) or measure CO₂ at 44 after subtracting N₂O contribution. **Doubly charged ions** appear at half mass (m/z 22 for CO₂²⁺) and can be misidentified. Volatile agents fragment into characteristic patterns.

## 4. Raman scattering
- When light hits a molecule, most photons scatter elastically (**Rayleigh scattering**, same wavelength). A tiny fraction (~1 in 10⁷) transfers some energy to molecular vibrations and is re-emitted at a **longer (shifted) wavelength**: **Raman scattering** (discovered by **C.V. Raman, 1928**; Nobel Prize 1930).
- The **wavelength shift** depends on the molecule's bonds, so it identifies the gas; intensity indicates concentration.
- **Design**: intense **argon laser** beam through sample chamber; scattered light at 90° passed through gas-specific filters to photodetectors.
- **Measures** O₂, N₂, CO₂, N₂O, water and volatiles (including the **diatomic** gases O₂ and N₂, which IR cannot measure); fast; quite expensive.
- (Podcast: "absorption of radiation" in Raman spectrometry; strictly it is **inelastic scattering**, not absorption.)

## 5. Piezoelectric (quartz crystal) analysers
- **Piezoelectric effect**: applying voltage across a quartz crystal deforms it; mechanical stress generates voltage. In an **alternating field** the crystal **oscillates** at its **resonant frequency**.
- A **lipophilic (silicone oil) coating** absorbs volatile agent in proportion to its **partial pressure**. Added mass **lowers the resonant frequency**. Comparing with an uncoated **reference crystal** gives concentration.
- **Limitations**: **cannot distinguish between agents**; cannot measure **CO₂ or N₂O**; affected by **water vapour** (unless compensated); drift as coating ages.
- **Piezoelectric crystals** also generate and detect **ultrasound**.

## 6. Gas chromatography
- **Principle**: separation of a mixture as it travels through a **column**.
  - **Mobile phase**: inert **carrier gas** (nitrogen, helium, argon).
  - **Stationary phase**: inert particles coated with a **liquid** (e.g. **polyethylene glycol**, silicone) packed in the column (or coated on the wall of a capillary column).
- Components dissolve to different extents (**partition coefficients**), so they emerge at different **retention times**.
- **Detectors**:
| Detector | Best for |
|---|---|
| **Flame ionisation (FID)** | **Organic** compounds (hydrocarbons, volatile agents) |
| **Thermal conductivity (TCD, katharometer)** | **Inorganic** gases (O₂, N₂, CO₂) |
| **Electron capture (ECD)** | **Halogenated** compounds (volatile agents): very sensitive |
- **Output**: a chromatogram of **peaks**; **retention time identifies** the substance; **peak area (or height) gives concentration** (compared with standards).
- **Pros**: very **sensitive and specific**. **Cons**: **not continuous**, slow, needs calibration and prior knowledge of components, expensive; **research**, **toxicology** (blood agent levels), environmental (theatre pollution).

## 7. Other methods
- **Photoacoustic spectroscopy**: IR beam **pulsed** at acoustic frequency; absorption heats the gas in pulses → **pressure fluctuations (sound)** detected by a **microphone**; amplitude ∝ concentration. **Magnetoacoustic** variant measures O₂ (paramagnetism with alternating field). Stable, little drift.
- **UV absorption**: **halothane** absorbs UV (~200 nm); used in early halothane meters.
- **Refractometry (Rayleigh refractometer)**: interference fringes shift with **refractive index** of the gas mixture; very accurate for a **single known vapour**; used to **calibrate vaporisers**.
- **Thermal conductivity (katharometer)**: heated wire in gas stream; gases with different **thermal conductivity** cool it differently; used for **helium** in lung function (FRC by helium dilution).
- **Ultrasound velocity**: speed of sound varies with gas density/composition; used for binary mixtures.
- **Infrared in personal/environmental monitoring**: **COSHH** monitoring of theatre pollution (workplace exposure limits: N₂O **100 ppm**, isoflurane **50 ppm**, enflurane 50 ppm, halothane **10 ppm**, 8-hour time-weighted average). Sevoflurane and desflurane have no UK statutory WEL.

## 8. Clinical use of agent monitoring
- **End-tidal agent concentration** approximates **alveolar** and (at steady state) **brain partial pressure**; displayed as **% and age-adjusted MAC** (Mapleson's iso-MAC charts: MAC falls ~**6% per decade** after age 40).
- **Inspired vs expired difference** shows wash-in progress; detects **vaporiser** faults, empty vaporiser, **wrong agent** filled, **mixtures**.
- **Alarms**: low end-tidal agent (awareness risk; **NAP5 2014**: monitor and set alarms, particularly with NMBAs), high agent.
- **Low-flow anaesthesia**: inspired agent differs markedly from dialled, so monitoring is essential.
- **Association of Anaesthetists (2021)**: **inspired and expired O₂, CO₂ and volatile agent** monitoring is essential during anaesthesia.

## 9. Compare and contrast: IR vs mass spectrometry vs Raman
| Feature | Infrared | Mass spectrometry | Raman |
|---|---|---|---|
| Physics | Absorption of IR | Ionisation, separation by m/z | Inelastic light scattering |
| Measures O₂/N₂ | **No** | Yes | Yes |
| Agent ID | With multi-wavelength | Yes (fragments) | Yes |
| Speed | ~200–300 ms | < 100 ms | ~100 ms |
| Size/cost | Small, cheap | Large, expensive | Moderate |
| Problems | Collision broadening, water, alcohol | Same-mass species (N₂O/CO₂), double charges | Weak signal, laser cost |
| Use | **Standard** | Historical/research | Historical |

## 10. Viva practice
- **Q:** List methods of measuring anaesthetic gases. **A:** In practice: paramagnetic/fuel cell for O₂, IR for CO₂, N₂O and volatiles. Others: mass spectrometry, Raman scattering, piezoelectric, photoacoustic, UV, gas chromatography, refractometry, katharometry.
- **Q:** How does an IR analyser measure several gases? **A:** Filtered IR at each gas's absorption peak passes through the sample chamber; a rotating filter wheel selects wavelengths; transmitted IR falls with concentration (Beer–Lambert); a reference beam corrects drift.
- **Q:** What are the problems with IR analysers? **A:** Collision broadening, overlapping spectra, water vapour, alcohol, drift, response time, inability to measure O₂ or N₂.
- **Q:** How does a mass spectrometer distinguish N₂O from CO₂? **A:** Both have mass 44; it measures the NO⁺ fragment at m/z 30 for N₂O.
- **Q:** Describe gas chromatography. **A:** A carrier gas moves the sample through a column with a liquid stationary phase; components separate by solubility and emerge at characteristic retention times; detectors (FID, TCD, ECD) quantify them by peak area.
- **Q:** What is the piezoelectric effect and how is it used? **A:** Mechanical deformation of a crystal under voltage (and vice versa); an oil-coated crystal absorbs volatile agent, which lowers its resonant frequency in proportion to partial pressure; non-specific for agent.
- **Q:** What is Raman scattering? **A:** A small fraction of laser light is re-emitted at a shifted wavelength characteristic of the molecule; measures many gases including O₂ and N₂.

## 11. Traps
- Podcast errors: "clark or polar graphic" is **Clark polarographic**; "ramen/Rayman" is **Raman**; "catharsis spectrometers" are **katharometers**; "vein" (in other topics) is **vane**.
- IR **cannot** measure **O₂, N₂ or helium**.
- **Single-wavelength (3.3 µm)** IR analysers cannot identify agents and are confused by alcohol and methane.
- **Mass spectrometry**: **lighter** ions deflect **more** in a magnetic field.
- **Raman** is scattering, not absorption.
- **Piezoelectric** analysers cannot measure CO₂ or N₂O or identify the agent.
- **Gas chromatography** is not continuous.

## 12. Rapid recall
- IR peaks: volatiles **3.3 µm** (and 8–12 µm), N₂O **3.9/4.5 µm**, CO₂ **4.3 µm**.
- O₂ measured by **paramagnetic** (fast), **fuel cell**, **Clark** electrode.
- Mass spectrometer response **< 100 ms**; N₂O identified at **m/z 30**.
- Raman discovered **1928**; argon laser source.
- GC detectors: **FID** organic, **TCD** inorganic, **ECD** halogenated.
- UK WELs: N₂O **100 ppm**, isoflurane **50 ppm**, halothane **10 ppm**.
- MAC falls **~6% per decade** after 40.

## MCQs

### 1. Infrared gas analysers:
- T :: Can measure nitrous oxide :: N₂O has two dissimilar atoms and absorbs IR.
- F :: Can measure oxygen :: O₂ is a symmetrical diatomic molecule and does not absorb IR.
- T :: Use a reference beam or chamber to correct for drift :: Double-beam design.
- T :: May be affected by alcohol vapour :: Alcohols absorb near 3.3 µm.
- F :: Cannot be used to identify individual volatile agents :: Multi-wavelength analysers in the 8–12 µm range identify each agent.

### 2. Mass spectrometry:
- T :: Separates ions by mass-to-charge ratio :: Magnetic sector or quadrupole.
- F :: Deflects heavier ions more than lighter ions in a magnetic sector :: Lighter ions are deflected more.
- T :: Can measure nitrogen and oxygen :: All gases including water vapour.
- T :: Distinguishes N₂O from CO₂ by measuring fragments :: NO⁺ at m/z 30.
- F :: Has a slow response time of several seconds :: Response is under 100 ms.

### 3. Other analysers:
- T :: Piezoelectric analysers cannot distinguish between volatile agents :: Any lipid-soluble agent alters the crystal's frequency.
- T :: Raman scattering involves a shift in wavelength of scattered light :: Inelastic scattering.
- F :: Gas chromatography provides continuous breath-by-breath analysis :: It analyses discrete samples.
- T :: Electron capture detectors are very sensitive to halogenated compounds :: Used for volatile agents.
- F :: Halothane was measured by visible light absorption :: Ultraviolet absorption was used.

### 4. Oxygen analysers:
- T :: Paramagnetic analysers respond fast enough for breath-by-breath measurement :: Response < 150 ms.
- T :: Fuel cells generate their own current :: Galvanic cell; no external power needed.
- F :: Fuel cells have an unlimited lifespan :: The lead anode is consumed (~1 year).
- T :: The Clark electrode uses a platinum cathode :: With 0.6 V polarising voltage.
- F :: Paramagnetic analysers work because oxygen is diamagnetic :: O₂ is paramagnetic (unpaired electrons).

### SBA: A gas monitor using a single 3.3 µm IR channel shows an unexpected rise in "isoflurane" in a patient who has not received isoflurane but has an alcohol-soaked skin prep under the drapes near the airway. What is the explanation?
- A :: Collision broadening by N₂O
- B :: Alcohol vapour absorbing at a similar wavelength
- C :: Water vapour interference
- D :: Paramagnetic interference
- E :: Raman scattering
- Answer :: B :: Alcohols absorb near 3.3 µm (C–H bonds), so single-wavelength analysers report them as agent.

### SBA: Which method is used to calibrate vaporisers accurately in the laboratory?
- A :: Piezoelectric crystal
- B :: Refractometry
- C :: Paramagnetic analysis
- D :: Fuel cell
- E :: Colorimetry
- Answer :: B :: The Rayleigh refractometer measures refractive index changes very accurately for a single known vapour.

### SBA: Which gas analysis technique can measure both O₂ and volatile agents by detecting a wavelength shift of scattered laser light?
- A :: Infrared absorption
- B :: Mass spectrometry
- C :: Raman scattering
- D :: Photoacoustic spectroscopy
- E :: Gas chromatography
- Answer :: C :: Raman scattering produces a molecule-specific wavelength shift for many gases including O₂ and N₂.

## Flashcards
- Standard method for CO₂, N₂O, agents :: Infrared absorption spectroscopy.
- Gases IR cannot measure :: O₂, N₂, He, Ar.
- IR wavelengths :: Agents 3.3 µm (8–12 µm for ID); N₂O 3.9/4.5 µm; CO₂ 4.3 µm.
- Standard O₂ analyser in gas monitors :: Paramagnetic.
- Collision broadening :: N₂O widens CO₂ band → over-read.
- Alcohol interference :: Single 3.3 µm channel reads alcohol as agent.
- Mass spectrometer separation :: Mass/charge ratio; magnetic sector or quadrupole.
- N₂O vs CO₂ in mass spec :: Both 44; measure NO⁺ fragment at 30.
- Raman scattering :: Inelastic light scatter with wavelength shift; argon laser.
- Piezoelectric analyser :: Oil-coated quartz; agent lowers resonant frequency; non-specific.
- Gas chromatography :: Mobile carrier gas, stationary liquid phase; retention time identifies, peak area quantifies.
- GC detectors :: FID organic; TCD inorganic; ECD halogenated.
- Photoacoustic :: Pulsed IR absorption → sound detected by microphone.
- Halothane historical analyser :: UV absorption.
- Vaporiser calibration :: Rayleigh refractometer.
- Katharometer :: Thermal conductivity; helium in lung function tests.
- UK WEL N₂O / isoflurane / halothane :: 100 / 50 / 10 ppm (8-h TWA).
