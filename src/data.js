export const INIT_DATA = {
  courses: [
    { id: 1, code: 'CS201', name: 'Data Structures',       dept: 'Computer Science', credits: 4, type: 'Lecture', hpw: 3, semester: 'Sem 1', year: 2025 },
    { id: 2, code: 'CS302', name: 'Database Systems',      dept: 'Computer Science', credits: 3, type: 'Lecture', hpw: 3, semester: 'Sem 1', year: 2025 },
    { id: 3, code: 'MA101', name: 'Applied Mathematics',   dept: 'Mathematics',      credits: 4, type: 'Lecture', hpw: 4, semester: 'Sem 1', year: 2025 },
    { id: 4, code: 'PH201', name: 'Engineering Physics',   dept: 'Physics',          credits: 3, type: 'Lab',     hpw: 2, semester: 'Sem 2', year: 2025 },
    { id: 5, code: 'CS401', name: 'Machine Learning',      dept: 'Computer Science', credits: 4, type: 'Lecture', hpw: 3, semester: 'Sem 3', year: 2025 },
    { id: 6, code: 'CS305', name: 'Software Engineering',  dept: 'Computer Science', credits: 3, type: 'Lecture', hpw: 3, semester: 'Sem 2', year: 2025 },
  ],
  faculty: [
    { id: 1, name: 'Dr. Ramesh Sharma',  email: 'ramesh@school.edu',  dept: 'Computer Science', designation: 'Professor',            specialization: 'Algorithms',     maxHours: 20, availability: 'Mon-Fri 9AM-5PM'  },
    { id: 2, name: 'Prof. Sunita Verma', email: 'sunita@school.edu',  dept: 'Mathematics',      designation: 'Assoc. Professor',     specialization: 'Calculus',       maxHours: 18, availability: 'Mon-Thu 10AM-4PM' },
    { id: 3, name: 'Dr. Arjun Khan',     email: 'arjun@school.edu',   dept: 'Physics',          designation: 'Assistant Professor',  specialization: 'Quantum Physics',maxHours: 16, availability: 'Tue-Sat 9AM-3PM'  },
    { id: 4, name: 'Ms. Priya Patel',    email: 'priya@school.edu',   dept: 'Computer Science', designation: 'Lecturer',             specialization: 'Machine Learning',maxHours: 20, availability: 'Mon-Fri 8AM-6PM' },
    { id: 5, name: 'Prof. Michael Chen', email: 'michael@school.edu', dept: 'Computer Science', designation: 'Professor',            specialization: 'Operating Systems',maxHours: 18, availability: 'Mon-Wed 9AM-5PM'},
  ],
  rooms: [
    { id: 1, name: 'Room A-101',  type: 'Classroom',    capacity: 60,  equipment: 'Projector, AC',          days: 'Mon-Fri' },
    { id: 2, name: 'Room B-202',  type: 'Lab',          capacity: 30,  equipment: 'Computers, AC',          days: 'Mon-Sat' },
    { id: 3, name: 'Hall C-301',  type: 'Lecture Hall', capacity: 120, equipment: 'Smart Board, AC',        days: 'Mon-Fri' },
    { id: 4, name: 'Room D-404',  type: 'Seminar',      capacity: 40,  equipment: 'Projector',              days: 'Mon-Thu' },
    { id: 5, name: 'Lab E-505',   type: 'Lab',          capacity: 25,  equipment: 'Computers, Projector',   days: 'Mon-Sat' },
  ],
  timetables: [
    { id: 1, name: 'CS Sem 1 — 2025',   status: 'published', classes: 25, dept: 'Computer Science', semester: 'Sem 1' },
    { id: 2, name: 'CS Sem 2 — 2025',   status: 'draft',     classes: 18, dept: 'Computer Science', semester: 'Sem 2' },
    { id: 3, name: 'Math Sem 1 — 2025', status: 'draft',     classes: 22, dept: 'Mathematics',      semester: 'Sem 1' },
  ],
  notifications: [
    { id: 1, title: 'Timetable Optimized',  msg: 'AI optimization done for CS Sem 1. Check for improvements.',         time: '5 min ago',  type: 'success', read: false },
    { id: 2, title: 'Conflict Detected',    msg: 'Room B-202 double booked on Monday 10AM. Please resolve.',           time: '1 hr ago',   type: 'warning', read: false },
    { id: 3, title: 'New Faculty Added',    msg: 'Ms. Priya Patel has been added to Computer Science department.',     time: '2 hrs ago',  type: 'info',    read: true  },
    { id: 4, title: 'Timetable Generated',  msg: 'Math Sem 1 timetable draft is ready for review.',                   time: '3 hrs ago',  type: 'success', read: true  },
  ],
  suggestions: [
    { id: 1, text: 'Library should be open on Sundays.',         author: 'Anonymous', category: 'Facilities', upvotes: 12, status: 'pending',  reply: '',                             date: '2025-04-20' },
    { id: 2, text: 'Add more lab sessions for CS students.',     author: 'Arjun S.',  category: 'Timetable',  upvotes: 24, status: 'approved', reply: 'Will be added from next sem.', date: '2025-04-18' },
    { id: 3, text: 'Canteen should have healthier food options.',author: 'Anonymous', category: 'Facilities', upvotes: 31, status: 'pending',  reply: '',                             date: '2025-04-15' },
  ],
};

export const DEPTS      = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Electronics'];
export const COURSE_TYPES = ['Lecture', 'Lab', 'Tutorial', 'Seminar'];
export const SEMESTERS  = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'];
export const ROOM_TYPES = ['Classroom', 'Lab', 'Lecture Hall', 'Seminar'];
export const DESIG      = ['Professor', 'Assoc. Professor', 'Assistant Professor', 'Lecturer'];
export const CATEGORIES = ['Timetable', 'Teaching', 'Facilities', 'Other'];
