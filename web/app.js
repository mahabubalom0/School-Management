/* ==========================================================================
   School Management Web Application — Live Supabase Connected Engine
   Shares the exact same Supabase Auth & Database tables as the Flutter App
   ========================================================================== */

const SUPABASE_URL = "https://xmqzrgofwzrcbkmbcwfe.supabase.co";
const SUPABASE_KEY = "sb_publishable_5q5TVXtI0j5PesJrxKH8mg_-eeXg_wZ";

let db = null;
if (window.supabase && typeof window.supabase.createClient === "function") {
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

const SUBJECTS = [
  "Bangla", "English", "Mathematics-1", "Mathematics-2", "Mathematics-3",
  "Physics-1", "Physics-2", "Chemistry", "Computer Application",
  "Engineering Drawing", "Electrical Engineering Fundamentals",
  "Basic Electronics", "Civil Engineering Materials",
  "Mechanical Engineering Materials", "Programming in C",
  "Data Structure & Algorithm", "Object Oriented Programming",
  "Database Management System", "Web Development", "Software Engineering",
  "Network Administration", "Microcontroller & Embedded System",
  "Surveying", "Theory of Structure", "Estimating & Costing",
  "Transportation Engineering", "Electrical Circuits", "Electrical Machines",
  "Power System", "Thermodynamics", "Fluid Mechanics", "Machine Design",
  "Industrial Management", "Business Organization & Communication"
];

const SEMESTERS = ["All Student", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];
const DAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const TRANSLATIONS = {
  en: {
    app_name: "School Management",
    splash_subtitle: "Complete Academic Suite for Teachers, Students & Administration",
    get_started: "Get Started",
    quick_teacher: "Teacher Demo",
    quick_student: "Student Demo",
    powered_by: "Powered by: School Management Portal",
    choose_your_option: "Choose your option",
    choose_option_sub: "Select your portal role to explore all application screens",
    student: "Student",
    teacher: "Teacher",
    guest: "Guest",
    welcome_back: "Welcome Back!",
    login_to_continue: "Welcome back! Log in to your account",
    email: "Email",
    user_name: "UserName",
    password: "Password",
    login: "Log In",
    dont_have_account: "Don't have an account?",
    already_have_account: "Already have an account?",
    sign_up: "Sign Up",
    register: "Register",
    stay_updated_academic: "Stay updated with your academic activities.",
    dashboard_message: "Here you can find your daily classes, upcoming assignments, and important school announcements. Keep up the great work!",
    attendance: "Attendance",
    homework: "Homework",
    result: "Result",
    exam_routine: "Exam Routine",
    solution: "Solution",
    notice: "Notice",
    add_student: "Add Student",
    all_student: "All Student",
    quiz: "Quiz",
    settings_title: "Settings",
    theme: "Interface Theme",
    language: "System Language",
    profile_of_school: "Profile of School",
    profile_of_publication: "Profile of Publication",
    emergency_contacts: "Emergency Contacts",
    logout: "Log Out"
  },
  bn: {
    app_name: "স্কুল ম্যানেজমেন্ট",
    splash_subtitle: "শিক্ষক, শিক্ষার্থী ও প্রশাসনের জন্য সম্পূর্ণ একাডেমিক পোর্টাল",
    get_started: "শুরু করুন",
    quick_teacher: "শিক্ষক ডেমো",
    quick_student: "শিক্ষার্থী ডেমো",
    powered_by: "পাওয়ার্ড বাই: স্কুল ম্যানেজমেন্ট পোর্টাল",
    choose_your_option: "আপনার অপশন নির্বাচন করুন",
    choose_option_sub: "সকল স্ক্রিন দেখতে আপনার পোর্টাল রোল নির্বাচন করুন",
    student: "শিক্ষার্থী",
    teacher: "শিক্ষক",
    guest: "অতিথি",
    welcome_back: "আবার স্বাগতম!",
    login_to_continue: "আপনার অ্যাকাউন্টে লগইন করুন",
    email: "ইমেইল",
    user_name: "ইউজারনেম",
    password: "পাসওয়ার্ড",
    login: "লগ ইন",
    dont_have_account: "অ্যাকাউন্ট নেই?",
    already_have_account: "ইতিমধ্যেই অ্যাকাউন্ট আছে?",
    sign_up: "সাইন আপ",
    register: "রেজিস্ট্রেশন",
    stay_updated_academic: "আপনার একাডেমিক কার্যক্রমের সাথে আপডেট থাকুন।",
    dashboard_message: "এখানে আপনি আপনার দৈনিক ক্লাস, হোমওয়ার্ক, ফলাফল এবং গুরুত্বপূর্ণ স্কুল নোটিশ পাবেন।",
    attendance: "উপস্থিতি",
    homework: "হোমওয়ার্ক",
    result: "ফলাফল",
    exam_routine: "পরীক্ষার রুটিন",
    solution: "সমাধান",
    notice: "নোটিশ",
    add_student: "শিক্ষার্থী যোগ করুন",
    all_student: "সকল শিক্ষার্থী",
    quiz: "কুইজ",
    settings_title: "সেটিংস",
    theme: "ইন্টারফেস থিম",
    language: "সিস্টেম ভাষা",
    profile_of_school: "স্কুলের প্রোফাইল",
    profile_of_publication: "প্রকাশনা প্রোফাইল",
    emergency_contacts: "জরুরি যোগাযোগ",
    logout: "লগ আউট"
  }
};

/* ==========================================================================
   Application State (Live Synced with Supabase Tables)
   ========================================================================== */

const DEFAULT_ROUTINES = [
  { id: 1, subject: "Web Development", examDate: "2027-01-05", subjectCode: "66671", className: "7th Semester", day: "Tuesday" },
  { id: 2, subject: "Database Management System", examDate: "2027-01-07", subjectCode: "66672", className: "7th Semester", day: "Thursday" }
];

function loadSavedRoutines() {
  try {
    const raw = localStorage.getItem("sm_exam_routines");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (_) {}
  return DEFAULT_ROUTINES;
}

const state = {
  role: "teacher",
  currentScreen: "teacher-dashboard",
  lang: "en",
  theme: "light",
  authUser: null,
  user: {
    name: "Md Mahabub Alam",
    email: "mahabub.alam@school.edu",
    roleLabel: "Teacher Portal"
  },
  selectedSemesterIndex: 0,
  selectedStudentId: null,
  selectedResultGroup: null,
  selectedHomeworkId: null,
  selectedQuestionId: null,

  loading: {
    students: false,
    homeworks: false,
    results: false,
    questions: false,
    notices: false
  },

  // Live Supabase tables
  students: [],
  attendanceMap: {},
  homeworks: [],
  results: [],
  questions: [],
  notices: [],
  routines: loadSavedRoutines(),

  markDraftRows: [{ name: "", roll: "", mark: "" }],

  quiz: {
    questions: [
      {
        q: "Which normal form eliminates transitive dependency in a relational database?",
        options: ["First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Unnormalized Form"],
        answer: 2
      },
      {
        q: "Which CSS layout model is specifically designed for two-dimensional (rows and columns) layouts?",
        options: ["CSS Float", "CSS Grid", "Inline Block", "Position Sticky"],
        answer: 1
      },
      {
        q: "What is the average-case time complexity of Binary Search on a sorted array?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
        answer: 2
      },
      {
        q: "In Flutter GetX architecture, which class defines the route-to-screen mapping?",
        options: ["GetPage", "StatelessWidget", "BuildContext", "Scaffold"],
        answer: 0
      }
    ],
    answered: {},
    score: 0
  }
};

/* ==========================================================================
   Supabase Helpers & Live Data Fetchers
   Matches Flutter Services:
   - student_list       (AddStudentService / AllStudentService)
   - teacher_homework   (TeacherHomeWorkService / StudentHomeWorkService)
   - student_result     (StudentMarkService / StudentShowService)
   - student_question   (StudentSolutionService / TeacherSolutionService)
   - notice             (TeacherNoticeService)
   ========================================================================== */

function setDbStatus(status, label) {
  const pill = document.getElementById("db-status-pill");
  const txt = document.getElementById("db-status-text");
  if (!pill || !txt) return;
  pill.classList.remove("connecting", "connected", "error");
  pill.classList.add(status);
  txt.textContent = label;
}

function parseBool(value) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true";
  return false;
}

function formatDate(value) {
  if (!value) return "No Data";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function formatRelativeTime(value) {
  if (!value) return "Just now";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const diffMs = Date.now() - d.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins <= 0) return "Just now";
  if (mins < 60) return `${mins} Min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} Hr ago`;
  if (hrs < 48) return "Yesterday";
  return formatDate(value);
}

async function fetchStudents() {
  if (!db) return;
  state.loading.students = true;
  try {
    const { data, error } = await db.from("student_list").select("*");
    if (error) throw error;
    state.students = (data || []).map((row, idx) => {
      const sid = String(row.student_id ?? row.id ?? `row-${idx}`);
      if (!state.attendanceMap[sid]) state.attendanceMap[sid] = "present";
      return {
        studentId: sid,
        name: row.name || "Unknown",
        studentClass: row.class || "N/A",
        email: row.email || "",
        studentNumber: row.student_number || "",
        guardinNumber: row.guardin_number || "",
        gender: row.gender || "",
        fatherName: row.father_name || "",
        motherName: row.mother_name || "",
        dateBirth: row.date_birth || "",
        religion: row.religion || "",
        bloodGroup: row.blood_group || "",
        address: row.address || ""
      };
    });
  } catch (err) {
    console.error("Supabase student_list error:", err);
    throw err;
  } finally {
    state.loading.students = false;
  }
}

async function fetchHomeworks() {
  if (!db) return;
  state.loading.homeworks = true;
  try {
    const { data, error } = await db
      .from("teacher_homework")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    state.homeworks = (data || []).map(row => ({
      id: row.id,
      className: row.class || "No Class",
      section: row.section || "A",
      subject: row.subject || "No Data",
      addHomework: row.addHomework || "No Home Work today",
      createAt: row.created_at || null,
      dateLine: row.date_line || null
    }));
  } catch (err) {
    console.error("Supabase teacher_homework error:", err);
    throw err;
  } finally {
    state.loading.homeworks = false;
  }
}

async function fetchResults() {
  if (!db) return;
  state.loading.results = true;
  try {
    const { data, error } = await db.from("student_result").select("*");
    if (error) throw error;
    state.results = (data || []).map(row => ({
      id: row.id ?? "N/A",
      name: row.name || "Name Not Found",
      roll: String(row.roll ?? "N/A"),
      className: row.class || "Unknown",
      section: row.section || "N/A",
      subject: row.subject || "N/A",
      exam: row.exam || "Unknown Exam",
      mark: String(row.mark ?? "0")
    }));
  } catch (err) {
    console.error("Supabase student_result error:", err);
    throw err;
  } finally {
    state.loading.results = false;
  }
}

async function fetchQuestions() {
  if (!db) return;
  state.loading.questions = true;
  try {
    const { data, error } = await db
      .from("student_question")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    state.questions = (data || []).map(row => ({
      id: row.id,
      name: row.name || "Student",
      question: row.question || "",
      questionAns: row.question_ans || "",
      ansReplly: parseBool(row.ans_replly),
      createdAt: row.created_at || null
    }));
  } catch (err) {
    console.error("Supabase student_question error:", err);
    throw err;
  } finally {
    state.loading.questions = false;
  }
}

async function fetchNotices() {
  if (!db) return;
  state.loading.notices = true;
  try {
    const { data, error } = await db.from("notice").select("*");
    if (error) throw error;
    state.notices = (data || []).reverse().map(row => ({
      id: row.id,
      name: row.name || "Admin",
      profession: row.profession || "Faculty",
      body: row.notice || "",
      date: row.created_at ? formatDate(row.created_at) : "Recent"
    }));
  } catch (err) {
    console.error("Supabase notice error:", err);
    throw err;
  } finally {
    state.loading.notices = false;
  }
}

async function syncAllFromSupabase(showFeedback = false) {
  if (!db) {
    setDbStatus("error", "SDK Offline");
    if (showFeedback) showToast("Supabase SDK could not load (check internet connection)", "error");
    return;
  }

  setDbStatus("connecting", "Syncing DB...");
  const results = await Promise.allSettled([
    fetchStudents(),
    fetchHomeworks(),
    fetchResults(),
    fetchQuestions(),
    fetchNotices()
  ]);

  const failures = results.filter(r => r.status === "rejected");
  if (failures.length === results.length) {
    setDbStatus("error", "DB Error");
    if (showFeedback) showToast("Could not connect to Supabase database", "error");
  } else if (failures.length > 0) {
    setDbStatus("connected", "Supabase Partial");
    if (showFeedback) showToast("Synced with some table warnings (check RLS policies)", "info");
  } else {
    setDbStatus("connected", "Supabase Live");
    if (showFeedback) showToast("Synced live data with Supabase!", "success");
  }

  renderCurrentScreen();
}

function setupRealtimeSync() {
  if (!db) return;
  try {
    db.channel("school-management-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "student_list" }, () => {
        fetchStudents().then(renderCurrentScreen).catch(() => {});
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "teacher_homework" }, () => {
        fetchHomeworks().then(renderCurrentScreen).catch(() => {});
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "student_result" }, () => {
        fetchResults().then(renderCurrentScreen).catch(() => {});
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "student_question" }, () => {
        fetchQuestions().then(renderCurrentScreen).catch(() => {});
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "notice" }, () => {
        fetchNotices().then(renderCurrentScreen).catch(() => {});
      })
      .subscribe();
  } catch (err) {
    console.warn("Realtime subscription skipped:", err);
  }
}

