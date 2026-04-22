import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import { google } from "googleapis";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("ngv_sudan.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    phone TEXT UNIQUE,
    member_id TEXT UNIQUE,
    password TEXT DEFAULT '0000',
    status TEXT DEFAULT 'Pending',
    role TEXT DEFAULT 'Member',
    department TEXT,
    whatsapp TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Migration: Add columns if they don't exist
const tableInfo = db.prepare("PRAGMA table_info(users)").all();
const cols = (tableInfo as any[]).map(col => col.name);
if (!cols.includes('username')) {
  db.exec("ALTER TABLE users ADD COLUMN username TEXT");
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)");
}
if (!cols.includes('phone')) {
  db.exec("ALTER TABLE users ADD COLUMN phone TEXT");
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone ON users(phone)");
}
if (!cols.includes('whatsapp')) {
  db.exec("ALTER TABLE users ADD COLUMN whatsapp TEXT");
}

db.exec(`
  CREATE TABLE IF NOT EXISTS dept_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_key TEXT,
    title TEXT,
    description TEXT,
    phones TEXT, -- JSON array
    links TEXT, -- JSON array
    files TEXT, -- JSON array
    assigned_user_id INTEGER,
    assigned_user_name TEXT,
    assigned_at DATETIME,
    status TEXT DEFAULT 'Pending', -- Pending, Completed
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Migration: Add assignment columns to dept_tasks if they don't exist
const taskTableInfo = db.prepare("PRAGMA table_info(dept_tasks)").all();
const taskCols = (taskTableInfo as any[]).map(col => col.name);
if (!taskCols.includes('assigned_user_id')) {
  db.exec("ALTER TABLE dept_tasks ADD COLUMN assigned_user_id INTEGER");
}
if (!taskCols.includes('assigned_user_name')) {
  db.exec("ALTER TABLE dept_tasks ADD COLUMN assigned_user_name TEXT");
}
if (!taskCols.includes('assigned_at')) {
  db.exec("ALTER TABLE dept_tasks ADD COLUMN assigned_at DATETIME");
}
if (!taskCols.includes('status')) {
  db.exec("ALTER TABLE dept_tasks ADD COLUMN status TEXT DEFAULT 'Pending'");
}

db.exec(`
  CREATE TABLE IF NOT EXISTS departments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_key TEXT UNIQUE,
    tasks_ar TEXT,
    tasks_en TEXT,
    plans_ar TEXT,
    plans_en TEXT,
    values_ar TEXT,
    values_en TEXT,
    whatsapp_link TEXT
  );

  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page_key TEXT UNIQUE,
    content_ar TEXT,
    content_en TEXT
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS offices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_ar TEXT UNIQUE,
    name_en TEXT UNIQUE,
    details_ar TEXT,
    details_en TEXT,
    whatsapp_link TEXT,
    status TEXT DEFAULT 'In Progress',
    bank_account TEXT
  );

  CREATE TABLE IF NOT EXISTS tool_donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    office_id INTEGER,
    user_id INTEGER,
    tool_type TEXT,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(office_id) REFERENCES offices(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS news_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    department_id INTEGER,
    office_id INTEGER,
    title TEXT,
    content TEXT,
    media_url TEXT,
    media_type TEXT, -- 'image', 'video', 'article'
    status TEXT DEFAULT 'Pending', -- Admin might need to approve news
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(department_id) REFERENCES departments(id),
    FOREIGN KEY(office_id) REFERENCES offices(id)
  );

  CREATE TABLE IF NOT EXISTS ngv_bank_accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bank_name_ar TEXT,
    bank_name_en TEXT,
    account_number TEXT,
    account_holder TEXT
  );

  CREATE TABLE IF NOT EXISTS organizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    sector TEXT,
    description TEXT,
    bank_account TEXT,
    bank_user TEXT,
    social_links TEXT,
    financial_followup_link TEXT,
    states TEXT,
    registration_link TEXT,
    phone TEXT,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Migration: Add financial_followup_link column if it doesn't exist
const orgTableInfo = db.prepare("PRAGMA table_info(organizations)").all();
const orgCols = (orgTableInfo as any[]).map(col => col.name);
if (!orgCols.includes('financial_followup_link')) {
  db.exec("ALTER TABLE organizations ADD COLUMN financial_followup_link TEXT");
}
if (!orgCols.includes('registration_link')) {
  db.exec("ALTER TABLE organizations ADD COLUMN registration_link TEXT");
}
if (!orgCols.includes('phone')) {
  db.exec("ALTER TABLE organizations ADD COLUMN phone TEXT");
}

// Migrations for offices
try {
  db.exec("ALTER TABLE offices ADD COLUMN status TEXT DEFAULT 'In Progress'");
} catch (e) {}
try {
  db.exec("ALTER TABLE offices ADD COLUMN bank_account TEXT");
} catch (e) {}

// Migrations for news_posts
try {
  db.exec("ALTER TABLE news_posts ADD COLUMN department_id INTEGER");
} catch (e) {}
try {
  db.exec("ALTER TABLE news_posts ADD COLUMN office_id INTEGER");
} catch (e) {}

try {
  db.exec("ALTER TABLE organizations ADD COLUMN status TEXT DEFAULT 'Pending'");
} catch (e) {}

