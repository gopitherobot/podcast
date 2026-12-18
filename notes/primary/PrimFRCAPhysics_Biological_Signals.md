# Biological Signals

## Gist

Excitable tissues (heart, brain, muscle, nerve) generate **electrical potentials** that can be detected at the skin, **amplified**, **filtered** and **displayed**. Each signal has a characteristic **amplitude** and **frequency range**. This lets a monitor's **bandwidth** be set to pass the wanted signal and reject **noise** (mains 50 Hz, diathermy, movement, other biological signals).

| Signal | Amplitude (at skin) | Frequency range | Origin |
|---|---|---|---|
| **ECG** | **~1 mV** (0.5–2 mV) | **0.05–150 Hz** diagnostic; **0.5–40 Hz** monitoring mode | Synchronous depolarisation of myocardium |
| **EEG** | **~1–200 µV** (typically ~50 µV) | **0.5–30 Hz** (up to ~100 Hz; gamma > 30 Hz) | **Post-synaptic potentials** of **cortical pyramidal cells** |
| **EMG** | **~0.1–5 mV** (surface), larger with needle electrodes | **~10–2000 Hz** (up to 10 kHz for needle) | Muscle action potentials |
| **Evoked potentials** (SSEP, VEP, BAEP) | **0.1–20 µV** (buried in EEG: need averaging) | 1–3000 Hz | Sensory pathways |
| **Nerve conduction** | µV–mV | Up to 10 kHz | Compound nerve AP |
| **Electro-oculogram (EOG)** | ~0.5 mV | 0–100 Hz | Corneoretinal potential |

**Signal processing chain**: **electrodes** (Ag/AgCl, low impedance, skin prep) → **pre-amplifier/differential amplifier** with **high input impedance** and **high common-mode rejection ratio (CMRR)** → **filters** (high-pass, low-pass, band-pass, **notch**) → **analogue-to-digital conversion** (sampling ≥ **2 × highest frequency**: Nyquist) → **display/processing** (averaging, Fourier analysis, BIS). **Shielding**, **twisted leads**, short cables, a **Faraday cage** (MRI) and **isolated (floating) patient circuits** reduce interference and protect the patient.

## 1. Origins of biological potentials
- **Resting membrane potential** (−70 to −90 mV) from **K⁺ permeability** and Na⁺/K⁺-ATPase; **action potentials** propagate along membranes; extracellular currents create **potential differences** across the body (volume conductor).
- **Size of surface signal** depends on: number of cells **depolarising synchronously**, **duration** of the AP, cell geometry/orientation (dipoles), distance and tissue between source and electrode.
- **Heart**: large mass of synchronously depolarising cells with a long AP (~250–300 ms) → largest surface signal (~1 mV).
- **Brain**: neuronal APs are brief and asynchronous; the EEG reflects **summed excitatory and inhibitory post-synaptic potentials** from sheets of parallel **pyramidal neurones** in cortical layers **III and V** (the podcast says III and IV), modulated by **thalamocortical** pacemaker circuits → tiny (µV) signals.
- **Muscle**: many motor units firing asynchronously → high-frequency, complex signal.

## 2. ECG
- **Amplitude** ~1 mV; **frequency content** 0.05–150 Hz.
- **Monitoring mode**: **0.5–40 Hz** bandwidth (reduces baseline wander and muscle artefact) but **distorts ST segments** (low-frequency cut-off > 0.05 Hz can mimic ST changes).
- **Diagnostic mode**: **0.05–150 Hz** (preserves ST segment and high-frequency QRS detail).
- **Pacemaker spikes** need high sampling rates to be detected.
- (Lead systems and interpretation: see Electrocardiogram topic.)