function applyAuthUser(user) {
  state.authUser = user || null;
  if (user) {
    const meta = user.user_metadata || {};
    state.user = {
      name: meta.name || user.email?.split("@")[0] || "User",
      email: user.email || "",
      roleLabel: state.role === "teacher" ? "Teacher Portal (Signed In)" : `Student • ${meta.class || "Signed In"}`
    };
  } else if (state.role === "teacher") {
    state.user = { name: "Md Mahabub Alam", email: "Teacher Mode", roleLabel: "Teacher Portal" };
  } else {
    state.user = { name: "Student User", email: "Student Mode", roleLabel: "Student Portal" };
  }
  updateUserProfileUI();
}

/* ==========================================================================
   Navigation Menus per Role
   ========================================================================== */

const TEACHER_NAV = [
  { group: "Main", items: [
    { id: "teacher-dashboard", label: "Dashboard", icon: "grid" },
    { id: "student-attendance", label: "Attendance", icon: "check" },
    { id: "teacher-homework", label: "Homework", icon: "book" },
    { id: "student-add-mark", label: "Add Marks", icon: "chart" },
    { id: "teacher-result", label: "Student Results", icon: "award" },
    { id: "teacher-routine", label: "Exam Routine", icon: "calendar" }
  ]},
  { group: "Communication & Students", items: [
    { id: "teacher-solution-list", label: "Solutions / Q&A", icon: "message", badgeKey: "pendingQuestions" },
    { id: "teacher-notice", label: "Notice & Events", icon: "bell" },
    { id: "add-account", label: "Add Student", icon: "userPlus" },
    { id: "all-student", label: "All Students", icon: "users" }
  ]},
  { group: "Account", items: [
    { id: "profile", label: "Profile & Settings", icon: "settings" }
  ]}
];

const STUDENT_NAV = [
  { group: "Student Portal", items: [
    { id: "student-dashboard", label: "Dashboard", icon: "grid" },
    { id: "student-my-attendance", label: "My Attendance", icon: "check" },
    { id: "student-homework", label: "Homework", icon: "book", badgeKey: "homeworkCount" },
    { id: "teacher-result", label: "Results", icon: "award" },
    { id: "student-routine", label: "Exam Routine", icon: "calendar" },
    { id: "student-solution", label: "Solutions / Q&A", icon: "message" },
    { id: "student-quiz", label: "Quiz", icon: "help" }
  ]},
  { group: "School Drawer", items: [
    { id: "profile", label: "Settings & School Info", icon: "settings" }
  ]}
];

const SCREEN_TITLES = {
  "teacher-dashboard": ["Teacher Dashboard", "Connected to Live Supabase Database"],
  "student-attendance": ["Student Attendance", "Synced with student_list Table"],
  "teacher-homework": ["Assign Homework", "Saves directly to teacher_homework Table"],
  "student-add-mark": ["Add Student Marks", "Saves directly to student_result Table"],
  "teacher-result": ["Student Results", "Live data from student_result Table"],
  "result-details": ["Result Details", "Student-by-Student GPA Breakdown"],
  "teacher-routine": ["Teacher Exam Routine", "Create & Manage Exam Schedule"],
  "teacher-solution-list": ["Question List", "Live data from student_question Table"],
  "teacher-solution": ["Teacher Solution Reply", "Updates student_question Table"],
  "teacher-notice": ["Notice & Events", "Live sync with notice Table"],
  "add-account": ["Add Student Account", "Inserts into student_list Table"],
  "all-student": ["All Students", "Live directory from student_list Table"],
  "student-details": ["Student Details", "Complete Student Academic & Family Profile"],
  "student-dashboard": ["Student Dashboard", "Connected to Live Supabase Database"],
  "student-my-attendance": ["My Attendance", "Personal Semester Attendance Log"],
  "student-homework": ["Student Homework", "Live data from teacher_homework Table"],
  "student-homework-details": ["Homework Details", "Assignment Instructions & Print"],
  "student-routine": ["Exam Routine", "Upcoming Exam Timetable"],
  "student-solution": ["Student Solutions", "Live sync with student_question Table"],
  "student-add-question": ["Ask Question", "Submit Question to Supabase"],
  "student-details-solution": ["Solution Details", "Teacher's Answer & Export"],
  "student-quiz": ["Academic Quiz", "Interactive Self-Assessment"],
  "profile": ["Profile & Settings", "Theme, Language & School Information"]
};