// Seed Offices
const officeCount = db.prepare("SELECT COUNT(*) as count FROM offices").get() as { count: number };
if (officeCount.count === 0) {
  const offices = [
    "مكتب الخرطوم", "مكتب الجزيرة", "مكتب البحر الأحمر", "مكتب كسلا",
    "مكتب القضارف", "مكتب سنار", "مكتب النيل الأبيض", "مكتب النيل الأزرق",
    "مكتب الشمالية", "مكتب نهر النيل", "مكتب شمال كردفان", "مكتب جنوب كردفان",
    "مكتب غرب كردفان", "مكتب شمال دارفور", "مكتب جنوب دارفور", "مكتب غرب دارفور",
    "مكتب وسط دارفور", "مكتب شرق دارفور"
  ];
  const stmt = db.prepare("INSERT INTO offices (name_ar, name_en) VALUES (?, ?)");
  offices.forEach(o => {
    const enName = o.replace("مكتب ", "Office "); // Simple mapping for now
    stmt.run(o, enName);
  });
}

// Database updates to normalize office names
db.prepare("UPDATE offices SET name_ar = 'مكتب البحر الأحمر' WHERE name_ar = 'مكتب بورتسودان'").run();
db.prepare("UPDATE offices SET name_ar = 'مكتب النيل الأزرق' WHERE name_ar = 'مكتب النيل الازرق'").run();
db.prepare("UPDATE offices SET name_ar = 'مكتب النيل الأبيض' WHERE name_ar = 'مكتب النيل الابيض'").run();

// Set Gedaref to Established
db.prepare("UPDATE offices SET status = 'Established' WHERE name_ar = 'مكتب القضارف'").run();

// Migration: Ensure password column exists and is populated
try {
  db.exec("ALTER TABLE users ADD COLUMN password TEXT DEFAULT '0000'");
} catch (e) {
  // Column already exists
}
db.prepare("UPDATE users SET password = '0000' WHERE password IS NULL OR password = ''").run();

// Function to generate unique 6-digit ID
function generateMemberId() {
  let memberId: string;
  let isUnique = false;
  while (!isUnique) {
    memberId = Math.floor(100000 + Math.random() * 900000).toString();
    const existing = db.prepare("SELECT id FROM users WHERE member_id = ?").get(memberId);
    if (!existing) isUnique = true;
  }
  return memberId!;
}

// Seed users from Google Sheet data
const initialUsers = [
  { name: "أحمد عمر عبدالرحمن ابراهيم", email: "aomer20001010@gmail.com", dept: "الإداري" },
  { name: "مصطفى عمر عبدالرحمن ابراهيم", email: "vision2056website@gmail.com", dept: "الإعلام" }
];

initialUsers.forEach(u => {
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(u.email);
  if (!existing) {
    db.prepare("INSERT INTO users (name, email, member_id, department, status, role) VALUES (?, ?, ?, ?, ?, ?)")
      .run(u.name, u.email, generateMemberId(), u.dept, 'Approved', u.email === 'aomer20001010@gmail.com' ? 'Admin' : 'Member');
  }
});

// Seed initial data if empty
const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number };
if (userCount.count === 0) {
  // Add an initial admin if still empty
  db.prepare("INSERT INTO users (name, email, member_id, status, role) VALUES (?, ?, ?, ?, ?)").run(
    "Admin User",
    "admin@ngvsudan.org",
    generateMemberId(),
    'Approved',
    'Admin'
  );
}