## 3. EEG
| Band | Frequency | Amplitude | Associated state |
|---|---|---|---|
| **Delta (δ)** | **0.5–4 Hz** | High (up to 200 µV) | **Deep sleep**, deep anaesthesia, infants, pathology (focal lesions, encephalopathy) |
| **Theta (θ)** | **4–8 Hz** | Moderate | Drowsiness, light sleep, children, anaesthesia |
| **Alpha (α)** | **8–13 Hz** | ~50 µV | **Awake, relaxed, eyes closed** (occipital); **frontal alpha** under propofol/sevoflurane GA |
| **Beta (β)** | **13–30 Hz** | Low (< 20 µV) | **Alert, eyes open**, light anaesthesia (paradoxical excitation), benzodiazepines |
| **Gamma (γ)** | **> 30 Hz** | Very low | Cognitive processing (often contaminated by EMG) |

- **Mnemonic** (increasing frequency): **D-T-A-B-G** ("Don't Take A Big Gulp").
- **Recording**: **international 10–20 system** of electrode placement (scalp electrodes at 10% or 20% intervals between landmarks); electrode impedance < 5 kΩ.
- **Effects of anaesthesia** (GABAergic agents): awake (α, β) → light anaesthesia (**↑ β: paradoxical excitation**) → surgical anaesthesia (**↑ frontal α and slow δ waves**) → deep (**burst suppression**) → **isoelectric** (~2 MAC, high-dose propofol/thiopentone).
- **Ketamine, N₂O, xenon** increase high-frequency activity (BIS unreliable).
- **Burst suppression**: alternating high-voltage bursts and flat periods; **suppression ratio** (% time suppressed in a 63-s epoch).

## 4. Processed EEG and depth of anaesthesia monitors
| Monitor | Principle | Scale |
|---|---|---|
| **Bispectral index (BIS)** | Proprietary algorithm combining **time-domain** (burst suppression), **frequency-domain** (**beta ratio**: log(30–47 Hz / 11–20 Hz)) and **bispectral analysis** (**phase coupling** between frequencies: **SynchFastSlow**); updates every few seconds (15–30 s smoothing) | **0–100**: **> 80–100 awake**, **40–60 general anaesthesia**, < 40 deep, **0 isoelectric** |
| **Entropy (GE)** | **Spectral entropy** of EEG: irregularity; **state entropy** (0.8–32 Hz, EEG) and **response entropy** (0.8–47 Hz, includes frontalis **EMG**) | SE 0–91, RE 0–100; target **40–60** |
| **Narcotrend** | EEG classification (stages A–F) | 0–100 |
| **SedLine (PSI)** | 4-channel, density spectral array | 25–50 GA |
| **Auditory evoked potentials (AAI)** | Mid-latency AEP amplitude/latency | |

- **Density spectral array (DSA, spectrogram)**: colour plot of power by frequency over time; recognises **alpha–delta pattern** of adequate GABAergic anaesthesia, and age-related reduction in alpha power.
- **Evidence and guidance**: **NICE DG6 (2012)** recommends processed EEG as an option during GA in patients at higher risk of awareness or excessive depth; the **Association of Anaesthetists/SIVA (2018)** recommends pEEG **during TIVA with neuromuscular blockade**; **NAP5** awareness risk ~1:19,000 overall, higher with NMB, TIVA, obstetric and cardiac surgery; **B-Unaware**/BAG-RECALL: ETAC protocol (≥ 0.7 MAC) as good as BIS for volatile GA; **Balanced (2019)**: BIS 35 vs 50 did not change 1-year mortality; ENGAGES: EEG-guided GA did not reduce delirium.
- **Limitations**: **EMG artefact** (↑ BIS falsely; NMBs lower it), **ketamine, N₂O, xenon** (BIS high), **dexmedetomidine** (low BIS yet rousable), hypothermia, hypoglycaemia, cerebral ischaemia, elderly (low-amplitude EEG), **diathermy/pacemakers**, **paediatrics < 1 y**, **time lag** (15–30 s); doesn't predict movement (spinal effect).

