const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const DEFAULT_PILO_LIST = [
  {
    letter: 'a',
    outcome:
      'Apply knowledge of mathematics, natural science, engineering fundamentals and an engineering specialization to the solution of complex engineering problems.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'b',
    outcome:
      'Conduct investigations of complex engineering problems using research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of information to provide valid conclusions.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'c',
    outcome:
      'Design solutions for complex engineering problems and design systems, components or processes that meet specified needs with appropriate consideration for public health and safety, cultural, societal, and environmental considerations.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'd',
    outcome:
      'Function effectively as an individual, and as a member or leader in diverse teams and in multi-disciplinary settings.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'e',
    outcome:
      'Identify, formulate, research literature and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences and engineering sciences.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'f',
    outcome:
      'Apply ethical principles and commit to professional ethics and responsibilities and norms of engineering practice.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'g',
    outcome:
      'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'h',
    outcome:
      'Understand and evaluate the sustainability and impact of professional engineering work in the solution of complex engineering problems in societal and environmental context.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'i',
    outcome:
      'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'j',
    outcome:
      'Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to professional engineering practice and solutions to complex engineering problems.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'k',
    outcome:
      'Create, select and apply appropriate techniques, resources, and modern engineering and IT tools, including prediction and modelling, to complex engineering problems with an understanding of the limitations.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
  {
    letter: 'l',
    outcome:
      'Demonstrate knowledge and understanding of engineering management principles and economic decision-making and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.',
    peo1: false,
    peo2: false,
    peo3: false,
  },
];

const DEFAULT_INTEGRATION_SCHEMES = [
  {
    coreValue: 'Integrity & Reliability.',
    description:
      'Integrity and Reliability of data gathered will be developed as the students gather information and collate this information to come up with good decisions.',
  },
  {
    coreValue: 'Excellence.',
    description:
      'The students are expected to embody excellence in their respective outputs through oral presentations.',
  },
];

const DEFAULT_COURSE_POLICIES = [
  {
    section: 'Attendance and Participation',
    items: [
      'Attendance will be checked every meeting. Regular class attendance is expected from the student, however, a maximum of ten (10) hours worth of absences is allowed (i.e., 10days for MWF classes, 6 days for TTh classes). Beyond this limit, the student will automatically be dropped from the subject and will be given an NC or No Credit for the course.',
      'In case of absences, the student should present a duly signed excuse letter prior to a planned absence (e.g. student is sent by school for an inter-school activity) or the meeting immediately following his day of absence (e.g. due to illness).',
      'For online classes, students are expected to attend synchronous classes as scheduled, and comply with all requirements and expected outputs given during asynchronous sessions. The student must also inform the professor through LMS communication therein the reason for such missed classes.',
    ],
  },
  {
    section: 'Academic Integrity',
    items: [
      'Plagiarism & cheating are definitely not allowed. Cheating may include obtaining or intentionally giving unauthorized information to create an unfair advantage in an examination, assignment, or classroom situation.',
      'Any form of violation of academic integrity such as cheating during exams, copying of outputs, and plagiarism will be dealt with accordingly.',
    ],
  },
  {
    section: 'Submission of Works/Outputs',
    items: [
      'Students are expected to submit their outputs on the set deadlines. Late submissions will have a corresponding deduction of points. (e.g. -20% for one meeting late, -50% for two meetings late). Submissions made a week after the deadline will not be accepted.',
      'All submissions must be done during class hours unless otherwise specified.',
      'Submitted outputs should always contain the name of the student or group members, the date submitted, the class schedule, and the course.',
    ],
  },
  {
    section: 'Use of Technology',
    items: [
      'Use of mobile phones and other gadgets during class is prohibited, unless specified (e.g. need to be used in classroom activities). These should be put in silent mode so as not to disrupt the class discussion.',
      'For urgent need of use, such as in case of emergency, the student is advised to step out quietly.',
    ],
  },
  {
    section: 'Accommodations for Students for Missed Activities',
    items: [
      'No make-up will be given for missed homework, seat works or any class activity. Make-up opportunities for missed homework, seat work, or class activities will be offered only at the teacher’s discretion, if the reason for absence is valid. Students should immediately communicate with the instructor to discuss possible accommodations.',
      'For missed major quizzes or major exams (Prelim, Midterm, and Finals), make-up will only be given if the reason for absence is valid and that a duly signed excuse letter and excuse slip from the Student Development and Placement Center is submitted to the meeting immediately following the scheduled day of exam.',
    ],
  },
  {
    section: 'Means of Communication',
    items: [
      'The means of communication will be through LMS direct messaging and should be done during class hours (8am-5pm), and class days only. Observe weekends and working holidays.',
      'The instructor may opt to use other forms of communication.',
    ],
  },
  {
    section: 'Withdrawal of Course',
    items: [
      'The student is given the chance to withdraw the course within the midterm period. It is the responsibility of the student to inform the teacher in oral and written form his intention to withdraw.',
      'After midterms or before the final examinations, a student may still be allowed to withdraw from a course provided he/she obtains a passing grade in Prelim and Midterm in the courses to be withdrawn. Otherwise, the student is no longer allowed to withdraw the course. In this case, the teacher has the discretion to give the student the appropriate grade at the end of the term.',
      'If the student has started attending classes until finals and decided to withdraw the course without proper notice, he will be given a grade of 5.0.',
    ],
  },
];

function getDepartmentHeaderName(deptCode, deptName) {
  switch (String(deptCode || '').trim().toUpperCase()) {
    case 'CE': return 'Department of Civil Engineering';
    case 'CPE': return 'Department of Computer Engineering';
    case 'EE': return 'Department of Electrical Engineering';
    case 'ECE': return 'Department of Electronics Engineering';
    case 'IE': return 'Department of Industrial Engineering';
    case 'ME': return 'Department of Mechanical Engineering';
    default: return deptName || 'Department of Engineering';
  }
}

function getDisciplineName(deptCode, deptName) {
  switch (String(deptCode || '').trim().toUpperCase()) {
    case 'CE': return 'Civil Engineering';
    case 'CPE': return 'Computer Engineering';
    case 'EE': return 'Electrical Engineering';
    case 'ECE': return 'Electronics Engineering';
    case 'IE': return 'Industrial Engineering';
    case 'ME': return 'Mechanical Engineering';
    default: return String(deptName || 'Engineering').replace(/^Department of\s+/i, '').replace(/\s*Department$/i, '').trim();
  }
}

function getProgramNameForDepartment(deptCode, deptName) {
  switch (String(deptCode || '').trim().toUpperCase()) {
    case 'CE': return 'BS Civil Engineering';
    case 'CPE': return 'BS Computer Engineering';
    case 'EE': return 'BS Electrical Engineering';
    case 'ECE': return 'BS Electronics Engineering';
    case 'IE': return 'BS Industrial Engineering';
    case 'ME': return 'BS Mechanical Engineering';
    default: return deptName || 'BS Engineering';
  }
}

function getDefaultOwatGrading(deptCode, deptName) {
  const discipline = getDisciplineName(deptCode, deptName);
  const engineersPlural = discipline.toLowerCase().endsWith('engineering')
    ? discipline.replace(/engineering$/i, 'Engineers')
    : `${discipline} Professionals`;

  return [
    {
      outcome: `Categorize the role of ${engineersPlural} in the Society`,
      totalWeight: 50,
      items: [
        { points: 100, tool: 'Synthesis Report 1A' },
        { points: 100, tool: 'Synthesis Report 2A' },
        { points: 100, tool: 'Synthesis Report 3A' },
        { points: 100, tool: 'Synthesis Report 4A' },
        { points: 100, tool: 'Case Study Report 1A' },
        { points: 100, tool: 'Case Study Report 2A' },
        { points: 300, tool: 'Midterm Case Study Report 3A' },
        { points: 100, tool: 'Case Study Report 4A' },
        { points: 300, tool: 'Finals Case Study Report 5A' },
      ],
    },
    {
      outcome: 'Plan Career path as Engineers',
      totalWeight: 50,
      items: [
        { points: 100, tool: 'Synthesis Report 1B' },
        { points: 100, tool: 'Synthesis Report 2B' },
        { points: 100, tool: 'Synthesis Report 3B' },
        { points: 100, tool: 'Synthesis Report 4B' },
        { points: 100, tool: 'Case Study Report 1B' },
        { points: 100, tool: 'Case Study Report 2B' },
        { points: 300, tool: 'Midterm Case Study Report 3B' },
        { points: 100, tool: 'Case Study Report 4B' },
        { points: 300, tool: 'Finals Case Study Report 5B' },
      ],
    },
  ];
}

function buildOfficialUsjrVersion1Content(subject, departmentName) {
  const deptCode = String(subject.departmentId || '');
  const deptHeader = getDepartmentHeaderName(deptCode, departmentName);
  const discipline = getDisciplineName(deptCode, departmentName);
  const program = getProgramNameForDepartment(deptCode, departmentName);
  const units = Number(subject.units ?? 3);
  const lecHours = Number(subject.lecHours ?? 3);
  const labHours = Number(subject.labHours ?? 0);
  const prerequisite = (subject.prerequisite || 'None').trim() || 'None';
  const yearLevel = (subject.yearLevel || '1st Year').trim();
  const semester = (subject.semester || '1st Semester').trim();
  const assignedInstructor = (subject.professorName || '').trim();
  const rawDesc = (subject.description || '').trim();
  const termOffered = [semester, yearLevel].filter(Boolean).join(' — ');
  const owatGrading = getDefaultOwatGrading(deptCode, departmentName);

  return {
    curriculumYear: 'Curriculum 2022',
    coRequisites: 'None',
    termOffered,
    programs: program,
    schedule: '',
    courseDescription: rawDesc,
    peoStatement: '',
    peos: [],
    missionPeoMapping: [
      {
        mission: 'Imbued with the spirit of Caritas et Scientia',
        peo: `(PEO 3) Successfully apply core ${discipline.toLowerCase()} knowledge and skills in a creative and innovative manner.`,
      },
      { mission: 'Provide the highest level of quality education', peo: '' },
      { mission: 'Christian, community-oriented education', peo: '' },
    ],
    piloPeoMapping: DEFAULT_PILO_LIST.map((r) => ({ ...r })),
    piloStandards: [
      { pilo: '', standard: '' },
      { pilo: '', standard: '' },
      { pilo: '', standard: '' },
      { pilo: '', standard: '' },
    ],
    cilos: [
      { code: 'CILO 1', description: '', mappedPilo: '', peo1: false, peo2: true, peo3: true },
      { code: 'CILO 2', description: '', mappedPilo: '', peo1: false, peo2: false, peo3: false },
    ],
    assessmentOfOutcomes: '',
    criteriaStandards: '',
    weeklyPlan: [
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
      { timeFrame: '', intendedLearningOutcome: '', ciloMapping: [], assessment: '', teachingLearningActivities: '', learningContent: '', resources: '' },
    ],
    integrationSchemes: DEFAULT_INTEGRATION_SCHEMES.map((i) => ({ ...i })),
    owatGrading,
    references: [],
    coursePolicies: DEFAULT_COURSE_POLICIES.map((p) => ({ section: p.section, items: [...p.items] })),
    remarks: '',
    subjectSnapshot: {
      code: subject.code,
      title: subject.title,
      departmentId: subject.departmentId,
      departmentName: deptHeader,
      units,
      lecHours,
      labHours,
      prerequisite,
      yearLevel,
      semester,
      professorName: assignedInstructor || null,
      description: rawDesc || null,
    },
    learningOutcomes: [],
    topics: [],
    gradingSystem: owatGrading.map((g) => ({ component: g.outcome, weight: g.totalWeight })),
  };
}

// New courses ensuring EVERY faculty across ALL 6 departments has 2 assigned courses with official Version 1 syllabi
const NEW_FACULTY_COURSES = [
  // CE (Civil Engineering)
  {
    code: 'CE202',
    title: 'Mechanics of Deformable Bodies',
    description: 'Study of stress, strain, axial loading, torsion, bending, transverse shear, and deflection of beams in civil engineering structures.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'CE101',
    yearLevel: '2nd Year',
    semester: '2nd Semester',
    departmentId: 'CE',
    facultyId: 10002, // Yuriy Jose Sesican
  },
  {
    code: 'CE302',
    title: 'Geotechnical Engineering (Soil Mechanics)',
    description: 'Engineering properties of soils, classification, permeability, seepage, consolidation, shear strength, and slope stability analysis.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CE201',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'CE',
    facultyId: 10003, // Larry Almonte
  },

  // CPE (Computer Engineering)
  {
    code: 'CPE302',
    title: 'Microprocessors and Microcontrollers',
    description: 'Architecture, assembly and C programming, memory interfacing, interrupts, and peripheral control for microprocessor and microcontroller systems.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CPE301',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'CPE',
    facultyId: 69696, // Badi Lima
  },
  {
    code: 'CPE402',
    title: 'Embedded Systems Design',
    description: 'Design and implementation of real-time embedded hardware and firmware solutions, sensors, actuators, and communication protocols.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CPE302',
    yearLevel: '4th Year',
    semester: '2nd Semester',
    departmentId: 'CPE',
    facultyId: 69696, // Badi Lima
  },
  {
    code: 'CPE303',
    title: 'Software Design and Engineering',
    description: 'Software development lifecycle, requirements engineering, object-oriented architecture, design patterns, testing, and version control.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CPE202',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'CPE',
    facultyId: 88888, // gian tuquib
  },
  {
    code: 'CPE304',
    title: 'Computer Networks and Security',
    description: 'OSI and TCP/IP models, routing, switching, network protocols, wireless networking, and foundational cybersecurity practices.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CPE301',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'CPE',
    facultyId: 99999, // gian carlo
  },
  {
    code: 'CPE403',
    title: 'Digital Signal Processing',
    description: 'Discrete-time signals and systems, Z-transform, DFT/FFT algorithms, and design of digital FIR and IIR filters.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'CPE301',
    yearLevel: '4th Year',
    semester: '1st Semester',
    departmentId: 'CPE',
    facultyId: 99999, // gian carlo
  },

  // ECE (Electronics Engineering)
  {
    code: 'ECE301',
    title: 'Principles of Communication Systems',
    description: 'Analog and digital modulation techniques, noise analysis, multiplexing, and signal transmission fundamentals.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'ECE201',
    yearLevel: '3rd Year',
    semester: '1st Semester',
    departmentId: 'ECE',
    facultyId: 10010, // Reynaldo Ruedas
  },
  {
    code: 'ECE302',
    title: 'Feedback and Control Systems',
    description: 'Modeling of dynamic systems, transfer functions, stability analysis, root locus, frequency response, and PID controller design.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'ECE201',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'ECE',
    facultyId: 10011, // Cristina Sebial
  },

  // EE (Electrical Engineering)
  {
    code: 'EE102',
    title: 'Electrical Circuits 2',
    description: 'Sinusoidal steady-state analysis, phasors, AC power, three-phase circuits, magnetically coupled networks, and resonance.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'EE101',
    yearLevel: '2nd Year',
    semester: '2nd Semester',
    departmentId: 'EE',
    facultyId: 10007, // Jurie Albuera
  },
  {
    code: 'EE202',
    title: 'Electromagnetics',
    description: 'Vector analysis, electrostatics, magnetostatics, Maxwell’s equations, and electromagnetic wave propagation in engineering media.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'EE201',
    yearLevel: '2nd Year',
    semester: '2nd Semester',
    departmentId: 'EE',
    facultyId: 10008, // Mark Anthony Pon-an
  },
  {
    code: 'EE302',
    title: 'Electrical Machines and Drives',
    description: 'Operating principles, modeling, and performance analysis of transformers, DC machines, induction motors, and synchronous generators.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'EE201',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'EE',
    facultyId: 10009, // Louise Angelo Collera
  },

  // IE (Industrial Engineering)
  {
    code: 'IE102',
    title: 'Statistical Analysis for Industrial Engineering',
    description: 'Probability distributions, hypothesis testing, regression analysis, design of experiments, and statistical decision-making for industrial systems.',
    units: 4,
    lecHours: 3,
    labHours: 3,
    prerequisite: 'IE101',
    yearLevel: '2nd Year',
    semester: '2nd Semester',
    departmentId: 'IE',
    facultyId: 10012, // June Anne Caladcad
  },
  {
    code: 'IE202',
    title: 'Operations Research 2',
    description: 'Dynamic programming, queueing theory, Markov chains, inventory control models, and discrete-event simulation for industrial optimization.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'IE101',
    yearLevel: '3rd Year',
    semester: '1st Semester',
    departmentId: 'IE',
    facultyId: 10013, // Nera Mae Lagahid
  },
  {
    code: 'IE302',
    title: 'Ergonomics and Facilities Planning',
    description: 'Human factors engineering, workplace safety, anthropometry, plant layout design, and material handling systems.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'IE201',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'IE',
    facultyId: 10014, // Mary Joan Ocampo
  },

  // ME (Mechanical Engineering)
  {
    code: 'ME102',
    title: 'Thermodynamics 2',
    description: 'Vapor and gas power cycles, refrigeration cycles, psychrometrics, combustion processes, and nozzles in thermal engineering systems.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'ME101',
    yearLevel: '2nd Year',
    semester: '2nd Semester',
    departmentId: 'ME',
    facultyId: 10015, // Randy Salazar
  },
  {
    code: 'ME202',
    title: 'Heat Transfer',
    description: 'Principles of steady and transient conduction, forced and natural convection, thermal radiation, and heat exchanger design.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'ME201',
    yearLevel: '3rd Year',
    semester: '1st Semester',
    departmentId: 'ME',
    facultyId: 10016, // Antonieto Flores
  },
  {
    code: 'ME302',
    title: 'Refrigeration and Air Conditioning',
    description: 'Cooling load calculations, psychrometric processes, vapor-compression systems, duct design, and HVAC system selection.',
    units: 3,
    lecHours: 3,
    labHours: 0,
    prerequisite: 'ME101',
    yearLevel: '3rd Year',
    semester: '2nd Semester',
    departmentId: 'ME',
    facultyId: 10017, // Cal Ceji
  },
];

async function main() {
  const departments = await prisma.department.findMany();
  const deptMap = new Map(departments.map((d) => [d.id, d.name]));

  const users = await prisma.user.findMany({
    where: { accountStatus: 'Active' },
    select: { id: true, fullName: true, role: true, departmentId: true },
  });
  const userById = new Map(users.map((u) => [u.id, u]));
  const adminUser = users.find((u) => u.role === 'Admin') || users[0];

  // 1. Backfill professorName on existing subjects where professorName is null but syllabus has an Educator instructor
  const subjectsWithNullProf = await prisma.subject.findMany({
    where: { OR: [{ professorName: null }, { professorName: '' }] },
    include: { syllabi: { include: { instructor: { select: { id: true, fullName: true, role: true } } } } },
  });
  for (const s of subjectsWithNullProf) {
    const educatorSyl = s.syllabi.find(
      (sy) => sy.instructor && (sy.instructor.role === 'Educator' || sy.instructor.role === 'Faculty')
    );
    if (educatorSyl?.instructor) {
      await prisma.subject.update({
        where: { id: s.id },
        data: { professorName: educatorSyl.instructor.fullName },
      });
      console.log(`Filled professorName on [${s.code}] -> ${educatorSyl.instructor.fullName}`);
    }
  }

  // 2. Create/upsert the additional courses and ensure each has an official Version 1 USJ-R Syllabus
  let createdSubjects = 0;
  let createdSyllabi = 0;
  const now = new Date();

  for (const def of NEW_FACULTY_COURSES) {
    const faculty = userById.get(def.facultyId);
    if (!faculty) {
      console.warn(`Skipping ${def.code}: faculty ID ${def.facultyId} not found.`);
      continue;
    }
    const deptName = deptMap.get(def.departmentId) || def.departmentId;
    const deptHead =
      users.find((u) => u.role === 'DepartmentHead' && u.departmentId === def.departmentId) || adminUser;

    let subject = await prisma.subject.findUnique({ where: { code: def.code } });
    if (!subject) {
      subject = await prisma.subject.create({
        data: {
          code: def.code,
          title: def.title,
          description: def.description,
          units: def.units,
          lecHours: def.lecHours,
          labHours: def.labHours,
          prerequisite: def.prerequisite,
          yearLevel: def.yearLevel,
          semester: def.semester,
          departmentId: def.departmentId,
          professorName: faculty.fullName,
        },
      });
      createdSubjects++;
      console.log(`Created course [${subject.code}] ${subject.title} (${subject.departmentId}) -> ${faculty.fullName}`);
    } else if (!subject.professorName) {
      subject = await prisma.subject.update({
        where: { id: subject.id },
        data: { professorName: faculty.fullName },
      });
    }

    const existingSyl = await prisma.syllabus.findFirst({
      where: { subjectId: subject.id },
      include: { versions: true },
    });

    if (!existingSyl) {
      const v1Content = buildOfficialUsjrVersion1Content(subject, deptName);
      await prisma.syllabus.create({
        data: {
          subjectId: subject.id,
          instructorId: faculty.id,
          departmentId: def.departmentId,
          academicYear: '2026-2027',
          semester: def.semester === '2nd Semester' || def.semester === 'Summer' ? def.semester : '1st Semester',
          section: 'A',
          status: 'APPROVED',
          currentVersionNumber: 1,
          reviewedAt: now,
          reviewedByUserId: deptHead?.id ?? adminUser.id,
          reviewerRemarks: `Initial syllabus (Version 1) — ${deptName}`,
          versions: {
            create: {
              versionNumber: 1,
              editorId: deptHead?.id ?? faculty.id,
              changeSummary: `Initial syllabus for ${subject.code} (Version 1)`,
              changeType: 'Create',
              statusAtSave: 'APPROVED',
              approvalStatus: 'APPROVED',
              content: v1Content,
              submittedById: deptHead?.id ?? faculty.id,
              submittedAt: now,
              reviewedById: deptHead?.id ?? adminUser.id,
              reviewedAt: now,
            },
          },
        },
      });
      createdSyllabi++;
    }
  }

  // 3. Final verification across ALL active faculty & ALL subjects
  const allSubjects = await prisma.subject.findMany({
    include: {
      syllabi: {
        include: {
          versions: { where: { versionNumber: 1 } },
        },
      },
    },
    orderBy: [{ departmentId: 'asc' }, { code: 'asc' }],
  });

  // Ensure every subject has a valid official Version 1 syllabus & synced instructorId
  let templateFixes = 0;
  for (const s of allSubjects) {
    const deptName = deptMap.get(s.departmentId) || s.departmentId;
    const deptHead = users.find((u) => u.role === 'DepartmentHead' && u.departmentId === s.departmentId) || adminUser;
    const matchedFaculty = s.professorName
      ? users.find(
          (u) =>
            u.departmentId === s.departmentId &&
            u.fullName.trim().toLowerCase() === s.professorName.trim().toLowerCase()
        )
      : null;

    if (s.syllabi.length === 0) {
      const v1Content = buildOfficialUsjrVersion1Content(s, deptName);
      await prisma.syllabus.create({
        data: {
          subjectId: s.id,
          instructorId: matchedFaculty?.id ?? deptHead?.id ?? adminUser.id,
          departmentId: s.departmentId,
          academicYear: '2026-2027',
          semester: s.semester === '2nd Semester' || s.semester === 'Summer' ? s.semester : '1st Semester',
          section: 'A',
          status: 'APPROVED',
          currentVersionNumber: 1,
          reviewedAt: now,
          reviewedByUserId: deptHead?.id ?? adminUser.id,
          reviewerRemarks: `Initial syllabus (Version 1) — ${deptName}`,
          versions: {
            create: {
              versionNumber: 1,
              editorId: deptHead?.id ?? adminUser.id,
              changeSummary: `Initial syllabus for ${s.code} (Version 1)`,
              changeType: 'Create',
              statusAtSave: 'APPROVED',
              approvalStatus: 'APPROVED',
              content: v1Content,
              submittedById: deptHead?.id ?? adminUser.id,
              submittedAt: now,
              reviewedById: deptHead?.id ?? adminUser.id,
              reviewedAt: now,
            },
          },
        },
      });
      createdSyllabi++;
    } else {
      const syl = s.syllabi[0];
      if (matchedFaculty && syl.instructorId !== matchedFaculty.id) {
        await prisma.syllabus.update({ where: { id: syl.id }, data: { instructorId: matchedFaculty.id } });
      }
      const v1 = syl.versions[0];
      const c = v1?.content || {};
      const validTemplate =
        v1 &&
        c.curriculumYear === 'Curriculum 2022' &&
        Array.isArray(c.piloPeoMapping) &&
        c.piloPeoMapping.length === 12 &&
        Array.isArray(c.owatGrading) &&
        c.owatGrading.length === 2 &&
        Array.isArray(c.coursePolicies) &&
        c.coursePolicies.length === 7;
      if (v1 && !validTemplate) {
        await prisma.syllabusVersion.update({
          where: { id: v1.id },
          data: { content: buildOfficialUsjrVersion1Content(s, deptName) },
        });
        templateFixes++;
      }
    }
  }

  // Print clean per-department faculty assignment report
  const refreshedSubjects = await prisma.subject.findMany({
    include: { syllabi: { include: { versions: { where: { versionNumber: 1 } } } } },
    orderBy: [{ departmentId: 'asc' }, { code: 'asc' }],
  });
  const facultyUsers = users
    .filter((u) => u.role === 'Educator' || u.role === 'Faculty')
    .sort((a, b) => String(a.departmentId).localeCompare(String(b.departmentId)) || a.id - b.id);

  console.log(`\nSummary: createdSubjects=${createdSubjects}, createdSyllabi=${createdSyllabi}, templateFixes=${templateFixes}, totalSubjects=${refreshedSubjects.length}\n`);
  console.log('=== VERIFIED FACULTY COURSE & SYLLABUS ASSIGNMENTS ===');
  for (const f of facultyUsers) {
    const owned = refreshedSubjects.filter(
      (s) =>
        s.departmentId === f.departmentId &&
        (s.professorName || '').trim().toLowerCase() === f.fullName.trim().toLowerCase()
    );
    const list = owned
      .map((s) => `${s.code} (${s.title}) [v1:${s.syllabi[0]?.versions[0]?.approvalStatus || 'MISSING'}]`)
      .join(' | ');
    console.log(`[${f.departmentId}] ${f.fullName} (ID ${f.id}) -> ${owned.length} courses: ${list}`);
  }
}

main()
  .catch((err) => {
    console.error('Failed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