const deptCount = db.prepare("SELECT COUNT(*) as count FROM departments").get() as { count: number };
if (deptCount.count === 0) {
  const depts = [
    { key: 'media', ar: 'الإعلام', en: 'Media' },
    { key: 'pr', ar: 'العلاقات العامة', en: 'Public Relations' },
    { key: 'finance', ar: 'المالية', en: 'Finance' },
    { key: 'org', ar: 'التنظيم', en: 'Organization' }
  ];
  depts.forEach(d => {
    db.prepare("INSERT INTO departments (name_key, tasks_ar, tasks_en, plans_ar, plans_en, values_ar, values_en, whatsapp_link) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(d.key, `مهام ${d.ar}`, `Tasks for ${d.en}`, `خطط ${d.ar}`, `Plans for ${d.en}`, `قيم ${d.ar}`, `Values for ${d.en}`, "https://chat.whatsapp.com/example");
  });
}

// Update PR Department details as requested
db.prepare(`
  UPDATE departments 
  SET tasks_ar = ?, 
      values_ar = ?, 
      plans_ar = ?, 
      whatsapp_link = ? 
  WHERE name_key = 'pr'
`).run(
  `بناء وتعزيز صورة المنظمة داخلياً وخارجياً
التواصل مع وسائل الإعلام وشركاء المجتمع
تنظيم الفعاليات والأنشطة العامة
الرد على استفسارات الجمهور والمتابعين
دعم الأقسام الأخرى بالمعلومات اللازمة للتواصل الخارجي`,
  `الشفافية والوضوح في التواصل
الاحترافية في التعامل مع الجمهور والشركاء
الالتزام بالمواعيد والجودة
العمل بروح الفريق الواحد
الابتكار في طرق التواصل والترويج`,
  `🔹 خطة قصيرة المدى (0–6 أشهر)
إنشاء قنوات تواصل رسمية للأعضاء والمتابعين
تنظيم أول فعالية تعريفية بالشباب والفرق المشاركة

🔹 خطة متوسطة المدى (6–12 شهر)
بناء شراكات مع منظمات محلية ودولية
تنظيم ورش عمل وندوات للتوعية بقيم المنظمة

🔹 خطة طويلة المدى (1–3 سنوات)
تعزيز العلامة المؤسسية للمنظمة على المستوى الوطني
قياس وتحليل تأثير الحملات والتواصل وتحديث الخطط بناءً على النتائج`,
  "https://chat.whatsapp.com/Hf4PkIAsTih6kl9n6rf9uk"
);

// Update Media Department details as requested
db.prepare(`
  UPDATE departments 
  SET tasks_ar = ?, 
      values_ar = ?, 
      plans_ar = ?, 
      whatsapp_link = ? 
  WHERE name_key = 'media'
`).run(
  `إنتاج ونشر محتوى إعلامي يوضح رؤية المنظمة
إدارة حسابات المنظمة على وسائل التواصل الاجتماعي
كتابة النشرات الإخبارية والتقارير الدورية
تغطية الفعاليات والأنشطة الرسمية
متابعة الأخبار والتغطيات الإعلامية المتعلقة بالمنظمة
دعم الأقسام الأخرى بالمحتوى الإعلامي اللازم`,
  `الدقة والموثوقية في نشر المعلومات
الاحترافية في التعامل مع الإعلام والجمهور
الالتزام بالمواعيد والجودة
الإبداع في إنتاج المحتوى
الشفافية في تقديم المعلومات`,
  `🔹 خطة قصيرة المدى (0–6 أشهر)
إطلاق صفحات رسمية للمنظمة على جميع المنصات الاجتماعية
إنتاج أول سلسلة من النشرات والمحتوى التعريفي بالمنظمة

🔹 خطة متوسطة المدى (6–12 شهر)
تطوير استراتيجية إعلامية شاملة للمنظمة
إنشاء فريق إنتاج محتوى داخلي لتغطية الفعاليات والأخبار

🔹 خطة طويلة المدى (1–3 سنوات)
تعزيز حضور المنظمة إعلامياً على المستوى الوطني
قياس وتحليل تأثير الحملات الإعلامية وتحديث الاستراتيجية بناءً على النتائج`,
  "https://chat.whatsapp.com/Hf4PkIAsTih6kl9n6rf9uk"
);

// Update Organization Department details as requested
db.prepare(`
  UPDATE departments 
  SET tasks_ar = ?, 
      values_ar = ?, 
      plans_ar = ?, 
      whatsapp_link = ? 
  WHERE name_key = 'org'
`).run(
  `تنظيم العمل الداخلي بين الأقسام المختلفة
وضع السياسات والإجراءات التشغيلية للمنظمة
متابعة أداء الفرق وضمان الالتزام بالخطط
تنسيق الاجتماعات والفعاليات الداخلية
دعم فرق الإدارة والأقسام الأخرى بالمعلومات اللازمة للعمليات اليومية
ربط المكاتب الولائية ببعضها لتسهيل التعاون بين شباب السودان في جميع الولايات`,
  `الانضباط والالتزام بالمواعيد
الشفافية والوضوح في تنظيم العمل
التعاون وروح الفريق الواحد
المرونة في التعامل مع التغيرات والمهام الجديدة
الجودة في التخطيط والتنفيذ`,
  `🔹 خطة قصيرة المدى (0–6 أشهر)
وضع دليل العمليات الداخلية الأساسي للمنظمة
تنظيم أول اجتماعات فرق العمل وتوزيع المهام بوضوح
تحديد قنوات الاتصال بين المكاتب الولائية والمركزية

🔹 خطة متوسطة المدى (6–12 شهر)
تطوير نظام متابعة دوري لتقييم أداء الأقسام والمكاتب الولائية
إنشاء منصة أو مجموعة رسمية لتسهيل التواصل والتنسيق بين شباب الولايات

🔹 خطة طويلة المدى (1–3 سنوات)
بناء ثقافة تنظيمية قوية داخل المنظمة
قياس وتحليل فعالية عمليات التنظيم وتحسين الإجراءات بشكل مستمر
تعزيز التعاون الوطني بين الشباب من خلال مشاريع مشتركة بين الولايات`,
  "https://chat.whatsapp.com/Hf4PkIAsTih6kl9n6rf9uk"
);

// Update Finance Department details as requested
db.prepare(`
  UPDATE departments 
  SET tasks_ar = ?, 
      values_ar = ?, 
      plans_ar = ?, 
      whatsapp_link = ? 
  WHERE name_key = 'finance'
`).run(
  `إدارة ميزانية المنظمة ومراقبة النفقات
إعداد التقارير المالية الدورية للقيادة العليا
متابعة تمويل المشاريع والأنشطة المختلفة
ضمان الشفافية والمصداقية في العمليات المالية
دعم الأقسام الأخرى بالمعلومات المالية اللازمة
تسهيل التمويل والتنسيق المالي بين المكاتب الولائية لضمان تنفيذ المشاريع بنجاح`,
  `الشفافية والمصداقية في التعاملات المالية
الدقة والالتزام بالمواعيد في إعداد التقارير
المسؤولية في إدارة الموارد المالية
التعاون مع الأقسام المختلفة لضمان الكفاءة
الالتزام بالقوانين واللوائح المالية`,
  `🔹 خطة قصيرة المدى (0–6 أشهر)
وضع نظام أساسي للميزانية والمصروفات
إعداد أول التقارير المالية الشهرية
تحديد آلية التمويل والتواصل المالي بين المكاتب الولائية والمركزية

🔹 خطة متوسطة المدى (6–12 شهر)
تطوير أدوات متابعة مالية دقيقة للمشاريع والأنشطة
تدريب الفرق المحلية على إدارة الموارد المالية بكفاءة
تعزيز آليات التنسيق المالي بين المكاتب الولائية لضمان استمرارية المشاريع

🔹 خطة طويلة المدى (1–3 سنوات)
بناء نظام مالي مستدام للمنظمة
تقييم أداء التمويل وتحسين السياسات المالية
ضمان التكامل المالي بين المكاتب الولائية والمركزية لدعم التعاون الوطني بين الشباب`,
  "https://chat.whatsapp.com/Hf4PkIAsTih6kl9n6rf9uk"
);

const contentCount = db.prepare("SELECT COUNT(*) as count FROM content").get() as { count: number };
if (contentCount.count === 0) {
  const pages = [
    { 
      key: 'about', 
      ar: 'تحالف شباب سودانيين مستقل، خدمي وتنموي، يهدف إلى توحيد جهود الشباب السوداني وتنظيم طاقاتهم المتفرقة في إطار مؤسسي عملي يسهم في معالجة قضايا المجتمع ودعم المبادرات الشبابية. لسنا مبادرة بقدر ما نحن مظلة تنظيمية وشبكة تعاون شبابية.', 
      en: 'An independent Sudanese youth alliance, service-oriented and developmental, aiming to unify the efforts of Sudanese youth and organize their scattered energies within a practical institutional framework that contributes to addressing community issues and supporting youth initiatives. We are not just an initiative as much as we are an organizational umbrella and a youth cooperation network.' 
    },
    { key: 'goals', ar: 'أهدافنا', en: 'Our Goals' },
    { key: 'plan', ar: 'خطة العمل', en: 'Action Plan' },
    { key: 'values', ar: 'قيمنا', en: 'Our Values' },
    { key: 'concepts', ar: 'مفاهيمنا', en: 'Our Concepts' }
  ];
  pages.forEach(p => {
    db.prepare("INSERT INTO content (page_key, content_ar, content_en) VALUES (?, ?, ?)")
      .run(p.key, p.ar, p.en);
  });
}

// Ensure 'Know More' content is updated with the latest text
const pagesToUpdate = [
  {
    key: 'about',
    ar: 'تحالف شباب سودانيين مستقل، خدمي وتنموي، يهدف إلى توحيد جهود الشباب السوداني وتنظيم طاقاتهم المتفرقة في إطار مؤسسي عملي يسهم في معالجة قضايا المجتمع ودعم المبادرات الشبابية. لسنا مبادرة بقدر ما نحن مظلة تنظيمية وشبكة تعاون شبابية.',
    en: 'An independent Sudanese youth alliance, service-oriented and developmental, aiming to unify the efforts of Sudanese youth and organize their scattered energies within a practical institutional framework that contributes to addressing community issues and supporting youth initiatives. We are not just an initiative as much as we are an organizational umbrella and a youth cooperation network.'
  },
  {
    key: 'goals',
    ar: `أهدافنا الاستراتيجية
توحيد الجهود: توحيد الجهود الشبابية الإعلامية والخدمية.
تأهيل الشباب: إعداد الشباب في التنظيم والإعلام والعمل الميداني.
دعم المبادرات: توفير الغطاء التنظيمي والإعلامي للمبادرات الشبابية.
إيصال الصوت: إيصال صوت الشباب وقضاياهم للرأي العام وصنّاع القرار.
نموذج مؤسسي: صناعة نموذج عمل شبابي مؤسسي قابل للتوسع.`,
    en: `Our Strategic Goals
Unifying Efforts: Unifying youth media and service efforts.
Youth Qualification: Preparing youth in organization, media, and field work.
Supporting Initiatives: Providing organizational and media cover for youth initiatives.
Voice Delivery: Delivering the voice of youth and their issues to public opinion and decision-makers.
Institutional Model: Creating a scalable institutional youth work model.`
  },
  {
    key: 'plan',
    ar: `خطة العمل
مجالات العمل:
· التنظيم: بناء الهياكل، إدارة العضوية، تنسيق العمل الداخلي.
· الإعلام: إبراز جهود الشباب، صناعة المحتوى، إدارة الحملات الإعلامية.
· قسم التقنية: استيراد وتطوير الموارد التقنية.
· قسم العلاقات العامة: التواصل مع المبادرات والجهات المختلفة وبناء الشراكات.
آلية العمل المؤسسي:
· وضوح الأدوار والمسؤوليات
· العمل بروح الفريق والمؤسسية
· التركيز على النتائج والأثر
· الالتزام بالمبادئ العامة`,
    en: `Action Plan
Fields of Work:
· Organization: Building structures, managing membership, coordinating internal work.
· Media: Highlighting youth efforts, content creation, managing media campaigns.
· Tech Department: Importing and developing technical resources.
· PR Department: Communicating with initiatives and various entities and building partnerships.
Institutional Work Mechanism:
· Clarity of roles and responsibilities
· Working with team spirit and institutionality
· Focus on results and impact
· Commitment to general principles`
  },
  {
    key: 'values',
    ar: `قيمنا
· العمل بروح الفريق والمؤسسية
· الالتزام بالمبادئ العامة
· التركيز على النتائج والأثر
· وضوح الأدوار والمسؤوليات`,
    en: `Our Values
· Teamwork and Institutionality
· Commitment to General Principles
· Focus on Results and Impact
· Clarity of Roles and Responsibilities`
  },
  {
    key: 'concepts',
    ar: `مفاهيمنا
· مظلة تنظيمية: NGV ليست مبادرة بل مظلة تنظيمية وشبكة تعاون شبابية.
· شراكة تكاملية: التعاون مع NGV ليس اندماجاً ولا تبعية، بل شراكة تكاملية تحقق مكاسب متبادلة.
· توحيد لا احتكار: نؤمن بتوحيد الجهود لا احتكارها.
· شبكة واسعة: نربط المبادرات بشبكة من الشباب والخبرات.
· استقلالية المبادرات: نوفر تنظيماً أفضل دون التدخل في قرارات المبادرات.`,
    en: `Our Concepts
· Organizational Umbrella: NGV is not an initiative but an organizational umbrella and youth cooperation network.
· Integrative Partnership: Cooperation with NGV is neither a merger nor dependency, but an integrative partnership that achieves mutual gains.
· Unification, Not Monopoly: We believe in unifying efforts, not monopolizing them.
· Wide Network: We connect initiatives with a network of youth and expertise.
· Independence of Initiatives: We provide better organization without interfering in the initiatives' decisions.`
  }
];

pagesToUpdate.forEach(p => {
  db.prepare("UPDATE content SET content_ar = ?, content_en = ? WHERE page_key = ?").run(p.ar, p.en, p.key);
});

const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
if (settingsCount.count === 0) {
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("google_form_link", "https://forms.gle/G52Kpvhyt6Ca2gnn8");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("auto_approve", "true");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("admin_code", "NGV2026");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("organizations_spreadsheet_id", "1TPh4kUl-ram2e4eJYWL77s3mCiYMMbd8TgxpbaoVI5s");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("users_spreadsheet_id", "1Ah7efD3vA155QqwZQYBh4i6zQt7R0OPu4APZnHfmlu8");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("registrations_spreadsheet_id", "1r4_8oA343a-5V6p8trliCP3Jb_Lvi3BtX1zbfn7cpXw");
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("org_form_link", "https://docs.google.com/forms/d/e/1FAIpQLSfjKoqiwj2AYLE-ItLeFDaXZsSUj9W9Ii5UII-AtnrCQu2fvQ/viewform");
}

try {
  db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)").run("registrations_spreadsheet_id", "1r4_8oA343a-5V6p8trliCP3Jb_Lvi3BtX1zbfn7cpXw");
  // Update if empty or old default
  db.prepare("UPDATE settings SET value = 'true' WHERE key = 'auto_approve'").run();
  db.prepare("UPDATE settings SET value = '1Ah7efD3vA155QqwZQYBh4i6zQt7R0OPu4APZnHfmlu8' WHERE key = 'users_spreadsheet_id'").run();
  db.prepare("UPDATE settings SET value = '1r4_8oA343a-5V6p8trliCP3Jb_Lvi3BtX1zbfn7cpXw' WHERE key = 'registrations_spreadsheet_id'").run();
} catch (e) {}

