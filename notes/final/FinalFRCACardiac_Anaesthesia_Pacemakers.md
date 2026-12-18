# Pacemakers and Implantable Cardiac Devices

## Gist

**Cardiac implantable electronic devices (CIEDs)** include:
- pacemakers;
- **ICDs**;
- **CRT** (cardiac resynchronisation therapy) devices.

**Peri-operative management has five steps:**
1. **Know the device.** Find its type, the indication, whether the patient is **pacing-dependent**, when it was last checked, and the battery state.
2. **Predict interference.** Electromagnetic interference (**EMI**) mainly comes from **monopolar diathermy**, especially above the umbilicus.
3. **Plan with the device team.** The cardiac physiology or pacing team may reprogram the device. Common changes are an asynchronous mode for a dependent patient, **turning off ICD shock therapy** and turning off rate response.
4. **Monitor capture during surgery.** Use **pulse oximetry or arterial trace**, not the ECG, because diathermy swamps the ECG. Keep **defibrillator and external pacing** ready, with pads on.
5. **Re-check and re-enable after surgery.** Keep the patient on ECG monitoring until this is done.

**Guidance:** MHRA 2006, now the **British Heart Rhythm Society (BHRS) 2016** guideline.

## 1. Pre-operative assessment

**Device history.** The patient's device card has most of this:
- manufacturer, model and serial number;
- date of insertion and last check (**within 3 months** for ICDs, **12 months** for pacemakers);
- **indication**, e.g. complete heart block, sick sinus syndrome, or AF with a slow ventricular rate;
- **pacing-dependence**. A dependent patient has no adequate underlying rhythm, so device failure leads to asystole;
- the NBG code and any **special functions**: rate response, anti-tachycardia pacing, shocks;
- battery life. Elective replacement is indicated when the battery is near depletion.

**Symptoms of malfunction:** dizziness, syncope, palpitations, and **pacemaker syndrome** (fatigue and hypotension from loss of AV synchrony in VVI pacing).

**Comorbidities:** heart failure, IHD, anticoagulants and antiarrhythmics.

**Examination:** check the device site and look for signs of heart failure.

**Investigations:**
- **12-lead ECG** (mandatory). Note the underlying rhythm, the pacing spikes and **capture**: every spike should be followed by a P wave or QRS.
- **K⁺ and Mg²⁺.** Both hypo- and hyperkalaemia raise the capture threshold and can cause **loss of capture**. Correct them first.
- CXR is optional. It shows lead position, lead fracture and heart failure.
- **Device interrogation** by a cardiac physiologist if a check is not recent, if surgery is near the device, if EMI is likely, or if the patient is dependent or has an ICD.

## 2. NBG generic pacemaker code

| Position | I | II | III | IV | V |
|---|---|---|---|---|---|
| Meaning | Chamber **paced** | Chamber **sensed** | **Response** to sensing | **Rate modulation** | **Multisite pacing** |
| Letters | O, A, V, D | O, A, V, D | O, **I** (inhibited), **T** (triggered), D | O, **R** | O, A, V, D |

> **Note:** the podcast quotes the **older 1987 code**, in which position IV meant programmability (P, M, C) and position V meant anti-tachycardia functions (P, S, D). The **2002 revision** simplified position IV to **R = rate modulation** and changed position V to **multisite pacing**. ICDs have a separate NBD code.

**Common modes.** About 95% of new devices are VVI, VVIR, DDD or DDDR.
- **VVI:** paces the ventricle, senses the ventricle, and is inhibited by native beats. It does not preserve AV synchrony.
- **DDD:** paces and senses both chambers, so AV synchrony is preserved. A sensed P wave triggers ventricular pacing after the AV delay.
- **AOO, VOO, DOO:** **asynchronous**, fixed-rate pacing that ignores sensing. These modes are immune to oversensing, but there is a risk of **R-on-T** if the patient's own rhythm competes.
- **R (rate response):** the pacing rate rises with activity. Sensors detect motion, vibration or **minute ventilation (thoracic impedance)**. Under anaesthesia, mechanical ventilation, diathermy and shivering can drive an **inappropriate tachycardia**, so turn rate response off.

## 3. Electromagnetic interference

**Sources:**
- **monopolar diathermy** (the main source);
- **MRI**;
- cardioversion or defibrillation;
- **lithotripsy**;
- **TENS**;
- radiofrequency ablation;
- **ECT**;
- nerve stimulators (less so);
- evoked potential monitors.

| Effect of EMI | Consequence |
|---|---|
| **Oversensing**: the device reads noise as native beats | **Inhibition** of pacing, which causes **asystole in a dependent patient** |
| Inappropriate triggering, or tracking of noise | Fast pacing |
| ICD reads noise as VF | **Inappropriate shock** |
| Reversion to a "noise", backup or reset mode | Often asynchronous pacing; unpredictable |
| Direct current along the leads | **Myocardial burn** at the lead tip, which raises the threshold and causes loss of capture |
| Generator damage | Permanent failure |

