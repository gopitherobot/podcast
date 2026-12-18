# Blood Pressure Measurement

## Gist

**Classify**: **non-invasive** (intermittent or continuous) vs **invasive** (intra-arterial cannula + fluid-filled catheter + transducer).

| Non-invasive | Principle |
|---|---|
| **Palpation** | Return of distal pulse = **systolic** (underestimates by ~10 mmHg) |
| **Auscultation** (sphygmomanometer + stethoscope) | **Korotkoff sounds**: phase I = **systolic**, phase V (disappearance) = **diastolic** |
| **Von Recklinghausen oscillotonometer** | Two cuffs + aneroid gauge; oscillations: onset = systolic, maximum = MAP, decline = diastolic (historical) |
| **Automated oscillometry (DINAMAP)** | Single cuff + **pressure transducer** + microprocessor; **maximum oscillation = MAP** (most accurate); systolic and diastolic **calculated by algorithm** |
| **Doppler ultrasound** | Return of Doppler flow signal = systolic (useful in infants, shocked patients, ABPI) |
| **Volume clamp (Peňáz) technique** | Finger cuff + photoplethysmograph + servo-control keeps finger arterial volume constant: **continuous beat-to-beat** (Finapres, ClearSight, CNAP) |
| **Arterial tonometry** | Flattening a superficial artery (radial) |
| **Pulse transit time / wave velocity** | Experimental/wearables |

**Accuracy pitfalls (NIBP)**:

- **Cuff size**: bladder width ≈ **40% of arm circumference** (≈ 20% more than arm diameter) and length ≥ **80%**. A **too-small cuff over-reads**; a **too-large cuff under-reads**.
- **Arrhythmias** (AF), movement and shivering.
- **Extremes of pressure**: oscillometry **over-reads low** and **under-reads high** pressures.
- **Limb position** relative to the heart: about **0.75 mmHg per cm** (7.5 mmHg per 10 cm).
- **Cycle-time limits**.

**Invasive arterial pressure** gives **continuous beat-to-beat** BP, **waveform information** and **sampling access**. The system is:

- an **arterial cannula** (20 G radial);
- **short, stiff, non-compliant, saline-filled tubing**;
- a **transducer** with a **diaphragm** and **strain gauges** in a **Wheatstone bridge**;
- a **flush system** (**0.9% saline** pressurised to **300 mmHg**, ~**3 mL/h**);
- an **amplifier** and display.

It must be **zeroed** to atmosphere and **levelled** at the **phlebostatic axis** (4th intercostal space, mid-axillary line). **Accuracy depends on damping and natural frequency** (see Resonance and Damping).

## 1. Non-invasive: manual auscultatory method
- **Technique**:
  1. Choose correct cuff; centre the bladder over the **brachial artery**; arm at **heart level**.
  2. Estimate systolic by **palpating** the radial pulse while inflating.
  3. Inflate to **~30 mmHg above** palpated systolic.
  4. Deflate at **2–3 mmHg per second** (or per beat), listening over the brachial artery.
- **Korotkoff sounds** (Nikolai Korotkoff, Russian surgeon, 1905): produced by **turbulent flow** and arterial wall vibration as the partially compressed artery opens and closes.

| Phase | Sound | Significance |
|---|---|---|
| **I** | First clear **tapping** sounds | **Systolic pressure** |
| **II** | Softer, **swishing/murmur** | |
| **III** | Crisper, **louder** tapping | |
| **IV** | Abrupt **muffling** | Diastolic in some (children, pregnancy, high-output states, aortic regurgitation) |
| **V** | **Disappearance** | **Diastolic pressure** (standard in adults) |

- **Auscultatory gap**: sounds disappear between phases I and II (hypertension, atherosclerosis) → underestimating systolic if cuff not inflated high enough (hence palpation first).
- **Errors**:

| Error | Effect |
|---|---|
| **Cuff too small/narrow** | **Over-reads** (falsely high) |
| **Cuff too large** | **Under-reads** (smaller error) |
| **Arm below heart** | **Over-reads** (+0.75 mmHg/cm) |
| **Deflation too fast** | Under-reads systolic, over-reads diastolic |
| **Arteriosclerosis (stiff arteries)** | Over-reads (pseudohypertension) |
| **Arrhythmias, observer bias, terminal digit preference** | Variable |
| **Aneroid gauge out of calibration** | Variable (calibrate against mercury/electronic reference) |

## 2. Cuff size
- **Bladder width ≈ 40% of mid-arm circumference** (equivalently ~**20% greater than the arm diameter**: the podcast's definition) and **bladder length ≥ 80% of circumference**.
- **Why**: the cuff pressure must be transmitted fully to the artery; a **narrow cuff** needs **more pressure** to occlude the artery (pressure dissipates in tissue) → **over-reads**.
- **Obese patients**: large cuffs, conical-shaped cuffs, or forearm measurement (over-reads slightly), or invasive monitoring.

## 3. Von Recklinghausen oscillotonometer (historical)
- **Two overlapping cuffs**: an **upper occluding cuff** and a **lower sensing cuff**, each connected to a separate chamber/bellows; **one aneroid** gauge with a **mechanical amplifier** (lever) to show oscillations.
- Upper cuff inflated above systolic then slowly released; when blood starts to flow under it, the **lower cuff** detects **pulsations** that swing the needle.
- **Onset of oscillations = systolic**; **maximal oscillation = MAP**; **reduction/disappearance = diastolic** (least accurate).

## 4. Automated oscillometry (DINAMAP)
- **DINAMAP** = **D**evice for **I**ndirect **N**on-invasive **A**utomatic **M**ean **A**rterial **P**ressure.
- **Single cuff** for both occlusion and sensing; **pressure transducer** detects small **pressure oscillations** in the cuff caused by arterial pulsation; **microprocessor** controls inflation/deflation and analysis.
- **Sequence**:
  1. Inflate to **~160 mmHg** (first cycle) or **~25–40 mmHg above previous systolic**.
  2. **Step-wise deflation** (e.g. 5–8 mmHg steps), requiring **two matching oscillations at each step** (artefact rejection).
  3. **MAP = cuff pressure at maximal oscillation amplitude** (the most reliable value).
  4. **Systolic and diastolic** are derived from **algorithms** (rapid increase and rapid decrease in oscillation amplitude: fixed ratios of maximum amplitude, proprietary), not measured directly.
- **Problems**:

| Problem | Detail |
|---|---|
| **Arrhythmias** (AF, frequent ectopics) | Variable oscillation amplitude → errors/failed readings |
| **Extremes of BP** | **Over-reads at low pressures** (hypotension) and **under-reads at high pressures** |
| **Movement, shivering, seizures, external compression** (surgeons leaning) | Artefact, prolonged cycles |
| **Wrong cuff size** | As for manual |
| **Measurement time** (~30–45 s) and **maximum frequency** (~every 1–2 min; "stat" mode for 5 min) | **Not beat-to-beat**: misses rapid changes |
| **Complications** | **Ulnar/radial nerve palsy**, **petechiae, bruising, skin tears**, **compartment syndrome**, **limb ischaemia**, interference with IV infusions and SpO₂ on the same limb, fractures (rarely in fragile bone) |

## 5. Continuous non-invasive methods
- **Volume clamp (Peňáz) method** (Finapres, **ClearSight/Nexfin**, **CNAP**): finger cuff contains an **infrared photoplethysmograph** measuring finger artery volume; a **fast servo-controlled** pneumatic system adjusts cuff pressure continuously to keep **arterial volume constant** ("unloaded" vessel wall: transmural pressure ≈ 0) → **cuff pressure equals intra-arterial pressure** → continuous waveform; **brachial reconstruction** and calibration (Physiocal); also gives **pulse contour cardiac output**; limited by **peripheral vasoconstriction**, oedema, hypothermia, finger perfusion.
- **Arterial applanation tonometry** (T-Line): sensor partially flattens the radial artery against bone.

## 6. Invasive arterial pressure: components
| Component | Requirements |
|---|---|
| **Arterial cannula** | **20 G** (adults) Teflon/polyurethane, short; **radial** (commonest), **brachial**, **femoral** (closest to central pressure), **dorsalis pedis**, axillary, ulnar |
| **Tubing** | **Short (< 1.2 m)**, **wide-bore**, **stiff (non-compliant)**, minimal connections/three-way taps, **no air bubbles or clots** |
| **Fluid** | **0.9% sodium chloride** (UK: **heparinised saline is no longer recommended**: no meaningful benefit, risk of HIT and errors; **never glucose**: **NPSA 2008** alert after **hypoglycaemia deaths** from glucose-contaminated samples) |
| **Flush system** | **Pressure bag at 300 mmHg** (above systolic) → continuous flow **~2–4 mL/h** through a **restrictor**; manual **fast-flush** valve (square wave test) |
| **Transducer** | **Diaphragm** + **strain gauges** (resistive) in a **Wheatstone bridge**; disposable, pre-calibrated |
| **Amplifier, processor, display** | Filters, digital display of waveform and values |

## 7. Transducer and Wheatstone bridge
- **Transducer**: converts one form of energy to another: here **pressure (mechanical) → electrical signal**.
- **Strain gauge**: a **wire or silicon semiconductor** whose **resistance changes when stretched** (length ↑, cross-sectional area ↓ → **R ↑**: R = ρL/A); bonded to the **diaphragm**.
- **Wheatstone bridge**: **four resistors** in a diamond (two parallel arms), with a **power supply** across one diagonal and a **galvanometer (voltmeter)** across the other.
  - **Balanced** when **R₁/R₂ = R₃/R₄** → **no current** through the galvanometer (**null deflection**).
  - A change in the **unknown resistor** (strain gauge) unbalances the bridge → a **potential difference** proportional to the pressure change.
  - Very **sensitive** to tiny resistance changes; **temperature effects cancel** if gauges in adjacent arms experience the same temperature.
- **Modern transducers** use **four active strain gauges** (all four arms): **two increase** and **two decrease** in resistance with pressure (on opposite arms) → **4× sensitivity**, **linearity**, temperature compensation.
- **Calibration**: **zero** (open transducer to atmosphere: sets 0 = atmospheric pressure), **level** (at the reference point), **gain** (factory-calibrated; check against a known pressure/mercury column).

## 8. Zeroing and levelling
- **Zeroing**: expose the transducer to **atmospheric pressure** and set display to 0 (removes atmospheric and hydrostatic offsets; corrects **zero drift**); repeat periodically and after changes.
- **Levelling (reference point)**: transducer at the **phlebostatic axis** (**4th intercostal space, mid-axillary line** ≈ right atrium) for systemic and haemodynamic monitoring.
- **Errors**: every **10 cm** the transducer is **below** the reference → reads **7.5 mmHg (~10 cmH₂O) too high**; **above** → reads low.
- **Neurosurgery (sitting/beach-chair)**: level at the **external auditory meatus** (circle of Willis) to estimate cerebral perfusion pressure; document reference point.

## 9. Waveform analysis
- **Components**: **systolic upstroke** (anacrotic limb), **systolic peak**, **systolic decline**, **dicrotic notch** (aortic valve closure: in a peripheral artery it is a reflected wave and appears later), **diastolic run-off**, **end-diastolic pressure**.
- **Peripheral amplification**: moving distally (aorta → radial → dorsalis pedis) **systolic rises**, **diastolic falls slightly**, **pulse pressure widens**, the upstroke is steeper and the dicrotic notch is later/lower (wave reflection and ↓ compliance); **MAP stays similar**.

| Feature | Information |
|---|---|
| **Upstroke slope (dP/dt)** | **Myocardial contractility** (slow rise: poor contractility, aortic stenosis; also damping) |
| **Area under systolic portion** (upstroke to dicrotic notch) | **Stroke volume** (pulse contour analysis: PiCCO, LiDCO, FloTrac) |
| **Dicrotic notch position** | **SVR**: **high notch = vasoconstriction**, **low notch = vasodilation** (sepsis), hypovolaemia |
| **Systolic decline slope** | Peripheral resistance/run-off |
| **Respiratory variation** ("swing") | **Systolic pressure variation (SPV)**, **pulse pressure variation (PPV > 12–13%)**, stroke volume variation: predicts **fluid responsiveness** in ventilated patients (TV ≥ 8 mL/kg, sinus rhythm, closed chest) ("**poor man's Swan**") |
| **Shape** | **Aortic stenosis** (slow rising, anacrotic, narrow pulse pressure), **aortic regurgitation** (wide pulse pressure, bisferiens, low diastolic), **HOCM** ("spike and dome"), **pulsus paradoxus** (tamponade, asthma), **pulsus alternans** (LV failure) |
| **Heart rate, rhythm** | Beat-to-beat; ectopics |
| **MAP** | Area under curve / time (electronically integrated); **MAP ≈ DBP + ⅓ PP** |

## 10. Indications and complications of arterial cannulation
| Indications | Examples |
|---|---|
| **Rapid BP changes expected** | Major surgery (cardiac, vascular, neurosurgery, major haemorrhage), induction in high-risk patients (aortic stenosis, severe IHD), **vasoactive infusions** |
| **NIBP unreliable/impossible** | Arrhythmias, **morbid obesity**, burns, limb trauma, cardiopulmonary bypass (non-pulsatile flow) |
| **Frequent blood sampling** | ABGs, lactate, glucose, electrolytes |
| **Advanced monitoring** | Pulse contour cardiac output, PPV, deliberate hypotension/hypertension |

| Complication | Notes |
|---|---|
| **Haematoma, bleeding** | Coagulopathy; **exsanguination on disconnection** (luer-lock, alarms, visible line) |
| **Distal ischaemia** | **Thrombosis** (↑ with larger cannula, longer duration, female, small arteries, vasopressors, multiple attempts), **vasospasm**, embolism (flush clots/air): **radial occlusion ~1–10%** but ischaemic hand damage rare (< 0.1%) |
| **Infection** | Local and catheter-related bloodstream infection (~**0.5–1 per 1000 catheter days**; femoral > radial); the podcast's "20% local, 5% systemic" overstates it |
| **Inadvertent intra-arterial injection** | **Thiopentone, propofol, antibiotics** → **ischaemia, gangrene**: clear labelling (**red** lines/taps), no injection ports |
| **Air embolism** | Retrograde cerebral air from flushing radial lines |
| **Nerve injury** | Median (brachial), radial superficial branch |
| **Pseudoaneurysm, AV fistula** | Femoral/brachial |
| **Sampling errors** | **Glucose-containing flush** → falsely high glucose → **inappropriate insulin** (NPSA alert) |
| **Blood loss** from repeated sampling | Use closed sampling systems |

## 11. Allen's test
- **Purpose**: assess **ulnar collateral circulation** to the hand before **radial** cannulation.
- **Method** (modified Allen's test):
  1. Patient clenches the fist (or examiner elevates hand).
  2. Examiner **occludes radial and ulnar arteries**.
  3. Patient opens hand (now **blanched**).
  4. **Release the ulnar** artery.
  5. Colour should return within **5–10 s** (≤ 5 s normal; > 10–15 s abnormal).
- **Limitations**: **poor predictive value** for ischaemic complications; ischaemia occurs with normal tests and vice versa; many units **do not routinely perform it**; alternatives: **Doppler**, **pulse oximetry plethysmography** on the thumb with radial occlusion (Barbeau test), ultrasound.
- **Ultrasound-guided arterial cannulation** ↑ first-pass success, ↓ complications (recommended).

## 12. Viva practice
- **Q:** How do we measure blood pressure? **A:** Non-invasive (palpation, auscultation, oscillometry, Doppler, volume clamp, tonometry) and invasive (arterial cannula with transducer).
- **Q:** Describe the manual method. **A:** Correct cuff, palpate systolic, inflate 30 mmHg above, deflate 2–3 mmHg/s listening for Korotkoff sounds: phase I systolic, phase V diastolic.
- **Q:** What size cuff? **A:** Bladder width ~40% of arm circumference (20% wider than arm diameter), length ≥ 80%; too small over-reads, too large under-reads.
- **Q:** How does a DINAMAP work? **A:** Single cuff with a transducer detects oscillations during stepwise deflation; maximum oscillation = MAP; systolic and diastolic estimated by algorithm.
- **Q:** What are its problems? **A:** Inaccurate in arrhythmias and at extremes (over-reads low, under-reads high), movement, cuff size, intermittent, nerve injury and skin damage.
- **Q:** Describe an invasive arterial system. **A:** Cannula, short stiff saline-filled tubing, transducer with diaphragm and strain gauges in a Wheatstone bridge, flush at 300 mmHg (~3 mL/h), amplifier and display; zeroed and levelled at the phlebostatic axis.
- **Q:** Explain the Wheatstone bridge. **A:** Four resistors in two parallel arms with a galvanometer between them; balanced when ratios are equal (no current); a change in strain gauge resistance unbalances it, producing a voltage proportional to pressure.
- **Q:** What can the arterial waveform tell you? **A:** HR/rhythm, contractility (upstroke), stroke volume (area), SVR (dicrotic notch), fluid responsiveness (PPV/SPV), valve disease patterns.
- **Q:** List indications and complications of arterial cannulation. **A:** As tables above: rapid change, unreliable NIBP, sampling, advanced monitoring; haematoma, ischaemia, infection, intra-arterial injection, disconnection haemorrhage, air embolism, sampling errors.
- **Q:** What is Allen's test? **A:** Occlude radial and ulnar arteries, release the ulnar, and check palmar reperfusion within 5–10 s; poor predictive value.

## 13. Traps
- **Oscillometric MAP is measured; systolic and diastolic are calculated**.
- **Oscillometry over-reads low BP and under-reads high BP**.
- **Too-small cuff over-reads**.
- **Transducer below the heart reads high** (7.5 mmHg per 10 cm).
- **Zeroing** is to **atmospheric pressure**; **levelling** is to the **reference point** (separate steps).
- **Use 0.9% saline flush, never glucose**; heparinised saline is not needed.
- **Peripheral arteries show higher systolic and wider pulse pressure** than the aorta; MAP is preserved.
- **Allen's test has poor predictive value**.

## 14. Rapid recall
- **Korotkoff**: I systolic, IV muffling, V diastolic.
- **Cuff**: width 40% circumference, length 80%.
- **DINAMAP**: max oscillation = MAP.
- **Invasive**: cannula, stiff short tubing, saline at 300 mmHg (3 mL/h), transducer (strain gauge, Wheatstone bridge).
- **Zero** to atmosphere; **level** at 4th ICS mid-axillary line.
- **Waveform**: upstroke contractility, area SV, notch SVR, swing fluid responsiveness.
- **Allen's**: release ulnar, colour < 5–10 s.

## MCQs

### 1. Regarding non-invasive BP measurement:
- T :: A cuff that is too narrow over-reads the blood pressure :: More cuff pressure is needed to occlude the artery.
- T :: Korotkoff phase V is usually taken as diastolic pressure in adults :: Phase IV is used in some children and high-output states.
- F :: Oscillometric devices measure systolic pressure directly and calculate MAP :: They measure MAP (maximum oscillation) and calculate systolic and diastolic.
- T :: Oscillometry tends to over-read at low pressures :: And under-read at high pressures.
- F :: Atrial fibrillation does not affect oscillometric accuracy :: Variable beat volumes cause errors.

### 2. Invasive arterial pressure systems:
- T :: Use a Wheatstone bridge to detect resistance changes in strain gauges :: The bridge converts small resistance changes into a voltage.
- F :: Should be flushed with glucose 5% to prevent clotting :: Glucose flush causes falsely high sampled glucose; 0.9% saline is used.
- T :: Read falsely high if the transducer is below the phlebostatic axis :: About 7.5 mmHg per 10 cm.
- T :: Use a pressure bag at 300 mmHg :: Gives a continuous flush of about 3 mL/h.
- F :: Should use long compliant tubing to reduce artefact :: Short stiff tubing gives a high natural frequency and appropriate damping.

### 3. The arterial waveform:
- T :: Has a steeper upstroke and higher systolic pressure in peripheral arteries than in the aorta :: Peripheral amplification from wave reflection.
- T :: Shows a low dicrotic notch in vasodilatation :: Low SVR.
- F :: Pulse pressure variation reliably predicts fluid responsiveness in a spontaneously breathing patient in AF :: It requires controlled ventilation and sinus rhythm.
- T :: Area under the systolic portion is related to stroke volume :: Basis of pulse contour analysis.
- F :: MAP rises markedly from aorta to radial artery :: MAP stays similar; systolic and pulse pressure rise.

### SBA: A patient's radial arterial transducer is accidentally lowered by 20 cm below the right atrium. How will the displayed MAP change?
- A :: Fall by 15 mmHg
- B :: Rise by 15 mmHg
- C :: Rise by 20 mmHg
- D :: No change because it was zeroed
- E :: Fall by 7.5 mmHg
- Answer :: B :: 20 cm of water ≈ 15 mmHg added hydrostatic pressure, so it reads high.

### SBA: In automated oscillometric BP measurement, which value is most accurately determined?
- A :: Systolic pressure
- B :: Diastolic pressure
- C :: Mean arterial pressure
- D :: Pulse pressure
- E :: Heart rate variability
- Answer :: C :: MAP corresponds to the cuff pressure at maximum oscillation amplitude.

## Flashcards

- Korotkoff phase I? :: Systolic pressure.
- Korotkoff phase V? :: Diastolic pressure (disappearance).
- Cuff bladder width? :: ~40% of arm circumference.
- Too-small cuff effect? :: Over-reads.
- Deflation rate? :: 2–3 mmHg/s.
- DINAMAP acronym? :: Device for Indirect Non-invasive Automatic Mean Arterial Pressure.
- Oscillometry measured value? :: MAP (maximal oscillation).
- Oscillometry at extremes? :: Over-reads low, under-reads high.
- Volume clamp method? :: Peňáz: finger cuff + photoplethysmograph + servo.
- Arterial flush pressure and rate? :: 300 mmHg; ~3 mL/h.
- Arterial flush fluid? :: 0.9% saline (never glucose).
- Strain gauge principle? :: Resistance changes with stretch.
- Wheatstone bridge balanced when? :: R₁/R₂ = R₃/R₄; no galvanometer current.
- Phlebostatic axis? :: 4th ICS mid-axillary line.
- Hydrostatic error? :: 7.5 mmHg per 10 cm.
- Upstroke slope indicates? :: Contractility.
- Dicrotic notch indicates? :: SVR.
- PPV fluid responsive threshold? :: > 12–13%.
- Allen's test normal? :: Colour returns < 5–10 s.
- NPSA 2008 arterial line alert? :: Glucose flush → false hyperglycaemia.