// Google Sheets Helper
// Seed NGV Bank Accounts
const bankCount = db.prepare("SELECT COUNT(*) as count FROM ngv_bank_accounts").get() as { count: number };
if (bankCount.count === 0) {
  const banks = [
    { ar: "بنك الخرطوم-بنكك", en: "Bank of Khartoum - Bankak", num: "1234567", holder: "NGV Sudan" },
    { ar: "بنك فيصل-فوري", en: "Faisal Bank - Fawry", num: "7654321", holder: "NGV Sudan" },
    { ar: "بنك امدرمان-اوكاشي", en: "Omdurman Bank - Okashi", num: "1122334", holder: "NGV Sudan" }
  ];
  const insert = db.prepare("INSERT INTO ngv_bank_accounts (bank_name_ar, bank_name_en, account_number, account_holder) VALUES (?, ?, ?, ?)");
  banks.forEach(b => insert.run(b.ar, b.en, b.num, b.holder));
}

async function appendToSheet(data: any[], specificSpreadsheetId?: string) {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n').replace(/"/g, '');
  const spreadsheetId = specificSpreadsheetId || process.env.GOOGLE_SHEETS_ID || '1LZabW6I7oE8HSwH5DhqA1AtOKPHfJWgMvD_FPdBsV7w';

  if (!email || !key) return;

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetName = spreadsheet.data.sheets?.[0]?.properties?.title || 'Sheet1';

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A1`,
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [data],
      },
    });
  } catch (error: any) {
    console.error('Error appending to Google Sheet:', error.message);
  }
}

async function syncOrganizations() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n').replace(/"/g, '');
  const spreadsheetIdSetting = db.prepare("SELECT value FROM settings WHERE key = 'organizations_spreadsheet_id'").get() as any;
  let spreadsheetId = spreadsheetIdSetting?.value;

  if (!email || !key || !spreadsheetId) {
    console.warn('Sync Organizations skipped: Missing Google credentials or Spreadsheet ID');
    return { success: false, error: 'Missing Google credentials or Spreadsheet ID' };
  }

  // Extract ID if full URL was provided
  if (spreadsheetId.includes('/d/')) {
    spreadsheetId = spreadsheetId.split('/d/')[1].split('/')[0];
  }
  spreadsheetId = spreadsheetId.trim();

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetName = spreadsheet.data.sheets?.[0]?.properties?.title || 'Sheet1';

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A2:K`, 
    });

    const rows = response.data.values;
    console.log(`[Sync] Found ${rows ? rows.length : 0} rows in sheet ${sheetName}`);
    if (rows && rows.length > 0) {
      const check = db.prepare("SELECT status FROM organizations WHERE name = ?");
      const insert = db.prepare(`
        INSERT INTO organizations (name, sector, description, states, social_links, bank_account, bank_user, financial_followup_link, registration_link, phone, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
      `);
      const update = db.prepare(`
        UPDATE organizations SET sector = ?, description = ?, states = ?, social_links = ?, bank_account = ?, bank_user = ?, financial_followup_link = ?, registration_link = ?, phone = ?
        WHERE name = ?
      `);
      
      let count = 0;
      rows.forEach((row, index) => {
        const [timestamp, name, sector, description, states, socialLinks, bankAccount, bankUser, financialFollowup, regLink, phone] = row.map((v: any) => v?.toString().trim() || '');
        if (name) {
          const existing = check.get(name) as any;
          if (existing) {
            update.run(sector, description, states, socialLinks, bankAccount, bankUser, financialFollowup, regLink, phone, name);
          } else {
            insert.run(name, sector, description, states, socialLinks, bankAccount, bankUser, financialFollowup, regLink, phone);
          }
          count++;
        } else {
          console.warn(`[Sync] Row ${index + 2} skipped: Name is empty. Row data:`, row);
        }
      });
      console.log(`[Sync] ${count} organizations synced successfully from ${sheetName}`);
      return { success: true, count, sheetName };
    } else {
      console.warn(`[Sync] No data found in range A2:I of sheet ${sheetName}`);
      return { success: false, error: 'No data found in range A2:I' };
    }
  } catch (err: any) {
    console.error(`[Sync Error] Organizations (ID: ${spreadsheetId}):`, err.message);
    return { success: false, error: err.message };
  }
}