## 5. EMG
- Surface or **needle** electrodes; amplitude **~0.1–5 mV**, frequencies **~10 Hz to several kHz**.
- **Uses**: diagnosis of **myopathy** vs **neuropathy** vs **NMJ disorders** (with nerve conduction studies: e.g. decrement on repetitive stimulation in **myasthenia**, increment in **Lambert–Eaton**), **neuromuscular monitoring** (**electromyography-based quantitative TOF**, e.g. TetraGraph), **intraoperative nerve monitoring** (recurrent laryngeal nerve in thyroid surgery: EMG tube), **facial nerve monitoring**, **motor evoked potentials** (spinal surgery).
- **EMG is noise for EEG and ECG**: frontalis EMG raises BIS; shivering causes ECG artefact.

## 6. Evoked potentials
- **Somatosensory (SSEP)**: stimulate peripheral nerve (median, posterior tibial) → record cortical response (**latency ↑ and amplitude ↓ > 50%** = warning); **motor evoked potentials (MEP)**: transcranial electrical stimulation → muscle EMG response (spinal cord monitoring, scoliosis surgery); **visual (VEP)**, **brainstem auditory (BAEP)** (acoustic neuroma surgery).
- **Signal averaging**: the tiny EP (µV) is **time-locked** to a stimulus while EEG noise is random → averaging n sweeps improves signal-to-noise ratio by **√n**.
- **Anaesthetic effects**: **volatile agents** ↓ amplitude and ↑ latency (MEPs very sensitive: **TIVA preferred**, avoid NMBs for MEPs); N₂O depresses; **propofol, opioids** relatively compatible; **hypothermia, hypotension, hypoxia** degrade signals.

## 7. Electrodes
- **Silver/silver chloride (Ag/AgCl)** electrodes with **conductive gel**: **non-polarisable**, stable half-cell potential, low noise, low impedance.
- **Skin impedance** (stratum corneum) is reduced by cleaning, light abrasion and gel; **electrode impedance** should be low and **equal** at both electrodes (improves common-mode rejection).
- **Problems**: **polarisation** of metal electrodes (baseline drift), drying gel, **motion artefact**, burns (poor contact with diathermy return), **electrode potentials** (half-cell potentials) that offset the signal.