### Reducing diathermy risk
- **Bipolar diathermy** where possible. If monopolar is unavoidable:
  - use **short bursts** (<5 s) at the **lowest effective energy**;
  - use cutting mode rather than coag/blend;
  - place the **return plate** so the current path is **away from the device and leads**. For upper-body surgery, the arm on the opposite side to the device is often used.
- Keep diathermy cables away from the generator.
- **Ultrasonic (harmonic) scalpels** cause no EMI.
- Risk is low if surgery is **below the umbilicus** and the device was checked recently.

### Other precautions
- **Suxamethonium:** fasciculations can be sensed as intrinsic activity, causing inhibition. Avoid it, give a precurarising dose, or have the device made asynchronous.
- **Shivering** and myoclonus (etomidate) can be sensed in the same way.
- **CVC insertion:** the guidewire can **dislodge a recently placed lead** (within 6 weeks) or trigger arrhythmias. Use the **femoral** route or ultrasound, with care.
- **Avoid PA catheters.**

## 4. Plan for elective surgery
1. Contact the follow-up centre. A physiologist checks the device and, if necessary, reprograms it:
   - **pacing-dependent patient with diathermy above the umbilicus**: asynchronous mode (VOO or DOO) at a rate above the native rate;
   - **rate response**: off;
   - **ICD**: **anti-tachycardia therapies off** (shocks and ATP). Bradycardia pacing stays on.
2. **Monitoring:**
   - standard AAGBI monitoring;
   - **plethysmograph or arterial line** to confirm **mechanical capture**;
   - ECG with the "pacing filter" off.
3. **Resuscitation equipment:**
   - **defibrillator with external pads applied** (mandatory if ICD therapies are off);
   - **external pacing** available, and a transvenous route as backup;
   - drugs: atropine, isoprenaline, adrenaline.
4. **After surgery:**
   - the device is **checked and re-enabled**;
   - **continuous ECG monitoring** (HDU or CCU) with a defibrillator at hand until this is done.

**Emergency surgery:** take the same steps as far as possible. Increase vigilance, and arrange a device check as soon as possible afterwards.

## 5. Failure, arrest and defibrillation
- **Recognise failure:** pacing spikes with **no capture**, no spikes at all, or **no pulse** on the pleth or arterial line. Remember that diathermy noise hides the ECG.
- **Treat:**
  1. **Stop the EMI.** If the cause was oversensing, pacing may resume.
  2. Check K⁺, acidosis, ischaemia and the lead.
  3. Start CPR if needed.
  4. **External pacing**: pads anteroposterior, or below the right clavicle and at the apex. Capture usually occurs at **50–100 mA**.
  5. Give drugs: isoprenaline, adrenaline.
  6. Arrange transvenous pacing.
- **Defibrillating a patient with a device:**
  - place pads **≥8–10 cm from the generator**, preferably **anteroposterior**;
  - use the lowest effective energy;
  - **interrogate the device afterwards**, as it may be reset or damaged and the threshold may have risen.

## 6. Magnets
- **Most pacemakers:** a magnet switches the device to **asynchronous pacing** (e.g. VOO or DOO) at a fixed "magnet rate" while it is in place.
  - Some respond **variably** (a battery test, or no response) or can be programmed to ignore magnets.
- **Most ICDs:** a magnet **suspends tachy-therapy (shocks)** only while it is applied.
  - It does **not** make bradycardia pacing asynchronous.
  - VF that occurs during this time needs **external defibrillation**.
- **Use:** in an emergency, when reprogramming is impossible, or with BHRS-approved planning. Behaviour depends on the manufacturer and programming, so **ask the device team**.

## 7. Implantable cardioverter-defibrillators
- **Functions:**
  - detect VT or VF and treat with **anti-tachycardia pacing (ATP)**, then **shock** (up to about 40 J internally);
  - most also pace for bradycardia, and many are CRT-D.
- Battery life is about 5–9 years. Each shock shortens it.
- **Patients often have severe LV dysfunction.** Treat them as for heart failure.
- **Peri-operative steps:**
  - turn therapies **off** for diathermy, **lithotripsy and ECT**;
  - **no TENS**;
  - **external defibrillation pads on** throughout;
  - continuous monitoring until the device is re-enabled.
- **Subcutaneous ICD (S-ICD):**
  - has no transvenous leads and gives no bradycardia pacing;
  - is very prone to oversensing;
  - a magnet suspends therapy.

## 8. Temporary pacing modes compared

| | Transcutaneous | Transvenous | Epicardial (after cardiac surgery) |
|---|---|---|---|
| Speed | Immediate | Minutes; needs skill and imaging | Wires already in place |
| Current or energy | 50–100+ mA | ~1–5 mA (threshold <1 mA ideal) | Low |
| Problems | Painful (needs sedation), capture is unreliable | Infection, pneumothorax, perforation, dislodgement | Rising threshold, wire removal causes tamponade |

## 9. Viva practice

**Q: A pacing-dependent patient becomes asystolic when the surgeon uses diathermy. What do you do?**
A:
1. **Tell the surgeon to stop diathermy immediately.**
2. Check pulse and pleth. If pacing resumes, the cause was oversensing.
3. Switch to bipolar diathermy or short bursts, or place a magnet, or have the device reprogrammed to asynchronous mode.
4. If pacing does not resume: CPR, **external pacing**, isoprenaline or adrenaline, and call cardiology.
5. Arrange a full device check afterwards.