async function syncUsers() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n').replace(/"/g, '');
  const spreadsheetIdSetting = db.prepare("SELECT value FROM settings WHERE key = 'users_spreadsheet_id'").get() as any;
  let spreadsheetId = spreadsheetIdSetting?.value;

  if (!email || !key || !spreadsheetId) {
    console.warn('Sync Users skipped: Missing Google credentials or Spreadsheet ID');
    return;
  }

  if (spreadsheetId.includes('/d/')) {
    spreadsheetId = spreadsheetId.split('/d/')[1].split('/')[0];
  }
  spreadsheetId = spreadsheetId.trim();

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetName = spreadsheet.data.sheets?.[0]?.properties?.title || 'Sheet1';

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A2:C`, 
    });

    const rows = response.data.values;
    if (rows && rows.length > 0) {
      const check = db.prepare("SELECT id FROM users WHERE email = ?");
      const insert = db.prepare(`
        INSERT INTO users (name, email, department, member_id, status, role)
        VALUES (?, ?, ?, ?, 'Approved', 'Member')
      `);
      const update = db.prepare(`
        UPDATE users SET name = ?, department = ? WHERE email = ?
      `);

      const deptMapping: Record<string, string> = {
        'الإعلام': 'media',
        'العلاقات العامة': 'pr',
        'المالية': 'finance',
        'التنظيم': 'org',
        'Media': 'media',
        'Public Relations': 'pr',
        'Finance': 'finance',
        'Organization': 'org',
        'إعلام': 'media',
        'علاقات عامة': 'pr',
        'مالية': 'finance',
        'تنظيم': 'org',
        'قسم الإعلام': 'media',
        'قسم العلاقات العامة': 'pr',
        'قسم المالية': 'finance',
        'قسم التنظيم': 'org'
      };
      
      let count = 0;
      rows.forEach(row => {
        const [name, userEmail, deptName] = row;
        if (userEmail && userEmail.trim()) {
          const emailTrim = userEmail.trim().toLowerCase();
          const deptKey = deptMapping[deptName?.trim()] || deptName?.trim()?.toLowerCase() || null;
          const existing = check.get(emailTrim) as any;
          
          if (existing) {
            update.run(name?.trim() || null, deptKey, emailTrim);
          } else {
            insert.run(name?.trim() || null, emailTrim, deptKey, generateMemberId());
          }
          count++;
        }
      });
      console.log(`[Sync] ${count} users synced from ${sheetName}`);
    }
  } catch (err: any) {
    console.error(`[Sync Error] Users (ID: ${spreadsheetId}):`, err.message);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.post("/api/login", (req, res) => {
    const { identifier, password } = req.body; 
    const idTrim = identifier?.trim()?.toLowerCase();
    const user = db.prepare(`
      SELECT * FROM users 
      WHERE LOWER(email) = ? 
      OR username = ? 
      OR phone = ? 
      OR member_id = ?
    `).get(idTrim, identifier, identifier, identifier) as any;
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid password" });
    }

    res.json(user);
  });

  app.post("/api/register", async (req, res) => {
    const { name, username, email, phone, password } = req.body;
    
    const memberId = generateMemberId();

    try {
      // Force approved for app registrations
      const status = 'Approved';
      
      db.prepare("INSERT INTO users (name, username, email, phone, password, member_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .run(name, username, email, phone, password, memberId, status);
      
      // Send to Google Sheets
      const timestamp = new Date().toLocaleString('ar-EG');
      const spreadsheetIdSetting = db.prepare("SELECT value FROM settings WHERE key = 'registrations_spreadsheet_id'").get() as any;
      if (spreadsheetIdSetting?.value) {
        await appendToSheet([
          timestamp,
          memberId,
          name,
          username,
          email,
          phone,
          status
        ], spreadsheetIdSetting.value);
      }

      res.json({ success: true, member_id: memberId });
    } catch (error: any) {
      if (error.message.includes('users.username')) {
        res.status(400).json({ error: "Username already exists" });
      } else if (error.message.includes('users.email')) {
        res.status(400).json({ error: "Email already exists" });
      } else if (error.message.includes('users.phone')) {
        res.status(400).json({ error: "Phone number already exists" });
      } else {
        res.status(400).json({ error: "Registration failed" });
      }
    }
  });

  app.post("/api/user/change-password", (req, res) => {
    const { email, oldPassword, newPassword } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;

    if (!user || user.password !== oldPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    db.prepare("UPDATE users SET password = ? WHERE email = ?").run(newPassword, email);
    res.json({ success: true });
  });

  app.get("/api/content", (req, res) => {
    const content = db.prepare("SELECT * FROM content").all();
    res.json(content);
  });

  app.get("/api/departments", (req, res) => {
    const depts = db.prepare("SELECT * FROM departments").all();
    res.json(depts);
  });

  app.get("/api/offices", (req, res) => {
    const offices = db.prepare("SELECT * FROM offices").all();
    res.json(offices);
  });

  app.get("/api/ngv-banks", (req, res) => {
    const banks = db.prepare("SELECT * FROM ngv_bank_accounts").all();
    res.json(banks);
  });

  app.get("/api/organizations", (req, res) => {
    const orgs = db.prepare("SELECT * FROM organizations WHERE status = 'Approved'").all();
    res.json(orgs);
  });

  app.get("/api/admin/organizations", (req, res) => {
    const orgs = db.prepare("SELECT * FROM organizations ORDER BY created_at DESC").all();
    res.json(orgs);
  });

  app.post("/api/admin/organizations/status", (req, res) => {
    const { id, status } = req.body;
    db.prepare("UPDATE organizations SET status = ? WHERE id = ?").run(status, id);
    res.json({ success: true });
  });

  app.post("/api/admin/organizations/details", (req, res) => {
    const { id, financial_followup_link } = req.body;
    db.prepare("UPDATE organizations SET financial_followup_link = ? WHERE id = ?").run(financial_followup_link, id);
    res.json({ success: true });
  });

  app.post("/api/admin/sync-all", async (req, res) => {
    const orgResult = await syncOrganizations();
    const userResult = await syncUsers();
    res.json({ success: true, orgResult, userResult });
  });

  app.post("/api/admin/sync-orgs", async (req, res) => {
    await syncOrganizations();
    res.json({ success: true });
  });

  app.post("/api/admin/ngv-banks/:id", (req, res) => {
    const { id } = req.params;
    const { account_number, account_holder } = req.body;
    db.prepare("UPDATE ngv_bank_accounts SET account_number = ?, account_holder = ? WHERE id = ?").run(account_number, account_holder, id);
    res.json({ success: true });
  });

  app.post("/api/admin/offices/:id", (req, res) => {
    const { id } = req.params;
    const { status, bank_account } = req.body;
    db.prepare("UPDATE offices SET status = ?, bank_account = ? WHERE id = ?").run(status, bank_account, id);
    res.json({ success: true });
  });

  app.post("/api/donations/tools", async (req, res) => {
    const { office_id, user_id, tool_type, description } = req.body;
    
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
      return res.status(500).json({ 
        success: false, 
        error: "Google Sheets credentials are not configured in Secrets." 
      });
    }

    try {
      // Get office and user info for the sheet
      const office = db.prepare("SELECT name_ar FROM offices WHERE id = ?").get(office_id) as any;
      const user = db.prepare("SELECT name, member_id FROM users WHERE id = ?").get(user_id) as any;

      db.prepare("INSERT INTO tool_donations (office_id, user_id, tool_type, description) VALUES (?, ?, ?, ?)").run(office_id, user_id, tool_type, description);
      
      // Send to Google Sheets
      const timestamp = new Date().toLocaleString('ar-EG');
      await appendToSheet([
        timestamp,
        office?.name_ar || 'Unknown Office',
        user?.name || 'Unknown User',
        tool_type,
        description
      ]);

      res.json({ success: true });
    } catch (error: any) {
      console.error('Donation error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  app.get("/api/news", (req, res) => {
    const news = db.prepare(`
      SELECT 
        news_posts.*, 
        users.name as author_name,
        departments.name_key as department_name,
        offices.name_ar as office_name_ar,
        offices.name_en as office_name_en
      FROM news_posts 
      JOIN users ON news_posts.user_id = users.id 
      LEFT JOIN departments ON news_posts.department_id = departments.id
      LEFT JOIN offices ON news_posts.office_id = offices.id
      WHERE news_posts.status = 'Approved' 
      ORDER BY created_at DESC
    `).all();
    res.json(news);
  });

  app.post("/api/news", (req, res) => {
    const { user_id, title, content, media_url, media_type, department_id, office_id } = req.body;
    db.prepare("INSERT INTO news_posts (user_id, title, content, media_url, media_type, department_id, office_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(user_id, title, content, media_url, media_type, department_id, office_id, 'Approved'); // Auto-approve for now
    res.json({ success: true });
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsObj = (settings as any[]).reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  // Admin Routes
  app.get("/api/admin/users", (req, res) => {
    const users = db.prepare("SELECT * FROM users ORDER BY created_at DESC").all();
    res.json(users);
  });

  app.post("/api/admin/users/status", (req, res) => {
    const { id, status } = req.body;
    db.prepare("UPDATE users SET status = ? WHERE id = ?").run(status, id);
    res.json({ success: true });
  });

  app.post("/api/admin/users/role", (req, res) => {
    const { id, role, department } = req.body;
    db.prepare("UPDATE users SET role = ?, department = ? WHERE id = ?").run(role, department, id);
    res.json({ success: true });
  });

  app.post("/api/admin/users/whatsapp", (req, res) => {
    const { id, whatsapp } = req.body;
    db.prepare("UPDATE users SET whatsapp = ? WHERE id = ?").run(whatsapp, id);
    res.json({ success: true });
  });

  app.post("/api/admin/settings", (req, res) => {
    const { key, value } = req.body;
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)").run(key, value);
    res.json({ success: true });
  });

  app.post("/api/admin/content", (req, res) => {
    const { page_key, content_ar, content_en } = req.body;
    db.prepare("UPDATE content SET content_ar = ?, content_en = ? WHERE page_key = ?").run(content_ar, content_en, page_key);
    res.json({ success: true });
  });

  app.post("/api/admin/departments", (req, res) => {
    const { name_key, tasks_ar, tasks_en, plans_ar, plans_en, values_ar, values_en, whatsapp_link } = req.body;
    db.prepare(`
      UPDATE departments 
      SET tasks_ar = ?, tasks_en = ?, plans_ar = ?, plans_en = ?, values_ar = ?, values_en = ?, whatsapp_link = ? 
      WHERE name_key = ?
    `).run(tasks_ar, tasks_en, plans_ar, plans_en, values_ar, values_en, whatsapp_link, name_key);
    res.json({ success: true });
  });

  // Dept Tasks Routes
  app.get("/api/departments/:deptKey/tasks", (req, res) => {
    const { deptKey } = req.params;
    const tasks = db.prepare("SELECT * FROM dept_tasks WHERE department_key = ? ORDER BY created_at DESC").all(deptKey);
    res.json(tasks.map(t => ({
      ...t,
      phones: JSON.parse(t.phones || '[]'),
      links: JSON.parse(t.links || '[]'),
      files: JSON.parse(t.files || '[]')
    })));
  });

  app.post("/api/departments/:deptKey/tasks/:id/assign", (req, res) => {
    const { id } = req.params;
    const { userId, userName } = req.body;
    const now = new Date().toISOString();
    db.prepare("UPDATE dept_tasks SET assigned_user_id = ?, assigned_user_name = ?, assigned_at = ?, status = 'In Progress' WHERE id = ?").run(userId, userName, now, id);
    res.json({ success: true });
  });

  app.post("/api/departments/:deptKey/tasks/:id/complete", (req, res) => {
    const { id } = req.params;
    db.prepare("UPDATE dept_tasks SET status = 'Completed' WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.put("/api/departments/:deptKey/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { title, description, phones, links, files } = req.body;
    db.prepare("UPDATE dept_tasks SET title = ?, description = ?, phones = ?, links = ?, files = ? WHERE id = ?")
      .run(title, description, JSON.stringify(phones), JSON.stringify(links), JSON.stringify(files), id);
    res.json({ success: true });
  });

  app.post("/api/departments/:deptKey/tasks", (req, res) => {
    const { deptKey } = req.params;
    const { title, description, phones, links, files } = req.body;
    db.prepare(`
      INSERT INTO dept_tasks (department_key, title, description, phones, links, files)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(deptKey, title, description, JSON.stringify(phones), JSON.stringify(links), JSON.stringify(files));
    res.json({ success: true });
  });

  app.delete("/api/departments/:deptKey/tasks/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM dept_tasks WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.get("/api/departments/:deptKey/manager", (req, res) => {
    const { deptKey } = req.params;
    const manager = db.prepare("SELECT name, whatsapp FROM users WHERE role = 'DeptManager' AND department = ? LIMIT 1").get(deptKey);
    res.json(manager || null);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
