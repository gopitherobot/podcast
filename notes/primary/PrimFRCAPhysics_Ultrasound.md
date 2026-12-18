# Ultrasound

## Gist

**Ultrasound** is sound with a frequency **above 20 kHz** (the upper limit of human hearing; audible range **20 Hz–20 kHz**). Medical imaging uses **~2–15 MHz** (higher for superficial nerve and vascular work, up to ~18–22 MHz). A **piezoelectric transducer** (usually **lead zirconate titanate, PZT**) converts an alternating voltage into **mechanical vibration** and back again. Pulses travel through tissue at an assumed **1540 m/s** and are **reflected** at interfaces between tissues of different **acoustic impedance (Z = ρc)**. The machine converts **time of flight** into **depth** and echo **amplitude** into **brightness** (B-mode). **Higher frequency** gives **better resolution** but **less penetration**. The **Doppler effect** (frequency shift from moving reflectors, mainly red cells) measures **velocity and direction** of blood flow: **fd = 2 f₀ v cosθ / c**. In anaesthesia and critical care ultrasound guides **vascular access** (NICE), **regional anaesthesia**, **echocardiography (TTE/TOE)**, **lung ultrasound**, **gastric ultrasound**, **airway** assessment and **oesophageal Doppler** cardiac output.

| Concept | Key fact |
|---|---|
| **Frequency** | > 20 kHz; clinical **2–15 MHz** |
| **Speed in soft tissue** | **1540 m/s** (air ~330, bone ~4080 m/s) |
| **Wavelength** | λ = c/f (e.g. **0.3 mm at 5 MHz**) |
| **Depth calculation** | depth = c × t / 2 |
| **Acoustic impedance** | **Z = ρ × c** (rayls); reflection depends on **impedance mismatch** |
| **Doppler equation** | **fd = 2 f₀ v cosθ / c** |
| **Colour Doppler** | **BART**: **B**lue **A**way, **R**ed **T**owards |
| **Transducer** | **Piezoelectric** PZT crystal |

## 1. Physics of sound waves
- **Mechanical longitudinal** pressure waves (compressions and rarefactions); need a **medium** (no transmission in a vacuum).
- **c = f × λ**. Speed depends on the medium's **stiffness (bulk modulus)** and **density**: **air ~330 m/s**, **fat ~1450**, **soft tissue 1540**, **muscle ~1580**, **bone ~4080 m/s**.
- **Acoustic impedance (Z)** = density × speed. **Reflection coefficient** R = [(Z₂ − Z₁)/(Z₂ + Z₁)]². Large mismatch (**soft tissue–air**, **soft tissue–bone**) → near-total reflection: hence **coupling gel** and poor imaging through gas or bone.
- **Attenuation**: loss of energy by **absorption** (to heat, the main cause), **reflection**, **scattering** and **refraction**. Soft tissue attenuation ~**0.5–1 dB/cm/MHz**, so attenuation **rises with frequency**.
- **Half-power distance** (depth at which intensity halves): **water ~380 cm**, **blood ~15 cm**, **soft tissue ~1–5 cm**, **muscle ~0.6–1 cm**, **bone ~0.2–0.7 cm**, **air/lung < 0.1 cm** (approximate values at ~2 MHz). The podcast's "6 to 10 meters" for muscle should be **mm**.

## 2. Generating the image
- **Piezoelectric effect**: mechanical deformation of certain crystals produces a voltage, and an applied voltage changes their dimensions (**reverse piezoelectric effect**). **PZT** ceramic (originally **quartz**).
- **Pulse–echo**: the transducer transmits a **short pulse** (~1% of the time) then **listens** (~99%). **Pulse repetition frequency (PRF)** limits maximum depth.
- **Time-gain compensation (TGC)** amplifies deeper echoes to offset attenuation.
- Display:
  - **Hyperechoic** (white): strong reflectors such as **bone**, **calculi**, **fascia**, **needles**, **air**.
  - **Hypoechoic** (grey): solid organs, thick fluid.
  - **Anechoic** (black): **simple fluid** (blood, urine, effusion).

## 3. Modes
| Mode | Description | Use |
|---|---|---|
| **A-mode** (amplitude) | Spikes of echo amplitude vs depth | Historical; ophthalmic biometry |
| **B-mode** (brightness) | 2D greyscale image | Standard imaging |
| **M-mode** (motion) | Single line plotted over time | Valve motion, **lung sliding** ("seashore sign"), TAPSE |
| **Pulsed-wave Doppler** | Velocity at a chosen depth (sample volume) | LVOT VTI, mitral inflow; **aliasing** above Nyquist limit (PRF/2) |
| **Continuous-wave Doppler** | Separate transmit and receive crystals | High velocities (**aortic stenosis**); no depth resolution; no aliasing |
| **Colour flow Doppler** | Mean velocity and direction mapped in colour | Vessels, regurgitant jets |
| **Power Doppler** | Amplitude of Doppler signal | Sensitive to slow flow; no direction |