## 8. Amplifiers
- **Amplifier**: increases signal amplitude (**gain = output / input**, often in decibels: **dB = 20 log₁₀ (V_out/V_in)**) with minimal distortion.
- **Required characteristics** for biological signals:
  - **High input impedance** (≫ skin–electrode impedance, ~10 MΩ) so little current is drawn and the signal is not attenuated.
  - **Adequate gain** (ECG ×1000; EEG ×10⁵–10⁶).
  - **Appropriate bandwidth** (frequency response flat across the signal's frequencies).
  - **High CMRR** (> **100 dB**, i.e. 100,000:1).
  - **Low noise**, **linearity**, **stability** (no drift), **isolation** from mains earth (**isolation amplifier**, optical or transformer coupling) for electrical safety (**CF-rated** for cardiac connections).
- **Bandwidth**: the range of frequencies over which gain is maintained (between **−3 dB points**: where output power halves/voltage falls to ~70.7%).

### Differential amplifier and common-mode rejection
- **Two inputs**; the amplifier **amplifies the difference** between them (equivalent to **inverting one signal and summing**).
- **Common-mode signals** (identical at both inputs: **mains hum, distant interference**) cancel; the **differential signal** (the biological signal, which differs between electrodes) is amplified.
- **CMRR** = **differential gain / common-mode gain** (usually in **dB**: **CMRR (dB) = 20 log₁₀ (Ad/Acm)**); **100 dB = 100,000:1**. In practical terms (podcast example), with CMRR 10,000:1 an interference voltage common to both electrodes would have to be **10,000 times larger** than a differential signal to produce the same output.
- **Third (reference/earth) electrode** (e.g. right leg drive in ECG) improves rejection.
- **CMRR is degraded** by **unequal electrode impedances** (converts common-mode to differential signal) → good skin preparation matters.

## 9. Filters
| Filter | Passes | Removes | Example |
|---|---|---|---|
| **High-pass** (low-cut) | Frequencies **above** cut-off | **Low-frequency** drift: **baseline wander, respiration, movement**, DC offset | ECG monitoring 0.5 Hz |
| **Low-pass** (high-cut) | Frequencies **below** cut-off | **High-frequency** noise: **EMG, diathermy, radio** | ECG 40 Hz (monitoring) or 150 Hz |
| **Band-pass** | Between two cut-offs | Both ends | EEG 0.5–30 Hz |
| **Notch (band-stop)** | All except a narrow band | **Mains 50 Hz (48–52 Hz)** (60 Hz in USA) | ECG, EEG |

- **Cut-off frequency** defined at the **−3 dB point** (voltage 70.7%, power 50%); filters have a **roll-off** (dB per octave); filters introduce **phase shift** and can **distort** waveforms (ST segment).
- **Analogue** (RC circuits: capacitor and resistor) or **digital** (software).
- **Over-filtering** can remove part of the wanted signal; **notch filters** can distort signals with components near 50 Hz (EEG gamma, QRS detail).

## 10. Interference (noise) and how to reduce it
| Source | Frequency | Mechanism | Reduction |
|---|---|---|---|
| **Mains electricity** | **50 Hz** | **Capacitive coupling** (electric fields) and **inductive coupling** (magnetic fields: loops in leads) | **Differential amplifier (CMRR)**, **notch filter**, **shielded/screened cables** (earthed), **twisted leads**, short leads, keep away from power cables, isolated power |
| **Surgical diathermy** | **0.3–3 MHz** (radiofrequency, with lower-frequency modulation) | Radiated and conducted RF | **Low-pass filters**, RF filters, shielding; many monitors freeze/blank during diathermy |
| **Radio, mobile phones** | MHz–GHz | Electromagnetic radiation | Shielding, filters, distance |
| **Patient movement, shivering** | Low (movement) or high (EMG 10–500 Hz) | Motion artefact, muscle potentials | Electrode fixation, filters, warming |
| **Electrode problems** | DC–low | Polarisation, half-cell potentials, poor contact | Ag/AgCl, gel, skin prep |
| **Other biological signals** | ECG in EEG; EMG in ECG/EEG | | Filters, electrode positioning |
| **Static electricity** | DC/transient | Friction (clothes, staff) | Antistatic materials |

## 11. Monitoring in MRI
- **Hazards**: **static magnetic field** (1.5–3 T: projectile risk of **ferromagnetic** objects, implant movement, device malfunction), **rapidly switching gradient fields** (induced currents: **burns** in looped cables/ECG leads, peripheral nerve stimulation, **noise** > 100 dB), **radiofrequency pulses** (tissue heating: SAR), **cryogens** (helium quench: asphyxia), remote location, limited patient access, transfer.
- **Effects on monitoring**:
  - **ECG**: **gradient artefact** and the **magnetohydrodynamic effect** (blood flowing in the field generates a voltage: **↑ T wave/ST changes**, mimics ischaemia); use **MR-conditional** ECG with short, non-looped carbon/fibre leads, filtering, wireless telemetry; ST segment unreliable.
  - **Pulse oximetry**: **fibre-optic** cables (no metal at patient; avoids burns).
  - **NIBP**: non-ferrous connectors, long tubing; **invasive** pressure with MR-conditional transducers.
  - **Capnography**: **side-stream** with long sampling line → **delay** (and some dampening).
  - **Temperature**: fibre-optic probes.
- **Equipment labels**: **MR safe** (no hazard in any MR environment), **MR conditional** (safe under specified conditions: field strength, spatial gradient, SAR; e.g. fringe field **gauss line** limits), **MR unsafe**.
- **Faraday cage** (copper mesh) around the scanner room blocks external RF from degrading images and stops RF escaping; cables pass through **waveguides/filtered penetration panels**.
- (Patient and anaesthetic factors: classify into patient (children, ICU, claustrophobia, implants), equipment, environment (remote, noise, access), drugs and staff.)

## 12. Analogue-to-digital conversion and display
- **Sampling theorem (Nyquist–Shannon)**: sample at **≥ 2 × the highest frequency** present (**Nyquist frequency**), in practice 5–10×; under-sampling → **aliasing** (false low-frequency signal); **anti-aliasing low-pass filter** before sampling.
- **Resolution** depends on **bit depth** (e.g. 12-bit = 4096 levels).
- **Fourier analysis**: any complex periodic waveform = sum of **sine waves** (fundamental + harmonics); **fast Fourier transform (FFT)** gives the **power spectrum** (used in EEG processing, arterial waveform analysis: ≥ 10 harmonics needed).

## 13. Viva practice
- **Q:** Which biological signals do we measure? **A:** ECG (~1 mV, 0.05–150 Hz), EEG (~1–200 µV, 0.5–30 Hz) and EMG (~0.1–5 mV, up to kHz), plus evoked potentials.
- **Q:** Why is the EEG so much smaller than the ECG? **A:** It arises from asynchronous post-synaptic potentials in cortical pyramidal cells, far fewer and briefer than synchronous myocardial depolarisation, and is attenuated by skull and scalp.
- **Q:** Name the EEG frequency bands. **A:** Delta 0.5–4, theta 4–8, alpha 8–13, beta 13–30, gamma > 30 Hz.
- **Q:** How does the BIS monitor work? **A:** Processes frontal EEG using time-domain, frequency (beta ratio) and bispectral (phase coupling) analysis to produce a 0–100 index; 40–60 for GA.
- **Q:** What are the requirements of an amplifier for biological signals? **A:** High input impedance, appropriate gain and bandwidth, high CMRR, low noise, linearity, stability, patient isolation.
- **Q:** Explain a differential amplifier and CMRR. **A:** It amplifies the difference between two inputs so signals common to both (mains) cancel; CMRR is the ratio of differential to common-mode gain (> 100 dB).
- **Q:** Describe types of filter. **A:** High-pass removes low-frequency drift, low-pass removes high-frequency noise, band-pass keeps a range, notch removes 50 Hz.
- **Q:** What are the sources of interference? **A:** Mains (50 Hz; capacitive and inductive), diathermy (MHz), radio/phones, movement/EMG, electrode problems, static.
- **Q:** What are the problems of monitoring in MRI? **A:** Ferromagnetic hazards, induced currents and burns, ECG distortion (magnetohydrodynamic effect), remote access, need for MR-conditional equipment, fibre-optic oximetry, long sampling lines delaying capnography.

## 14. Traps
- **ECG monitoring mode (0.5–40 Hz) distorts the ST segment**; use diagnostic mode (0.05 Hz) for ST analysis.
- **CMRR** is differential gain ÷ common-mode gain (bigger is better), usually quoted in dB.
- **Unequal electrode impedances degrade CMRR**.
- **High input impedance** is needed so the amplifier does not load the signal.
- **BIS is affected by EMG, ketamine, N₂O and dexmedetomidine**, and lags by 15–30 s.
- **Diathermy** is removed by **low-pass** filtering (it is high frequency); **baseline wander** by **high-pass** filtering.
- **The magnetohydrodynamic effect** in MRI mimics ST/T changes.
- **Nyquist**: sample at more than twice the highest frequency or aliasing occurs.

## 15. Rapid recall
- **ECG**: 1 mV, 0.05–150 Hz (monitor 0.5–40).
- **EEG**: 1–200 µV, 0.5–30 Hz; δ < 4, θ 4–8, α 8–13, β 13–30, γ > 30.
- **EMG**: 0.1–5 mV, 10 Hz–kHz.
- **Amplifier**: high input impedance, gain, bandwidth, CMRR > 100 dB, isolation.
- **Filters**: high-pass (drift), low-pass (noise), band-pass, notch (50 Hz).
- **BIS**: 40–60 for GA.
- **Nyquist**: ≥ 2 × max frequency.

## MCQs

### 1. Regarding biological signals:
- T :: The surface ECG has an amplitude of about 1 mV :: Large because many myocytes depolarise synchronously.
- F :: The EEG has an amplitude of 1–2 mV :: EEG amplitude is in microvolts (about 1–200 µV).
- T :: Alpha rhythm is 8–13 Hz :: Seen in relaxed wakefulness with eyes closed.
- T :: EMG contains higher frequencies than the ECG :: EMG extends into the kHz range.
- F :: Delta waves are characteristic of alert wakefulness :: Delta waves occur in deep sleep and deep anaesthesia.

### 2. Amplifiers for biological signals should have:
- T :: High input impedance :: To avoid drawing current and attenuating the signal.
- F :: Low common-mode rejection ratio :: CMRR should be high (> 100 dB).
- T :: A bandwidth matched to the signal :: Flat gain over the signal's frequency range.
- T :: Electrical isolation of the patient circuit :: For patient safety.
- F :: Maximal gain at 50 Hz :: 50 Hz is mains interference and is rejected.

### 3. Filters:
- T :: A high-pass filter removes baseline wander :: Low-frequency drift is blocked.
- F :: A low-pass filter removes mains interference without affecting the ECG :: A notch filter is used for 50 Hz; a low-pass cut-off below 50 Hz would distort the ECG.
- T :: A notch filter can remove 50 Hz interference :: Rejects a narrow band around 50 Hz.
- T :: Monitoring-mode ECG filtering can distort the ST segment :: The 0.5 Hz high-pass cut-off alters low-frequency components.
- F :: Diathermy interference is removed by a high-pass filter :: Diathermy is high frequency and is removed by a low-pass filter.

### SBA: During TIVA with neuromuscular blockade, a BIS value of 45 is displayed. Which factor could make this value falsely high?
- A :: Hypothermia
- B :: Frontalis EMG activity
- C :: Dexmedetomidine infusion
- D :: Deep propofol anaesthesia
- E :: Cerebral hypoperfusion
- Answer :: B :: EMG activity in the high-frequency band raises BIS; NMBs abolish it, and the others lower BIS.

### SBA: Which ECG artefact is specific to MRI scanning?
- A :: 50 Hz mains interference
- B :: Baseline wander from respiration
- C :: Magnetohydrodynamic T-wave augmentation
- D :: Shivering artefact
- E :: Pacemaker spikes
- Answer :: C :: Blood flowing through the magnetic field generates a voltage that alters the ST/T segment.

## Flashcards

- ECG amplitude and frequency? :: ~1 mV; 0.05–150 Hz.
- ECG monitoring-mode bandwidth? :: 0.5–40 Hz.
- EEG amplitude? :: ~1–200 µV.
- EEG source? :: Post-synaptic potentials of cortical pyramidal cells.
- Delta band? :: 0.5–4 Hz.
- Theta band? :: 4–8 Hz.
- Alpha band? :: 8–13 Hz.
- Beta band? :: 13–30 Hz.
- EMG amplitude and frequency? :: 0.1–5 mV; 10 Hz–kHz.
- BIS target for GA? :: 40–60.
- BIS components? :: Burst suppression, beta ratio, bispectral SynchFastSlow.
- Differential amplifier? :: Amplifies difference between two inputs; common signals cancel.
- CMRR? :: Differential gain / common-mode gain (> 100 dB).
- Why high input impedance? :: Avoid loading/attenuating the signal.
- High-pass filter removes? :: Low-frequency drift.
- Low-pass filter removes? :: High-frequency noise (EMG, diathermy).
- Notch filter use? :: Remove 50 Hz mains.
- Diathermy frequency? :: 0.3–3 MHz.
- Nyquist criterion? :: Sample > 2 × highest frequency.
- Signal averaging SNR improvement? :: √n.
- Best electrode type? :: Ag/AgCl with gel.
- MRI ECG artefact? :: Magnetohydrodynamic effect (↑ T waves).
- MRI pulse oximetry? :: Fibre-optic cables.
