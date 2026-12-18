# Anaesthesia for MRI: Physics, Hazards and Remote-Site Practice

## Gist

**MRI uses a very strong static magnetic field (1.5–3 T clinically) to align hydrogen nuclei (protons), radiofrequency (RF) pulses to tip them, and gradient coils to locate the signal they emit as they relax.** No ionising radiation is involved.

**Anaesthetic challenges fall into three groups:**
1. **Patient**: children, learning disability, claustrophobia, movement disorders, critically ill; difficult airway and IV access; obesity (bore size).
2. **Remote site**: unfamiliar, isolated, limited help, long distances; same standards as theatre (AAGBI monitoring).
3. **MRI-specific**: **projectiles**, **implants**, **burns**, **noise**, **quench (hypoxic room)**, **poor access**, **monitoring artefact and delay**, **hypothermia** (or heating), **contrast reactions**.

**Equipment terms (ASTM F2503):**
- **MR Safe**: no known hazard in any MR environment (non-metallic);
- **MR Conditional**: safe in specified conditions (field strength, spatial gradient, SAR); most anaesthetic machines, pumps and monitors;
- **MR Unsafe**: never into the scanner room.
"MRI compatible" is the older term the podcast uses (safe and doesn't degrade the image).

**Key rules:** screen everyone; **zones I–IV**; the **5 gauss (0.5 mT) line** limits public and pacemaker exposure, and the podcast's **50 gauss line** marks where some ferromagnetic equipment fails or moves; **long breathing circuit** (Bain or circle, up to about 10 m) and long sampling lines (capnography delay up to 20 s); **visual alarms**; **MR Conditional ECG with fibre-optic or carbon leads**; **ECG ST segments unreliable** (magnetohydrodynamic effect); **never coil cables**; ear protection; **evacuate the patient out of zone IV for resuscitation**.

**Guideline:** **AAGBI / Association of Anaesthetists "Safety in magnetic resonance units" (2019)**; also MHRA "Safety guidelines for MRI equipment in clinical use".

## 1. Physics of MRI

### 1.1 How the image is produced
1. **Static magnetic field (B₀)**: superconducting magnet cooled by **liquid helium (−269 °C, 4 K)**. **Protons align** parallel (low energy, slight majority) or antiparallel; net magnetisation along B₀. Protons **precess** at the **Larmor frequency** (42.58 MHz/T; about 64 MHz at 1.5 T).
2. **RF pulse** at the Larmor frequency: **resonance** tips the net magnetisation away from B₀ (e.g. 90°).
3. **Relaxation**: when the pulse stops, protons return to equilibrium and **emit an RF signal**, detected by the **receiver coil**.
4. **Gradient coils** (three, x, y, z) vary the field slightly across the patient so each position has a different frequency and phase: **spatial encoding**. Gradient switching causes the **loud knocking noise**.
5. **Fourier transform** converts the signal into the image.

### 1.2 T1 and T2

| | T1 (longitudinal / spin-lattice) | T2 (transverse / spin-spin) |
|---|---|---|
| Describes | Recovery of magnetisation **along B₀** | Decay of magnetisation **perpendicular to B₀** (dephasing) |
| Time | Longer (hundreds to thousands of ms) | Shorter (tens to hundreds of ms) |
| **Water / CSF** | **Dark** | **Bright** ("World War 2": **W**ater **W**hite on T**2**) |
| Fat | Bright | Bright (less so) |
| Best for | **Anatomy**; gadolinium enhancement is bright | **Pathology** (oedema, inflammation, tumour) |

Other sequences: FLAIR (T2 with CSF suppressed; MS, SAH), DWI (acute stroke within minutes), MRA.

### 1.3 Units
- **Tesla (T)**: SI unit of **magnetic flux density**; 1 T = 1 Wb/m².
- **1 T = 10,000 gauss**; Earth's field is about 0.5 gauss (0.05 mT). A 1.5 T scanner is about 30,000 × Earth's field.
- **Fringe field**: the field outside the bore, falls with distance; contours drawn as gauss lines.
- **Specific absorption rate (SAR)**: RF energy absorbed (W/kg); limits tissue heating.

## 2. Hazards of MRI

| Hazard | Mechanism | Prevention |
|---|---|---|
| **Projectile (missile) effect** | Ferromagnetic objects accelerated into the bore (oxygen cylinders, scissors, laryngoscopes, pens) | Screening, **zone control**, MR Conditional equipment, never bring in unchecked items |
| **Implants** | Torque, movement, heating, malfunction: **pacemakers/ICDs**, cochlear implants, **older aneurysm clips**, **metal fragments in the eye** (orbital X-ray if history of metalwork), neurostimulators, pumps | Screening checklist; MR Conditional devices only under their conditions (some pacemakers are MR Conditional with reprogramming) |
| **Burns** | RF induces currents in **loops** of cables or skin-to-skin contact; heating of ECG leads and pulse oximeter probes | **No loops**, insulating pads, fibre-optic leads, keep cables straight and away from bore, MR Conditional electrodes, no skin-to-skin contact |
| **Heating** | RF energy (SAR) | SAR limits; caution in infants and febrile patients |
| **Noise** | Gradient switching: **up to 110–130 dB** | **Ear plugs and defenders** for patient (including anaesthetised) and staff |
| **Peripheral nerve stimulation** | Rapid gradient changes | Limits on dB/dt |
| **Quench** | Rapid loss of superconductivity: **helium boils off** (1 L liquid gives about 750 L gas), vented outside; leak into room displaces O₂ | **Room O₂ monitor**, evacuate; quench destroys field (used only for life-threatening entrapment); deliberate quench costly |
| **Contrast** | Gadolinium: nausea, anaphylactoid reactions (rare), **nephrogenic systemic fibrosis** if eGFR < 30; **gadolinium brain deposition** | Check renal function; macrocyclic agents; avoid if eGFR < 30 unless essential |
| **Pregnancy** | No proven harm; avoid gadolinium; first trimester caution | Risk-benefit |
| **Staff** | Fringe field exposure; no proven long-term harm | Limit time near magnet |

**The magnet is always on**, even when not scanning.

## 3. MRI zones (ACR model, used in UK units)

| Zone | Area | Access |
|---|---|---|
| I | Public, outside the unit | Free |
| II | Reception, screening | Supervised patients |
| III | Control room, anaesthetic induction room | Screened people only; MR-trained staff control access |
| **IV** | **Scanner room** | **Screened, MR-trained staff with direct supervision** |

## 4. Anaesthetic management

### 4.1 Preoperative
- **Indication** for GA vs sedation vs "feed and wrap" (infants) vs distraction.
- **Full assessment**: airway, comorbidities, syndromes, previous anaesthetics.
- **MRI safety screening** of patient and **all staff** (checklist).
- **Plan for the scan length** (often 30–90 min) and contrast.

### 4.2 Conduct
- **Induction usually outside the scanner room** (zone III) with standard equipment, then transfer on an **MR Conditional trolley**.
- **Airway**: LMA (check pilot balloon spring is MR Conditional or tape it away from the scan field) or ETT; avoid reinforced tubes with metal spirals.
- **Maintenance**: volatile via MR Conditional machine, or TIVA via MR Conditional pumps (or pumps outside with long extension lines through the waveguide).
- **Breathing circuit**: **Mapleson D (Bain) up to about 5–10 m**, or long circle; ↑ dead space and compliance, so check ventilation.
- **Monitoring (AAGBI minimum standards):**
  - **ECG**: MR Conditional electrodes, short carbon or fibre-optic leads; **T-wave and ST artefact** from the **magnetohydrodynamic effect** (blood flowing in the aorta generates voltage), so **ST analysis is unreliable**; gradient switching adds noise.
  - **SpO₂**: fibre-optic probe; away from the coil.
  - **NIBP**: MR Conditional cuff and long non-metallic tubing.
  - **Capnography and agent analysis**: **long sampling line, delay up to 20 s**.
  - **Temperature**: fibre-optic; risk of **hypothermia** (cool room, long scans) or heating (RF).
  - **Visual alarms** and a monitor repeater in the control room (noise makes audible alarms useless).
  - **Direct observation** via window or camera.
- **Infusions**: MR Conditional pumps or long lines through the waveguide.
- **Remote site**: trained assistant (ODP), skilled help available, resuscitation drugs and equipment, suction, difficult airway trolley (in zone III).

### 4.3 Emergencies
- **Stop the scan, remove the patient from zone IV** to the induction room (zone III) for resuscitation: defibrillators and most equipment are **MR Unsafe**.
- **Cardiac arrest drills** practised; staff responding must not enter zone IV.
- **Quench** only for entrapment by a ferromagnetic object or fire.

### 4.4 Recovery
- Dedicated recovery area with standard monitoring and staff; discharge criteria as for day surgery.

## 5. Compare and contrast: MRI vs CT

| Feature | MRI | CT |
|---|---|---|
| Energy | Magnetic field and RF; **no ionising radiation** | **X-rays (ionising)**: CT chest about 7 mSv, CT abdomen about 10 mSv (hundreds of chest X-rays) |
| Scan time | Long (20–90 min) | Seconds to minutes |
| Noise | Very loud | Quiet |
| Access | Narrow, long bore | Short gantry, easy access |
| Equipment | Must be MR Safe/Conditional | Standard |
| Best for | **Soft tissue**: brain, spinal cord, posterior fossa, joints, pelvis, cardiac | **Bone**, acute haemorrhage, trauma, lungs, speed |
| Contrast | **Gadolinium**: NSF (eGFR < 30), deposition | **Iodinated**: **contrast-induced AKI**, anaphylactoid reactions, thyroid effects |
| Anaesthesia | Often needed (long, still, noisy) | Often avoidable |

*The podcast's "CT chest is 50 times a chest X-ray" understates modern estimates (about 70–350 times depending on protocol).*

## 6. Sedation vs general anaesthesia

| | Sedation | GA |
|---|---|---|
| Pros | Spontaneous breathing, quicker turnover, fewer staff | Secure airway, no movement, controlled ventilation (breath-holds) |
| Cons | **Airway obstruction unseen in the bore**, failure from movement, aspiration | Longer, needs anaesthetist and full equipment |
| Typical use | Cooperative adults, short scans; dexmedetomidine or propofol in children by trained teams | Children < 5–6 years, learning disability, critically ill, difficult airway, long scans |

## 7. Viva practice

**Q: How does an MRI scanner make an image?**
A:
- **A strong static field aligns hydrogen protons**; they precess at the Larmor frequency.
- **An RF pulse at that frequency tips them**; when it stops they **relax** and emit an RF signal.
- **Gradient coils** encode position; **Fourier transform** builds the image.
- **T1** reflects longitudinal recovery (water dark); **T2** reflects transverse decay (water bright).

**Q: What are the problems of anaesthetising a child for MRI?**
A:
- **Patient**: syndromes, airway, IV access, anxiety.
- **Remote site**: isolation, limited help, unfamiliar staff.
- **MRI-specific**: projectile risk, limited access in bore, MR Conditional equipment, long circuits, monitoring artefact and delays, noise, hypothermia, burns, resuscitation outside zone IV.

**Q: What is the difference between MR Safe and MR Conditional?**
A:
- **MR Safe**: no hazard in any MR environment (e.g. plastic).
- **MR Conditional**: safe only under specified conditions (field strength, spatial gradient, SAR, position).
- **MR Unsafe**: hazardous; never in zone IV.

**Q: What is a quench?**
A:
- **Sudden loss of superconductivity**: liquid helium boils off.
- Helium vents through a quench pipe; if it escapes into the room it **displaces O₂** (hypoxia, cold burns, raised room pressure that can stop the door opening inwards).
- **Evacuate**; O₂ sensors in the room.

## 8. Traps
- **The magnet is always on**.
- **ST-segment changes on MRI ECG are unreliable** (magnetohydrodynamic effect).
- **Capnography is delayed** (up to 20 s); apnoea detection is late.
- **Audible alarms are useless**: use visual alarms.
- **Never take a standard defibrillator or O₂ cylinder into zone IV**: take the patient out.
- **Loops of cable cause burns**.
- **Gadolinium is contraindicated if eGFR < 30** (nephrogenic systemic fibrosis), not for contrast nephropathy.

## 9. Rapid recall
- **Field:** 1.5–3 T; 1 T = 10,000 G; Earth 0.5 G; liquid helium at 4 K.
- **Larmor frequency:** 42.58 MHz/T.
- **T1:** water dark (anatomy); **T2:** water white (pathology).
- **Hazards:** projectiles, implants, burns, noise, quench, heating, contrast.
- **Lines:** 5 G (public, pacemakers); 50 G (equipment).
- **Equipment:** MR Safe / Conditional / Unsafe.
- **Monitoring:** AAGBI standard; long circuits; capnograph delay; ST artefact; visual alarms.
- **Emergency:** remove patient from zone IV.

## MCQs

### 1. MRI physics:
- T :: 1 tesla equals 10,000 gauss :: Tesla is the SI unit of flux density.
- F :: MRI uses ionising radiation :: It uses magnetic fields and radiofrequency waves.
- T :: CSF appears bright on T2-weighted images :: Water white on T2.
- T :: The loud noise is produced by switching of the gradient coils :: Up to 110–130 dB.
- F :: The superconducting magnet is switched off between scans :: It is always on.

### 2. Anaesthesia in MRI:
- T :: Capnography may be delayed by up to 20 seconds :: Long sampling line.
- T :: ECG ST segments are unreliable during scanning :: Magnetohydrodynamic effect and gradient artefact.
- F :: A standard defibrillator can be used inside the scanner room :: Remove the patient from zone IV first.
- T :: Coiled monitoring cables can cause burns :: RF-induced currents.
- F :: Gadolinium is safe in patients with eGFR < 30 mL/min :: Risk of nephrogenic systemic fibrosis.

### SBA: A patient under GA in the MRI scanner has a cardiac arrest. What is the most appropriate immediate action?
- A :: Bring the defibrillator into the scanner and shock
- B :: Start CPR and move the patient out of the scanner room to the induction area
- C :: Quench the magnet immediately
- D :: Continue the scan and give adrenaline
- E :: Wait for the cardiac arrest team to enter the scanner room
- Answer :: B :: Resuscitation equipment is MR Unsafe; quench only for entrapment or fire.

### SBA: Which item is MR Unsafe?
- A :: Plastic laryngoscope
- B :: Standard steel oxygen cylinder
- C :: Fibre-optic pulse oximeter probe
- D :: Aluminium oxygen cylinder labelled MR Conditional
- E :: Paper notes
- Answer :: B :: Ferromagnetic projectile.

## Flashcards

- Clinical MRI field strength? :: 1.5–3 T.
- 1 tesla in gauss? :: 10,000 G.
- Larmor frequency for hydrogen? :: 42.58 MHz/T (about 64 MHz at 1.5 T).
- T1 vs T2 for water? :: T1 dark, T2 bright.
- What causes MRI noise? :: Gradient coil switching.
- MR Safe vs MR Conditional? :: Safe: no hazard anywhere. Conditional: safe under stated conditions.
- What is a quench? :: Loss of superconductivity, helium boils off, O₂ displaced.
- Why is MRI ECG ST unreliable? :: Magnetohydrodynamic effect (flowing blood in a field).
- Capnography delay in MRI? :: Up to 20 s.
- Circuit used in MRI? :: Long Bain (Mapleson D) or long circle.
- Gadolinium risk in renal failure? :: Nephrogenic systemic fibrosis (eGFR < 30).
- Resuscitation in MRI? :: Remove patient from zone IV first.
- MRI safety guideline? :: Association of Anaesthetists "Safety in magnetic resonance units" (2019).
