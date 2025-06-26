import { Patient } from '@shared/models/patient';

export const patients: Patient[] = [
  {
    id: 'QR7768',
    firstName: 'Dacia',
    lastName: 'Coorington',
    gender: 'Female',
    dateOfBirth: '6/28/1985',
    phoneNumber: '+1 (307) 216-4118',
    email: 'dcooringtonp@nhs.uk',
    address: '3454 Division Point',
    emergencyContact: {
      name: 'Dacia Coorington',
      phoneNumber: '+420 (624) 161-8453',
    },
    insurance: {
      provider: 'Cummings-Kemmer',
      number: '9817629287',
    },
    medicalInfo: {
      physician: 'Dacia Coorington',
      bloodType: 'A-',
      height: 3.09,
      weight: 611.96,
    },
    allergies: ['Shellfish', 'Tree Nuts', 'Soy'],
    conditions: ['Arthritis', 'Asthma'],
    visits: [
      {
        date: '1/10/2023',
        type: 'Check-up',
        doctor: 'Dr. Rebecca Linwood',
        visitNotes:
          'Initial evaluation for chronic joint pain. X-rays reveal osteoarthritis in both knees and hands. Started on celecoxib with GI protection. Discussed weight loss goals to reduce joint stress. Asthma control assessment shows good adherence to maintenance inhaler. Peak flow 85% predicted.',
      },
      {
        date: '3/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Daniel McCormick',
        visitNotes:
          'Asthma follow-up during spring allergy season. Reports increased rescue inhaler use (2-3 times weekly). Added nasal corticosteroid for allergic rhinitis symptoms. Allergy testing deferred due to current antihistamine use. Recommended HEPA filter at home and work.',
      },
      {
        date: '6/15/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Rebecca Linwood',
        visitNotes:
          'Emergency evaluation for acute knee swelling after gardening. Aspiration showed non-inflammatory fluid. Administered intra-articular steroid injection. Temporary activity restrictions given. Discussed long-term options including viscosupplementation if recurrent.',
      },
      {
        date: '9/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Daniel McCormick',
        visitNotes:
          'Asthma control improved with seasonal allergen reduction. Step-down therapy considered but maintained current regimen due to fall virus season. Reviewed action plan for cold weather asthma triggers. Provided flu vaccine.',
      },
      {
        date: '11/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Rebecca Linwood',
        visitNotes:
          'Annual physical. Noted 5kg weight loss since last visit - encouraged continued progress. Arthritis symptoms moderately controlled. Discussed possibility of biologic therapy if progression continues. Bone density screening ordered due to long-term steroid use.',
      },
    ],
  },
  {
    id: 'AV9047',
    firstName: 'Heall',
    lastName: 'Ruckhard',
    gender: 'Male',
    dateOfBirth: '8/5/1967',
    phoneNumber: '+62 (337) 899-9092',
    email: 'hruckhardq@skype.com',
    address: '091 Armistice Alley',
    emergencyContact: {
      name: 'Heall Ruckhard',
      phoneNumber: '+62 (115) 673-4049',
    },
    insurance: {
      provider: 'Deckow, Hayes and Tremblay',
      number: '7810482394',
    },
    medicalInfo: {
      physician: 'Heall Ruckhard',
      bloodType: 'O-',
      height: 5.65,
      weight: 908.25,
    },
    allergies: ['Soy', 'Eggs'],
    conditions: ['Cancer'],
    visits: [
      {
        date: '2/14/2023',
        type: 'Check-up',
        doctor: 'Dr. Victoria Samson',
        visitNotes:
          'Oncology follow-up for stage III colon cancer post-resection. Currently on FOLFOX regimen cycle 4/12. Tolerating reasonably well with mild neuropathy. Lab work shows stable hematologic parameters. Discussed nutritional support options given treatment-related anorexia and food allergies.',
      },
      {
        date: '4/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Victoria Samson',
        visitNotes:
          'Chemotherapy midpoint evaluation. Neuropathy progressing - oxaliplatin dose reduced by 25%. Added pyridoxine and glutamine supplementation. Developed allergen-safe high-protein meal plan with oncology dietitian. Weight stable but muscle mass decreased - recommended protein supplements.',
      },
      {
        date: '7/18/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Nathan Pierce',
        visitNotes:
          'Emergency visit for allergic reaction to nutrition shake containing soy. Presented with angioedema and vomiting. Treated with epinephrine and IV fluids. Admitted for observation overnight. Reviewed all nutrition product ingredients thoroughly. Updated allergy documentation in chart.',
      },
      {
        date: '10/2/2023',
        type: 'Follow-up',
        doctor: 'Dr. Victoria Samson',
        visitNotes:
          'Final chemotherapy evaluation. Completed 12 cycles with partial dose reduction. Residual grade 1 neuropathy expected to improve. CT scan shows no evidence of recurrence. Transitioned to surveillance protocol with CEA monitoring every 3 months. Provided survivorship care plan.',
      },
    ],
  },
  {
    id: 'SA8401',
    firstName: 'Lula',
    lastName: 'Hrinchishin',
    gender: 'Female',
    dateOfBirth: '1/1/1998',
    phoneNumber: '+49 (252) 452-9478',
    email: 'lhrinchishinr@wordpress.com',
    address: '08 Hintze Plaza',
    emergencyContact: {
      name: 'Lula Hrinchishin',
      phoneNumber: '+63 (547) 312-3594',
    },
    insurance: {
      provider: 'Cruickshank LLC',
      number: '2854213475',
    },
    medicalInfo: {
      physician: 'Lula Hrinchishin',
      bloodType: 'AB+',
      height: 9.77,
      weight: 384.19,
    },
    allergies: ['Peanuts', 'Shellfish', 'Tree Nuts', 'Soy', 'Eggs'],
    conditions: ['Depression', 'Asthma', 'Anxiety', 'Stroke'],
    visits: [
      {
        date: '3/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Julian Carter',
        visitNotes:
          'Post-stroke rehabilitation evaluation at 6 months. Residual mild right-sided weakness but walking independently. Modified physical therapy goals to include stair training. Depression screening shows persistent symptoms - adjusted SNRI dosage. Asthma control good on current regimen.',
      },
      {
        date: '5/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Sophia Mendes',
        visitNotes:
          'Mental health consultation. Reports increased health anxiety since stroke. Added CBT techniques focused on catastrophic thinking. Recommended stroke support group. Discussed medication adherence strategies given complex regimen.',
      },
      {
        date: '8/12/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Julian Carter',
        visitNotes:
          'Emergency evaluation for asthma exacerbation triggered by wildfire smoke. Treated with nebulized bronchodilators and oral steroids. Peak flow improved from 180 to 320 post-treatment. Adjusted controller medication temporarily. Provided air quality action plan.',
      },
      {
        date: '10/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Sophia Mendes',
        visitNotes:
          'Anxiety management visit. Reports moderate improvement with therapy but persistent sleep disturbance. Added low-dose trazodone for sleep initiation. Reviewed relaxation techniques. Recommended sleep study if insomnia persists.',
      },
      {
        date: '12/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Julian Carter',
        visitNotes:
          'Annual stroke prevention review. BP at goal (122/78). Lipids controlled on statin. Emphasized importance of medication adherence with complex regimen. Provided pill organizer and medication reconciliation sheet. Stroke risk factors well-controlled.',
      },
    ],
  },
  {
    id: 'AA7570',
    firstName: 'Alida',
    lastName: 'Sieb',
    gender: 'Female',
    dateOfBirth: '10/22/1995',
    phoneNumber: '+86 (124) 460-7269',
    email: 'asiebs@homestead.com',
    address: '06887 Blaine Plaza',
    emergencyContact: {
      name: 'Alida Sieb',
      phoneNumber: '+47 (654) 316-8263',
    },
    insurance: {
      provider: 'Connelly-Yost',
      number: '8059507133',
    },
    medicalInfo: {
      physician: 'Alida Sieb',
      bloodType: 'O+',
      height: 3.44,
      weight: 696.87,
    },
    allergies: ['Eggs', 'Soy'],
    conditions: ['Depression', 'Asthma', 'Arthritis', 'Obesity', 'Hypertension'],
    visits: [
      {
        date: '1/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Marcus Reynolds',
        visitNotes:
          'Comprehensive metabolic evaluation for BMI 41. Lab work reveals prediabetes (A1C 6.0%) and elevated liver enzymes. Discussed bariatric surgery options. Started on phentermine-topiramate for weight loss with close monitoring. Ordered abdominal ultrasound for NAFLD evaluation.',
      },
      {
        date: '3/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Stanton',
        visitNotes:
          'Mental health evaluation for treatment-resistant depression. Augmented SSRI with low-dose bupropion. Recommended CBT for emotional eating component. Provided behavioral activation plan. Discussed impact of obesity on mental health.',
      },
      {
        date: '5/10/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Marcus Reynolds',
        visitNotes:
          'Emergency visit for acute knee pain. X-ray shows severe osteoarthritis. Administered intra-articular steroid injection. Discussed weight loss urgency for joint preservation. Adjusted weight loss medication due to tachycardia concerns.',
      },
      {
        date: '7/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Stanton',
        visitNotes:
          'Depression follow-up. Reports 30% improvement in mood but persistent fatigue. Adjusted medication timing to morning. Thyroid function normal. Recommended sleep study for possible OSA given BMI and snoring reports.',
      },
      {
        date: '9/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Marcus Reynolds',
        visitNotes:
          'Progress review shows 12kg weight loss over 6 months. A1C normalized to 5.6%. Liver enzymes improved. Knee pain significantly reduced. Continue current regimen with nutritional counseling every 2 weeks.',
      },
      {
        date: '11/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Stanton',
        visitNotes:
          'Mental health progress review. Mood significantly improved with 40lb weight loss. Energy levels better. Maintaining therapy biweekly. Sleep study confirmed moderate OSA - CPAP initiated with good adherence.',
      },
      {
        date: '12/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Marcus Reynolds',
        visitNotes:
          'Annual physical. Total weight loss of 22% body weight. Metabolic syndrome resolved. Arthritis symptoms much improved. Transitioning to maintenance phase. Discussed importance of long-term lifestyle changes.',
      },
    ],
  },
  {
    id: 'NZ5451',
    firstName: 'Mordy',
    lastName: 'Scougal',
    gender: 'Male',
    dateOfBirth: '2/11/1964',
    phoneNumber: '+45 (233) 886-9908',
    email: 'mscougalt@ibm.com',
    address: '025 Center Hill',
    emergencyContact: {
      name: 'Mordy Scougal',
      phoneNumber: '+375 (316) 280-3621',
    },
    insurance: {
      provider: 'Schinner Inc',
      number: '9265134941',
    },
    medicalInfo: {
      physician: 'Mordy Scougal',
      bloodType: 'O+',
      height: 1.72,
      weight: 888.94,
    },
    allergies: ['Soy', 'Eggs', 'Peanuts', 'Tree Nuts', 'Shellfish'],
    conditions: ['Arthritis', 'Hypertension', 'Depression', 'Obesity'],
    visits: [
      {
        date: '2/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Eleanor Whitmore',
        visitNotes:
          'Comprehensive evaluation for multiple chronic conditions. BMI 48 with associated comorbidities. BP elevated at 150/92 despite current regimen. Depression screening positive. Ordered sleep study for suspected OSA. Referred to multidisciplinary weight management clinic.',
      },
      {
        date: '4/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Benjamin Stone',
        visitNotes:
          'Mental health evaluation. Started on combination SNRI for depression with chronic pain component. Recommended health psychology referral for coping with dietary restrictions. Provided behavioral activation plan adapted for mobility limitations.',
      },
      {
        date: '6/22/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Eleanor Whitmore',
        visitNotes:
          'Emergency evaluation for allergic reaction to restaurant meal (hidden soy). Presented with generalized urticaria and GI distress. Treated with epinephrine and IV antihistamines. Observed for 6 hours. Updated allergy action plan with additional EpiPen prescription.',
      },
      {
        date: '8/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Benjamin Stone',
        visitNotes:
          'Depression follow-up. Reports moderate improvement in mood but persistent joint pain interfering with sleep. Added low-dose trazodone for sleep initiation. Adjusted SNRI dose. Recommended aquatic therapy for arthritis given weight limitations.',
      },
      {
        date: '10/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Eleanor Whitmore',
        visitNotes:
          'Progress review. Sleep study confirmed severe OSA - CPAP initiated with good adherence. BP improved to 138/85 with medication adjustment. Total weight loss of 8kg. Continue current regimen with close monitoring.',
      },
      {
        date: '12/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Benjamin Stone',
        visitNotes:
          'Year-end mental health review. Mood stabilized with current regimen. CPAP use >90% of nights with improved daytime energy. Maintaining monthly therapy sessions. Plan to continue current treatment with gradual focus on maintenance.',
      },
    ],
  },
];
