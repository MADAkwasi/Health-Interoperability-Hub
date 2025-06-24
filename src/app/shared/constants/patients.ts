import { Patient } from '@shared/models/patient';

export const patients: Patient[] = [
  {
    id: 'AI6681',
    firstName: 'Dominga',
    lastName: 'Castiello',
    gender: 'Female',
    dateOfBirth: '5/16/1979',
    phoneNumber: '+52 (515) 555-6738',
    email: 'dcastiello0@cloudflare.com',
    address: '358 Jenna Street',
    emergencyContact: {
      name: 'Dominga Castiello',
      phoneNumber: '+380 (703) 985-5086',
    },
    insurance: {
      provider: 'Crooks, Purdy and Stroman',
      number: '4305741407',
    },
    medicalInfo: {
      physician: 'Dominga Castiello',
      bloodType: 'O-',
      height: 1.34,
      weight: 979.96,
    },
    allergies: ['Peanuts'],
    conditions: ['Arthritis', 'Diabetes', 'Stroke', 'Depression'],
    visits: [
      {
        date: '1/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Smith',
        visitNotes: 'Routine annual check-up. Patient reported increased joint pain.',
      },
      {
        date: '3/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Johnson',
        visitNotes: 'Follow-up on diabetes management. Adjusted medication dosage.',
      },
      {
        date: '5/10/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Lee',
        visitNotes: 'Patient presented with severe headache. Ruled out stroke.',
      },
      {
        date: '8/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Smith',
        visitNotes: 'Depression screening. Recommended therapy sessions.',
      },
      {
        date: '11/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Johnson',
        visitNotes: 'Post-treatment evaluation. Patient showing improvement.',
      },
    ],
  },
  {
    id: 'AV1794',
    firstName: 'Fidel',
    lastName: 'Pautot',
    gender: 'Male',
    dateOfBirth: '12/30/1992',
    phoneNumber: '+355 (220) 356-2736',
    email: 'fpautot1@1688.com',
    address: '77 Kennedy Drive',
    emergencyContact: {
      name: 'Fidel Pautot',
      phoneNumber: '+62 (775) 691-6002',
    },
    insurance: {
      provider: 'Hilpert-Orn',
      number: '8699127936',
    },
    medicalInfo: {
      physician: 'Fidel Pautot',
      bloodType: 'B-',
      height: 2.81,
      weight: 105.1,
    },
    allergies: ['Peanuts', 'Eggs'],
    conditions: ['Hypertension', 'Diabetes', 'Stroke', 'Depression'],
    visits: [
      {
        date: '2/3/2023',
        type: 'Check-up',
        doctor: 'Dr. Wilson',
        visitNotes: 'Initial consultation. Ordered blood work.',
      },
      {
        date: '4/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Wilson',
        visitNotes: 'Reviewed blood test results. Started hypertension medication.',
      },
      {
        date: '6/7/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Chen',
        visitNotes: 'Emergency visit for elevated blood pressure.',
      },
      {
        date: '9/12/2023',
        type: 'Follow-up',
        doctor: 'Dr. Wilson',
        visitNotes: 'Diabetes management. Discussed diet changes.',
      },
      {
        date: '12/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Chen',
        visitNotes: 'Annual physical. Overall health stable.',
      },
    ],
  },
  {
    id: 'UA3319',
    firstName: 'Ferrell',
    lastName: 'Cooke',
    gender: 'Male',
    dateOfBirth: '8/4/1980',
    phoneNumber: '+1 (229) 353-3403',
    email: 'fcooke2@over-blog.com',
    address: '497 Farmco Plaza',
    emergencyContact: {
      name: 'Ferrell Cooke',
      phoneNumber: '+61 (975) 356-3666',
    },
    insurance: {
      provider: 'Mayer Group',
      number: '4093454345',
    },
    medicalInfo: {
      physician: 'Ferrell Cooke',
      bloodType: 'O-',
      height: 0.62,
      weight: 352.97,
    },
    allergies: ['Shellfish', 'Soy'],
    conditions: ['Hypertension'],
    visits: [
      {
        date: '1/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Patel',
        visitNotes: 'Routine blood pressure check. Readings elevated.',
      },
      {
        date: '3/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Patel',
        visitNotes: 'Started new blood pressure medication.',
      },
      {
        date: '5/22/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Kim',
        visitNotes: 'Severe headache and dizziness. Adjusted medication.',
      },
      {
        date: '8/10/2023',
        type: 'Follow-up',
        doctor: 'Dr. Patel',
        visitNotes: 'BP under better control. Continue current regimen.',
      },
      {
        date: '11/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Kim',
        visitNotes: 'Annual physical. Recommended lifestyle changes.',
      },
    ],
  },
  {
    id: 'NZ8857',
    firstName: 'Dot',
    lastName: 'Archibould',
    gender: 'Female',
    dateOfBirth: '4/1/1989',
    phoneNumber: '+95 (818) 711-5122',
    email: 'darchibould3@wiley.com',
    address: '332 Orin Avenue',
    emergencyContact: {
      name: 'Dot Archibould',
      phoneNumber: '+86 (546) 655-2158',
    },
    insurance: {
      provider: 'Lesch Inc',
      number: '9722034944',
    },
    medicalInfo: {
      physician: 'Dot Archibould',
      bloodType: 'AB+',
      height: 6.29,
      weight: 642.98,
    },
    allergies: ['Tree Nuts'],
    conditions: ['Arthritis', 'Anxiety', 'Cancer'],
    visits: [
      {
        date: '2/10/2023',
        type: 'Check-up',
        doctor: 'Dr. Adams',
        visitNotes: 'Initial cancer screening. Ordered diagnostic tests.',
      },
      {
        date: '4/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Adams',
        visitNotes: 'Reviewed test results. Recommended specialist consultation.',
      },
      {
        date: '6/18/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Baker',
        visitNotes: 'Severe joint pain. Prescribed anti-inflammatory.',
      },
      {
        date: '9/2/2023',
        type: 'Follow-up',
        doctor: 'Dr. Adams',
        visitNotes: 'Anxiety management. Discussed therapy options.',
      },
      {
        date: '12/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Baker',
        visitNotes: 'Post-treatment evaluation. Stable condition.',
      },
    ],
  },
  {
    id: 'NZ7965',
    firstName: 'Derry',
    lastName: 'Vanes',
    gender: 'Male',
    dateOfBirth: '10/15/1995',
    phoneNumber: '+86 (233) 497-7807',
    email: 'dvanes4@dedecms.com',
    address: '25 Bay Hill',
    emergencyContact: {
      name: 'Derry Vanes',
      phoneNumber: '+86 (856) 767-9999',
    },
    insurance: {
      provider: 'Gislason and Sons',
      number: '2776430566',
    },
    medicalInfo: {
      physician: 'Derry Vanes',
      bloodType: 'AB-',
      height: 8.69,
      weight: 653.23,
    },
    allergies: ['Shellfish', 'Peanuts', 'Tree Nuts', 'Eggs'],
    conditions: ['Asthma', 'Stroke', 'Hypertension', 'Anxiety', 'Diabetes'],
    visits: [
      {
        date: '1/25/2023',
        type: 'Check-up',
        doctor: 'Dr. Carter',
        visitNotes: 'Comprehensive physical. Multiple chronic conditions noted.',
      },
      {
        date: '3/30/2023',
        type: 'Follow-up',
        doctor: 'Dr. Carter',
        visitNotes: 'Asthma management. Adjusted inhaler dosage.',
      },
      {
        date: '6/12/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Evans',
        visitNotes: 'Anxiety attack. Prescribed short-term medication.',
      },
      {
        date: '8/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Carter',
        visitNotes: 'Diabetes control. Added new medication.',
      },
      {
        date: '11/30/2023',
        type: 'Check-up',
        doctor: 'Dr. Evans',
        visitNotes: 'Annual review. Overall condition stable but complex.',
      },
    ],
  },
  {
    id: 'AM9131',
    firstName: 'Gerrie',
    lastName: 'Bover',
    gender: 'Female',
    dateOfBirth: '2/1/2002',
    phoneNumber: '+86 (602) 295-2698',
    email: 'gbover5@tiny.cc',
    address: '23476 Sachtjen Avenue',
    emergencyContact: {
      name: 'Gerrie Bover',
      phoneNumber: '+86 (198) 563-8166',
    },
    insurance: {
      provider: 'Cummings-Heidenreich',
      number: '2364622840',
    },
    medicalInfo: {
      physician: 'Gerrie Bover',
      bloodType: 'AB+',
      height: 0.21,
      weight: 637.51,
    },
    allergies: ['Tree Nuts'],
    conditions: ['Anxiety'],
    visits: [
      {
        date: '3/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Phillips',
        visitNotes: 'Initial anxiety evaluation. Recommended therapy.',
      },
      {
        date: '6/12/2023',
        type: 'Follow-up',
        doctor: 'Dr. Phillips',
        visitNotes: 'Anxiety symptoms improved with therapy.',
      },
    ],
  },
  {
    id: 'AM6507',
    firstName: 'Izabel',
    lastName: 'Riba',
    gender: 'Female',
    dateOfBirth: '4/28/2004',
    phoneNumber: '+86 (293) 811-2948',
    email: 'iriba6@goo.gl',
    address: '57941 Maple Wood Circle',
    emergencyContact: {
      name: 'Izabel Riba',
      phoneNumber: '+63 (879) 985-4426',
    },
    insurance: {
      provider: 'Schamberger, Bednar and Lowe',
      number: '5193404871',
    },
    medicalInfo: {
      physician: 'Izabel Riba',
      bloodType: 'B+',
      height: 5.72,
      weight: 291.97,
    },
    allergies: ['Tree Nuts', 'Soy'],
    conditions: ['Stroke', 'Asthma'],
    visits: [
      {
        date: '2/14/2023',
        type: 'Check-up',
        doctor: 'Dr. Nguyen',
        visitNotes: 'Post-stroke recovery evaluation.',
      },
      {
        date: '4/3/2023',
        type: 'Follow-up',
        doctor: 'Dr. Nguyen',
        visitNotes: 'Physical therapy progress discussed.',
      },
      {
        date: '7/8/2023',
        type: 'Acute Visit',
        doctor: 'Dr. James',
        visitNotes: 'Asthma exacerbation. Adjusted inhaler.',
      },
      {
        date: '9/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. James',
        visitNotes: 'Asthma under control. Continue current treatment.',
      },
    ],
  },
  {
    id: 'DL9459',
    firstName: 'Georgie',
    lastName: 'McRavey',
    gender: 'Male',
    dateOfBirth: '10/20/1966',
    phoneNumber: '+370 (782) 686-9549',
    email: 'gmcravey7@slate.com',
    address: '70 Mendota Junction',
    emergencyContact: {
      name: 'Georgie McRavey',
      phoneNumber: '+62 (101) 562-8450',
    },
    insurance: {
      provider: 'Lind, Dooley and Toy',
      number: '8371461526',
    },
    medicalInfo: {
      physician: 'Georgie McRavey',
      bloodType: 'A-',
      height: 0.58,
      weight: 146.69,
    },
    allergies: ['Shellfish', 'Eggs', 'Soy', 'Tree Nuts'],
    conditions: ['Asthma', 'Anxiety', 'Obesity'],
    visits: [
      {
        date: '1/30/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Wilson',
        visitNotes: 'Severe allergic reaction to seafood. Treated with epinephrine.',
      },
    ],
  },
  {
    id: 'AI1710',
    firstName: 'Gwenore',
    lastName: 'Broadfoot',
    gender: 'Female',
    dateOfBirth: '5/27/1974',
    phoneNumber: '+386 (949) 444-3010',
    email: 'gbroadfoot8@mozilla.com',
    address: '26 Upham Circle',
    emergencyContact: {
      name: 'Gwenore Broadfoot',
      phoneNumber: '+380 (456) 711-6866',
    },
    insurance: {
      provider: 'Pfannerstill and Sons',
      number: '3197219775',
    },
    medicalInfo: {
      physician: 'Gwenore Broadfoot',
      bloodType: 'O+',
      height: 3.98,
      weight: 66.39,
    },
    allergies: ['Shellfish'],
    conditions: ['Diabetes', 'Hypertension'],
    visits: [
      {
        date: '4/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Miller',
        visitNotes: 'Annual diabetes screening. A1C levels elevated.',
      },
      {
        date: '6/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Miller',
        visitNotes: 'Diabetes management. Started new medication.',
      },
      {
        date: '8/2/2023',
        type: 'Follow-up',
        doctor: 'Dr. Miller',
        visitNotes: 'Blood pressure concerns. Added antihypertensive.',
      },
      {
        date: '10/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Miller',
        visitNotes: 'Improved A1C levels. Continue current regimen.',
      },
      {
        date: '12/1/2023',
        type: 'Follow-up',
        doctor: 'Dr. Miller',
        visitNotes: 'Winter check-in. No new concerns.',
      },
    ],
  },
  {
    id: 'UA8020',
    firstName: 'Rodolph',
    lastName: 'Worssam',
    gender: 'Male',
    dateOfBirth: '8/29/1985',
    phoneNumber: '+52 (254) 549-4057',
    email: 'rworssam9@about.me',
    address: '5209 Homewood Street',
    emergencyContact: {
      name: 'Rodolph Worssam',
      phoneNumber: '+58 (779) 269-9676',
    },
    insurance: {
      provider: 'Wolff, Ernser and Tillman',
      number: '6562865026',
    },
    medicalInfo: {
      physician: 'Rodolph Worssam',
      bloodType: 'A-',
      height: 9.61,
      weight: 535.97,
    },
    allergies: ['Shellfish'],
    conditions: ['Arthritis', 'Obesity', 'Diabetes'],
    visits: [
      {
        date: '3/12/2023',
        type: 'Check-up',
        doctor: 'Dr. Taylor',
        visitNotes: 'Comprehensive metabolic panel ordered.',
      },
      {
        date: '5/24/2023',
        type: 'Follow-up',
        doctor: 'Dr. Taylor',
        visitNotes: 'Joint pain management. Started physical therapy.',
      },
      {
        date: '9/5/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Roberts',
        visitNotes: 'Knee swelling. Prescribed anti-inflammatory.',
      },
    ],
  },
  {
    id: 'DL6459',
    firstName: 'Olive',
    lastName: 'Rambaut',
    gender: 'Female',
    dateOfBirth: '3/13/1995',
    phoneNumber: '+86 (147) 201-8682',
    email: 'orambauta@de.vu',
    address: '458 Manley Pass',
    emergencyContact: {
      name: 'Olive Rambaut',
      phoneNumber: '+62 (448) 955-5250',
    },
    insurance: {
      provider: 'Hayes, Ortiz and Yost',
      number: '9758463535',
    },
    medicalInfo: {
      physician: 'Olive Rambaut',
      bloodType: 'O+',
      height: 2.44,
      weight: 832.94,
    },
    allergies: ['Tree Nuts', 'Shellfish', 'Eggs', 'Soy', 'Peanuts'],
    conditions: ['Anxiety', 'Depression', 'Arthritis'],
    visits: [
      {
        date: '1/8/2023',
        type: 'Check-up',
        doctor: 'Dr. Elizabeth Montgomery',
        visitNotes:
          'Comprehensive psychiatric evaluation conducted. Patient reports increased anxiety symptoms over the holidays. Discussed adjusting SSRI dosage and adding cognitive behavioral therapy sessions twice monthly. Blood work ordered to check medication levels.',
      },
      {
        date: '3/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Robert Chen',
        visitNotes:
          'Follow-up on arthritis management. Patient reports moderate joint pain in hands and knees. Recommended switching from ibuprofen to celecoxib due to GI concerns. Ordered hand X-rays to evaluate possible degenerative changes. Physical therapy referral provided.',
      },
      {
        date: '5/15/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Elizabeth Montgomery',
        visitNotes:
          'Emergency visit for severe allergic reaction after accidental nut exposure. Administered epinephrine and observed for 4 hours. Advised to carry two EpiPens at all times. Reviewed allergen avoidance strategies and emergency action plan.',
      },
      {
        date: '7/10/2023',
        type: 'Follow-up',
        doctor: 'Dr. Sarah Johnson',
        visitNotes:
          'Nutrition consultation regarding multiple food allergies. Developed safe meal plan ensuring adequate protein and micronutrient intake despite restrictions. Referred to registered dietitian for ongoing support. Vitamin D levels low - started supplementation.',
      },
      {
        date: '9/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Robert Chen',
        visitNotes:
          'Annual physical exam. Noted 5kg weight gain since last visit. Discussed impact on joint health. Reviewed arthritis management plan. Blood pressure slightly elevated at 138/88 - recommended sodium reduction and increased activity. Follow-up in 3 months.',
      },
      {
        date: '11/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Elizabeth Montgomery',
        visitNotes:
          'Mental health progress review. Patient reports moderate improvement in depressive symptoms with adjusted medication regimen. Anxiety remains problematic in work situations. Added low-dose buspirone PRN for situational anxiety. Recommended continuing therapy.',
      },
    ],
  },
  {
    id: 'BA3178',
    firstName: 'Rafe',
    lastName: 'Perett',
    gender: 'Male',
    dateOfBirth: '7/15/1997',
    phoneNumber: '+373 (785) 508-3710',
    email: 'rperettb@booking.com',
    address: '9 Stephen Road',
    emergencyContact: {
      name: 'Rafe Perett',
      phoneNumber: '+506 (713) 606-5147',
    },
    insurance: {
      provider: 'Johns, Blick and Lakin',
      number: '3630388876',
    },
    medicalInfo: {
      physician: 'Rafe Perett',
      bloodType: 'B-',
      height: 1.29,
      weight: 419.34,
    },
    allergies: ['Peanuts', 'Soy', 'Shellfish', 'Eggs'],
    conditions: ['Stroke', 'Asthma'],
    visits: [
      {
        date: '2/14/2023',
        type: 'Check-up',
        doctor: 'Dr. Michael Rodriguez',
        visitNotes:
          'Post-stroke rehabilitation evaluation. Noted mild residual weakness in right hand. Modified physical therapy regimen to focus on fine motor skills. Discussed secondary stroke prevention including strict blood pressure control and statin therapy. Ordered carotid ultrasound.',
      },
      {
        date: '4/3/2023',
        type: 'Follow-up',
        doctor: 'Dr. Priya Kapoor',
        visitNotes:
          'Asthma control assessment. Reports 2-3 nighttime awakenings monthly. Peak flow readings variable. Switched from SABA to LABA/ICS combination inhaler. Provided asthma action plan and spacer device. Scheduled follow-up in 6 weeks to assess control.',
      },
    ],
  },
  {
    id: 'TG6876',
    firstName: 'Peterus',
    lastName: 'Draysay',
    gender: 'Male',
    dateOfBirth: '8/17/1982',
    phoneNumber: '+62 (486) 841-8398',
    email: 'pdraysayc@yandex.ru',
    address: '94 Surrey Pass',
    emergencyContact: {
      name: 'Peterus Draysay',
      phoneNumber: '+86 (965) 183-1906',
    },
    insurance: {
      provider: 'Trantow-Wiegand',
      number: '7205493137',
    },
    medicalInfo: {
      physician: 'Peterus Draysay',
      bloodType: 'O-',
      height: 9.21,
      weight: 384.95,
    },
    allergies: ['Eggs', 'Tree Nuts', 'Peanuts', 'Shellfish'],
    conditions: ['Depression', 'Anxiety', 'Obesity', 'Cancer'],
    visits: [
      {
        date: '1/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Jonathan Whitmore',
        visitNotes:
          'Oncology follow-up visit. Currently in remission from colorectal cancer. Reviewed surveillance colonoscopy schedule. Discussed lingering fatigue post-treatment. Recommended gradual increase in physical activity. Ordered CBC and tumor markers.',
      },
      {
        date: '3/12/2023',
        type: 'Follow-up',
        doctor: 'Dr. Angela Dawson',
        visitNotes: `Mental health consultation. Reports worsening depressive symptoms since cancer treatment ended. "Survivor's guilt" noted. Adjusted antidepressant regimen and referred to cancer survivor support group. Discussed importance of maintaining social connections during recovery.`,
      },
      {
        date: '5/18/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Michael Rodriguez',
        visitNotes:
          'Emergency visit for acute allergic reaction to seafood at restaurant. Presented with urticaria and mild wheezing. Treated with antihistamines and observed for 4 hours. Reinforced strict allergen avoidance. Updated allergy action plan and prescribed additional EpiPen.',
      },
      {
        date: '8/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Jonathan Whitmore',
        visitNotes:
          'Routine oncology follow-up. CT scan shows no evidence of recurrence. Discussed long-term side effects of treatment including peripheral neuropathy. Recommended B12 supplementation. Addressed weight management concerns - referred to bariatric specialist.',
      },
      {
        date: '10/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Angela Dawson',
        visitNotes:
          'Mental health progress review. Reports moderate improvement in mood with medication adjustment. Anxiety remains problematic in medical settings. Added PRN anxiolytic for scan-related anxiety. Discussed cognitive strategies for health anxiety. Recommended continued therapy.',
      },
      {
        date: '12/1/2023',
        type: 'Follow-up',
        doctor: 'Dr. Lisa Park',
        visitNotes:
          'Nutrition consultation for weight management with multiple food allergies. Developed customized meal plan that accommodates restrictions while promoting weight loss. Emphasized plant-based protein sources and safe whole food options. Scheduled monthly follow-ups.',
      },
    ],
  },
  {
    id: 'AM2018',
    firstName: 'Luciano',
    lastName: 'Ech',
    gender: 'Male',
    dateOfBirth: '9/27/1988',
    phoneNumber: '+86 (123) 916-9973',
    email: 'lechd@bloomberg.com',
    address: '97 Lerdahl Way',
    emergencyContact: {
      name: 'Luciano Ech',
      phoneNumber: '+62 (678) 466-2687',
    },
    insurance: {
      provider: 'Stark Inc',
      number: '2697998446',
    },
    medicalInfo: {
      physician: 'Luciano Ech',
      bloodType: 'B-',
      height: 3.79,
      weight: 476.52,
    },
    allergies: ['Soy', 'Eggs'],
    conditions: ['Diabetes', 'Asthma'],
    visits: [
      {
        date: '4/7/2023',
        type: 'Check-up',
        doctor: 'Dr. Samuel Goldstein',
        visitNotes:
          'Diabetes management visit. A1C elevated at 8.2%. Reviewed glucose logs showing frequent postprandial spikes. Started on GLP-1 agonist in addition to current metformin. Provided continuous glucose monitor and trained on use. Emphasized importance of dietary modifications.',
      },
      {
        date: '6/2/2023',
        type: 'Follow-up',
        doctor: 'Dr. Rebecca Simmons',
        visitNotes:
          'Asthma control evaluation. Reports increased rescue inhaler use (3-4 times weekly). Nighttime symptoms affecting sleep. Step-up therapy initiated to medium-dose ICS/LABA combination. Provided spacer and inhaler technique review. Scheduled follow-up in 4 weeks.',
      },
      {
        date: '8/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Samuel Goldstein',
        visitNotes:
          'Diabetes follow-up. A1C improved to 7.4% with new regimen. CGM data shows persistent post-breakfast hyperglycemia. Adjusted medication timing and discussed protein-focused breakfast options. Noted 3kg weight loss - encouraged continued progress.',
      },
      {
        date: '10/30/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Rebecca Simmons',
        visitNotes:
          'Acute asthma exacerbation triggered by respiratory infection. Presented with moderate distress, wheezing, and decreased peak flow. Treated with nebulizers and oral steroids. Chest X-ray ruled out pneumonia. Adjusted controller medication temporarily.',
      },
    ],
  },
  {
    id: 'QR1958',
    firstName: 'Van',
    lastName: 'Course',
    gender: 'Female',
    dateOfBirth: '6/23/1973',
    phoneNumber: '+62 (872) 509-5603',
    email: 'vcoursee@booking.com',
    address: '3 Redwing Way',
    emergencyContact: {
      name: 'Van Course',
      phoneNumber: '+63 (469) 112-4619',
    },
    insurance: {
      provider: 'Collier-Okuneva',
      number: '9090201904',
    },
    medicalInfo: {
      physician: 'Van Course',
      bloodType: 'AB-',
      height: 5.55,
      weight: 871.97,
    },
    allergies: ['Tree Nuts', 'Shellfish'],
    conditions: ['Hypertension', 'Asthma', 'Anxiety', 'Stroke'],
    visits: [
      {
        date: '3/10/2023',
        type: 'Check-up',
        doctor: 'Dr. Patricia Blackwell',
        visitNotes:
          'Post-stroke rehabilitation assessment. Noted mild residual aphasia but significant improvement in motor function. Adjusted physical therapy regimen to focus on speech and fine motor skills. Reviewed secondary prevention including strict BP control and anticoagulation.',
      },
      {
        date: '5/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. James Wilson',
        visitNotes:
          'Hypertension management. Blood pressure readings remain elevated despite current regimen (avg 145/92). Added calcium channel blocker to existing ACE inhibitor. Discussed DASH diet in detail and provided resources. Scheduled 2-week BP check.',
      },
      {
        date: '7/18/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Emily Sanders',
        visitNotes:
          'Acute anxiety episode with hyperventilation triggering asthma symptoms. Treated with breathing exercises and PRN bronchodilator. Discussed anxiety-asthma connection. Referred to psychologist for CBT. Adjusted anxiolytic regimen with safety plan.',
      },
      {
        date: '9/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. James Wilson',
        visitNotes:
          'Blood pressure improved with new medication (avg 128/84). Tolerating well with no edema. Reduced diuretic dose. Reinforced lifestyle modifications - patient reports 5lb weight loss and reduced sodium intake. Continue current regimen with 3-month follow-up.',
      },
      {
        date: '11/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Patricia Blackwell',
        visitNotes:
          'Neurology follow-up. MRI shows no new ischemic changes. Speech continues to improve. Discussed driving evaluation and return-to-work planning. Adjusted anticoagulation based on recent labs. Emphasized importance of medication adherence.',
      },
      {
        date: '12/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Emily Sanders',
        visitNotes:
          'Mental health progress review. Reports benefit from CBT with reduced panic episodes. Asthma control improved with better anxiety management. Maintain current treatment plan with monthly therapy sessions. Provided winter holiday coping strategies.',
      },
    ],
  },
  {
    id: 'AI2111',
    firstName: 'Heloise',
    lastName: 'Churchin',
    gender: 'Female',
    dateOfBirth: '4/30/1964',
    phoneNumber: '+31 (825) 150-6718',
    email: 'hchurchinf@soup.io',
    address: '1857 Corscot Trail',
    emergencyContact: {
      name: 'Heloise Churchin',
      phoneNumber: '+1 (195) 620-4501',
    },
    insurance: {
      provider: 'Kuvalis, Glover and Heller',
      number: '4392006247',
    },
    medicalInfo: {
      physician: 'Heloise Churchin',
      bloodType: 'AB-',
      height: 6.71,
      weight: 899.31,
    },
    allergies: ['Tree Nuts', 'Eggs'],
    conditions: ['Obesity', 'Stroke', 'Anxiety', 'Arthritis'],
    visits: [
      {
        date: '1/12/2023',
        type: 'Check-up',
        doctor: 'Dr. Margaret Chen',
        visitNotes:
          'Post-stroke rehabilitation evaluation. Noted improved left-side mobility but persistent weakness in hand grip (3/5 strength). Adjusted physical therapy regimen to include daily home exercises. Discussed bariatric surgery options given BMI of 42 and impact on stroke risk factors. Ordered metabolic panel.',
      },
      {
        date: '3/8/2023',
        type: 'Follow-up',
        doctor: 'Dr. David Rosen',
        visitNotes:
          'Anxiety management visit. Reports increased health anxiety since stroke. Started low-dose sertraline and referred to health psychology specialist. Discussed relaxation techniques and provided sleep hygiene guidelines due to reported insomnia. Recommended joining stroke support group.',
      },
      {
        date: '6/15/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Margaret Chen',
        visitNotes:
          'Acute knee pain evaluation. X-ray shows severe osteoarthritis in right knee. Administered intra-articular corticosteroid injection with immediate relief. Discussed long-term options including weight loss for surgical candidacy. Prescribed topical NSAID and activity modification.',
      },
      {
        date: '9/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Anita Patel',
        visitNotes:
          'Nutrition consultation focused on allergen-safe weight loss. Developed 1600-calorie meal plan avoiding nuts and eggs while ensuring adequate protein. Recommended Mediterranean diet principles. Discussed safe restaurant dining strategies. Scheduled monthly follow-ups.',
      },
    ],
  },
  {
    id: 'SK4098',
    firstName: 'Ferris',
    lastName: 'Ramble',
    gender: 'Male',
    dateOfBirth: '2/1/1977',
    phoneNumber: '+62 (949) 726-4308',
    email: 'frambleg@mapquest.com',
    address: '02999 Graedel Road',
    emergencyContact: {
      name: 'Ferris Ramble',
      phoneNumber: '+33 (776) 469-2404',
    },
    insurance: {
      provider: 'Goyette Group',
      number: '5139676230',
    },
    medicalInfo: {
      physician: 'Ferris Ramble',
      bloodType: 'A-',
      height: 6.66,
      weight: 184.31,
    },
    allergies: ['Eggs', 'Peanuts'],
    conditions: ['Stroke', 'Obesity'],
    visits: [
      {
        date: '2/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Raymond West',
        visitNotes:
          'Neurology follow-up post ischemic stroke. MRI shows stable small vessel disease. Adjusted anticoagulation regimen based on recent INR of 2.8 (reduced warfarin dose). Discussed sleep apnea evaluation given BMI of 32 and snoring reports. Referred to sleep clinic.',
      },
      {
        date: '4/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Martin',
        visitNotes:
          'Weight management consultation. Developed personalized exercise plan considering stroke limitations (right-side weakness). Started on GLP-1 agonist for weight loss assistance. Educated on reading food labels for hidden egg and peanut ingredients. Set 5% weight loss goal in 3 months.',
      },
      {
        date: '7/3/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Raymond West',
        visitNotes:
          'Emergency evaluation for transient speech difficulty lasting 20 minutes. CT perfusion shows no acute changes. Suspected TIA - admitted for 24-hour monitoring. Increased antiplatelet therapy. Carotid ultrasound ordered as outpatient.',
      },
    ],
  },
  {
    id: 'SK3399',
    firstName: 'Erhard',
    lastName: 'Taudevin',
    gender: 'Male',
    dateOfBirth: '2/22/1988',
    phoneNumber: '+86 (430) 826-1775',
    email: 'etaudevinh@home.pl',
    address: '03830 North Parkway',
    emergencyContact: {
      name: 'Erhard Taudevin',
      phoneNumber: '+255 (765) 205-9433',
    },
    insurance: {
      provider: 'Hodkiewicz LLC',
      number: '8811645352',
    },
    medicalInfo: {
      physician: 'Erhard Taudevin',
      bloodType: 'O+',
      height: 9.39,
      weight: 820.6,
    },
    allergies: ['Peanuts'],
    conditions: ['Obesity', 'Anxiety'],
    visits: [
      {
        date: '3/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Nathanial Briggs',
        visitNotes:
          'Comprehensive metabolic evaluation for BMI 48. Lab work reveals prediabetes (A1C 6.2%) and mixed dyslipidemia. Discussed bariatric surgery referral process. Started on metformin for insulin resistance. Ordered sleep study for suspected apnea given neck circumference of 18 inches.',
      },
      {
        date: '5/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Sophia Chang',
        visitNotes:
          'Mental health evaluation for anxiety related to weight stigma. Started CBT with focus on body neutrality. Prescribed low-dose SSRI for generalized anxiety. Recommended health-at-every-size approach while still addressing metabolic risks. Provided list of size-inclusive fitness options.',
      },
      {
        date: '8/12/2023',
        type: 'Follow-up',
        doctor: 'Dr. Nathanial Briggs',
        visitNotes:
          'Progress review shows 12lb weight loss over 3 months. A1C improved to 5.9%. Tolerating metformin well. Sleep study confirmed severe OSA - CPAP initiated with good adherence. Discussed adding SGLT2 inhibitor for additional metabolic benefits.',
      },
      {
        date: '10/5/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Sophia Chang',
        visitNotes:
          'Emergency mental health visit for panic attack after allergic reaction scare at restaurant. Reviewed peanut allergy action plan and prescribed additional EpiPen. Adjusted anxiety medication to include PRN hydroxyzine for allergic reaction-related anxiety. Recommended food allergy therapist.',
      },
      {
        date: '12/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Nathanial Briggs',
        visitNotes:
          'Annual physical. Total weight loss of 28lbs. Metabolic parameters all improved. CPAP use >90% of nights. Cleared for bariatric surgery evaluation. Discussed importance of lifelong vitamin supplementation post-surgery. Referred to multidisciplinary bariatric team.',
      },
    ],
  },
  {
    id: 'DL5702',
    firstName: 'Reagen',
    lastName: 'Lavalle',
    gender: 'Male',
    dateOfBirth: '9/28/1963',
    phoneNumber: '+33 (378) 918-1142',
    email: 'rlavallei@mayoclinic.com',
    address: '15 Waxwing Circle',
    emergencyContact: {
      name: 'Reagen Lavalle',
      phoneNumber: '+62 (132) 968-6035',
    },
    insurance: {
      provider: 'Quigley-Hammes',
      number: '6836119865',
    },
    medicalInfo: {
      physician: 'Reagen Lavalle',
      bloodType: 'O+',
      height: 8.02,
      weight: 28.51,
    },
    allergies: ['Peanuts', 'Eggs', 'Shellfish', 'Soy', 'Tree Nuts'],
    conditions: ['Hypertension', 'Cancer', 'Depression', 'Stroke'],
    visits: [
      {
        date: '1/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Evelyn Wong',
        visitNotes:
          'Oncology follow-up for prostate cancer (Gleason 3+4). PSA stable at 1.2 post-radiation. Discussed ongoing androgen deprivation therapy side effects including hot flashes and fatigue. Started low-dose venlafaxine for both hot flashes and comorbid depression.',
      },
      {
        date: '4/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Richard Stone',
        visitNotes:
          'Stroke prevention consultation. Reviewed multiple risk factors including HTN and cancer history. Optimized antihypertensive regimen to target BP <130/80. Added low-dose aspirin despite bleeding risk discussion. Recommended Mediterranean diet adapted for multiple allergies.',
      },
      {
        date: '7/18/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Evelyn Wong',
        visitNotes:
          'Emergency visit for allergic reaction to new protein supplement containing soy. Presented with angioedema without respiratory compromise. Treated with IM epinephrine and IV steroids. Admitted for 24-hour observation. Reviewed all supplement ingredients thoroughly.',
      },
      {
        date: '10/2/2023',
        type: 'Follow-up',
        doctor: 'Dr. Richard Stone',
        visitNotes:
          'Neurology follow-up. MRI shows no new ischemic changes. Modified anticoagulation plan due to fall risk from cancer-related fatigue. Added physical therapy referral for balance training. Discussed depression screening tools for ongoing monitoring.',
      },
    ],
  },
  {
    id: 'NH9438',
    firstName: 'Kipp',
    lastName: 'Matzen',
    gender: 'Male',
    dateOfBirth: '9/12/1975',
    phoneNumber: '+62 (389) 292-6236',
    email: 'kmatzenj@craigslist.org',
    address: '50789 Holy Cross Junction',
    emergencyContact: {
      name: 'Kipp Matzen',
      phoneNumber: '+63 (875) 314-1131',
    },
    insurance: {
      provider: 'Koepp-Ruecker',
      number: '0014026279',
    },
    medicalInfo: {
      physician: 'Kipp Matzen',
      bloodType: 'AB-',
      height: 9.9,
      weight: 150.75,
    },
    allergies: ['Tree Nuts'],
    conditions: ['Anxiety'],
    visits: [
      {
        date: '5/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Leonard Grossman',
        visitNotes:
          'Initial psychiatric evaluation for generalized anxiety disorder with panic features. Started escitalopram with gradual titration plan. Provided crisis resources and safety plan. Discussed cognitive distortions related to health anxiety. Recommended weekly therapy sessions.',
      },
      {
        date: '6/30/2023',
        type: 'Follow-up',
        doctor: 'Dr. Leonard Grossman',
        visitNotes:
          'Medication follow-up. Reports 30% improvement in baseline anxiety but persistent panic attacks. Increased SSRI dose and added PRN propranolol for situational anxiety. Discussed grounding techniques. Ordered thyroid panel to rule out organic causes.',
      },
      {
        date: '9/10/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Melissa Carter',
        visitNotes:
          'Emergency visit for allergic reaction to pesto containing walnuts. Presented with urticaria and oral pruritus. Treated with antihistamines and observed for 4 hours. Updated allergy action plan. Emphasized need to question all sauces and dressings when dining out.',
      },
      {
        date: '11/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Leonard Grossman',
        visitNotes:
          'Mental health progress review. Reports significant improvement with adjusted medication regimen. Last panic attack was 6 weeks ago. Thyroid function normal. Continuing therapy biweekly. Discussed maintenance treatment duration.',
      },
    ],
  },
  {
    id: 'QR8684',
    firstName: 'Daffi',
    lastName: 'Wagon',
    gender: 'Female',
    dateOfBirth: '12/28/1983',
    phoneNumber: '+54 (400) 898-6494',
    email: 'dwagonk@canalblog.com',
    address: '37 Hintze Circle',
    emergencyContact: {
      name: 'Daffi Wagon',
      phoneNumber: '+86 (538) 990-3685',
    },
    insurance: {
      provider: 'Friesen-Ernser',
      number: '9846956045',
    },
    medicalInfo: {
      physician: 'Daffi Wagon',
      bloodType: 'O+',
      height: 3.4,
      weight: 685.59,
    },
    allergies: ['Tree Nuts', 'Soy', 'Peanuts', 'Shellfish', 'Eggs'],
    conditions: ['Diabetes', 'Cancer', 'Asthma'],
    visits: [
      {
        date: '2/10/2023',
        type: 'Check-up',
        doctor: 'Dr. Vincent Costello',
        visitNotes:
          'Oncology follow-up for breast cancer (ER+, HER2-). Currently on aromatase inhibitor with good tolerance. Discussed managing arthralgia side effects. Bone density shows mild osteopenia - started calcium/vitamin D. Referred to diabetes educator for steroid-induced hyperglycemia management.',
      },
      {
        date: '4/25/2023',
        type: 'Follow-up',
        doctor: 'Dr. Hannah Friedman',
        visitNotes:
          'Diabetes management. A1C elevated at 8.9% due to steroid use. Started on basal insulin with carbohydrate counting education. Continuous glucose monitor initiated. Developed sick day plan accounting for cancer treatment and multiple allergies.',
      },
      {
        date: '7/8/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Vincent Costello',
        visitNotes:
          'Emergency evaluation for asthma exacerbation during chemotherapy infusion. Treated with nebulizers and oxygen. Adjusted chemo premedication to include additional bronchodilators. Held treatment for 1 week. Ordered PFTs before next cycle.',
      },
      {
        date: '9/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Hannah Friedman',
        visitNotes:
          'Diabetes progress review. A1C improved to 7.2% with insulin regimen. No severe hypoglycemia events. Adjusted basal rates based on CGM trends. Provided allergen-safe snack ideas for nighttime lows. Discussed insulin storage during travel.',
      },
      {
        date: '11/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Vincent Costello',
        visitNotes:
          'Cancer surveillance visit. PET-CT shows no evidence of recurrence. Discussed transitioning to maintenance therapy. Bone health plan updated with zoledronic acid infusions. Coordinated care with endocrinology for long-term diabetes management.',
      },
    ],
  },
  {
    id: 'SA6768',
    firstName: 'Ardys',
    lastName: 'Spendley',
    gender: 'Female',
    dateOfBirth: '4/22/1997',
    phoneNumber: '+86 (483) 538-2165',
    email: 'aspendleyl@infoseek.co.jp',
    address: '3 Forest Dale Street',
    emergencyContact: {
      name: 'Ardys Spendley',
      phoneNumber: '+62 (376) 870-9896',
    },
    insurance: {
      provider: 'Cartwright-Zulauf',
      number: '9643582124',
    },
    medicalInfo: {
      physician: 'Ardys Spendley',
      bloodType: 'AB-',
      height: 4.57,
      weight: 786.65,
    },
    allergies: ['Shellfish', 'Eggs', 'Tree Nuts'],
    conditions: ['Stroke', 'Cancer', 'Diabetes', 'Anxiety', 'Obesity'],
    visits: [
      {
        date: '3/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Theodore Michaels',
        visitNotes:
          'Post-stroke rehabilitation assessment at 6 months. Persistent mild aphasia but improved mobility. Modified physical therapy goals to focus on speech and fine motor skills. Discussed impact of obesity on recovery. Referred to bariatric medicine specialist.',
      },
      {
        date: '5/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Natalie Chen',
        visitNotes:
          'Oncology consultation for thyroid cancer diagnosis. Discussed total thyroidectomy plan. Pre-op evaluation reveals uncontrolled diabetes (A1C 9.1%). Endocrinologist consulted for perioperative glucose management. Reviewed allergy precautions for surgical prep.',
      },
      {
        date: '7/1/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Theodore Michaels',
        visitNotes:
          'Emergency evaluation for transient right arm weakness. MRI shows no acute changes but progression of small vessel disease. Adjusted antiplatelet therapy. Admitted for 24-hour cardiac monitoring given multiple stroke risk factors.',
      },
      {
        date: '9/12/2023',
        type: 'Follow-up',
        doctor: 'Dr. Natalie Chen',
        visitNotes:
          'Post-thyroidectomy follow-up. Healing well. Started on levothyroxine with TSH goal <0.5 for cancer suppression. Calcium levels stable. Adjusted diabetes regimen given new hypothyroidism. Provided radioactive iodine treatment schedule.',
      },
      {
        date: '11/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Priya Kapoor',
        visitNotes:
          'Mental health evaluation for treatment-related anxiety. Started CBT with focus on health anxiety. Recommended support groups for young stroke survivors. Adjusted SSRI dose to account for drug interactions with new thyroid medication.',
      },
      {
        date: '12/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Theodore Michaels',
        visitNotes:
          'Annual stroke prevention review. Added ezetimibe for residual dyslipidemia despite statin. BP at goal. Emphasized importance of medication adherence with complex regimen. Provided pill organizer and medication reconciliation sheet.',
      },
    ],
  },
  {
    id: 'IB1036',
    firstName: 'Perri',
    lastName: 'Sellick',
    gender: 'Female',
    dateOfBirth: '10/13/1979',
    phoneNumber: '+1 (711) 319-2402',
    email: 'psellickm@desdev.cn',
    address: '79404 Sheridan Way',
    emergencyContact: {
      name: 'Perri Sellick',
      phoneNumber: '+33 (771) 624-7825',
    },
    insurance: {
      provider: 'Ziemann-Robel',
      number: '6072397999',
    },
    medicalInfo: {
      physician: 'Perri Sellick',
      bloodType: 'AB+',
      height: 9.87,
      weight: 799.93,
    },
    allergies: ['Eggs', 'Peanuts', 'Tree Nuts'],
    conditions: ['Diabetes'],
    visits: [
      {
        date: '4/10/2023',
        type: 'Check-up',
        doctor: 'Dr. Christopher Ellis',
        visitNotes:
          'Diabetes management visit. A1C elevated at 8.5% despite current regimen. Reviewed glucose logs showing inconsistent fasting values. Started on SGLT2 inhibitor for additional glycemic control and potential renal protection. Ordered urine microalbumin.',
      },
      {
        date: '6/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Christopher Ellis',
        visitNotes:
          'Follow-up shows A1C improved to 7.8%. Reports 1 episode of genital yeast infection likely from SGLT2 inhibitor - treated and tolerating continued use. Microalbumin elevated at 45mg/g - referred to nephrology. Added dietary protein restriction.',
      },
      {
        date: '9/5/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Lauren Fitzgerald',
        visitNotes:
          'Emergency visit for allergic reaction to protein bar containing undisclosed nuts. Presented with throat tightness and urticaria. Treated with epinephrine and observed for 6 hours. Updated allergy action plan. Provided list of safe meal replacement options.',
      },
      {
        date: '11/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Christopher Ellis',
        visitNotes:
          'Annual diabetes review. Retinopathy screening shows mild non-proliferative changes. Foot exam normal. Continue current regimen with quarterly A1C checks. Emphasized importance of consistent carbohydrate intake to avoid hypoglycemia with new protein restrictions.',
      },
    ],
  },
  {
    id: 'WN4898',
    firstName: 'Caresa',
    lastName: 'Delooze',
    gender: 'Female',
    dateOfBirth: '8/4/1974',
    phoneNumber: '+420 (335) 517-8951',
    email: 'cdeloozen@163.com',
    address: '95663 Thompson Pass',
    emergencyContact: {
      name: 'Caresa Delooze',
      phoneNumber: '+51 (152) 214-1019',
    },
    insurance: {
      provider: 'Connelly, Johnston and Moore',
      number: '1021151904',
    },
    medicalInfo: {
      physician: 'Caresa Delooze',
      bloodType: 'B-',
      height: 7.03,
      weight: 454.57,
    },
    allergies: ['Soy'],
    conditions: ['Asthma'],
    visits: [
      {
        date: '1/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Rachel Nguyen',
        visitNotes:
          'Asthma control assessment. Reports using rescue inhaler 2-3 times weekly, mostly with exercise. Step-up therapy initiated to low-dose ICS/LABA combination. Provided detailed inhaler technique education with spacer use. Developed personalized asthma action plan.',
      },
      {
        date: '3/8/2023',
        type: 'Follow-up',
        doctor: 'Dr. Rachel Nguyen',
        visitNotes:
          'Asthma follow-up. Improved control with only 1 rescue use in past month. Peak flow variability <15%. Discussed importance of controller adherence even when asymptomatic. Reviewed environmental triggers and allergen avoidance strategies specific to soy allergy.',
      },
      {
        date: '6/20/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Marcus Reed',
        visitNotes:
          'Emergency evaluation for asthma exacerbation triggered by respiratory infection. Presented with moderate distress and wheezing. Treated with nebulized bronchodilators and oral steroids. Chest X-ray ruled out pneumonia. Adjusted controller medication temporarily.',
      },
      {
        date: '9/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Rachel Nguyen',
        visitNotes:
          'Routine asthma control visit. Back to baseline after summer exacerbation. Discussed fall allergen preparation and flu vaccine importance. Provided travel plan for upcoming international trip including medication letter and emergency contacts.',
      },
      {
        date: '12/12/2023',
        type: 'Check-up',
        doctor: 'Dr. Rachel Nguyen',
        visitNotes:
          'Annual review shows excellent control on current regimen. Considered step-down therapy but patient prefers to maintain due to winter virus season. Ordered FeNO test to assess airway inflammation. Continue current treatment with PRN adjustments.',
      },
    ],
  },
  {
    id: 'AF4630',
    firstName: 'Tabby',
    lastName: 'Senter',
    gender: 'Male',
    dateOfBirth: '9/21/1966',
    phoneNumber: '+7 (938) 144-2448',
    email: 'tsentero@indiegogo.com',
    address: '992 Karstens Avenue',
    emergencyContact: {
      name: 'Tabby Senter',
      phoneNumber: '+86 (429) 504-8449',
    },
    insurance: {
      provider: 'Aufderhar and Sons',
      number: '8836118372',
    },
    medicalInfo: {
      physician: 'Tabby Senter',
      bloodType: 'B+',
      height: 4.35,
      weight: 613.76,
    },
    allergies: ['Eggs', 'Peanuts', 'Shellfish', 'Soy', 'Tree Nuts'],
    conditions: ['Stroke', 'Depression', 'Anxiety'],
    visits: [
      {
        date: '2/8/2023',
        type: 'Check-up',
        doctor: 'Dr. Gregory Simmons',
        visitNotes:
          'Post-stroke rehabilitation evaluation at 1 year. Residual mild right hand weakness but functional for ADLs. Modified exercise program to include more fine motor tasks. Discussed driving evaluation clearance. Depression screening shows persistent symptoms - adjusted SSRI dosage.',
      },
      {
        date: '4/20/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Martinez',
        visitNotes:
          'Mental health follow-up. Reports moderate improvement in mood but increased health anxiety since stroke. Added CBT techniques focused on catastrophic thinking. Recommended stroke support group participation. Discussed medication adherence strategies.',
      },
      {
        date: '7/5/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Gregory Simmons',
        visitNotes:
          'Emergency evaluation for suspected TIA with 10 minutes of slurred speech. MRI shows no acute changes but progression of white matter disease. Admitted for 24-hour monitoring. Optimized secondary prevention regimen including statin and antiplatelet therapy.',
      },
      {
        date: '9/18/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Martinez',
        visitNotes:
          'Anxiety management visit. Reports increased panic attacks since TIA scare. Adjusted medication to include PRN anxiolytic for acute episodes. Introduced mindfulness techniques. Recommended neuropsychological testing for cognitive concerns post-stroke.',
      },
      {
        date: '11/2/2023',
        type: 'Check-up',
        doctor: 'Dr. Gregory Simmons',
        visitNotes:
          'Neurology follow-up. Stable exam. Discussed importance of strict BP control for small vessel disease. Modified antihypertensive regimen to better cover nocturnal pressures. Provided 24-hour BP monitor to assess control.',
      },
      {
        date: '12/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Olivia Martinez',
        visitNotes:
          'Year-end mental health review. Mood stabilized with current regimen. Cognitive testing shows mild executive dysfunction consistent with stroke location. Developed compensatory strategies. Plan to continue current treatment with quarterly follow-ups.',
      },
    ],
  },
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