**Q: Why is pacing-dependence the key question?**
A: The consequence of EMI-induced inhibition depends on it:
- a patient with a good native rhythm barely notices brief inhibition;
- a dependent patient (e.g. with complete heart block) **becomes asystolic**.

## 10. Examiner traps
- Relying on the ECG to confirm pacing during diathermy instead of the pleth or arterial line.
- Forgetting the **rate-response** function, which causes tachycardia with ventilation.
- Assuming a magnet does the same thing to an ICD as to a pacemaker.
- Using suxamethonium without thinking about the device.

## 11. Rapid recall
- **Assess:** indication, **dependence**, last check, battery, special functions. Check K⁺. Get a 12-lead ECG.
- **NBG code:** paced, sensed, response, rate modulation (R), multisite.
- **EMI** comes mainly from **monopolar diathermy**. It causes oversensing and inhibition, leading to asystole in a dependent patient.
- **Bipolar** diathermy; short bursts; return plate away from the device; ultrasonic scalpel.
- **Dependent patient with surgery above the umbilicus:** **asynchronous mode**. **ICD:** **therapies off** with pads on. Rate response off.
- Confirm capture with the **pleth or arterial line**.
- **Defibrillation:** pads **≥8–10 cm** from the device, anteroposterior. Device check afterwards.
- **Magnet:** a pacemaker goes asynchronous (usually); an ICD has its shocks suspended.

## MCQs

### 1. Pacemakers:
- T :: In VVI mode the ventricle is paced and pacing is inhibited by a sensed ventricular beat :: Paced V, sensed V, response inhibited.
- F :: In the current NBG code the fourth letter "R" means reverse pacing :: R means rate modulation.
- T :: Hyperkalaemia can cause loss of capture :: It raises the pacing threshold.
- T :: Rate-responsive pacing can cause tachycardia during mechanical ventilation :: Minute-ventilation sensors misread IPPV.
- F :: Monopolar diathermy is safer than bipolar diathermy for patients with pacemakers :: Bipolar confines current, so EMI is less.

### 2. Peri-operative device management:
- T :: Suxamethonium fasciculations may inhibit a pacemaker :: Myopotentials are sensed as native activity.
- F :: Applying a magnet to an ICD makes it pace asynchronously :: It usually suspends tachy-therapy only.
- T :: Defibrillator pads should be placed at least 8–10 cm from the generator :: To reduce device damage and reset.
- T :: An ultrasonic scalpel produces no electromagnetic interference :: A useful alternative.
- F :: After surgery ICD therapies are automatically re-enabled when diathermy stops :: The device must be reprogrammed and checked; monitor the patient until then.

### SBA: A pacing-dependent patient with a DDD pacemaker needs a mastectomy close to the generator. What is the most appropriate pre-operative step?
- A :: Proceed with monopolar diathermy and a magnet available
- B :: Reprogramme to asynchronous mode (DOO) by the device team
- C :: Turn the pacemaker off
- D :: Insert a temporary transvenous wire in all cases
- E :: Use VVIR mode with rate response on
- Answer :: B :: Dependent patient with surgery near the device: asynchronous mode prevents oversensing and inhibition.

## Flashcards

- Key pre-op questions for a pacemaker? :: Indication, pacing-dependence, last check, battery, special functions (rate response, ICD), K⁺, ECG capture.
- NBG code positions (2002)? :: I paced, II sensed, III response (I/T/D), IV rate modulation (R), V multisite pacing.
- VVI vs DDD? :: VVI paces/senses V only, no AV synchrony; DDD paces/senses both chambers, preserving AV synchrony.
- What is asynchronous mode (VOO/DOO)? :: Fixed-rate pacing ignoring sensing; immune to oversensing but risk of R-on-T.
- Main source of EMI in theatre? :: Monopolar diathermy (also MRI, cardioversion, lithotripsy, TENS, RF ablation, ECT).
- Effects of EMI? :: Oversensing with inhibition, triggering, ICD inappropriate shock, reversion to backup mode, lead-tip burns, generator damage.
- How to minimise diathermy risk? :: Bipolar; short low-energy bursts; return plate away from the device; cables away; ultrasonic scalpel.
- How to confirm pacing capture during diathermy? :: Pulse oximeter plethysmograph or arterial line trace.
- ICD management for surgery with diathermy? :: Turn tachy-therapies off, external pads on, monitor continuously, re-enable after.
- Magnet effect on pacemaker vs ICD? :: Pacemaker usually asynchronous at magnet rate; ICD shocks suspended while applied (no change to brady pacing).
- Defibrillating a patient with a device? :: Pads ≥8–10 cm from the generator, anteroposterior preferred, then interrogate the device.
- Typical external pacing capture current? :: About 50–100 mA.
- Why avoid suxamethonium? :: Fasciculation myopotentials may be sensed, causing inhibition.
- Which patients get asynchronous reprogramming? :: Pacing-dependent patients having surgery above the umbilicus or near the device with monopolar diathermy.