## 4. Resolution and probe choice
- **Axial resolution**: ability to separate structures **along the beam**; = **½ spatial pulse length**; improves with **higher frequency**.
- **Lateral resolution**: separation **across the beam**; depends on **beam width**; best at the **focal zone**.
- **Temporal resolution**: frame rate; falls with greater depth and wider sector.
- **Frequency trade-off**: **higher frequency → better resolution, less penetration**; use the **highest frequency that reaches the target depth**.
| Probe | Frequency | Footprint | Use |
|---|---|---|---|
| **Linear** | High (**6–15 MHz**) | Flat, rectangular image | Vascular access, superficial nerve blocks, pleura, airway |
| **Curvilinear** | Low (**2–5 MHz**) | Curved, wide sector | Abdomen, deep blocks (e.g. lumbar plexus), FAST |
| **Phased array** | Low (**1–5 MHz**) | Small footprint, sector | **Echocardiography** (between ribs), TCD |

## 5. Doppler effect
- **Change in observed frequency** when source and observer move relative to each other: **higher** frequency when approaching (shorter λ), **lower** when receding (siren analogy).
- **Doppler equation**: **fd = 2 f₀ v cosθ / c**, so **v = fd c / (2 f₀ cosθ)**.
  - fd = Doppler shift; f₀ = transmitted frequency; v = blood velocity; θ = **angle of insonation** between beam and flow; c = 1540 m/s.
  - Factor **2** because the red cell is a moving receiver and then a moving source.
- **Angle** matters: **cos 0° = 1** (most accurate); at **90°, cos = 0 → no shift**; angles **> 60°** give large errors.
- **Flow** = **velocity–time integral (VTI)** × **cross-sectional area** × heart rate (for cardiac output).
- **Clinical uses**: **oesophageal Doppler** (descending aorta, **corrected flow time** and **stroke volume**), **TTE/TOE** (LVOT VTI, valve gradients via **simplified Bernoulli ΔP = 4v²**), **transcranial Doppler** (middle cerebral artery: vasospasm, emboli), **carotid** and peripheral arterial studies, **fetal heart**, **venous air embolism** detection (precordial Doppler).
- **Limitations**: angle dependence, assumed vessel diameter (nomogram), non-uniform velocity profiles, operator skill, probe position drift: useful for **trends** rather than absolute values.