function getIconSvg(name) {
  const icons = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    message: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    userPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    help: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
  };
  return icons[name] || icons.grid;
}

/* ==========================================================================
   Standalone Flow & Workspace Navigation
   ========================================================================== */

function goStandalone(viewName, preferredRole) {
  if (viewName === "login" && preferredRole === "student" && state.authUser) {
    enterWorkspace("student", "student-dashboard");
    return;
  }
  document.getElementById("app-workspace").classList.add("hidden");
  ["splash", "onboarding", "login", "register"].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle("hidden", v !== viewName);
  });
  if (viewName === "login" && preferredRole) {
    document.getElementById("login-role").value = preferredRole;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function enterWorkspace(role, initialScreen) {
  ["splash", "onboarding", "login", "register"].forEach(v => {
    document.getElementById(`view-${v}`).classList.add("hidden");
  });
  document.getElementById("app-workspace").classList.remove("hidden");
  switchRole(role, initialScreen);
  syncAllFromSupabase(false);
}

function switchRole(role, targetScreen) {
  state.role = role;
  document.getElementById("switch-teacher").classList.toggle("active", role === "teacher");
  document.getElementById("switch-student").classList.toggle("active", role === "student");

  applyAuthUser(state.authUser);
  renderSidebar();
  navigate(targetScreen || (role === "teacher" ? "teacher-dashboard" : "student-dashboard"));
}

async function navigate(screenId) {
  state.currentScreen = screenId;
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(`screen-${screenId}`);
  if (target) target.classList.add("active");

  const [title, subtitle] = SCREEN_TITLES[screenId] || ["School Management", "Academic Portal"];
  document.getElementById("topbar-title").textContent = title;
  document.getElementById("topbar-subtitle").textContent = subtitle;

  toggleSidebar(false);
  window.scrollTo({ top: 0, behavior: "smooth" });

  renderCurrentScreen();

  // Pull fresh live data for the navigated screen from Supabase
  try {
    if (screenId === "all-student" || screenId === "student-attendance") {
      await fetchStudents();
    } else if (screenId === "student-homework") {
      await fetchHomeworks();
    } else if (screenId === "teacher-result") {
      await fetchResults();
    } else if (screenId === "teacher-solution-list" || screenId === "student-solution") {
      await fetchQuestions();
    } else if (screenId === "teacher-notice" || screenId === "student-dashboard") {
      await fetchNotices();
    }
    renderCurrentScreen();
  } catch (err) {
    showToast(`Database sync error: ${err.message || err}`, "error");
  }
}

function renderCurrentScreen() {
  const screenId = state.currentScreen;
  renderSidebar();
  refreshKPIs();

  if (screenId === "student-attendance") renderAttendance();
  if (screenId === "student-add-mark") renderMarkRows();
  if (screenId === "teacher-result") renderResultGroups();
  if (screenId === "result-details") renderResultDetails();
  if (screenId === "teacher-routine") renderTeacherRoutineEditor();
  if (screenId === "teacher-solution-list") renderTeacherSolutions();
  if (screenId === "teacher-notice") renderNoticeFeed();
  if (screenId === "all-student") renderAllStudents();
  if (screenId === "student-dashboard") renderStudentDashboardNotices();
  if (screenId === "student-homework") renderStudentHomeworks();
  if (screenId === "student-routine") renderStudentRoutineTable();
  if (screenId === "student-solution") renderStudentQuestions();
  if (screenId === "student-quiz") renderQuiz();
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  if (!nav) return;
  const groups = state.role === "teacher" ? TEACHER_NAV : STUDENT_NAV;
  const pendingCount = state.questions.filter(q => !q.ansReplly).length;

  nav.innerHTML = groups.map(group => `
    <div class="nav-group-label">${group.group}</div>
    ${group.items.map(item => {
      let badgeHtml = "";
      if (item.badgeKey === "pendingQuestions" && pendingCount > 0) {
        badgeHtml = `<span class="nav-badge">${pendingCount}</span>`;
      } else if (item.badgeKey === "homeworkCount" && state.homeworks.length > 0) {
        badgeHtml = `<span class="nav-badge teal">${state.homeworks.length}</span>`;
      }
      return `
        <button class="nav-item ${state.currentScreen === item.id ? "active" : ""}" onclick="navigate('${item.id}')">
          ${getIconSvg(item.icon)}
          <span>${item.label}</span>
          ${badgeHtml}
        </button>
      `;
    }).join("")}
  `).join("");
}

function toggleSidebar(open) {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  if (sidebar) sidebar.classList.toggle("open", open);
  if (overlay) overlay.classList.toggle("active", open);
}

function updateUserProfileUI() {
  const initials = (state.user.name || "U").split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("sidebar-avatar", initials);
  setTxt("sidebar-user-name", state.user.name);
  setTxt("sidebar-user-role", state.user.roleLabel);
  setTxt("profile-avatar", initials);
  setTxt("profile-name", state.user.name);
  setTxt("profile-email", state.user.email);
  setTxt("profile-role-badge", state.role === "teacher" ? "Teacher Account" : "Student Account");
}

function refreshKPIs() {
  const total = state.students.length;
  const present = state.students.filter(s => (state.attendanceMap[s.studentId] || "present") === "present").length;
  const rate = total ? Math.round((present / total) * 100) : 0;
  const pending = state.questions.filter(q => !q.ansReplly).length;

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("kpi-total-students", total);
  setTxt("kpi-attendance-rate", `${rate}%`);
  setTxt("kpi-pending-questions", pending);
  setTxt("kpi-total-homework", state.homeworks.length);
}

function getSemesterNumber(value) {
  if (!value) return null;
  const text = String(value).trim().toLowerCase();
  const numMatch = text.match(/[1-8]/);
  if (numMatch) return Number(numMatch[0]);

  const wordMap = [
    ["first", 1], ["fast", 1], ["one", 1],
    ["second", 2], ["two", 2],
    ["third", 3], ["three", 3],
    ["fourth", 4], ["four", 4],
    ["fifth", 5], ["five", 5],
    ["sixth", 6], ["six", 6],
    ["seventh", 7], ["seven", 7],
    ["eighth", 8], ["eight", 8]
  ];
  for (const [word, num] of wordMap) {
    if (text.includes(word)) return num;
  }
  return null;
}

function getSemesterLabel(value) {
  const num = getSemesterNumber(value);
  if (num && SEMESTERS[num]) return `${SEMESTERS[num]} Semester`;
  return value ? String(value) : "Unassigned";
}

function matchesSemester(studentClass, selectedSemester) {
  if (!studentClass) return false;
  if (String(studentClass).trim().toLowerCase() === String(selectedSemester).trim().toLowerCase()) {
    return true;
  }
  const selNum = getSemesterNumber(selectedSemester);
  const stuNum = getSemesterNumber(studentClass);
  return Boolean(selNum && stuNum && selNum === stuNum);
}

function loadingHtml(text = "Loading from Supabase...") {
  return `<div class="loading-box"><div class="spinner"></div><span>${escapeHtml(text)}</span></div>`;
}

/* ==========================================================================
   Attendance Screen (Semester-wise from live Supabase student_list)
   ========================================================================== */

function selectAttendanceSemester(semValue) {
  const sel = document.getElementById("att-semester-select");
  if (sel && sel.value !== semValue) sel.value = semValue;
  renderAttendance();
}

function getAttendanceFilteredStudents(sem) {
  if (sem === "all") return state.students;
  return state.students.filter(s => matchesSemester(s.studentClass, sem));
}

function renderAttendanceSemesterPills(activeSem) {
  const wrap = document.getElementById("att-semester-pills");
  if (!wrap) return;

  const pills = [
    { value: "all", label: `All Semesters (${state.students.length})` },
    ...SEMESTERS.slice(1).map(sem => {
      const count = state.students.filter(s => matchesSemester(s.studentClass, sem)).length;
      return { value: sem, label: `${sem} Sem (${count})` };
    })
  ];

  wrap.innerHTML = pills.map(p => `
    <button class="filter-pill ${activeSem === p.value ? "active" : ""}" onclick="selectAttendanceSemester('${p.value}')">
      ${escapeHtml(p.label)}
    </button>
  `).join("");
}

function buildAttendanceRowHtml(stu) {
  const status = state.attendanceMap[stu.studentId] || "present";
  return `
    <tr>
      <td>
        <div class="student-cell">
          <div class="student-avatar">${escapeHtml((stu.name || "S")[0].toUpperCase())}</div>
          <div>
            <strong>${escapeHtml(stu.name)}</strong>
            <div style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(getSemesterLabel(stu.studentClass))}</div>
          </div>
        </div>
      </td>
      <td><span class="badge badge-blue">${escapeHtml(stu.studentId)}</span></td>
      <td>
        <button class="att-toggle-btn ${status === "present" ? "present-active" : ""}" onclick="setAttendance('${escapeAttr(stu.studentId)}', 'present')">
          ✓ Present
        </button>
      </td>
      <td>
        <button class="att-toggle-btn ${status === "absent" ? "absent-active" : ""}" onclick="setAttendance('${escapeAttr(stu.studentId)}', 'absent')">
          ✕ Absent
        </button>
      </td>
    </tr>
  `;
}

function renderAttendance() {
  const sem = document.getElementById("att-semester-select")?.value || "all";
  document.getElementById("att-semester-heading").textContent =
    sem === "all" ? "All Semesters — Attendance" : `Semester ${sem} — Attendance`;
  const today = new Date().toLocaleDateString("en-GB").replaceAll("/", "-");
  document.getElementById("att-date-display").textContent = `Date : ${today}`;

  renderAttendanceSemesterPills(sem);

  const tbody = document.getElementById("attendance-tbody");
  if (state.loading.students && !state.students.length) {
    tbody.innerHTML = `<tr><td colspan="4">${loadingHtml("Loading students from Supabase...")}</td></tr>`;
    return;
  }

  const list = getAttendanceFilteredStudents(sem);
  const present = list.filter(s => (state.attendanceMap[s.studentId] || "present") === "present").length;
  const absent = list.length - present;

  document.getElementById("att-total-count").textContent = list.length;
  document.getElementById("att-present-count").textContent = present;
  document.getElementById("att-absent-count").textContent = absent;

  if (!list.length) {
    const isAnonEmpty = state.students.length === 0 && !state.authUser;
    const emptyMsg = isAnonEmpty
      ? "Supabase student_list returned 0 rows. You are not signed in — if RLS is enabled on student_list, please Log In with your Supabase account."
      : (sem === "all"
          ? "No students found in student_list yet. Add students first."
          : `No students found in ${sem} Semester.`);
    const actionBtn = isAnonEmpty
      ? `<div style="margin-top:14px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
           <button class="btn btn-primary btn-sm" onclick="goStandalone('login', 'teacher')">Log In to Supabase</button>
           <button class="btn btn-soft btn-sm" onclick="navigate('add-account')">+ Add Student</button>
         </div>`
      : "";
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><p>${escapeHtml(emptyMsg)}</p>${actionBtn}</div></td></tr>`;
    return;
  }

  // When "All Semesters" is selected, group rows cleanly semester-wise (1st -> 8th -> Other)
  if (sem === "all") {
    let rowsHtml = "";
    const matchedIds = new Set();

    SEMESTERS.slice(1).forEach(semesterCode => {
      const groupStudents = list.filter(s => matchesSemester(s.studentClass, semesterCode));
      if (!groupStudents.length) return;
      groupStudents.forEach(s => matchedIds.add(s.studentId));
      const groupPresent = groupStudents.filter(s => (state.attendanceMap[s.studentId] || "present") === "present").length;
      const groupAbsent = groupStudents.length - groupPresent;

      rowsHtml += `
        <tr class="attendance-group-row">
          <td colspan="4">
            <div class="attendance-group-header">
              <span>📚 ${escapeHtml(semesterCode)} Semester (${groupStudents.length} Students)</span>
              <span>Present: ${groupPresent} &nbsp;|&nbsp; Absent: ${groupAbsent}</span>
            </div>
          </td>
        </tr>
      `;
      rowsHtml += groupStudents.map(buildAttendanceRowHtml).join("");
    });

    const otherStudents = list.filter(s => !matchedIds.has(s.studentId));
    if (otherStudents.length) {
      const otherPresent = otherStudents.filter(s => (state.attendanceMap[s.studentId] || "present") === "present").length;
      rowsHtml += `
        <tr class="attendance-group-row">
          <td colspan="4">
            <div class="attendance-group-header">
              <span>📚 Other Classes (${otherStudents.length} Students)</span>
              <span>Present: ${otherPresent} &nbsp;|&nbsp; Absent: ${otherStudents.length - otherPresent}</span>
            </div>
          </td>
        </tr>
      `;
      rowsHtml += otherStudents.map(buildAttendanceRowHtml).join("");
    }

    tbody.innerHTML = rowsHtml;
    return;
  }

  tbody.innerHTML = list.map(buildAttendanceRowHtml).join("");
}

function setAttendance(studentId, status) {
  state.attendanceMap[studentId] = status;
  renderAttendance();
  refreshKPIs();
}

function markAllAttendance(status) {
  const sem = document.getElementById("att-semester-select")?.value || "all";
  const targetList = getAttendanceFilteredStudents(sem);
  if (!targetList.length) {
    showToast("No students in this semester to update", "info");
    return;
  }
  targetList.forEach(s => { state.attendanceMap[s.studentId] = status; });
  renderAttendance();
  refreshKPIs();
  const scopeLabel = sem === "all" ? "all semesters" : `${sem} Semester`;
  showToast(`Marked ${targetList.length} students in ${scopeLabel} as ${status}`, "success");
}

function saveAttendance() {
  const sem = document.getElementById("att-semester-select")?.value || "all";
  const targetList = getAttendanceFilteredStudents(sem);
  const present = targetList.filter(s => (state.attendanceMap[s.studentId] || "present") === "present").length;
  const scopeLabel = sem === "all" ? "All Semesters" : `${sem} Semester`;
  showToast(`${scopeLabel} attendance recorded! (${present}/${targetList.length} Present)`, "success");
}

/* ==========================================================================
   Homework (Supabase table: teacher_homework)
   ========================================================================== */

function populateSubjects() {
  const sel = document.getElementById("hw-subject");
  sel.innerHTML = `<option value="">Select Subject</option>` +
    SUBJECTS.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");

  const deadline = document.getElementById("hw-deadline");
  if (deadline) deadline.value = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
}

function renderStudentHomeworks() {
  const grid = document.getElementById("student-homework-grid");
  if (state.loading.homeworks && !state.homeworks.length) {
    grid.innerHTML = loadingHtml("Loading homeworks from Supabase...");
    return;
  }
  if (!state.homeworks.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>No homework available in teacher_homework table</p></div>`;
    return;
  }

  grid.innerHTML = state.homeworks.map((hw, idx) => `
    <div class="homework-card" onclick="openHomeworkDetails(${hw.id}, ${idx + 1})">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="badge badge-blue">${escapeHtml(hw.className)}</span>
        <span class="badge badge-teal">Sec ${escapeHtml(hw.section)}</span>
      </div>
      <h3 style="font-size:1.1rem; font-weight:800;">${escapeHtml(hw.subject)}</h3>
      <p style="font-size:0.88rem; color:var(--text-secondary); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
        ${escapeHtml(hw.addHomework)}
      </p>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border-color); font-size:0.8rem; color:var(--text-muted);">
        <span>📅 Deadline: <strong>${escapeHtml(formatDate(hw.dateLine))}</strong></span>
        <span style="color:var(--primary-blue); font-weight:700;">View Details →</span>
      </div>
    </div>
  `).join("");
}

function openHomeworkDetails(hwId, idx) {
  const hw = state.homeworks.find(h => String(h.id) === String(hwId));
  if (!hw) return;
  state.selectedHomeworkId = hwId;

  document.getElementById("hw-detail-subtitle").textContent = `${hw.subject} • ${hw.className}`;
  document.getElementById("hw-d-subject").textContent = hw.subject;
  document.getElementById("hw-d-class").textContent = hw.className;
  document.getElementById("hw-d-section").textContent = hw.section;
  document.getElementById("hw-d-deadline").textContent = formatDate(hw.dateLine);
  document.getElementById("hw-d-created").textContent = formatDate(hw.createAt);
  document.getElementById("hw-d-index-label").textContent = `Homework : #${idx}`;
  document.getElementById("hw-d-content").textContent = hw.addHomework;

  navigate("student-homework-details");
}

/* ==========================================================================
   Add Student Marks & Results (Supabase table: student_result)
   ========================================================================== */

function renderMarkRows() {
  const container = document.getElementById("mark-inputs-container");
  document.getElementById("mark-rows-count").textContent = state.markDraftRows.length;

  container.innerHTML = state.markDraftRows.map((row, idx) => `
    <div class="mark-row-card">
      <div class="row-index-badge">${idx + 1}</div>
      <div class="form-group">
        <label class="form-label">Student Name</label>
        <input class="form-control" type="text" placeholder="Enter Student Name" value="${escapeHtml(row.name)}" oninput="state.markDraftRows[${idx}].name = this.value">
      </div>
      <div class="form-group">
        <label class="form-label">Roll Number</label>
        <input class="form-control" type="text" placeholder="Enter Roll Number" value="${escapeHtml(row.roll)}" oninput="state.markDraftRows[${idx}].roll = this.value">
      </div>
      <div class="form-group">
        <label class="form-label">Mark / GPA</label>
        <input class="form-control" type="text" placeholder="e.g. 3.90" value="${escapeHtml(row.mark)}" oninput="state.markDraftRows[${idx}].mark = this.value">
      </div>
      <button type="button" class="btn btn-danger-soft btn-sm" onclick="removeMarkRow(${idx})" ${state.markDraftRows.length === 1 ? "disabled style='opacity:0.45'" : ""}>Delete</button>
    </div>
  `).join("");
}

function addMarkRow() {
  state.markDraftRows.push({ name: "", roll: "", mark: "" });
  renderMarkRows();
}

function removeMarkRow(idx) {
  if (state.markDraftRows.length > 1) {
    state.markDraftRows.splice(idx, 1);
    renderMarkRows();
  }
}

async function submitMarks() {
  const className = document.getElementById("mark-class").value;
  const section = document.getElementById("mark-section").value;
  const subject = document.getElementById("mark-subject").value;
  const exam = document.getElementById("mark-exam").value;

  if (!className || !section || !subject || !exam) {
    showToast("Please select class, section, subject and exam", "error");
    return;
  }

  for (const row of state.markDraftRows) {
    if (!row.name.trim() || !row.roll.trim() || !row.mark.trim()) {
      showToast("Please fill all the student fields", "error");
      return;
    }
  }

  if (!db) {
    showToast("Supabase not connected", "error");
    return;
  }

  try {
    const payload = state.markDraftRows.map(row => ({
      name: row.name.trim(),
      roll: row.roll.trim(),
      class: className,
      section,
      subject,
      exam,
      mark: row.mark.trim()
    }));

    const { error } = await db.from("student_result").insert(payload);
    if (error) throw error;

    state.markDraftRows = [{ name: "", roll: "", mark: "" }];
    renderMarkRows();
    await fetchResults();
    showToast("Marks saved to Supabase successfully!", "success");
  } catch (err) {
    showToast(`Failed to add mark: ${err.message || err}`, "error");
  }
}

function renderResultGroups() {
  const btnAdd = document.getElementById("btn-goto-add-mark");
  if (btnAdd) btnAdd.classList.toggle("hidden", state.role !== "teacher");

  const grid = document.getElementById("result-groups-grid");
  if (state.loading.results && !state.results.length) {
    grid.innerHTML = loadingHtml("Loading student results from Supabase...");
    return;
  }

  const groupsMap = new Map();
  state.results.forEach(r => {
    const key = `${r.className}__${r.exam}`;
    if (!groupsMap.has(key)) {
      groupsMap.set(key, { className: r.className, exam: r.exam, count: 0 });
    }
    groupsMap.get(key).count += 1;
  });

  const groups = Array.from(groupsMap.values());
  if (!groups.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>No result found in student_result table</p></div>`;
    return;
  }

  grid.innerHTML = groups.map(g => `
    <div class="result-group-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="badge badge-green">PUBLISH</span>
        <span class="badge badge-blue">${g.count} Records</span>
      </div>
      <div>
        <h3 style="font-size:1.18rem; font-weight:800;">${escapeHtml(g.exam)}</h3>
        <p class="text-muted" style="font-size:0.88rem; margin-top:3px;">Class / Semester: <strong>${escapeHtml(g.className)}</strong></p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openResultDetails('${escapeAttr(g.className)}', '${escapeAttr(g.exam)}')">
        View Result Sheet →
      </button>
    </div>
  `).join("");
}

function openResultDetails(className, exam) {
  state.selectedResultGroup = { className, exam };
  document.getElementById("result-roll-search").value = "";
  navigate("result-details");
}

function renderResultDetails() {
  if (!state.selectedResultGroup) return;
  const { className, exam } = state.selectedResultGroup;
  document.getElementById("result-detail-title").textContent = `${className} — ${exam}`;

  const q = document.getElementById("result-roll-search").value.trim().toLowerCase();
  const list = state.results.filter(r =>
    r.className === className &&
    r.exam === exam &&
    (!q || r.roll.toLowerCase().includes(q) || r.name.toLowerCase().includes(q))
  );

  document.getElementById("result-detail-count").textContent = `${list.length} Results`;
  const container = document.getElementById("result-details-list");

  if (!list.length) {
    container.innerHTML = `<div class="empty-state"><p>No result found</p></div>`;
    return;
  }

  container.innerHTML = list.map((r, idx) => `
    <div class="result-student-card">
      <div class="result-student-summary" onclick="toggleResultCard(${idx})">
        <div class="student-cell">
          <div class="student-avatar">${escapeHtml((r.name || "?")[0].toUpperCase())}</div>
          <div>
            <strong>${escapeHtml(r.name)}</strong>
            <div style="font-size:0.8rem; color:var(--text-muted);">Roll: ${escapeHtml(r.roll)} | ID: ${escapeHtml(String(r.id))}</div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <span class="gpa-pill">GPA: ${escapeHtml(r.mark)}</span>
          <span style="color:var(--text-muted); font-size:0.85rem;">▾</span>
        </div>
      </div>
      <div id="result-expand-${idx}" class="result-student-details">
        <div class="detail-kv"><span>Subject</span><strong>${escapeHtml(r.subject)}</strong></div>
        <div class="detail-kv"><span>Section</span><strong>${escapeHtml(r.section)}</strong></div>
        <div class="detail-kv"><span>Class</span><strong>${escapeHtml(r.className)}</strong></div>
      </div>
    </div>
  `).join("");
}

function toggleResultCard(idx) {
  const el = document.getElementById(`result-expand-${idx}`);
  if (el) el.classList.toggle("hidden");
}

/* ==========================================================================
   Teacher & Student Exam Routine
   ========================================================================== */

function renderTeacherRoutineEditor() {
  const container = document.getElementById("routine-editor-list");
  container.innerHTML = state.routines.map((r, idx) => `
    <div class="routine-item-card">
      <div class="routine-item-header">
        <h4>Routine #${idx + 1}</h4>
        ${state.routines.length > 1 ? `<button class="btn btn-danger-soft btn-sm" onclick="removeRoutineRow(${idx})">Remove</button>` : ""}
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Subject Name</label>
          <input class="form-control" type="text" placeholder="Enter Your Subject Name" value="${escapeHtml(r.subject)}" oninput="state.routines[${idx}].subject = this.value">
        </div>
        <div class="form-group">
          <label class="form-label">Exam Date</label>
          <input class="form-control" type="date" value="${escapeHtml(r.examDate)}" onchange="state.routines[${idx}].examDate = this.value">
        </div>
        <div class="form-group">
          <label class="form-label">Subject Code</label>
          <input class="form-control" type="text" placeholder="Enter Your Subject Code" value="${escapeHtml(r.subjectCode)}" oninput="state.routines[${idx}].subjectCode = this.value">
        </div>
        <div class="form-group">
          <label class="form-label">Class Name</label>
          <input class="form-control" type="text" placeholder="Enter Your Class Name" value="${escapeHtml(r.className)}" oninput="state.routines[${idx}].className = this.value">
        </div>
        <div class="form-group full">
          <label class="form-label">Day</label>
          <select class="form-control" onchange="state.routines[${idx}].day = this.value">
            ${DAYS.map(d => `<option value="${d}" ${r.day === d ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
      </div>
    </div>
  `).join("");
}

function addRoutineRow() {
  state.routines.push({
    id: Date.now(),
    subject: "",
    examDate: "2027-01-15",
    subjectCode: "",
    className: "7th Semester",
    day: "Saturday"
  });
  renderTeacherRoutineEditor();
}

function removeRoutineRow(idx) {
  state.routines.splice(idx, 1);
  renderTeacherRoutineEditor();
}

function saveRoutines() {
  try {
    localStorage.setItem("sm_exam_routines", JSON.stringify(state.routines));
  } catch (_) {}
  showToast("Exam routine saved successfully!", "success");
}

function renderStudentRoutineTable() {
  const tbody = document.getElementById("student-routine-tbody");
  tbody.innerHTML = state.routines.map((r, idx) => `
    <tr>
      <td><strong>#${idx + 1}</strong></td>
      <td><strong>${escapeHtml(r.subject || "TBD")}</strong></td>
      <td><span class="badge badge-blue">${escapeHtml(r.subjectCode || "N/A")}</span></td>
      <td>${escapeHtml(r.className || "N/A")}</td>
      <td>${escapeHtml(r.examDate || "N/A")}</td>
      <td><span class="badge badge-teal">${escapeHtml(r.day)}</span></td>
    </tr>
  `).join("");
}

/* ==========================================================================
   Teacher & Student Solutions (Supabase table: student_question)
   ========================================================================== */

function renderTeacherSolutions() {
  const pendingEl = document.getElementById("teacher-pending-questions");
  const completedEl = document.getElementById("teacher-completed-questions");

  if (state.loading.questions && !state.questions.length) {
    pendingEl.innerHTML = loadingHtml("Loading questions from Supabase...");
    completedEl.innerHTML = "";
    return;
  }

  const pending = state.questions.filter(q => !q.ansReplly);
  const completed = state.questions.filter(q => q.ansReplly);

  document.getElementById("pending-sol-count").textContent = pending.length;
  document.getElementById("completed-sol-count").textContent = completed.length;

  const renderList = (arr, isPending) => {
    if (!arr.length) {
      return `<div class="card" style="text-align:center; color:var(--text-muted); padding:26px;">No questions available.</div>`;
    }
    return arr.map((q, idx) => `
      <div class="question-card">
        <div class="question-card-left">
          <div class="question-num">${idx + 1}</div>
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <strong>${escapeHtml(q.name)}</strong>
              <span class="badge ${isPending ? "badge-red" : "badge-green"}">${isPending ? "Pending" : "Completed"}</span>
              <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(formatRelativeTime(q.createdAt))}</span>
            </div>
            <p style="font-size:0.93rem; color:var(--text-secondary);">${escapeHtml(q.question)}</p>
          </div>
        </div>
        <div class="question-actions">
          <button class="btn ${isPending ? "btn-primary" : "btn-soft"} btn-sm" onclick="openTeacherReply(${q.id}, ${idx + 1})">
            ${isPending ? "Reply" : "Edit Reply"}
          </button>
        </div>
      </div>
    `).join("");
  };

  pendingEl.innerHTML = renderList(pending, true);
  completedEl.innerHTML = renderList(completed, false);
}

function openTeacherReply(questionId, num) {
  const q = state.questions.find(item => String(item.id) === String(questionId));
  if (!q) return;
  state.selectedQuestionId = q.id;

  document.getElementById("teacher-sol-meta").textContent = `Asked ${formatRelativeTime(q.createdAt)}`;
  document.getElementById("teacher-sol-student").textContent = `Name: ${q.name}`;
  document.getElementById("teacher-sol-qnum").textContent = `Question #${num}`;
  document.getElementById("teacher-sol-qtext").textContent = q.question;
  document.getElementById("teacher-sol-textarea").value = q.questionAns || "";
  document.getElementById("teacher-sol-file-name").textContent = "";

  navigate("teacher-solution");
}

async function submitTeacherSolution() {
  const ans = document.getElementById("teacher-sol-textarea").value.trim();
  if (!ans) {
    showToast("Please enter a solution", "error");
    return;
  }
  if (!db) {
    showToast("Supabase not connected", "error");
    return;
  }

  try {
    const { error } = await db
      .from("student_question")
      .update({ question_ans: ans, ans_replly: true })
      .eq("id", state.selectedQuestionId);
    if (error) throw error;

    await fetchQuestions();
    showToast("Solution saved to Supabase!", "success");
    navigate("teacher-solution-list");
  } catch (err) {
    showToast(`Failed to add solution: ${err.message || err}`, "error");
  }
}

function renderStudentQuestions() {
  const container = document.getElementById("student-questions-list");
  if (state.loading.questions && !state.questions.length) {
    container.innerHTML = loadingHtml("Loading questions from Supabase...");
    return;
  }
  if (!state.questions.length) {
    container.innerHTML = `<div class="empty-state"><p>No questions found. Click "+ Ask Question" to submit one.</p></div>`;
    return;
  }

  container.innerHTML = state.questions.map((q, idx) => `
    <div class="question-card">
      <div class="question-card-left">
        <div class="question-num">#${idx + 1}</div>
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
            <span class="badge ${q.ansReplly ? "badge-green" : "badge-amber"}">${q.ansReplly ? "Solved" : "Waiting for Teacher"}</span>
            <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(q.name)} • ${escapeHtml(formatRelativeTime(q.createdAt))}</span>
          </div>
          <p style="font-weight:600; color:var(--text-primary);">${escapeHtml(q.question)}</p>
        </div>
      </div>
      <div class="question-actions">
        <button class="btn btn-primary btn-sm" onclick="openStudentSolutionDetail(${q.id}, ${idx + 1})">VIEW</button>
        <button class="btn btn-soft btn-sm" onclick="openEditQuestion(${q.id})">Edit</button>
        <button class="btn btn-danger-soft btn-sm" onclick="deleteStudentQuestion(${q.id})">Delete</button>
      </div>
    </div>
  `).join("");
}

function openAskQuestion() {
  document.getElementById("edit-question-id").value = "";
  document.getElementById("student-q-text").value = "";
  document.getElementById("student-q-file-name").textContent = "";
  document.getElementById("ask-q-title").textContent = "ASK QUESTION";
  document.getElementById("ask-q-submit-btn").textContent = "ASK QUESTION";
  navigate("student-add-question");
}

function openEditQuestion(id) {
  const q = state.questions.find(item => String(item.id) === String(id));
  if (!q) return;
  document.getElementById("edit-question-id").value = q.id;
  document.getElementById("student-q-text").value = q.question;
  document.getElementById("ask-q-title").textContent = "EDIT QUESTION";
  document.getElementById("ask-q-submit-btn").textContent = "UPDATE QUESTION";
  navigate("student-add-question");
}

async function deleteStudentQuestion(id) {
  if (!db) {
    showToast("Supabase not connected", "error");
    return;
  }
  try {
    const { error } = await db.from("student_question").delete().eq("id", id);
    if (error) throw error;
    await fetchQuestions();
    renderStudentQuestions();
    refreshKPIs();
    showToast("Question deleted from Supabase!", "success");
  } catch (err) {
    showToast(`Delete failed: ${err.message || err}`, "error");
  }
}

function openStudentSolutionDetail(id, num) {
  const q = state.questions.find(item => String(item.id) === String(id));
  if (!q) return;
  state.selectedQuestionId = q.id;
  document.getElementById("stu-sol-qnum").textContent = `Question #${num}`;
  document.getElementById("stu-sol-qtext").textContent = q.question;
  document.getElementById("stu-sol-answer").textContent = q.questionAns && q.questionAns.trim()
    ? q.questionAns
    : "No Solution Yet. Your teacher will reply shortly.";
  navigate("student-details-solution");
}

function shareStudentAnswer() {
  const q = state.questions.find(item => String(item.id) === String(state.selectedQuestionId));
  if (!q || !q.questionAns) {
    showToast("No Solution Available to share yet", "error");
    return;
  }
  window.print();
}

/* ==========================================================================
   Notices & Events (Supabase table: notice)
   ========================================================================== */

function renderNoticeFeed() {
  document.getElementById("notice-count-badge").textContent = `${state.notices.length} Notices`;
  const container = document.getElementById("notice-feed-list");
  if (state.loading.notices && !state.notices.length) {
    container.innerHTML = loadingHtml("Loading notices from Supabase...");
    return;
  }
  if (!state.notices.length) {
    container.innerHTML = `<div class="empty-state"><p>No notices published yet</p></div>`;
    return;
  }
  container.innerHTML = state.notices.map(n => `
    <div class="notice-feed-item">
      <div class="notice-feed-meta">
        <div>
          <strong>${escapeHtml(n.name)}</strong>
          <div style="font-size:0.78rem; color:var(--primary-blue); font-weight:600;">${escapeHtml(n.profession)}</div>
        </div>
        <span class="badge badge-blue">${escapeHtml(n.date)}</span>
      </div>
      <p style="font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(n.body)}</p>
    </div>
  `).join("");
}

function renderStudentDashboardNotices() {
  const container = document.getElementById("student-dashboard-notices");
  if (!state.notices.length) {
    container.innerHTML = `<p class="text-muted" style="font-size:0.9rem;">No notices available right now.</p>`;
    return;
  }
  container.innerHTML = state.notices.slice(0, 4).map(n => `
    <div class="notice-feed-item">
      <div class="notice-feed-meta">
        <strong>${escapeHtml(n.name)} <span style="font-weight:500; color:var(--text-muted);">(${escapeHtml(n.profession)})</span></strong>
        <span class="badge badge-teal">${escapeHtml(n.date)}</span>
      </div>
      <p style="font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(n.body)}</p>
    </div>
  `).join("");
}

/* ==========================================================================
   All Students & Student Details (Supabase table: student_list)
   ========================================================================== */

function renderSemesterPills() {
  const wrap = document.getElementById("semester-filter-pills");
  wrap.innerHTML = SEMESTERS.map((sem, idx) => `
    <button class="filter-pill ${state.selectedSemesterIndex === idx ? "active" : ""}" onclick="selectSemester(${idx})">
      ${idx === 0 ? "All Student" : `${sem} Sem`}
    </button>
  `).join("");
}

function selectSemester(idx) {
  state.selectedSemesterIndex = idx;
  renderAllStudents();
}

function renderAllStudents() {
  renderSemesterPills();
  const grid = document.getElementById("all-student-grid");
  if (state.loading.students && !state.students.length) {
    grid.innerHTML = loadingHtml("Loading students from Supabase...");
    return;
  }

  const q = (document.getElementById("student-search-input")?.value || "").trim().toLowerCase();

  let list = state.students;
  if (state.selectedSemesterIndex > 0) {
    const sem = SEMESTERS[state.selectedSemesterIndex];
    list = list.filter(s => matchesSemester(s.studentClass, sem));
  }
  if (q) {
    list = list.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.studentId.toLowerCase().includes(q)
    );
  }

  const label = state.selectedSemesterIndex === 0
    ? `All Student (${list.length})`
    : `${SEMESTERS[state.selectedSemesterIndex]} Semester (${list.length})`;
  document.getElementById("all-student-heading").textContent = label;

  if (!list.length) {
    const isAnonEmpty = state.students.length === 0 && !state.authUser;
    const msg = isAnonEmpty
      ? "Supabase student_list returned 0 rows. If Row Level Security (RLS) is enabled on student_list, please Log In with your Supabase account to view students."
      : "No student found in this semester";
    const actionBtn = isAnonEmpty
      ? `<div style="margin-top:14px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
           <button class="btn btn-primary btn-sm" onclick="goStandalone('login', 'teacher')">Log In to Supabase</button>
           <button class="btn btn-soft btn-sm" onclick="navigate('add-account')">+ Add Student</button>
         </div>`
      : "";
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>${escapeHtml(msg)}</p>${actionBtn}</div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <div class="student-list-card" onclick="openStudentDetails('${escapeAttr(s.studentId)}')">
      <div class="student-avatar" style="width:48px; height:48px; font-size:1.1rem;">${escapeHtml((s.name || "S")[0].toUpperCase())}</div>
      <div style="min-width:0; flex:1;">
        <h4 style="font-size:0.98rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(s.name)}</h4>
        <div style="font-size:0.82rem; color:var(--text-muted); margin-top:2px;">ID: ${escapeHtml(s.studentId)} • ${escapeHtml(s.studentClass)}</div>
      </div>
      <span style="color:var(--primary-blue); font-weight:800;">→</span>
    </div>
  `).join("");
}

function openStudentDetails(studentId) {
  const s = state.students.find(st => st.studentId === studentId);
  if (!s) return;
  state.selectedStudentId = studentId;

  document.getElementById("detail-stu-avatar").textContent = (s.name || "S")[0].toUpperCase();
  document.getElementById("detail-stu-name").textContent = s.name;
  document.getElementById("detail-stu-badge").textContent = `ID: ${s.studentId}  |  Class: ${s.studentClass}`;
  document.getElementById("detail-dob").textContent = s.dateBirth || "N/A";
  document.getElementById("detail-gender").textContent = s.gender || "N/A";
  document.getElementById("detail-blood").textContent = s.bloodGroup || "N/A";
  document.getElementById("detail-religion").textContent = s.religion || "N/A";
  document.getElementById("detail-father").textContent = s.fatherName || "N/A";
  document.getElementById("detail-mother").textContent = s.motherName || "N/A";
  document.getElementById("detail-phone").textContent = s.studentNumber || "N/A";
  document.getElementById("detail-guardian").textContent = s.guardinNumber || "N/A";
  document.getElementById("detail-email").textContent = s.email || "N/A";
  document.getElementById("detail-address").textContent = s.address || "N/A";

  navigate("student-details");
}

function confirmDeleteCurrentStudent() {
  openModal(
    "Delete Student",
    "Are you sure you want to delete this student from Supabase permanently?",
    [
      { label: "Cancel", cls: "btn btn-outline btn-sm", onClick: closeModal },
      { label: "Delete", cls: "btn btn-danger btn-sm", onClick: async () => {
        if (!db) return;
        try {
          const { error } = await db
            .from("student_list")
            .delete()
            .eq("student_id", state.selectedStudentId);
          if (error) throw error;
          closeModal();
          await fetchStudents();
          showToast("Student deleted from Supabase!", "success");
          navigate("all-student");
        } catch (err) {
          closeModal();
          showToast(`Delete failed: ${err.message || err}`, "error");
        }
      }}
    ]
  );
}

/* ==========================================================================
   Student Quiz
   ========================================================================== */

function renderQuiz() {
  const total = state.quiz.questions.length;
  document.getElementById("quiz-score-badge").textContent = `Score: ${state.quiz.score} / ${total}`;

  const container = document.getElementById("quiz-container");
  container.innerHTML = state.quiz.questions.map((item, qIdx) => {
    const picked = state.quiz.answered[qIdx];
    return `
      <div style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid var(--border-color);">
        <h4 style="font-size:1.02rem; margin-bottom:12px;">Q${qIdx + 1}. ${escapeHtml(item.q)}</h4>
        ${item.options.map((opt, oIdx) => {
          let cls = "quiz-option";
          if (picked !== undefined) {
            if (oIdx === item.answer) cls += " correct";
            else if (oIdx === picked) cls += " wrong";
          }
          return `
            <button class="${cls}" onclick="answerQuiz(${qIdx}, ${oIdx})" ${picked !== undefined ? "disabled" : ""}>
              <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHtml(opt)}
            </button>
          `;
        }).join("")}
      </div>
    `;
  }).join("");
}

function answerQuiz(qIdx, oIdx) {
  if (state.quiz.answered[qIdx] !== undefined) return;
  state.quiz.answered[qIdx] = oIdx;
  if (oIdx === state.quiz.questions[qIdx].answer) {
    state.quiz.score += 1;
    showToast("Correct answer!", "success");
  } else {
    showToast("Incorrect! Correct option highlighted in green.", "info");
  }
  renderQuiz();
}

function resetQuiz() {
  state.quiz.answered = {};
  state.quiz.score = 0;
  renderQuiz();
  showToast("Quiz restarted!", "info");
}

/* ==========================================================================
   Theme, Language, Modals & Helpers
   ========================================================================== */

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("theme-btn-light")?.classList.toggle("active", theme === "light");
  document.getElementById("theme-btn-dark")?.classList.toggle("active", theme === "dark");
}

function toggleTheme() {
  setTheme(state.theme === "light" ? "dark" : "light");
}

function setLanguage(lang) {
  state.lang = lang;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("lang-btn-en")?.classList.toggle("active", lang === "en");
  document.getElementById("lang-btn-bn")?.classList.toggle("active", lang === "bn");
  const onbBtn = document.getElementById("onb-lang-btn");
  if (onbBtn) onbBtn.textContent = lang === "en" ? "বাংলা" : "English";
}

function toggleLanguage() {
  setLanguage(state.lang === "en" ? "bn" : "en");
}

function openInfoModal(type) {
  const content = {
    school: [
      "Profile of School",
      "School Management Institute is committed to modern academic excellence across Computer Science, Electrical, Civil, and Mechanical disciplines. Campus: Academic Avenue, Dhaka • Est. 2005."
    ],
    publication: [
      "Profile of Publication",
      "Official Academic Syllabi, Lab Manuals, Semester Question Banks, and Digital Lecture Notes published quarterly by the Academic Research Board."
    ],
    emergency: [
      "Emergency Contacts",
      "Principal Office: +880 1700-000111 • Academic Helpline: +880 1700-000222 • Campus Medical Desk: +880 1700-000999 • Email: support@schoolmanagement.edu"
    ]
  };
  const [title, body] = content[type];
  openModal(title, body, [{ label: "Close", cls: "btn btn-primary btn-sm", onClick: closeModal }]);
}

function openLogoutModal() {
  openModal(
    "Log Out",
    "Are you sure you want to logout from your Supabase session?",
    [
      { label: "Cancel", cls: "btn btn-outline btn-sm", onClick: closeModal },
      { label: "Log Out", cls: "btn btn-danger btn-sm", onClick: async () => {
        if (db) {
          try { await db.auth.signOut(); } catch (_) {}
        }
        applyAuthUser(null);
        closeModal();
        goStandalone("login");
        showToast("Logged out successfully", "info");
      }}
    ]
  );
}

function openModal(title, body, actions) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").textContent = body;
  const actionsEl = document.getElementById("modal-actions");
  actionsEl.innerHTML = "";
  actions.forEach(a => {
    const btn = document.createElement("button");
    btn.className = a.cls;
    btn.textContent = a.label;
    btn.onclick = a.onClick;
    actionsEl.appendChild(btn);
  });
  document.getElementById("app-modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("app-modal").classList.add("hidden");
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function handleFilePreview(input, targetSpanId) {
  const file = input.files && input.files[0];
  document.getElementById(targetSpanId).textContent = file ? `Selected: ${file.name}` : "";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(str) {
  return String(str ?? "").replaceAll("\\", "\\\\").replaceAll("'", "\\'");
}

/* ==========================================================================
   Form Handlers & Boot Initialization (Supabase Auth & Inserts)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  populateSubjects();

  // Check existing Supabase Auth session on startup
  if (db) {
    try {
      const { data } = await db.auth.getSession();
      if (data?.session?.user) {
        applyAuthUser(data.session.user);
      }
      db.auth.onAuthStateChange((event, session) => {
        applyAuthUser(session?.user || null);
        if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
          syncAllFromSupabase(false);
        }
      });
    } catch (err) {
      console.warn("Auth session check failed:", err);
    }
    setupRealtimeSync();
    syncAllFromSupabase(false);
  } else {
    setDbStatus("error", "SDK Offline");
  }

  // 1. Supabase Login Form (matches LoginService.login)
  document.getElementById("login-form").addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;
    const role = document.getElementById("login-role").value;
    const btn = document.getElementById("login-submit-btn");

    if (!db) {
      showToast("Supabase SDK not loaded", "error");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Logging in...";
    try {
      const { data, error } = await db.auth.signInWithPassword({ email, password });
      if (error) throw error;
      applyAuthUser(data.user);
      showToast("Logged in with Supabase!", "success");
      enterWorkspace(role, role === "teacher" ? "teacher-dashboard" : "student-dashboard");
    } catch (err) {
      showToast(`Login failed: ${err.message || err}`, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Log In";
    }
  });

  // 2. Supabase Register Form (matches RegisterService.signUpUser)
  document.getElementById("register-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!db) {
      showToast("Supabase SDK not loaded", "error");
      return;
    }

    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value;
    const meta = {
      name: document.getElementById("reg-name").value.trim(),
      class: document.getElementById("reg-class").value,
      section: document.getElementById("reg-section").value,
      roll_no: document.getElementById("reg-roll").value.trim(),
      group: document.getElementById("reg-group").value.trim(),
      address: document.getElementById("reg-address").value.trim(),
      gender: document.getElementById("reg-gender").value
    };

    try {
      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: { data: meta }
      });
      if (error) throw error;
      e.target.reset();
      if (data.session) {
        applyAuthUser(data.user);
        showToast("Registration successful! Signed in.", "success");
        enterWorkspace("student", "student-dashboard");
      } else {
        showToast("Registration successful! Check email or log in.", "success");
        goStandalone("login", "student");
      }
    } catch (err) {
      showToast(`Registration failed: ${err.message || err}`, "error");
    }
  });

  // 3. Teacher Homework Form (matches TeacherHomeWorkService -> teacher_homework)
  document.getElementById("teacher-homework-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!db) {
      showToast("Supabase not connected", "error");
      return;
    }

    const basePayload = {
      class: document.getElementById("hw-class").value,
      section: document.getElementById("hw-section").value,
      subject: document.getElementById("hw-subject").value,
      addHomework: document.getElementById("hw-text").value.trim()
    };
    const dateLine = document.getElementById("hw-deadline").value;

    try {
      let { error } = await db
        .from("teacher_homework")
        .insert(dateLine ? { ...basePayload, date_line: dateLine } : basePayload);

      // Fallback to exact 4 columns from Flutter TeacherHomeWorkService if date_line differs
      if (error && dateLine) {
        const retry = await db.from("teacher_homework").insert(basePayload);
        error = retry.error;
      }
      if (error) throw error;

      e.target.reset();
      document.getElementById("hw-deadline").value = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
      await fetchHomeworks();
      refreshKPIs();
      showToast("Homework submitted to Supabase!", "success");
    } catch (err) {
      showToast(`Homework submission failed: ${err.message || err}`, "error");
    }
  });

  // 4. Teacher Notice Form (matches TeacherNoticeService -> notice)
  document.getElementById("teacher-notice-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!db) {
      showToast("Supabase not connected", "error");
      return;
    }

    const name = document.getElementById("notice-name").value.trim();
    const profession = document.getElementById("notice-profession").value.trim();
    const notice = document.getElementById("notice-body").value.trim();

    try {
      const { error } = await db.from("notice").insert({ name, profession, notice });
      if (error) throw error;

      document.getElementById("notice-body").value = "";
      document.getElementById("notice-image").value = "";
      document.getElementById("notice-img-name").textContent = "";
      await fetchNotices();
      renderNoticeFeed();
      showToast("Notice sent to Supabase!", "success");
    } catch (err) {
      showToast(`Notice sending failed: ${err.message || err}`, "error");
    }
  });

  // 5. Add Student Account Form (matches AddStudentService -> student_list)
  document.getElementById("add-student-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!db) {
      showToast("Supabase not connected", "error");
      return;
    }

    const payload = {
      name: document.getElementById("add-stu-name").value.trim(),
      email: document.getElementById("add-stu-email").value.trim(),
      student_id: document.getElementById("add-stu-id").value.trim(),
      student_number: document.getElementById("add-stu-phone").value.trim(),
      gender: document.getElementById("add-stu-gender").value,
      class: document.getElementById("add-stu-class").value,
      father_name: document.getElementById("add-stu-father").value.trim(),
      mother_name: document.getElementById("add-stu-mother").value.trim(),
      date_birth: document.getElementById("add-stu-dob").value,
      address: document.getElementById("add-stu-address").value.trim(),
      religion: document.getElementById("add-stu-religion").value,
      blood_group: document.getElementById("add-stu-blood").value,
      guardin_number: document.getElementById("add-stu-guardian").value.trim()
    };

    try {
      const { error } = await db.from("student_list").insert(payload).select();
      if (error) throw error;

      e.target.reset();
      await fetchStudents();
      refreshKPIs();
      showToast(`Student "${payload.name}" added to Supabase!`, "success");
      navigate("all-student");
    } catch (err) {
      showToast(`Failed to add student: ${err.message || err}`, "error");
    }
  });

  // 6. Student Ask / Edit Question Form (matches StudentSolutionService -> student_question)
  document.getElementById("student-question-form").addEventListener("submit", async e => {
    e.preventDefault();
    const text = document.getElementById("student-q-text").value.trim();
    const editId = document.getElementById("edit-question-id").value;
    if (!text) {
      showToast("Please enter a question", "error");
      return;
    }
    if (!db) {
      showToast("Supabase not connected", "error");
      return;
    }

    const studentName = state.authUser?.user_metadata?.name || state.user.name || "Student";

    try {
      if (editId) {
        const existing = state.questions.find(q => String(q.id) === String(editId));
        const { error } = await db
          .from("student_question")
          .update({
            question: text,
            name: existing?.name || studentName,
            question_ans: existing?.questionAns || ""
          })
          .eq("id", Number(editId));
        if (error) throw error;
        showToast("Question updated in Supabase!", "success");
      } else {
        const { error } = await db
          .from("student_question")
          .insert({ question: text, name: studentName });
        if (error) throw error;
        showToast("Question submitted to Supabase!", "success");
      }

      await fetchQuestions();
      navigate("student-solution");
    } catch (err) {
      showToast(`Question submit failed: ${err.message || err}`, "error");
    }
  });
});