## 6. Clinical uses in anaesthesia and critical care
- **Vascular access**: **NICE TA49 (2002)** recommends **2D ultrasound** for elective **internal jugular** CVC insertion in adults and children; now standard for all central sites, arterial lines and difficult peripheral access. Reduces **arterial puncture**, **pneumothorax** and failed attempts.
- **Regional anaesthesia**: visualises nerves, needle and **local anaesthetic spread**; reduces LA dose and **LAST**; reduces vascular puncture. (Nerve injury rates are not clearly reduced.)
- **Echocardiography**: **TTE** (preoperative valves, LV/RV function, FoCUS in shock); **TOE** (cardiac surgery, endocarditis, **LA appendage thrombus**, aortic dissection, intraoperative monitoring of **ischaemia** via regional wall motion, **air embolism**, preload).
- **Lung ultrasound**: lung **sliding** (absent in **pneumothorax**), **lung point**, **B-lines** (interstitial oedema), consolidation, effusions; **more sensitive than supine CXR for pneumothorax**. (The podcast's claim that lung cannot be imaged is **outdated**: artefacts are interpreted rather than the parenchyma itself.)
- **Gastric ultrasound**: antral cross-sectional area to assess **aspiration risk**.
- **Airway**: identify the **cricothyroid membrane**, confirm tracheal intubation, vocal cords.
- **Neonates**: cranial ultrasound through the **fontanelle** (intraventricular haemorrhage).
- **FAST/eFAST** in trauma; guided drainage of effusions and ascites; bladder volume; optic nerve sheath diameter (raised ICP).

## 7. Artefacts
| Artefact | Cause | Example |
|---|---|---|
| **Acoustic shadowing** | Strong reflector/attenuator blocks deeper signal | Bone, gallstone |
| **Posterior acoustic enhancement** | Weak attenuation through fluid | Behind vessels, cysts |
| **Reverberation** | Repeated reflections between parallel interfaces | **A-lines** (pleura), needle "comet tail" |
| **Mirror image** | Strong curved reflector | Diaphragm/liver |
| **Anisotropy** | Echogenicity depends on beam angle | Tendons, nerves |
| **Aliasing** | Doppler shift exceeds Nyquist limit (PRF/2) | Colour wrap-around in fast jets |
| **Speed displacement** | Assumed c = 1540 m/s incorrect | Needle "bayonet" artefact through fat |

## 8. Safety
- Diagnostic ultrasound is **non-ionising** and considered **very safe**.
- **Bioeffects**: **thermal** (tissue heating, **thermal index, TI**) and **mechanical** (**cavitation**, **mechanical index, MI**).
- **ALARA** (as low as reasonably achievable) exposure, especially in **obstetrics** and **eye** imaging.
- **Probe hygiene**: high-level disinfection for TOE and intracavity probes; sterile sheaths for procedures.
- **TOE contraindications**: **oesophageal stricture, tumour, recent surgery, perforation**; caution with **varices**; risks include **perforation**, dental injury, bleeding.

## 9. Compare and contrast: pulsed-wave vs continuous-wave Doppler
| Feature | Pulsed-wave | Continuous-wave |
|---|---|---|
| Crystals | One (transmit then receive) | Two (continuous transmit and receive) |
| Depth (range) resolution | **Yes** (sample volume) | **No** (range ambiguity) |
| Maximum velocity | Limited by **Nyquist (PRF/2)**: **aliasing** | **No aliasing**: very high velocities |
| Typical use | LVOT VTI, mitral inflow, TCD | **Aortic stenosis** gradient, regurgitant jets |

## 10. Viva practice
- **Q:** What is ultrasound? **A:** Sound above 20 kHz; medical imaging uses about 2–15 MHz.
- **Q:** How is an ultrasound image produced? **A:** A piezoelectric crystal emits pulses; echoes from impedance interfaces return; time of flight (c = 1540 m/s) gives depth and amplitude gives brightness.
- **Q:** What is the effect of frequency? **A:** Higher frequency improves axial resolution but increases attenuation and reduces penetration.
- **Q:** What is a transducer? **A:** A device converting one form of energy to another; active (generates a potential, e.g. piezoelectric, thermocouple, photoelectric) or passive (change in resistance, capacitance or inductance, e.g. strain gauge, thermistor).
- **Q:** State the Doppler equation. **A:** fd = 2 f₀ v cosθ / c; the angle of insonation should be under 60°.
- **Q:** What does colour Doppler show? **A:** Mean velocity and direction: red towards, blue away (BART); mosaic or green for turbulence or aliasing.
- **Q:** Uses in anaesthesia? **A:** Vascular access, regional blocks, TTE/TOE, lung, gastric and airway ultrasound, oesophageal Doppler, TCD.
- **Q:** Why use gel? **A:** To remove air between probe and skin, which would reflect nearly all the sound because of the huge impedance mismatch.

## 11. Traps
- The transcript lacks punctuation; terms such as "trans esophagely" mean **transoesophageal**.
- Oesophageal Doppler measures flow in the **descending thoracic aorta**, not the aortic arch.
- **Muscle** half-power distance is **mm**, not metres.
- **Colour** convention is **not anatomical**: red is **towards** the probe, not arterial.
- At **90°** insonation there is **no Doppler shift**.
- **Lung ultrasound** is now a core critical care skill, contrary to the older teaching that lung cannot be imaged.
- **NICE TA49** is the 2002 guidance for ultrasound-guided CVC insertion.

## 12. Rapid recall
- Hearing **20 Hz–20 kHz**; medical US **2–15 MHz**.
- c in soft tissue **1540 m/s**.
- **Z = ρc**; reflection ∝ impedance mismatch.
- **fd = 2 f₀ v cosθ / c**; keep θ < **60°**.
- Nyquist limit = **PRF/2**.
- Simplified Bernoulli **ΔP = 4v²**.
- Linear high-frequency for **vessels/superficial nerves**; curvilinear for **deep/abdomen**; phased array for **heart**.

## MCQs

### 1. Ultrasound:
- T :: Has a frequency above 20 kHz :: Upper limit of human hearing.
- T :: Travels at about 1540 m/s in soft tissue :: Assumed value for imaging.
- F :: Penetrates deeper at higher frequencies :: Attenuation increases with frequency.
- T :: Is reflected at interfaces of differing acoustic impedance :: Z = density × speed.
- F :: Is an ionising radiation :: It is a mechanical wave.

### 2. The piezoelectric effect:
- T :: Converts electrical energy to mechanical energy and vice versa :: The basis of ultrasound transducers.
- T :: Is exhibited by quartz :: And lead zirconate titanate.
- F :: Is a passive transducer mechanism :: It is active (generates a potential).
- T :: Allows one crystal to transmit and receive in pulsed systems :: Pulse–echo technique.
- F :: Requires a magnetic field :: That is electromagnetic induction.

### 3. The Doppler equation (fd = 2 f₀ v cosθ / c):
- T :: Doppler shift increases with blood velocity :: Directly proportional.
- T :: No shift is detected when the beam is perpendicular to flow :: cos 90° = 0.
- F :: Doppler shift decreases with higher transmitted frequency :: It increases.
- T :: Large errors occur at insonation angles over 60° :: Cosine changes rapidly.
- T :: c is the speed of sound in tissue :: 1540 m/s.

### 4. Colour and spectral Doppler:
- T :: Red conventionally represents flow towards the probe :: BART.
- T :: Pulsed-wave Doppler is subject to aliasing :: Above PRF/2.
- F :: Continuous-wave Doppler can localise velocity to a precise depth :: It has no range resolution.
- T :: Continuous-wave Doppler is used to measure aortic stenosis gradients :: Very high velocities.
- F :: Power Doppler indicates flow direction :: It shows amplitude only.

### 5. Clinical ultrasound:
- T :: NICE recommends 2D ultrasound for elective internal jugular CVC insertion :: TA49.
- T :: Absent lung sliding suggests pneumothorax :: Seashore sign lost in M-mode.
- F :: TOE is safe in patients with oesophageal strictures :: Contraindicated.
- T :: Oesophageal Doppler measures descending aortic blood flow :: Stroke volume and corrected flow time.
- T :: A linear probe is preferred for internal jugular cannulation :: High frequency, superficial target.

### SBA: You need to perform a lumbar plexus block at a depth of 8 cm in an obese patient. Which probe is most appropriate?
- A :: Linear 13 MHz
- B :: Hockey stick 15 MHz
- C :: Curvilinear 2–5 MHz
- D :: Phased array 7 MHz
- E :: Linear 10 MHz
- Answer :: C :: Low frequency gives the penetration required for deep targets.

### SBA: During TOE, a colour Doppler jet appears as a mosaic of colours with wrap-around. What is the cause?
- A :: Acoustic shadowing
- B :: Aliasing because velocity exceeds the Nyquist limit
- C :: Reverberation
- D :: Mirror image artefact
- E :: Anisotropy
- Answer :: B :: High-velocity or turbulent flow exceeds PRF/2.

### SBA: Why does ultrasound gel improve image quality?
- A :: It increases the transmitted frequency
- B :: It removes air, reducing the impedance mismatch at the skin
- C :: It cools the transducer
- D :: It focuses the beam
- E :: It increases the speed of sound in tissue
- Answer :: B :: Air–tissue interfaces reflect almost all the energy.

### SBA: Which change improves axial resolution?
- A :: Lower transmitted frequency
- B :: Longer pulse length
- C :: Higher transmitted frequency
- D :: Increased depth setting
- E :: Increased gain
- Answer :: C :: Shorter wavelength and pulse length improve axial resolution.

## Flashcards
- Ultrasound frequency threshold :: > 20 kHz
- Medical imaging frequencies :: About 2–15 MHz
- Speed of sound in soft tissue :: 1540 m/s
- Acoustic impedance :: Z = density × speed of sound
- Why bone and air image poorly :: Large impedance mismatch causes near-total reflection
- Piezoelectric material :: Lead zirconate titanate (PZT), originally quartz
- Frequency vs resolution :: Higher frequency: better resolution, less penetration
- Doppler equation :: fd = 2 f₀ v cosθ / c
- Ideal angle of insonation :: Close to 0°; avoid > 60°
- Colour Doppler convention :: BART: blue away, red towards
- Nyquist limit :: PRF/2; exceeding it causes aliasing
- Continuous-wave Doppler use :: High velocities (aortic stenosis); no depth resolution
- Simplified Bernoulli :: ΔP = 4v²
- Oesophageal Doppler site :: Descending thoracic aorta
- NICE ultrasound CVC guidance :: TA49 (2002): 2D ultrasound for elective IJ insertion
- Lung ultrasound sign of pneumothorax :: Absent lung sliding; lung point
- Transducer classification :: Active (piezoelectric, thermocouple, photoelectric) vs passive (resistance, capacitance, inductance)
- Ultrasound bioeffects :: Thermal (TI) and mechanical/cavitation (MI); ALARA
