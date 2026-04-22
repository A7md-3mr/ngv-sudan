import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  UserCheck, 
  UserPlus, 
  Info, 
  ChevronLeft, 
  ChevronRight, 
  LayoutDashboard, 
  Users, 
  Settings, 
  FileText,
  MessageCircle,
  ShieldCheck,
  LogOut,
  MapPin,
  Newspaper,
  PlusCircle,
  Image as ImageIcon,
  Video,
  Type,
  Link,
  Wrench,
  CreditCard,
  CheckCircle2,
  Clock,
  Search,
  RefreshCw,
  Send,
  ExternalLink,
  Plus,
  Trash2,
  Phone,
  AlertCircle,
  Link as LinkIcon,
  File as FileIcon,
  X
} from 'lucide-react';
import { translations } from './translations';
import { Language, User, Department, ContentPage, AppSettings, Office, NewsPost, NGVBankAccount, Organization, DeptTask } from './types';

const LOGO_URL = "https://lh3.googleusercontent.com/d/1R3fZpNOlfq0XuVMY34QI7Fh7qhym00Lm"; // Replace this URL with the new logo file URL when available

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [view, setView] = useState<'home' | 'login' | 'registration' | 'knowMore' | 'departments' | 'contentDetail' | 'deptDetail' | 'adminAuth' | 'adminPanel' | 'thankYou' | 'changePassword' | 'donationFlow'>('home');
  const [donationFlowStep, setDonationFlowStep] = useState<'sectors' | 'states' | 'orgs' | 'orgDetail'>('sectors');
  const [donationFlowSector, setDonationFlowSector] = useState<string | null>(null);
  const [donationFlowState, setDonationFlowState] = useState<string | null>(null);
  const [memberTab, setMemberTab] = useState<'departments' | 'offices' | 'news' | 'donate'>('departments');
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState<string | null>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [content, setContent] = useState<ContentPage[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [selectedContent, setSelectedContent] = useState<ContentPage | null>(null);
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [selectedOffice, setSelectedOffice] = useState<Office | null>(null);
  const [managingUserId, setManagingUserId] = useState<number | null>(null);
  const [isEditingDept, setIsEditingDept] = useState<boolean>(false);
  const [editDeptData, setEditDeptData] = useState<Partial<Department>>({});
  const [ngvBanks, setNgvBanks] = useState<NGVBankAccount[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [orgSearch, setOrgSearch] = useState('');
  const [selectedNgvBank, setSelectedNgvBank] = useState<NGVBankAccount | null>(null);
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [donationView, setDonationView] = useState<'main' | 'tools' | 'toolForm' | 'money' | 'ngvBanks' | 'ngvBankDetails' | 'orgSectors' | 'orgList' | 'orgDetail'>('main');
  const [selectedToolType, setSelectedToolType] = useState<'agri' | 'indus' | 'health' | null>(null);
  const [toolDescription, setToolDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditingOffice, setIsEditingOffice] = useState(false);
  const [isEditingNgvBank, setIsEditingNgvBank] = useState<number | null>(null);
  const [editNgvBankNumber, setEditNgvBankNumber] = useState('');
  const [editNgvBankHolder, setEditNgvBankHolder] = useState('');
  const [editOfficeStatus, setEditOfficeStatus] = useState<'Established' | 'In Progress'>('In Progress');
  const [editOfficeBank, setEditOfficeBank] = useState('');
  const [adminCodeInput, setAdminCodeInput] = useState('');
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [adminOrgs, setAdminOrgs] = useState<Organization[]>([]);
  const [editingOrgId, setEditingOrgId] = useState<number | null>(null);
  const [editOrgFinancialLink, setEditOrgFinancialLink] = useState('');
  const [activeAdminTab, setActiveAdminTab] = useState<'users' | 'settings' | 'content' | 'depts' | 'ngvBanks' | 'orgs'>('users');
  
  // Dept Tasks State
  const [deptTasks, setDeptTasks] = useState<DeptTask[]>([]);
  const [selectedTask, setSelectedTask] = useState<DeptTask | null>(null);
  const [deptManager, setDeptManager] = useState<{ name: string, whatsapp: string } | null>(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showAssignmentInfo, setShowAssignmentInfo] = useState<number | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPhones, setNewTaskPhones] = useState<string[]>(['']);
  const [newTaskLinks, setNewTaskLinks] = useState<string[]>(['']);
  const [newTaskFiles, setNewTaskFiles] = useState<string[]>(['']);
  const [managerWhatsappInput, setManagerWhatsappInput] = useState('');

  // News Form State
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsType, setNewsType] = useState<'image' | 'video' | 'article'>('article');
  const [newsMediaUrl, setNewsMediaUrl] = useState('');
  const [newsDeptId, setNewsDeptId] = useState<number | ''>('');
  const [newsOfficeId, setNewsOfficeId] = useState<number | ''>('');

  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedDept) {
      fetchDeptTasks(selectedDept.name_key);
      fetchDeptManager(selectedDept.name_key);
    }
  }, [selectedDept]);

  useEffect(() => {
    if (managingUserId) {
      const user = adminUsers.find(u => u.id === managingUserId);
      setManagerWhatsappInput(user?.whatsapp || '');
    }
  }, [managingUserId, adminUsers]);

  const fetchData = async () => {
    try {
      const [contentRes, deptsRes, settingsRes, officesRes, newsRes, ngvBanksRes, orgsRes] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/departments'),
        fetch('/api/settings'),
        fetch('/api/offices'),
        fetch('/api/news'),
        fetch('/api/ngv-banks'),
        fetch('/api/organizations')
      ]);
      setContent(await contentRes.json());
      setDepartments(await deptsRes.json());
      setSettings(await settingsRes.json());
      setOffices(await officesRes.json());
      setNews(await newsRes.json());
      setNgvBanks(await ngvBanksRes.json());
      setOrganizations(await orgsRes.json());
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const fetchAdminUsers = async () => {
    const res = await fetch('/api/admin/users');
    setAdminUsers(await res.json());
  };

  const fetchAdminOrgs = async () => {
    const res = await fetch('/api/admin/organizations');
    setAdminOrgs(await res.json());
  };

  const fetchNews = async () => {
    const res = await fetch('/api/news');
    setNews(await res.json());
  };

  const fetchNgvBanks = async () => {
    const res = await fetch('/api/ngv-banks');
    setNgvBanks(await res.json());
  };

  const updateNgvBank = async (id: number) => {
    try {
      await fetch(`/api/admin/ngv-banks/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          account_number: editNgvBankNumber,
          account_holder: editNgvBankHolder
        })
      });
      setIsEditingNgvBank(null);
      fetchNgvBanks();
    } catch (error) {
      console.error("Error updating bank", error);
    }
  };

  const handleLogin = async () => {
    setLoginError(null);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: loginInput, password: passwordInput })
      });
      const data = await res.json();
      if (res.ok) {
        if (data.status === 'Approved') {
          setUser(data);
          const isInternal = data.role !== 'Member';
          setMemberTab(isInternal ? 'departments' : 'offices');
          setView('departments');
        } else if (data.status === 'Pending') {
          setLoginError(t.login.pending);
        } else if (data.status === 'Rejected') {
          setLoginError(t.login.rejected);
        }
      } else {
        setLoginError(t.login.error);
      }
    } catch (error) {
      setLoginError("Connection error");
    }
  };

  const handleRegister = async () => {
    setRegError(null);
    if (regPassword !== regConfirmPassword) {
      setRegError(t.registration.errorPasswordMismatch);
      return;
    }
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          username: regUsername,
          email: regEmail,
          phone: regPhone,
          password: regPassword
        })
      });
      const data = await res.json();
      if (res.ok) {
        setView('thankYou');
        setRegName('');
        setRegUsername('');
        setRegEmail('');
        setRegPhone('');
        setRegPassword('');
        setRegConfirmPassword('');
      } else {
        setRegError(data.error);
      }
    } catch (error) {
      setRegError("Connection error");
    }
  };

  const handleAddNews = async () => {
    if (!newsTitle || !newsContent) return;
    try {
      await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user?.id,
          title: newsTitle,
          content: newsContent,
          media_type: newsType,
          media_url: newsMediaUrl,
          department_id: newsDeptId || null,
          office_id: newsOfficeId || null
        })
      });
      setNewsTitle('');
      setNewsContent('');
      setNewsMediaUrl('');
      setNewsDeptId('');
      setNewsOfficeId('');
      setShowNewsForm(false);
      fetchNews();
    } catch (error) {
      console.error("Error adding news", error);
    }
  };

  const handleChangePassword = async () => {
    try {
      const res = await fetch('/api/user/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: user?.email, 
          oldPassword, 
          newPassword 
        })
      });
      if (res.ok) {
        alert(isRtl ? "تم تغيير كلمة المرور بنجاح" : "Password changed successfully");
        setView('departments');
      } else {
        const data = await res.json();
        alert(data.error);
      }
    } catch (error) {
      alert("Error changing password");
    }
  };

  const handleAdminAuth = () => {
    if (adminCodeInput === settings?.admin_code) {
      fetchAdminUsers();
      fetchAdminOrgs();
      setView('adminPanel');
    } else {
      alert("Invalid Code");
    }
  };

  const updateStatus = async (id: number, status: string) => {
    await fetch('/api/admin/users/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    fetchAdminUsers();
  };

  const updateRole = async (id: number, role: string, department: string | null) => {
    await fetch('/api/admin/users/role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, role, department })
    });
    if (role === 'Member') {
      setManagingUserId(null);
    }
    fetchAdminUsers();
  };

  const updateWhatsapp = async (id: number, whatsapp: string) => {
    try {
      await fetch('/api/admin/users/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, whatsapp })
      });
      alert(isRtl ? 'تم حفظ رقم الواتساب بنجاح' : 'WhatsApp number saved successfully');
      fetchAdminUsers();
    } catch (error) {
      alert(isRtl ? 'حدث خطأ أثناء الحفظ' : 'Error saving number');
    }
  };

  const fetchDeptTasks = async (deptKey: string) => {
    const res = await fetch(`/api/departments/${deptKey}/tasks`);
    const data = await res.json();
    setDeptTasks(data);
  };

  const fetchDeptManager = async (deptKey: string) => {
    const res = await fetch(`/api/departments/${deptKey}/manager`);
    const data = await res.json();
    setDeptManager(data);
  };

  const handleAddTask = async () => {
    if (!selectedDept || !newTaskTitle) return;
    setIsSubmitting(true);
    try {
      await fetch(`/api/departments/${selectedDept.name_key}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTaskTitle,
          description: newTaskDesc,
          phones: newTaskPhones.filter(p => p.trim()),
          links: newTaskLinks.filter(l => l.trim()),
          files: newTaskFiles.filter(f => f.trim())
        })
      });
      setNewTaskTitle('');
      setNewTaskDesc('');
      setNewTaskPhones(['']);
      setNewTaskLinks(['']);
      setNewTaskFiles(['']);
      setShowTaskForm(false);
      fetchDeptTasks(selectedDept.name_key);
    } catch (error) {
      console.error("Error adding task", error);
    }
    setIsSubmitting(false);
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!selectedDept || !window.confirm(isRtl ? 'هل أنت متأكد من حذف هذه المهمة؟' : 'Are you sure you want to delete this task?')) return;
    await fetch(`/api/departments/${selectedDept.name_key}/tasks/${taskId}`, { method: 'DELETE' });
    fetchDeptTasks(selectedDept.name_key);
  };

  const handleAssignTask = async (taskId: number) => {
    if (!user || !selectedDept) return;
    await fetch(`/api/departments/${selectedDept.name_key}/tasks/${taskId}/assign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, userName: user.name })
    });
    fetchDeptTasks(selectedDept.name_key);
    // Refresh selected task if open
    if (selectedTask && selectedTask.id === taskId) {
      const res = await fetch(`/api/departments/${selectedDept.name_key}/tasks`);
      const tasks = await res.json();
      const updated = tasks.find((t: DeptTask) => t.id === taskId);
      setSelectedTask(updated);
    }
  };

  const handleCompleteTask = async (taskId: number) => {
    if (!selectedDept) return;
    await fetch(`/api/departments/${selectedDept.name_key}/tasks/${taskId}/complete`, { method: 'POST' });
    fetchDeptTasks(selectedDept.name_key);
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask({ ...selectedTask, status: 'Completed' });
    }
  };

  const [isEditingTask, setIsEditingTask] = useState(false);
  const [editTaskData, setEditTaskData] = useState<Partial<DeptTask>>({});

  const handleUpdateTask = async () => {
    if (!selectedDept || !selectedTask) return;
    try {
      await fetch(`/api/departments/${selectedDept.name_key}/tasks/${selectedTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editTaskData)
      });
      setIsEditingTask(false);
      fetchDeptTasks(selectedDept.name_key);
      const res = await fetch(`/api/departments/${selectedDept.name_key}/tasks`);
      const tasks = await res.json();
      const updated = tasks.find((t: DeptTask) => t.id === selectedTask.id);
      setSelectedTask(updated);
    } catch (error) {
      console.error("Error updating task", error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(isRtl ? 'تم النسخ!' : 'Copied!');
  };

  const updateDeptContent = async () => {
    if (!selectedDept) return;
    try {
      await fetch('/api/admin/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...selectedDept,
          ...editDeptData
        })
      });
      setIsEditingDept(false);
      fetchData(); // Refresh departments
      // Update local state
      setSelectedDept({ ...selectedDept, ...editDeptData } as Department);
    } catch (error) {
      console.error("Error updating department", error);
    }
  };

  const updateOrgStatus = async (id: number, status: string) => {
    await fetch('/api/admin/organizations/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    fetchAdminOrgs();
    fetchData(); // Refresh approved list
  };

  const updateOrgDetails = async (id: number, financial_followup_link: string) => {
    await fetch('/api/admin/organizations/details', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, financial_followup_link })
    });
    setEditingOrgId(null);
    fetchAdminOrgs();
    fetchData();
  };

  const saveSetting = async (key: string, value: string) => {
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value })
    });
    fetchData();
  };

  const toggleLang = () => setLang(l => l === 'ar' ? 'en' : 'ar');

  const handleNewMemberClick = () => {
    setView('registration');
  };

  const renderDonationFlow = () => {
    const sectors = Object.entries(t.offices.sectors).map(([id, data]) => ({
      id,
      name: (data as any).name,
      desc: (data as any).desc,
      ar: (translations.ar.offices.sectors as any)[id].name
    }));

    const stateList = Object.entries(t.offices.states).map(([key, name]) => ({ 
      key, 
      name: name as string,
      ar: (translations.ar.offices.states as any)[key]
    }));

    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={() => {
              if (donationFlowStep === 'sectors') setView('home');
              else if (donationFlowStep === 'states') setDonationFlowStep('sectors');
              else if (donationFlowStep === 'orgs') setDonationFlowStep('states');
              else if (donationFlowStep === 'orgDetail') setDonationFlowStep('orgs');
            }}
            className="p-2 bg-white rounded-full shadow-md text-ngv-green"
          >
            {isRtl ? <ChevronRight /> : <ChevronLeft />}
          </button>
          <h2 className="text-2xl font-bold text-ngv-green">
            {donationFlowStep === 'sectors' && t.offices.sectorQuestion}
            {donationFlowStep === 'states' && t.offices.selectState}
            {donationFlowStep === 'orgs' && (isRtl ? 'المبادرات والمنظمات' : 'Initiatives & Organizations')}
            {donationFlowStep === 'orgDetail' && selectedOrg?.name}
          </h2>
        </div>

        {donationFlowStep === 'sectors' && (
          <div className="grid gap-4">
            {sectors.map(sector => (
              <button
                key={sector.id}
                onClick={() => {
                  setDonationFlowSector(sector.id);
                  setDonationFlowStep('states');
                }}
                className="flex flex-col p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all group text-start"
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-xl font-bold text-slate-700 group-hover:text-ngv-green transition-colors">{sector.name}</span>
                  <ChevronRight className={`text-slate-300 group-hover:text-ngv-green transition-colors ${isRtl ? 'rotate-180' : ''}`} />
                </div>
                <span className="text-xs text-slate-400 font-medium">{sector.desc}</span>
              </button>
            ))}
          </div>
        )}

        {donationFlowStep === 'states' && (
          <div className="grid grid-cols-2 gap-3">
            {stateList.map(state => (
              <button
                key={state.key}
                onClick={() => {
                  setDonationFlowState(state.ar);
                  setDonationFlowStep('orgs');
                }}
                className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all text-center font-bold text-slate-700 hover:text-ngv-green"
              >
                {state.name}
              </button>
            ))}
          </div>
        )}

        {donationFlowStep === 'orgs' && (
          <div className="space-y-4">
            <div className="bg-ngv-green/10 p-5 rounded-3xl mb-4 border border-ngv-green/20">
              <div className="flex flex-col items-center gap-1">
                <p className="text-lg font-bold text-ngv-green">
                  {donationFlowSector && sectors.find(s => s.id === donationFlowSector)?.name}
                </p>
                <p className="text-sm font-bold text-slate-500">
                  {isRtl ? donationFlowState : stateList.find(s => s.ar === donationFlowState)?.name}
                </p>
              </div>
            </div>
            {organizations
              .filter(org => {
                const sectorData = sectors.find(s => s.id === donationFlowSector);
                const targetSectorAr = sectorData?.ar || '';
                const targetSectorEn = sectorData?.name || '';
                
                // Check if org sector matches either the full name (with emoji) or just the text part
                const cleanSectorAr = targetSectorAr.replace(/[^\u0621-\u064A\s]/g, '').trim();
                const cleanSectorEn = targetSectorEn.replace(/[^a-zA-Z\s]/g, '').trim();

                const matchesSector = 
                  org.sector.includes(targetSectorAr) || 
                  org.sector.includes(cleanSectorAr) ||
                  org.sector.toLowerCase().includes(targetSectorEn.toLowerCase()) ||
                  org.sector.toLowerCase().includes(cleanSectorEn.toLowerCase());

                const targetState = (donationFlowState || '').trim();
                const matchesState = org.states.includes(targetState) || targetState.includes(org.states);
                
                return org.status === 'Approved' && matchesSector && matchesState;
              })
              .map(org => (
                <button
                  key={org.id}
                  onClick={() => {
                    setSelectedOrg(org);
                    setDonationFlowStep('orgDetail');
                  }}
                  className="w-full p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all text-start group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg text-slate-800 group-hover:text-ngv-green transition-colors">{org.name}</h4>
                      <p className="text-sm text-slate-500 line-clamp-2 mt-1">{org.description}</p>
                    </div>
                    <ChevronRight className={`text-slate-300 group-hover:text-ngv-green transition-colors mt-1 ${isRtl ? 'rotate-180' : ''}`} />
                  </div>
                </button>
              ))}
            {organizations.filter(org => {
                const sectorData = sectors.find(s => s.id === donationFlowSector);
                const targetSectorAr = sectorData?.ar || '';
                const targetSectorEn = sectorData?.name || '';
                const cleanSectorAr = targetSectorAr.replace(/[^\u0621-\u064A\s]/g, '').trim();
                const cleanSectorEn = targetSectorEn.replace(/[^a-zA-Z\s]/g, '').trim();

                const matchesSector = 
                  org.sector.includes(targetSectorAr) || 
                  org.sector.includes(cleanSectorAr) ||
                  org.sector.toLowerCase().includes(targetSectorEn.toLowerCase()) ||
                  org.sector.toLowerCase().includes(cleanSectorEn.toLowerCase());

                const targetState = (donationFlowState || '').trim();
                const matchesState = org.states.includes(targetState) || targetState.includes(org.states);
                return org.status === 'Approved' && matchesSector && matchesState;
              }).length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-400 font-medium">{isRtl ? 'لا توجد مبادرات مسجلة في هذه الولاية لهذا المجال حالياً' : 'No registered initiatives in this state for this sector yet'}</p>
              </div>
            )}
          </div>
        )}

        {donationFlowStep === 'orgDetail' && selectedOrg && (
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-6">
            <div>
              <h4 className="font-bold text-slate-400 text-xs uppercase tracking-wider mb-2">{isRtl ? 'عن المنظمة' : 'About Organization'}</h4>
              <p className="text-slate-700 leading-relaxed">{selectedOrg.description}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-ngv-green text-sm mb-3 flex items-center gap-2">
                <CreditCard size={18} />
                {isRtl ? 'بيانات التبرع' : 'Donation Details'}
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{t.offices.bankAccount}</p>
                    <p className="font-mono font-bold text-slate-700">{selectedOrg.bank_account}</p>
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(selectedOrg.bank_account);
                    }}
                    className="p-2 text-ngv-green hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    {isRtl ? 'نسخ' : 'Copy'}
                  </button>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{t.offices.accountHolder}</p>
                  <p className="font-bold text-slate-700">{selectedOrg.bank_user}</p>
                </div>
              </div>
            </div>

            {selectedOrg.financial_followup_link && (
              <a 
                href={selectedOrg.financial_followup_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-ngv-green text-white rounded-2xl shadow-lg hover:bg-ngv-red transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <Send size={20} />
                  </div>
                  <span className="font-bold">{t.offices.financialFollowup}</span>
                </div>
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6 p-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-48 h-48 bg-white rounded-full shadow-2xl flex items-center justify-center p-2 border-2 border-ngv-red mb-4 overflow-hidden"
      >
        <img src={LOGO_URL} alt="NGV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-ngv-green mb-4 text-center"
      >
        {t.appName}
      </motion.h1>
      
      <button 
        onClick={() => setView('login')}
        className="w-full max-w-xs flex items-center justify-between p-5 bg-white rounded-2xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors group"
      >
        <span className="text-xl font-semibold group-hover:text-ngv-red transition-colors">{t.home.registeredMember}</span>
        <UserCheck className="text-ngv-green group-hover:text-ngv-red transition-colors" />
      </button>

      <button 
        onClick={handleNewMemberClick}
        className="w-full max-w-xs flex items-center justify-between p-5 bg-white rounded-2xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors group"
      >
        <span className="text-xl font-semibold group-hover:text-ngv-red transition-colors">{t.home.newMember}</span>
        <UserPlus className="text-ngv-green group-hover:text-ngv-red transition-colors" />
      </button>

      <button 
        onClick={() => setView('knowMore')}
        className="w-full max-w-xs flex items-center justify-between p-5 bg-white rounded-2xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors group"
      >
        <span className="text-xl font-semibold group-hover:text-ngv-red transition-colors">{t.home.knowMore}</span>
        <Info className="text-ngv-green group-hover:text-ngv-red transition-colors" />
      </button>

      <button 
        onClick={() => {
          setDonationFlowStep('sectors');
          setDonationFlowSector(null);
          setDonationFlowState(null);
          setView('donationFlow');
        }}
        className="w-full max-w-xs flex items-center justify-between p-5 bg-white rounded-2xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors group"
      >
        <span className="text-xl font-semibold group-hover:text-ngv-red transition-colors">{isRtl ? 'تبرع' : 'Donate'}</span>
        <CreditCard className="text-ngv-green group-hover:text-ngv-red transition-colors" />
      </button>

      <a 
        href="https://wa.me/qr/3GPM2J3BP4Z5A1"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full max-w-xs flex items-center justify-between p-5 bg-ngv-green text-white rounded-2xl shadow-lg hover:bg-ngv-red transition-colors"
      >
        <span className="text-xl font-semibold">{isRtl ? 'تواصل معنا' : 'Contact Us'}</span>
        <MessageCircle className="text-white" />
      </a>
    </div>
  );

  const renderThankYou = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 max-w-sm"
      >
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-ngv-green">
          <UserCheck size={40} />
        </div>
        <h2 className="text-2xl font-bold text-ngv-green mb-4">
          {t.registration.thankYou}
        </h2>
        <button 
          onClick={() => setView('login')}
          className="mt-6 px-8 py-3 bg-ngv-green text-white rounded-xl font-bold hover:bg-ngv-red transition-colors"
        >
          {t.registration.goToLogin}
        </button>
      </motion.div>
    </div>
  );

  const renderLogin = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center p-1 border-2 border-ngv-red overflow-hidden">
            <img src={LOGO_URL} alt="NGV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center mb-6">{t.login.title}</h2>
        <input 
          type="text"
          value={loginInput}
          onChange={(e) => setLoginInput(e.target.value)}
          placeholder={t.login.placeholder}
          className="w-full p-4 bg-slate-50 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-ngv-green text-center"
        />
        <input 
          type="password"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          placeholder={t.login.passwordPlaceholder}
          className="w-full p-4 bg-slate-50 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-ngv-green text-center"
        />
        {loginError && <p className="text-red-500 text-sm mb-4 text-center">{loginError}</p>}
        <button 
          onClick={handleLogin}
          className="w-full p-4 bg-ngv-green text-white rounded-xl font-bold hover:bg-ngv-red transition-colors"
        >
          {t.login.button}
        </button>
        <button 
          onClick={() => setView('home')}
          className="w-full mt-4 text-ngv-green font-medium"
        >
          {isRtl ? 'رجوع' : 'Back'}
        </button>
      </div>
    </div>
  );

  const renderRegistration = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center p-1 border-2 border-ngv-red overflow-hidden">
            <img src={LOGO_URL} alt="NGV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center mb-6">{t.registration.title}</h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.name}</label>
            <input 
              type="text"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              placeholder={t.registration.name}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.username}</label>
            <input 
              type="text"
              value={regUsername}
              onChange={(e) => setRegUsername(e.target.value)}
              placeholder={t.registration.username}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.email}</label>
            <input 
              type="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              placeholder={t.registration.email}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.phone}</label>
            <input 
              type="tel"
              value={regPhone}
              onChange={(e) => setRegPhone(e.target.value)}
              placeholder={t.registration.phone}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.password}</label>
            <input 
              type="password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              placeholder={t.registration.password}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block px-2">{t.registration.confirmPassword}</label>
            <input 
              type="password"
              value={regConfirmPassword}
              onChange={(e) => setRegConfirmPassword(e.target.value)}
              placeholder={t.registration.confirmPassword}
              className="w-full p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-ngv-green text-center"
            />
          </div>
        </div>

        {regError && <p className="text-red-500 text-sm mt-4 text-center">{regError}</p>}
        
        <button 
          onClick={handleRegister}
          className="w-full p-4 bg-ngv-green text-white rounded-xl font-bold hover:bg-ngv-red transition-colors mt-6"
        >
          {t.registration.button}
        </button>

        <button 
          onClick={() => setView('home')}
          className="w-full mt-4 text-ngv-green font-medium"
        >
          {isRtl ? 'رجوع' : 'Back'}
        </button>
      </div>
    </div>
  );

  const renderChangePassword = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <h2 className="text-2xl font-bold text-center mb-6">{t.login.changePassword}</h2>
        <input 
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          placeholder={t.login.oldPassword}
          className="w-full p-4 bg-slate-50 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-ngv-green text-center"
        />
        <input 
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder={t.login.newPassword}
          className="w-full p-4 bg-slate-50 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-ngv-green text-center"
        />
        <button 
          onClick={handleChangePassword}
          className="w-full p-4 bg-ngv-green text-white rounded-xl font-bold hover:bg-ngv-red transition-colors"
        >
          {t.login.save}
        </button>
        <button 
          onClick={() => setView('departments')}
          className="w-full mt-4 text-ngv-green font-medium"
        >
          {isRtl ? 'رجوع' : 'Back'}
        </button>
      </div>
    </div>
  );

  const renderKnowMore = () => (
    <div className="p-6">
      <div className="flex items-center mb-8">
        <button onClick={() => setView('home')} className="p-2 bg-white rounded-full shadow-md">
          {isRtl ? <ChevronRight /> : <ChevronLeft />}
        </button>
        <h2 className="text-2xl font-bold mx-4">{t.home.knowMore}</h2>
      </div>
      <div className="grid gap-4">
        {content.map(p => (
          <button 
            key={p.id}
            onClick={() => { setSelectedContent(p); setView('contentDetail'); }}
            className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 text-right flex justify-between items-center"
            style={{ textAlign: isRtl ? 'right' : 'left' }}
          >
            <span className="text-lg font-medium">{lang === 'ar' ? t.knowMore[p.page_key as keyof typeof t.knowMore] : t.knowMore[p.page_key as keyof typeof t.knowMore]}</span>
            {isRtl ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        ))}
      </div>
    </div>
  );

  const renderContentDetail = () => (
    <div className="p-6">
      <div className="flex items-center mb-8">
        <button onClick={() => setView('knowMore')} className="p-2 bg-white rounded-full shadow-md">
          {isRtl ? <ChevronRight /> : <ChevronLeft />}
        </button>
        <h2 className="text-2xl font-bold mx-4">{lang === 'ar' ? t.knowMore[selectedContent?.page_key as keyof typeof t.knowMore] : t.knowMore[selectedContent?.page_key as keyof typeof t.knowMore]}</h2>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[50vh]">
        <p className="whitespace-pre-wrap leading-relaxed">
          {lang === 'ar' ? selectedContent?.content_ar : selectedContent?.content_en}
        </p>
      </div>
    </div>
  );

  const isInternalUser = user?.role !== 'Member';

  const renderMemberArea = () => (
    <div className="flex flex-col min-h-screen">
      <div className="p-6 flex-1 pb-24">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-ngv-green rounded-full flex items-center justify-center text-white font-bold shadow-md border-2 border-white">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-ngv-green font-medium">{isRtl ? 'مرحباً بك' : 'Welcome'}</p>
              <p className="font-bold text-ngv-black">{user?.name}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setView('changePassword')} className="p-2 text-ngv-green bg-white rounded-xl shadow-sm border border-slate-100">
              <Settings size={20} />
            </button>
            <button onClick={() => { setUser(null); setView('home'); }} className="p-2 text-ngv-red bg-white rounded-xl shadow-sm border border-slate-100">
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">
            {memberTab === 'departments' && t.departments.title}
            {memberTab === 'offices' && (isInternalUser ? t.offices.title : (isRtl ? 'المنظمات' : 'Organizations'))}
            {memberTab === 'news' && t.news.title}
            {memberTab === 'donate' && t.offices.donate}
          </h2>
        </div>

        {memberTab === 'departments' && isInternalUser && (
          <div className="grid grid-cols-2 gap-4">
            {departments.map(d => {
              const isUserDept = user?.department === d.name_key;
              return (
                <button 
                  key={d.id}
                  onClick={() => { setSelectedDept(d); setView('deptDetail'); }}
                  className={`aspect-square flex flex-col items-center justify-center p-4 rounded-3xl shadow-lg border transition-all ${isUserDept ? 'bg-ngv-green text-white border-ngv-green scale-105 ring-4 ring-ngv-green/20' : 'bg-white text-ngv-black border-slate-100 hover:bg-slate-50'}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${isUserDept ? 'bg-white/20 text-white' : 'bg-slate-100 text-ngv-green'}`}>
                    {d.name_key === 'media' && <Globe />}
                    {d.name_key === 'pr' && <Users />}
                    {d.name_key === 'finance' && <FileText />}
                    {d.name_key === 'org' && <LayoutDashboard />}
                  </div>
                  <span className="font-bold text-center">{t.departments[d.name_key as keyof typeof t.departments]}</span>
                  {isUserDept && <span className="text-[10px] mt-1 opacity-80">{isRtl ? 'قسمك' : 'Your Dept'}</span>}
                </button>
              );
            })}
          </div>
        )}

        {memberTab === 'offices' && (
          <div className="grid gap-3">
            {!selectedOffice ? (
              <>
                <div className="relative mb-4">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text"
                    value={orgSearch}
                    onChange={(e) => setOrgSearch(e.target.value)}
                    placeholder={isRtl ? 'ابحث عن منظمة أو مبادرة...' : 'Search for organization or initiative...'}
                    className="w-full p-4 pl-12 bg-white rounded-2xl border border-slate-200 shadow-sm outline-none focus:ring-2 focus:ring-ngv-green"
                  />
                </div>

                {orgSearch.trim() ? (
                  <div className="space-y-3">
                    {organizations.filter(org => 
                      org.name.toLowerCase().includes(orgSearch.toLowerCase()) ||
                      org.description.toLowerCase().includes(orgSearch.toLowerCase())
                    ).map(org => (
                      <button 
                        key={org.id}
                        onClick={() => {
                          setSelectedOrg(org);
                          setDonationView('orgDetail');
                          setSelectedOffice(offices[0]); // Dummy to trigger view, but we'll handle it
                        }}
                        className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm w-full text-start"
                      >
                        <p className="font-bold text-ngv-green">{org.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{org.states}</p>
                      </button>
                    ))}
                  </div>
                ) : (
                  offices.map(o => (
                    <button 
                      key={o.id} 
                      onClick={() => {
                        setSelectedOffice(o);
                        setDonationView('main');
                        setIsEditingOffice(false);
                      }}
                      className={`p-4 rounded-2xl shadow-sm border flex items-center justify-between w-full text-start transition-all ${o.status === 'Established' ? 'bg-ngv-green text-white border-ngv-green' : 'bg-white text-ngv-black border-slate-100'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${o.status === 'Established' ? 'bg-white/20 text-white' : 'bg-slate-50 text-ngv-green'}`}>
                          <MapPin size={20} />
                        </div>
                        <div>
                          <span className="font-bold block">{lang === 'ar' ? o.name_ar : o.name_en}</span>
                          <div className="flex items-center gap-1 mt-1 opacity-80">
                            <span className="text-[10px]">{t.offices.status}:</span>
                            <span className="text-[10px] font-bold">
                              {o.status === 'Established' ? t.offices.established : t.offices.inProgress}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight size={20} className={isRtl ? 'rotate-180' : ''} />
                    </button>
                  ))
                )}

                {!orgSearch.trim() && (
                  <div className="mt-6 p-6 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200 text-center">
                    <p className="text-sm font-bold text-ngv-green mb-3">
                      {isRtl ? 'هل تمثل منظمة أو مبادرة؟' : 'Representing an organization?'}
                    </p>
                    <a 
                      href={settings?.org_form_link || 'https://forms.gle/QU2L83Z1nWbarG6z8'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-6 py-3 bg-ngv-green text-white rounded-2xl font-bold text-sm shadow-md"
                    >
                      {isRtl ? 'سجل منظمتك الآن' : 'Register your organization'}
                    </a>
                  </div>
                )}
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setSelectedOffice(null)}
                      className="p-2 bg-white rounded-full shadow-md text-ngv-green"
                    >
                      {isRtl ? <ChevronRight /> : <ChevronLeft />}
                    </button>
                    <h3 className="text-xl font-bold">{lang === 'ar' ? selectedOffice.name_ar : selectedOffice.name_en}</h3>
                  </div>
                  {user?.role === 'Admin' && (
                    <button 
                      onClick={() => {
                        setIsEditingOffice(!isEditingOffice);
                        setEditOfficeStatus(selectedOffice.status);
                        setEditOfficeBank(selectedOffice.bank_account || '');
                      }}
                      className="p-2 text-ngv-green bg-slate-50 rounded-full"
                    >
                      <Settings size={20} />
                    </button>
                  )}
                </div>

                {isEditingOffice ? (
                  <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-4">
                    <h4 className="font-bold text-ngv-black">{t.offices.editOffice}</h4>
                    <div>
                      <label className="block text-xs font-bold mb-2">{t.offices.status}</label>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setEditOfficeStatus('Established')}
                          className={`flex-1 p-2 rounded-xl text-xs font-bold ${editOfficeStatus === 'Established' ? 'bg-ngv-green text-white' : 'bg-slate-50 text-ngv-green'}`}
                        >
                          {t.offices.established}
                        </button>
                        <button 
                          onClick={() => setEditOfficeStatus('In Progress')}
                          className={`flex-1 p-2 rounded-xl text-xs font-bold ${editOfficeStatus === 'In Progress' ? 'bg-ngv-green text-white' : 'bg-slate-50 text-ngv-green'}`}
                        >
                          {t.offices.inProgress}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-2">{t.offices.bankAccount}</label>
                      <input 
                        type="text"
                        value={editOfficeBank}
                        onChange={(e) => setEditOfficeBank(e.target.value)}
                        className="w-full p-3 bg-slate-50 rounded-xl outline-none text-sm"
                        placeholder="0000-0000-0000"
                      />
                    </div>
                    <button 
                      onClick={async () => {
                        await fetch(`/api/admin/offices/${selectedOffice.id}`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ status: editOfficeStatus, bank_account: editOfficeBank })
                        });
                        fetchData();
                        setIsEditingOffice(false);
                        setSelectedOffice({ ...selectedOffice, status: editOfficeStatus, bank_account: editOfficeBank });
                      }}
                      className="w-full p-3 bg-ngv-green text-white rounded-xl font-bold"
                    >
                      {t.admin.save}
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {donationView === 'main' && (
                      <>
                        <button 
                          onClick={() => setDonationView('volunteerSectors')}
                          className="flex items-center gap-4 p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors text-start"
                        >
                          <div className="p-3 bg-slate-100 text-ngv-green rounded-2xl">
                            <UserPlus size={24} />
                          </div>
                          <span className="font-bold text-lg">{t.offices.volunteer}</span>
                        </button>

                        <button 
                          onClick={() => setDonationView('tools')}
                          className="flex items-center gap-4 p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors text-start"
                        >
                          <div className="p-3 bg-slate-100 text-ngv-green rounded-2xl">
                            <Wrench size={24} />
                          </div>
                          <span className="font-bold text-lg">{t.offices.donateTools}</span>
                        </button>

                        <button 
                          onClick={() => setDonationView('money')}
                          className="flex items-center gap-4 p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors text-start"
                        >
                          <div className="p-3 bg-slate-100 text-ngv-green rounded-2xl">
                            <CreditCard size={24} />
                          </div>
                          <span className="font-bold text-lg">{t.offices.donateMoney}</span>
                        </button>

                        <button 
                          onClick={() => setDonationView('tools')} // This was the old "Donate" button, now we have specific ones
                          className="hidden"
                        >
                        </button>

                        <button 
                          onClick={() => {
                            setSelectedSector(null);
                            setDonationView('orgList');
                          }}
                          className="flex items-center gap-4 p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors text-start"
                        >
                          <div className="p-3 bg-slate-100 text-ngv-green rounded-2xl">
                            <Users size={24} />
                          </div>
                          <span className="font-bold text-lg">{t.offices.viewOrgs}</span>
                        </button>
                      </>
                    )}

                    {donationView === 'volunteerSectors' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('main')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">{t.offices.volunteerSectorsTitle}</h4>
                        <div className="grid gap-3">
                          {Object.entries(t.offices.sectors).map(([id, data]) => (
                            <button 
                              key={id}
                              onClick={() => {
                                setSelectedSector((data as any).name);
                                setDonationView('volunteerOrgList');
                              }}
                              className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors text-start"
                            >
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-800">{(data as any).name}</span>
                                <span className="text-[10px] text-slate-500">{(data as any).desc}</span>
                              </div>
                              <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {donationView === 'volunteerOrgList' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('volunteerSectors')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">
                          {selectedSector}
                        </h4>
                        <div className="grid gap-3">
                          {organizations.filter(org => {
                            const sectorData = Object.values(t.offices.sectors).find(s => (s as any).name === selectedSector);
                            const targetSectorAr = (sectorData as any)?.name || selectedSector || '';
                            const cleanSectorAr = targetSectorAr.replace(/[^\u0621-\u064A\s]/g, '').trim();

                            const matchesSector = !selectedSector || 
                              org.sector.includes(selectedSector) || 
                              org.sector.includes(cleanSectorAr) ||
                              selectedSector.includes(org.sector);

                            const officeName = (lang === 'ar' ? selectedOffice.name_ar : selectedOffice.name_en).replace('مكتب ', '').replace('Office ', '').trim();
                            const matchesOffice = selectedOffice && (
                              org.states.includes(officeName) || 
                              officeName.includes(org.states)
                            );
                            return matchesSector && matchesOffice && org.status === 'Approved';
                          }).map(org => {
                            const canJoin = !!org.registration_link || !!org.phone;
                            return (
                              <button 
                                key={org.id}
                                onClick={() => {
                                  if (canJoin) {
                                    setSelectedOrg(org);
                                    setDonationView('orgDetail');
                                  }
                                }}
                                className={`p-5 rounded-2xl border shadow-sm transition-colors text-start relative overflow-hidden ${canJoin ? 'bg-white border-green-200 hover:bg-green-50' : 'bg-red-50 border-red-100 cursor-not-allowed'}`}
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <p className={`font-bold ${canJoin ? 'text-green-700' : 'text-red-700'}`}>{org.name}</p>
                                    <p className="text-xs text-slate-500 mt-1">{org.sector}</p>
                                  </div>
                                  <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${canJoin ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {canJoin ? (isRtl ? 'الانضمام متاح' : 'Joining Available') : (isRtl ? 'غير متاح' : 'Not Available')}
                                  </div>
                                </div>
                                {!canJoin && (
                                  <p className="text-xs text-red-600 mt-3 font-medium flex items-center gap-1">
                                    <AlertCircle size={12} />
                                    {t.offices.joiningUnavailable}
                                  </p>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {donationView === 'money' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('main')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <div className="mb-2">
                          <h4 className="font-bold text-lg">{t.offices.donateMoney}</h4>
                          <p className="text-sm text-ngv-green font-medium mt-1">
                            {isRtl ? 'الرجاء ارسال الاشعار في قناة المتابعة المالية في الاسفل' : 'Please send the notification in the financial follow-up channel below'}
                          </p>
                        </div>
                        <div className="grid gap-3">
                          <button 
                          onClick={() => setDonationView('ngvBanks')}
                          className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-50 text-ngv-green rounded-xl">
                              <span className="font-bold">SDG</span>
                            </div>
                            <span className="font-bold">{t.offices.donateToNgv}</span>
                          </div>
                          <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                        </button>
                          <button 
                            onClick={() => setDonationView('orgSectors')}
                            className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-slate-50 text-ngv-green rounded-xl">
                                <Users size={20} />
                              </div>
                              <span className="font-bold">{t.offices.donateToOrg}</span>
                            </div>
                            <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                          </button>
                          
                          <a 
                            href="https://t.me/NGVfinance"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 bg-ngv-green text-white rounded-2xl shadow-sm hover:bg-ngv-red transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white/20 rounded-xl">
                                <Send size={20} />
                              </div>
                              <span className="font-bold">{isRtl ? 'قناة المتابعة المالية' : 'Financial Follow-up Channel'}</span>
                            </div>
                            <ExternalLink size={18} />
                          </a>
                        </div>
                      </div>
                    )}

                    {donationView === 'ngvBanks' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('money')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">{t.offices.donateToNgv}</h4>
                        <div className="grid gap-3">
                          {ngvBanks.map(bank => (
                            <button 
                              key={bank.id}
                              onClick={() => {
                                setSelectedNgvBank(bank);
                                setDonationView('ngvBankDetails');
                              }}
                              className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors"
                            >
                              <span className="font-bold">{isRtl ? bank.bank_name_ar : bank.bank_name_en}</span>
                              <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {donationView === 'ngvBankDetails' && selectedNgvBank && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('ngvBanks')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">{isRtl ? selectedNgvBank.bank_name_ar : selectedNgvBank.bank_name_en}</h4>
                        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xl space-y-4">
                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <span className="text-xs font-bold text-ngv-black block mb-1">{t.offices.bankAccount}</span>
                            <div className="flex items-center justify-between">
                              <span className="font-mono font-bold text-ngv-green text-lg">{selectedNgvBank.account_number}</span>
                              <button 
                                onClick={() => {
                                  navigator.clipboard.writeText(selectedNgvBank.account_number);
                                  alert(isRtl ? 'تم نسخ رقم الحساب' : 'Account number copied');
                                }}
                                className="bg-white p-2 rounded-xl shadow-sm border border-slate-100"
                              >
                                <FileText size={16} className="text-ngv-green" />
                              </button>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <span className="text-xs font-bold text-ngv-black block mb-1">{t.offices.accountHolder}</span>
                            <span className="font-bold text-slate-900">{selectedNgvBank.account_holder}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {donationView === 'orgSectors' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('money')}
                          className="text-emerald-600 text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">{t.offices.sectorQuestion}</h4>
                        <div className="grid gap-3">
                          {Object.entries(t.offices.sectors).map(([id, data]) => (
                            <button 
                              key={id}
                              onClick={() => {
                                setSelectedSector((data as any).name);
                                setDonationView('orgList');
                              }}
                              className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors text-start"
                            >
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-800">{(data as any).name}</span>
                                <span className="text-[10px] text-slate-500">{(data as any).desc}</span>
                              </div>
                              <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {donationView === 'orgList' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView(selectedSector ? 'orgSectors' : 'main')}
                          className="text-ngv-green text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">
                          {selectedSector || t.offices.viewOrgs}
                        </h4>
                        <div className="grid gap-3">
                          {organizations.filter(org => {
                            const sectorData = Object.values(t.offices.sectors).find(s => (s as any).name === selectedSector);
                            const targetSectorAr = (sectorData as any)?.name || selectedSector || '';
                            const cleanSectorAr = targetSectorAr.replace(/[^\u0621-\u064A\s]/g, '').trim();

                            const matchesSector = !selectedSector || 
                              org.sector.includes(selectedSector) || 
                              org.sector.includes(cleanSectorAr) ||
                              selectedSector.includes(org.sector);

                            const officeName = (lang === 'ar' ? selectedOffice.name_ar : selectedOffice.name_en).replace('مكتب ', '').replace('Office ', '').trim();
                            const matchesOffice = selectedSector || (selectedOffice && (
                              org.states.includes(officeName) || 
                              officeName.includes(org.states)
                            ));
                            return matchesSector && matchesOffice;
                          }).map(org => (
                            <button 
                              key={org.id}
                              onClick={() => {
                                setSelectedOrg(org);
                                setDonationView('orgDetail');
                              }}
                              className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors text-start"
                            >
                              <p className="font-bold text-ngv-green">{org.name}</p>
                              <p className="text-xs text-ngv-green mt-1">{org.sector}</p>
                              <p className="text-xs text-gray-500 mt-2 line-clamp-2">{org.description}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {donationView === 'orgDetail' && selectedOrg && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => {
                            if (orgSearch) {
                              setSelectedOffice(null);
                              setDonationView('main');
                            } else {
                              setDonationView('orgList');
                            }
                          }}
                          className="text-emerald-600 text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-6">
                           <div className="text-center">
                             <h4 className="text-2xl font-bold text-ngv-black">{selectedOrg.name}</h4>
                             <span className="inline-block px-3 py-1 bg-slate-50 text-ngv-green rounded-full text-xs font-bold mt-2">
                               {selectedOrg.sector}
                             </span>
                           </div>
                           
                           <div>
                             <h5 className="font-bold text-slate-700 text-sm mb-2">{isRtl ? 'عن المنظمة' : 'About'}</h5>
                             <p className="text-sm text-slate-600 leading-relaxed">{selectedOrg.description}</p>
                           </div>

                           <div>
                             <h5 className="font-bold text-slate-700 text-sm mb-2">{isRtl ? 'الولايات التي تعمل بها (اختر ولاية لدعمها)' : 'States of operation (Select to support)'}</h5>
                             <div className="flex flex-wrap gap-2">
                               {selectedOrg.states.split(/[،,]/).map(s => (
                                 <button 
                                   key={s}
                                   onClick={() => {
                                     const office = offices.find(o => o.name_ar === s.trim() || o.name_en === s.trim());
                                     if (office) {
                                       setSelectedOffice(office);
                                       setDonationView('main');
                                       setOrgSearch('');
                                     } else {
                                       alert(isRtl ? 'هذا المكتب غير مسجل حالياً' : 'This office is not registered yet');
                                     }
                                   }}
                                   className="px-3 py-2 bg-slate-50 text-slate-700 rounded-xl text-xs font-bold border border-slate-100 hover:bg-ngv-green hover:text-white transition-colors"
                                 >
                                   {s.trim()}
                                 </button>
                               ))}
                             </div>
                           </div>

                           <div className="space-y-3">
                             <h5 className="font-bold text-slate-700 text-sm mb-2">{isRtl ? 'الحسابات البنكية' : 'Bank Accounts'}</h5>
                             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                               <span className="text-[10px] font-bold text-ngv-black block mb-1">{t.offices.bankAccount}</span>
                               <div className="flex items-center justify-between">
                                 <span className="font-mono font-bold text-ngv-green text-lg">{selectedOrg.bank_account}</span>
                                 <button 
                                   onClick={() => {
                                     navigator.clipboard.writeText(selectedOrg.bank_account);
                                     alert(isRtl ? 'تم نسخ رقم الحساب' : 'Account number copied');
                                   }}
                                   className="bg-white p-2 rounded-xl shadow-sm border border-slate-100"
                                 >
                                   <FileText size={16} className="text-ngv-green" />
                                 </button>
                               </div>
                             </div>
                             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                               <span className="text-[10px] font-bold text-ngv-black block mb-1">{t.offices.accountHolder}</span>
                               <span className="font-bold text-slate-900">{selectedOrg.bank_user}</span>
                             </div>
                           </div>

                            <div className="space-y-3">
                              <h5 className="font-bold text-slate-700 text-sm mb-3">{isRtl ? 'روابط الانضمام والتواصل' : 'Joining & Contact Links'}</h5>
                              <div className="flex flex-wrap gap-3">
                                {selectedOrg.registration_link && (
                                  <a 
                                    href={selectedOrg.registration_link.trim().startsWith('http') ? selectedOrg.registration_link.trim() : `https://${selectedOrg.registration_link.trim()}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 p-3 bg-green-600 text-white rounded-2xl shadow-md hover:bg-green-700 transition-colors font-bold text-sm"
                                  >
                                    <UserPlus size={18} />
                                    {isRtl ? 'رابط التسجيل' : 'Registration Link'}
                                  </a>
                                )}
                                {selectedOrg.phone && (
                                  <a 
                                    href={`tel:${selectedOrg.phone.trim()}`}
                                    className="flex-1 flex items-center justify-center gap-2 p-3 bg-blue-600 text-white rounded-2xl shadow-md hover:bg-blue-700 transition-colors font-bold text-sm"
                                  >
                                    <Phone size={18} />
                                    {isRtl ? 'اتصال مباشر' : 'Call Now'}
                                  </a>
                                )}
                              </div>
                            </div>

                           {selectedOrg.social_links && (
                             <div>
                               <h5 className="font-bold text-slate-700 text-sm mb-3">{isRtl ? 'مواقع التواصل الاجتماعي' : 'Social Media'}</h5>
                               <div className="flex flex-wrap gap-3">
                                 {selectedOrg.social_links.split(',').map((link, idx) => (
                                   <a 
                                     key={idx}
                                     href={link.trim().startsWith('http') ? link.trim() : `https://${link.trim()}`}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className="p-3 bg-ngv-green text-white rounded-2xl shadow-md hover:bg-ngv-red transition-colors"
                                   >
                                     <Globe size={20} />
                                   </a>
                                 ))}
                               </div>
                           </div>
                           )}
                        </div>
                      </div>
                    )}

                    {donationView === 'tools' && (
                      <div className="space-y-4">
                        <button 
                          onClick={() => setDonationView('main')}
                          className="text-emerald-600 text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold text-lg mb-2">{t.offices.donateTools}</h4>
                        <div className="grid gap-3">
                          {[
                            { id: 'agri', label: t.offices.agriTools },
                            { id: 'indus', label: t.offices.indusTools },
                            { id: 'health', label: t.offices.healthTools }
                          ].map(tool => (
                            <button 
                              key={tool.id}
                              onClick={() => {
                                setSelectedToolType(tool.id as any);
                                setDonationView('toolForm');
                              }}
                              className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm"
                            >
                              <span className="font-bold">{tool.label}</span>
                              <ChevronRight size={18} className={isRtl ? 'rotate-180' : ''} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {donationView === 'toolForm' && (
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-4">
                        <button 
                          onClick={() => setDonationView('tools')}
                          className="text-emerald-600 text-sm font-bold flex items-center gap-1"
                        >
                          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          {isRtl ? 'رجوع' : 'Back'}
                        </button>
                        <h4 className="font-bold">
                          {selectedToolType === 'agri' && t.offices.agriTools}
                          {selectedToolType === 'indus' && t.offices.indusTools}
                          {selectedToolType === 'health' && t.offices.healthTools}
                        </h4>
                        <textarea 
                          value={toolDescription}
                          onChange={(e) => setToolDescription(e.target.value)}
                          placeholder={t.offices.toolDescription}
                          className="w-full p-4 bg-slate-50 rounded-2xl outline-none min-h-[120px]"
                        />
                        <button 
                          onClick={async () => {
                            if (!toolDescription.trim() || !selectedOffice) return;
                            setIsSubmitting(true);
                            try {
                              const res = await fetch('/api/donations/tools', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  office_id: selectedOffice.id,
                                  user_id: user?.id,
                                  tool_type: selectedToolType,
                                  description: toolDescription
                                })
                              });
                              
                              const data = await res.json();
                              if (data.success) {
                                alert(t.offices.donationSuccess);
                                setToolDescription('');
                                setDonationView('main');
                              } else {
                                alert(isRtl ? `خطأ: ${data.error}` : `Error: ${data.error}`);
                              }
                            } catch (err: any) {
                              alert(isRtl ? `فشل الاتصال بالخادم: ${err.message}` : `Connection error: ${err.message}`);
                            } finally {
                              setIsSubmitting(false);
                            }
                          }}
                          disabled={isSubmitting}
                          className={`w-full p-4 text-white rounded-2xl font-bold shadow-lg transition-all ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-ngv-green hover:bg-ngv-red'}`}
                        >
                          {isSubmitting ? (isRtl ? 'جاري الإرسال...' : 'Sending...') : t.offices.submitDonation}
                        </button>
                      </div>
                    )}

                    {selectedOffice.whatsapp_link && donationView === 'main' && (
                      <a 
                        href={selectedOffice.whatsapp_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-5 bg-ngv-green text-white rounded-3xl shadow-lg hover:bg-ngv-red transition-colors"
                      >
                        <div className="p-3 bg-white/20 rounded-2xl">
                          <MessageCircle size={24} />
                        </div>
                        <span className="font-bold text-lg">{t.departments.whatsapp}</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        )}

        {memberTab === 'donate' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-ngv-black">{t.offices.donate}</h2>
              <p className="text-sm text-slate-500 mt-1">
                {isRtl ? 'اختر المكتب الولائي الذي تود التبرع من خلاله' : 'Select the state office you want to donate through'}
              </p>
            </div>

            {!selectedOffice ? (
              <div className="grid gap-4">
                {offices.map(office => (
                  <button 
                    key={office.id}
                    onClick={() => setSelectedOffice(office)}
                    className="flex items-center justify-between p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-50 text-ngv-green rounded-2xl">
                        <MapPin size={24} />
                      </div>
                      <div className="text-start">
                        <p className="font-bold text-lg">{isRtl ? office.name_ar : office.name_en}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${office.status === 'Established' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {office.status === 'Established' ? t.offices.established : t.offices.inProgress}
                        </span>
                      </div>
                    </div>
                    <ChevronLeft size={20} className={isRtl ? '' : 'rotate-180'} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => { setSelectedOffice(null); setSelectedOrg(null); setDonationView('main'); }}
                    className="p-2 bg-white rounded-full shadow-sm border border-slate-100 text-ngv-green"
                  >
                    {isRtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                  </button>
                  <h3 className="text-xl font-bold text-ngv-black">
                    {isRtl ? selectedOffice.name_ar : selectedOffice.name_en}
                  </h3>
                </div>

                {donationView === 'main' && (
                  <div className="grid gap-4">
                    <h4 className="font-bold text-slate-700">{t.offices.viewOrgs}</h4>
                    <div className="grid gap-3">
                      {organizations.filter(org => {
                        const officeName = (isRtl ? selectedOffice.name_ar : selectedOffice.name_en).replace('مكتب ', '').replace('Office ', '').trim();
                        return (org.states.includes(officeName) || officeName.includes(org.states)) && org.status === 'Approved';
                      }).map(org => (
                        <button 
                          key={org.id}
                          onClick={() => {
                            setSelectedOrg(org);
                            setDonationView('orgDetail');
                          }}
                          className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors text-start"
                        >
                          <p className="font-bold text-ngv-green">{org.name}</p>
                          <p className="text-xs text-slate-500 mt-1">{org.sector}</p>
                        </button>
                      ))}
                      {organizations.filter(org => {
                        const officeName = (isRtl ? selectedOffice.name_ar : selectedOffice.name_en).replace('مكتب ', '').replace('Office ', '').trim();
                        return (org.states.includes(officeName) || officeName.includes(org.states)) && org.status === 'Approved';
                      }).length === 0 && (
                        <div className="p-8 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                          <p className="text-slate-400 text-sm">
                            {isRtl ? 'لا توجد منظمات مسجلة في هذا المكتب حالياً' : 'No organizations registered in this office yet'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {donationView === 'orgDetail' && selectedOrg && (
                  <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-6">
                    <button 
                      onClick={() => setDonationView('main')}
                      className="text-ngv-green text-sm font-bold flex items-center gap-1"
                    >
                      {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                      {isRtl ? 'رجوع' : 'Back'}
                    </button>
                    
                    <div className="text-center">
                      <h4 className="text-2xl font-bold text-ngv-black">{selectedOrg.name}</h4>
                      <span className="inline-block px-3 py-1 bg-slate-50 text-ngv-green rounded-full text-xs font-bold mt-2">
                        {selectedOrg.sector}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 block mb-1">{t.offices.bankAccount}</span>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-ngv-green text-lg">{selectedOrg.bank_account}</span>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(selectedOrg.bank_account);
                              alert(isRtl ? 'تم نسخ رقم الحساب' : 'Account number copied');
                            }}
                            className="bg-white p-2 rounded-xl shadow-sm border border-slate-100"
                          >
                            <FileText size={16} className="text-ngv-green" />
                          </button>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 block mb-1">{t.offices.accountHolder}</span>
                        <span className="font-bold text-slate-900">{selectedOrg.bank_user}</span>
                      </div>

                      {selectedOrg.financial_followup_link && (
                        <a 
                          href={selectedOrg.financial_followup_link.startsWith('http') ? selectedOrg.financial_followup_link : `https://${selectedOrg.financial_followup_link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-ngv-green text-white rounded-2xl shadow-md hover:bg-ngv-red transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-xl">
                              <MessageCircle size={20} />
                            </div>
                            <span className="font-bold">{isRtl ? 'مجموعة المتابعة المالية' : 'Financial Follow-up Group'}</span>
                          </div>
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {memberTab === 'news' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button 
                onClick={() => setShowNewsForm(!showNewsForm)}
                className="flex items-center gap-2 px-4 py-2 bg-ngv-green text-white rounded-full font-bold shadow-md"
              >
                <PlusCircle size={18} />
                {t.news.addPost}
              </button>
            </div>

            {showNewsForm && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-4"
              >
                <input 
                  type="text"
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder={t.news.postTitle}
                  className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                />
                <textarea 
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  placeholder={t.news.postContent}
                  className="w-full p-3 bg-slate-50 rounded-xl outline-none min-h-[100px]"
                />
                <input 
                  type="text"
                  value={newsMediaUrl}
                  onChange={(e) => setNewsMediaUrl(e.target.value)}
                  placeholder={newsType === 'article' ? (isRtl ? 'رابط المقال' : 'Article Link') : (isRtl ? 'رابط الوسائط (صورة أو فيديو)' : 'Media Link (Image or Video)')}
                  className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <select 
                    value={newsDeptId}
                    onChange={(e) => setNewsDeptId(e.target.value ? Number(e.target.value) : '')}
                    className="p-3 bg-slate-50 rounded-xl outline-none text-sm"
                  >
                    <option value="">{isRtl ? 'اختر القسم' : 'Select Department'}</option>
                    {departments.map(d => (
                      <option key={d.id} value={d.id}>
                        {isRtl ? t.departments[d.name_key as keyof typeof t.departments] : d.name_key}
                      </option>
                    ))}
                  </select>
                  <select 
                    value={newsOfficeId}
                    onChange={(e) => setNewsOfficeId(e.target.value ? Number(e.target.value) : '')}
                    className="p-3 bg-slate-50 rounded-xl outline-none text-sm"
                  >
                    <option value="">{isRtl ? 'اختر المكتب' : 'Select Office'}</option>
                    {offices.map(o => (
                      <option key={o.id} value={o.id}>
                        {isRtl ? o.name_ar : o.name_en}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setNewsType('article')}
                    className={`flex-1 p-2 rounded-xl flex items-center justify-center gap-2 ${newsType === 'article' ? 'bg-ngv-green text-white' : 'bg-slate-50 text-ngv-green'}`}
                  >
                    <Type size={16} /> {t.news.article}
                  </button>
                  <button 
                    onClick={() => setNewsType('image')}
                    className={`flex-1 p-2 rounded-xl flex items-center justify-center gap-2 ${newsType === 'image' ? 'bg-ngv-green text-white' : 'bg-slate-50 text-ngv-green'}`}
                  >
                    <ImageIcon size={16} /> {t.news.image}
                  </button>
                  <button 
                    onClick={() => setNewsType('video')}
                    className={`flex-1 p-2 rounded-xl flex items-center justify-center gap-2 ${newsType === 'video' ? 'bg-ngv-green text-white' : 'bg-slate-50 text-ngv-green'}`}
                  >
                    <Video size={16} /> {t.news.video}
                  </button>
                </div>
                <button 
                  onClick={handleAddNews}
                  className="w-full p-3 bg-ngv-green text-white rounded-xl font-bold"
                >
                  {t.news.publish}
                </button>
              </motion.div>
            )}

            <div className="space-y-4">
              {news.map(post => (
                <div key={post.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-ngv-green text-xs font-bold">
                      {post.author_name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{post.author_name}</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        {(post.department_name || post.office_name_ar) && (
                          <>
                            <span>•</span>
                            <span className="text-ngv-green font-medium">
                              {post.department_name && (isRtl ? t.departments[post.department_name as keyof typeof t.departments] : post.department_name)}
                              {post.department_name && post.office_name_ar && ' - '}
                              {isRtl ? post.office_name_ar : post.office_name_en}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{post.title}</h3>
                  <p className="text-slate-600 text-sm whitespace-pre-wrap">{post.content}</p>
                  
                  {post.media_url && (
                    <div className="mt-4 rounded-2xl overflow-hidden border border-slate-100">
                      {post.media_type === 'image' && (
                        <img src={post.media_url} alt={post.title} className="w-full h-auto object-cover max-h-64" referrerPolicy="no-referrer" />
                      )}
                      {post.media_type === 'video' && (
                        <video src={post.media_url} controls className="w-full h-auto max-h-64" />
                      )}
                      {post.media_type === 'article' && (
                        <a href={post.media_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-4 bg-slate-50 text-ngv-green hover:underline">
                          <Link size={18} />
                          <span className="text-sm font-bold truncate">{post.media_url}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2 text-ngv-green text-xs font-medium">
                    {post.media_type === 'image' && <ImageIcon size={14} />}
                    {post.media_type === 'video' && <Video size={14} />}
                    {post.media_type === 'article' && <Link size={14} />}
                    <span className="capitalize">{t.news[post.media_type]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-200 flex items-center justify-around px-6 z-50">
        {isInternalUser && (
          <button 
            onClick={() => { setMemberTab('departments'); setSelectedOffice(null); }}
            className={`flex flex-col items-center gap-1 ${memberTab === 'departments' ? 'text-ngv-green' : 'text-gray-400'}`}
          >
            <LayoutDashboard size={24} />
            <span className="text-[10px] font-bold">{t.departments.title}</span>
          </button>
        )}
        <button 
          onClick={() => { setMemberTab('offices'); setSelectedOffice(null); }}
          className={`flex flex-col items-center gap-1 ${memberTab === 'offices' ? 'text-ngv-green' : 'text-gray-400'}`}
        >
          <MapPin size={24} />
          <span className="text-[10px] font-bold">{isRtl ? 'المنظمات' : 'Organizations'}</span>
        </button>
        <button 
          onClick={() => { setMemberTab('news'); setSelectedOffice(null); }}
          className={`flex flex-col items-center gap-1 ${memberTab === 'news' ? 'text-ngv-green' : 'text-gray-400'}`}
        >
          <Newspaper size={24} />
          <span className="text-[10px] font-bold">{t.news.title}</span>
        </button>
        <button 
          onClick={() => { setMemberTab('donate'); setSelectedOffice(null); setDonationView('main'); }}
          className={`flex flex-col items-center gap-1 ${memberTab === 'donate' ? 'text-ngv-green' : 'text-gray-400'}`}
        >
          <CreditCard size={24} />
          <span className="text-[10px] font-bold">{t.offices.donate}</span>
        </button>
      </div>
    </div>
  );

  const renderDeptDetail = () => {
    const isManager = user?.role === 'DeptManager' && user?.department === selectedDept?.name_key;

    if (selectedTask) {
      return (
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <button onClick={() => { setSelectedTask(null); setIsEditingTask(false); }} className="p-2 bg-white rounded-full shadow-md">
                {isRtl ? <ChevronRight /> : <ChevronLeft />}
              </button>
              <h2 className="text-2xl font-bold mx-4">{isRtl ? 'تفاصيل المهمة' : 'Task Details'}</h2>
            </div>
            {isManager && !isEditingTask && (
              <button 
                onClick={() => {
                  setEditTaskData(selectedTask);
                  setIsEditingTask(true);
                }}
                className="p-3 bg-ngv-green/10 text-ngv-green rounded-2xl font-bold flex items-center gap-2"
              >
                <Settings size={18} />
                {isRtl ? 'تعديل' : 'Edit'}
              </button>
            )}
          </div>

          <div className="space-y-6">
            <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              {isEditingTask ? (
                <div className="space-y-4">
                  <input 
                    type="text"
                    value={editTaskData.title || ''}
                    onChange={(e) => setEditTaskData({ ...editTaskData, title: e.target.value })}
                    className="w-full p-3 bg-slate-50 rounded-xl outline-none font-bold"
                    placeholder={isRtl ? 'عنوان المهمة' : 'Task Title'}
                  />
                  <textarea 
                    value={editTaskData.description || ''}
                    onChange={(e) => setEditTaskData({ ...editTaskData, description: e.target.value })}
                    className="w-full p-3 bg-slate-50 rounded-xl outline-none min-h-[100px]"
                    placeholder={isRtl ? 'وصف المهمة' : 'Task Description'}
                  />
                  <button 
                    onClick={handleUpdateTask}
                    className="w-full p-3 bg-ngv-green text-white rounded-xl font-bold"
                  >
                    {isRtl ? 'تحديث المهمة' : 'Update Task'}
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-ngv-black mb-2">{selectedTask.title}</h3>
                  <p className="text-slate-600 whitespace-pre-wrap">{selectedTask.description}</p>
                </>
              )}
            </section>

            {selectedTask.phones.length > 0 && (
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                  <Phone size={18} className="text-ngv-green" /> {isRtl ? 'أرقام الهاتف' : 'Phone Numbers'}
                </h4>
                <div className="space-y-2">
                  {selectedTask.phones.map((p, i) => (
                    <a key={i} href={`tel:${p}`} className="block text-ngv-green font-medium">{p}</a>
                  ))}
                </div>
              </section>
            )}

            {selectedTask.links.length > 0 && (
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                  <LinkIcon size={18} className="text-ngv-green" /> {isRtl ? 'الروابط' : 'Links'}
                </h4>
                <div className="space-y-2">
                  {selectedTask.links.map((l, i) => (
                    <a key={i} href={l} target="_blank" rel="noopener noreferrer" className="block text-ngv-green font-medium break-all">{l}</a>
                  ))}
                </div>
              </section>
            )}

            {selectedTask.files.length > 0 && (
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                  <FileIcon size={18} className="text-ngv-green" /> {isRtl ? 'الملفات' : 'Files'}
                </h4>
                <div className="space-y-2">
                  {selectedTask.files.map((f, i) => (
                    <div key={i} className="text-gray-700 font-medium">{f}</div>
                  ))}
                </div>
              </section>
            )}

            <div className="flex flex-col gap-3 mt-8">
              {!selectedTask.assigned_user_id && user?.role === 'Member' && (
                <button 
                  onClick={() => handleAssignTask(selectedTask.id)}
                  className="w-full p-5 bg-yellow-500 text-white rounded-2xl shadow-lg font-bold flex items-center justify-center gap-2"
                >
                  <CheckCircle2 />
                  {isRtl ? 'القيام بالمهمة' : 'Do Task'}
                </button>
              )}

              {selectedTask.assigned_user_id && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center">
                  <p className="text-yellow-700 font-bold flex items-center justify-center gap-2">
                    <Clock size={18} />
                    {isRtl ? 'هذه المهمة قيد التنفيذ' : 'This task is in progress'}
                  </p>
                  <p className="text-xs text-yellow-600 mt-1">
                    {isRtl ? 'بواسطة: ' : 'By: '} {selectedTask.assigned_user_name}
                  </p>
                </div>
              )}

              {deptManager?.whatsapp && deptManager.whatsapp.trim() !== '' && (
                <div className="flex gap-2">
                  <a 
                    href={`https://wa.me/${deptManager.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 p-5 bg-ngv-green text-white rounded-2xl shadow-lg font-bold"
                  >
                    <MessageCircle />
                    {isRtl ? 'تواصل مع المدير' : 'Contact Manager'}
                  </a>
                  <button 
                    onClick={() => copyToClipboard(deptManager.whatsapp)}
                    className="p-5 bg-slate-50 text-ngv-green rounded-2xl border border-slate-200 font-bold text-sm"
                    title={isRtl ? 'نسخ الرقم' : 'Copy Number'}
                  >
                    {deptManager.whatsapp}
                  </button>
                </div>
              )}
              {(!deptManager?.whatsapp || deptManager.whatsapp.trim() === '') && (
                <p className="text-center text-xs text-gray-400 py-4">
                  {isRtl ? 'رقم واتساب المدير غير متوفر حالياً' : 'Manager WhatsApp not available'}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button onClick={() => setView('departments')} className="p-2 bg-white rounded-full shadow-md">
              {isRtl ? <ChevronRight /> : <ChevronLeft />}
            </button>
            <h2 className="text-2xl font-bold mx-4">{t.departments[selectedDept?.name_key as keyof typeof t.departments]}</h2>
          </div>
          <div className="flex gap-2">
            {isManager && (
              <button 
                onClick={() => setShowTaskForm(true)}
                className="p-2 bg-ngv-green text-white rounded-xl font-bold text-sm flex items-center gap-1"
              >
                <Plus size={18} />
                {isRtl ? 'إضافة مهمة' : 'Add Task'}
              </button>
            )}
            {isManager && (
              <button 
                onClick={() => {
                  setIsEditingDept(!isEditingDept);
                  if (!isEditingDept) {
                    setEditDeptData({
                      tasks_ar: selectedDept?.tasks_ar,
                      tasks_en: selectedDept?.tasks_en,
                      plans_ar: selectedDept?.plans_ar,
                      plans_en: selectedDept?.plans_en,
                      values_ar: selectedDept?.values_ar,
                      values_en: selectedDept?.values_en,
                    });
                  }
                }}
                className="p-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm"
              >
                {isEditingDept ? (isRtl ? 'إلغاء' : 'Cancel') : (isRtl ? 'تعديل' : 'Edit')}
              </button>
            )}
          </div>
        </div>
        
        <div className="space-y-6">
          {showTaskForm && (
            <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-slate-100 space-y-4">
              <h3 className="font-bold text-lg">{isRtl ? 'إضافة مهمة جديدة' : 'Add New Task'}</h3>
              <input 
                type="text"
                placeholder={isRtl ? 'عنوان المهمة' : 'Task Title'}
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none"
              />
              <textarea 
                placeholder={isRtl ? 'وصف المهمة' : 'Task Description'}
                value={newTaskDesc}
                onChange={(e) => setNewTaskDesc(e.target.value)}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                rows={3}
              />
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">{isRtl ? 'أرقام الهواتف' : 'Phone Numbers'}</label>
                {newTaskPhones.map((p, i) => (
                  <input key={i} value={p} onChange={(e) => {
                    const next = [...newTaskPhones];
                    next[i] = e.target.value;
                    setNewTaskPhones(next);
                  }} className="w-full p-2 bg-slate-50 rounded-lg text-sm" />
                ))}
                <button onClick={() => setNewTaskPhones([...newTaskPhones, ''])} className="text-xs text-ngv-green font-bold">+ {isRtl ? 'إضافة رقم' : 'Add Phone'}</button>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">{isRtl ? 'الروابط' : 'Links'}</label>
                {newTaskLinks.map((l, i) => (
                  <input key={i} value={l} onChange={(e) => {
                    const next = [...newTaskLinks];
                    next[i] = e.target.value;
                    setNewTaskLinks(next);
                  }} className="w-full p-2 bg-slate-50 rounded-lg text-sm" />
                ))}
                <button onClick={() => setNewTaskLinks([...newTaskLinks, ''])} className="text-xs text-ngv-green font-bold">+ {isRtl ? 'إضافة رابط' : 'Add Link'}</button>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">{isRtl ? 'الملفات' : 'Files'}</label>
                {newTaskFiles.map((f, i) => (
                  <input key={i} value={f} onChange={(e) => {
                    const next = [...newTaskFiles];
                    next[i] = e.target.value;
                    setNewTaskFiles(next);
                  }} className="w-full p-2 bg-slate-50 rounded-lg text-sm" />
                ))}
                <button onClick={() => setNewTaskFiles([...newTaskFiles, ''])} className="text-xs text-ngv-green font-bold">+ {isRtl ? 'إضافة ملف' : 'Add File'}</button>
              </div>

              <div className="flex gap-2">
                <button onClick={handleAddTask} disabled={isSubmitting} className="flex-1 p-3 bg-ngv-green text-white rounded-xl font-bold">
                  {isSubmitting ? '...' : (isRtl ? 'حفظ' : 'Save')}
                </button>
                <button onClick={() => setShowTaskForm(false)} className="flex-1 p-3 bg-gray-100 text-gray-600 rounded-xl font-bold">
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </div>
          )}

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-700 mb-3">{t.departments.tasks}</h3>
            {isEditingDept ? (
              <textarea 
                value={lang === 'ar' ? editDeptData.tasks_ar : editDeptData.tasks_en}
                onChange={(e) => setEditDeptData({ ...editDeptData, [lang === 'ar' ? 'tasks_ar' : 'tasks_en']: e.target.value })}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none text-sm"
                rows={4}
              />
            ) : (
              <p className="whitespace-pre-wrap">{lang === 'ar' ? selectedDept?.tasks_ar : selectedDept?.tasks_en}</p>
            )}
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-700 mb-3">{isRtl ? 'قائمة المهام' : 'Tasks List'}</h3>
            <div className="grid gap-3">
              {deptTasks.length === 0 && <p className="text-sm text-slate-400 text-center py-4">{isRtl ? 'لا توجد مهام حالياً' : 'No tasks currently'}</p>}
              {deptTasks.map(task => (
                <div key={task.id} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setSelectedTask(task)}
                      className={`flex-1 flex items-center justify-between p-4 rounded-2xl border transition-colors text-right ${task.status === 'Completed' ? 'bg-green-50 border-green-200 opacity-70' : task.assigned_user_id ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'}`}
                    >
                      <div className="flex flex-col">
                        <span className={`font-bold ${task.status === 'Completed' ? 'text-green-800 line-through' : task.assigned_user_id ? 'text-yellow-800' : 'text-ngv-green'}`}>{task.title}</span>
                        <div className="flex gap-2 mt-1">
                          {task.status === 'Completed' && (
                            <span className="text-[10px] text-green-600 font-bold">
                              {isRtl ? 'مكتملة' : 'Completed'}
                            </span>
                          )}
                          {task.status !== 'Completed' && task.assigned_user_id && (
                            <span className="text-[10px] text-yellow-600 font-bold">
                              {isRtl ? 'قيد التنفيذ' : 'In Progress'}
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronLeft size={18} className={task.status === 'Completed' ? 'text-green-400' : task.assigned_user_id ? 'text-yellow-400' : 'text-slate-400'} />
                    </button>
                    {isManager && (
                      <div className="flex flex-col gap-1">
                        <button onClick={() => handleDeleteTask(task.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl">
                          <Trash2 size={18} />
                        </button>
                        {task.status !== 'Completed' && (
                          <button onClick={() => handleCompleteTask(task.id)} className="p-2 text-green-500 hover:bg-green-50 rounded-xl">
                            <CheckCircle2 size={18} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {isManager && task.assigned_user_id && (
                    <button 
                      onClick={() => setShowAssignmentInfo(showAssignmentInfo === task.id ? null : task.id)}
                      className="text-[10px] text-yellow-700 font-bold px-4 py-1 hover:underline text-right"
                    >
                      {isRtl ? 'من يقوم بهذه المهمة؟' : 'Who is doing this?'}
                    </button>
                  )}

                  {isManager && showAssignmentInfo === task.id && (
                    <div className="mx-4 p-3 bg-yellow-100/50 rounded-xl border border-yellow-200 text-[11px] text-yellow-800">
                      <p><strong>{isRtl ? 'العضو:' : 'Member:'}</strong> {task.assigned_user_name}</p>
                      <p><strong>{isRtl ? 'بدأ في:' : 'Started at:'}</strong> {new Date(task.assigned_at!).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-700 mb-3">{t.departments.values}</h3>
            {isEditingDept ? (
              <textarea 
                value={lang === 'ar' ? editDeptData.values_ar : editDeptData.values_en}
                onChange={(e) => setEditDeptData({ ...editDeptData, [lang === 'ar' ? 'values_ar' : 'values_en']: e.target.value })}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none text-sm"
                rows={4}
              />
            ) : (
              <p className="whitespace-pre-wrap">{lang === 'ar' ? selectedDept?.values_ar : selectedDept?.values_en}</p>
            )}
          </section>

          {isEditingDept && (
            <button 
              onClick={updateDeptContent}
              className="w-full p-4 bg-ngv-green text-white rounded-2xl font-bold shadow-lg"
            >
              {t.admin.save}
            </button>
          )}

          <a 
            href={selectedDept?.whatsapp_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-5 bg-ngv-green text-white rounded-2xl shadow-lg font-bold"
          >
            <MessageCircle />
            {t.departments.whatsapp}
          </a>

          {selectedDept?.name_key === 'org' && (
            <button 
              onClick={() => setView('adminAuth')}
              className="w-full p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-medium mt-12"
            >
              {t.departments.techTeam}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderAdminAuth = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="flex justify-center mb-6">
          <ShieldCheck size={48} className="text-ngv-green" />
        </div>
        <h2 className="text-2xl font-bold text-center mb-6">{t.departments.controlPanel}</h2>
        <input 
          type="password"
          value={adminCodeInput}
          onChange={(e) => setAdminCodeInput(e.target.value)}
          placeholder="Admin Code"
          className="w-full p-4 bg-slate-50 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-ngv-green text-center"
        />
        <button 
          onClick={handleAdminAuth}
          className="w-full p-4 bg-ngv-green text-white rounded-xl font-bold hover:bg-ngv-red transition-colors"
        >
          {t.login.button}
        </button>
        <button 
          onClick={() => setView('departments')}
          className="w-full mt-4 text-ngv-green font-medium"
        >
          {isRtl ? 'رجوع' : 'Back'}
        </button>
      </div>
    </div>
  );

  const renderAdminPanel = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">{t.admin.title}</h2>
        <button onClick={() => setView('departments')} className="p-2 bg-white rounded-full shadow-md">
          {isRtl ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        <button 
          onClick={() => setActiveAdminTab('users')}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${activeAdminTab === 'users' ? 'bg-ngv-green text-white' : 'bg-white text-ngv-green border border-slate-200'}`}
        >
          {t.admin.users}
        </button>
        <button 
          onClick={() => setActiveAdminTab('settings')}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${activeAdminTab === 'settings' ? 'bg-ngv-green text-white' : 'bg-white text-ngv-green border border-slate-200'}`}
        >
          {t.admin.settings}
        </button>
        <button 
          onClick={() => setActiveAdminTab('content')}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${activeAdminTab === 'content' ? 'bg-ngv-green text-white' : 'bg-white text-ngv-green border border-slate-200'}`}
        >
          {t.admin.content}
        </button>
        <button 
          onClick={() => setActiveAdminTab('ngvBanks')}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${activeAdminTab === 'ngvBanks' ? 'bg-ngv-green text-white' : 'bg-white text-ngv-green border border-slate-200'}`}
        >
          {isRtl ? 'حسابات NGV' : 'NGV Accounts'}
        </button>
        <button 
          onClick={() => setActiveAdminTab('orgs')}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${activeAdminTab === 'orgs' ? 'bg-ngv-green text-white' : 'bg-white text-ngv-green border border-slate-200'}`}
        >
          {isRtl ? 'إدارة المنظمات' : 'Manage Orgs'}
        </button>
      </div>

      {activeAdminTab === 'users' && (
        <div className="space-y-4">
          {adminUsers.map(u => (
            <React.Fragment key={u.id}>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="font-bold">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                  <p className="text-xs font-mono text-ngv-green">{u.member_id}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${u.status === 'Approved' ? 'bg-green-100 text-green-700' : u.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {u.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  {u.status === 'Approved' && (
                    <button 
                      onClick={() => setManagingUserId(managingUserId === u.id ? null : u.id)}
                      className="p-2 bg-blue-500 text-white rounded-lg text-xs"
                    >
                      {isRtl ? 'تعيين مدير' : 'Set Manager'}
                    </button>
                  )}
                  {u.status !== 'Approved' && (
                    <button onClick={() => updateStatus(u.id, 'Approved')} className="p-2 bg-green-500 text-white rounded-lg text-xs">
                      {t.admin.approve}
                    </button>
                  )}
                  {u.status !== 'Rejected' && (
                    <button onClick={() => updateStatus(u.id, 'Rejected')} className="p-2 bg-red-500 text-white rounded-lg text-xs">
                      {t.admin.reject}
                    </button>
                  )}
                </div>
              </div>
              
              {managingUserId === u.id && (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 relative">
                  <button 
                    onClick={() => setManagingUserId(null)}
                    className="absolute top-2 left-2 p-1 text-blue-400 hover:text-blue-600"
                  >
                    <X size={16} />
                  </button>
                  <p className="text-xs font-bold text-blue-800 mb-2">{isRtl ? 'اختر القسم:' : 'Select Department:'}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { key: 'media', label: isRtl ? 'قسم الإعلام' : 'Media' },
                      { key: 'org', label: isRtl ? 'قسم التنظيم' : 'Organization' },
                      { key: 'pr', label: isRtl ? 'قسم العلاقات العامة' : 'PR' },
                      { key: 'finance', label: isRtl ? 'قسم المالية' : 'Finance' }
                    ].map(dept => (
                      <button 
                        key={dept.key}
                        onClick={() => updateRole(u.id, 'DeptManager', dept.key)}
                        className={`p-2 border rounded-lg text-[10px] font-bold ${u.department === dept.key ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-100'}`}
                      >
                        {dept.label}
                      </button>
                    ))}
                    <button 
                      onClick={() => updateRole(u.id, 'NGVGroup', null)}
                      className={`col-span-2 p-2 border rounded-lg text-[10px] font-bold ${u.role === 'NGVGroup' ? 'bg-ngv-green text-white border-ngv-green' : 'bg-white text-ngv-green border-ngv-green hover:bg-slate-50'}`}
                    >
                      {isRtl ? 'ترقية لـ عضو NGV Group' : 'Promote to NGV Group Member'}
                    </button>
                    <button 
                      onClick={() => updateRole(u.id, 'Member', null)}
                      className="col-span-2 p-2 bg-gray-200 rounded-lg text-[10px] font-bold text-gray-700"
                    >
                      {isRtl ? 'إلغاء صفة مدير / عضو خاص' : 'Remove Special Role (Revert to Public Member)'}
                    </button>
                  </div>

                  {u.role === 'DeptManager' && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-blue-800">{isRtl ? 'رقم واتساب المدير:' : 'Manager WhatsApp:'}</p>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          placeholder="e.g. +249123456789"
                          value={managerWhatsappInput}
                          onChange={(e) => setManagerWhatsappInput(e.target.value)}
                          className="flex-1 p-2 bg-white border border-blue-200 rounded-lg text-xs outline-none"
                        />
                        <button 
                          onClick={() => updateWhatsapp(u.id, managerWhatsappInput)}
                          className="px-3 bg-blue-600 text-white rounded-lg text-xs font-bold"
                        >
                          {isRtl ? 'حفظ' : 'Save'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {activeAdminTab === 'settings' && settings && (
        <div className="space-y-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div>
            <label className="block text-sm font-bold mb-2">{t.admin.googleForm}</label>
            <input 
              type="text"
              defaultValue={settings.google_form_link}
              onBlur={(e) => saveSetting('google_form_link', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">{t.admin.adminCode}</label>
            <input 
              type="text"
              defaultValue={settings.admin_code}
              onBlur={(e) => saveSetting('admin_code', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold">{t.admin.autoApprove}</span>
            <button 
              onClick={() => saveSetting('auto_approve', settings.auto_approve === 'true' ? 'false' : 'true')}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.auto_approve === 'true' ? 'bg-ngv-green' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.auto_approve === 'true' ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">{isRtl ? 'رابط فورم تسجيل المنظمات' : 'Org Registration Form Link'}</label>
            <input 
              type="text"
              defaultValue={settings.org_form_link}
              onBlur={(e) => saveSetting('org_form_link', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <hr className="border-slate-100" />
          <div>
            <label className="block text-sm font-bold mb-2">{isRtl ? 'معرف ملف المنظمات (Google Sheet ID)' : 'Organizations Spreadsheet ID'}</label>
            <input 
              type="text"
              defaultValue={settings.organizations_spreadsheet_id}
              onBlur={(e) => saveSetting('organizations_spreadsheet_id', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">{isRtl ? 'معرف ملف الأعضاء (المصدر/Sync)' : 'Users Sync Spreadsheet ID'}</label>
            <input 
              type="text"
              defaultValue={settings.users_spreadsheet_id}
              onBlur={(e) => saveSetting('users_spreadsheet_id', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">{isRtl ? 'معرف ملف تسجيل المستخدمين الجدد (Writing)' : 'New Registrations Spreadsheet ID'}</label>
            <input 
              type="text"
              defaultValue={(settings as any).registrations_spreadsheet_id}
              onBlur={(e) => saveSetting('registrations_spreadsheet_id', e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-xl outline-none"
            />
          </div>
          <button 
            onClick={async () => {
              setIsSubmitting(true);
              const res = await fetch('/api/admin/sync-all', { method: 'POST' });
              const data = await res.json();
              fetchData();
              setIsSubmitting(false);
              
              let msg = isRtl ? 'تمت المزامنة' : 'Sync completed';
              if (data.orgResult) {
                if (data.orgResult.success) {
                  msg += `\n${isRtl ? 'المنظمات:' : 'Orgs:'} ${data.orgResult.count} (${data.orgResult.sheetName})`;
                } else {
                  msg += `\n${isRtl ? 'خطأ في المنظمات:' : 'Org Error:'} ${data.orgResult.error}`;
                }
              }
              alert(msg);
            }}
            disabled={isSubmitting}
            className="w-full p-4 bg-ngv-green text-white rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} className={isSubmitting ? 'animate-spin' : ''} />
            {isRtl ? 'مزامنة البيانات' : 'Sync All Data'}
          </button>
        </div>
      )}

      {activeAdminTab === 'content' && (
        <div className="space-y-4">
          {content.map(p => (
            <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <p className="font-bold mb-2">{t.knowMore[p.page_key as keyof typeof t.knowMore]}</p>
              <textarea 
                defaultValue={p.content_ar}
                onBlur={async (e) => {
                  await fetch('/api/admin/content', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ page_key: p.page_key, content_ar: e.target.value, content_en: p.content_en })
                  });
                }}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none text-sm mb-2"
                rows={3}
                dir="rtl"
              />
              <textarea 
                defaultValue={p.content_en}
                onBlur={async (e) => {
                  await fetch('/api/admin/content', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ page_key: p.page_key, content_ar: p.content_ar, content_en: e.target.value })
                  });
                }}
                className="w-full p-3 bg-slate-50 rounded-xl outline-none text-sm"
                rows={3}
              />
            </div>
          ))}
        </div>
      )}

      {activeAdminTab === 'ngvBanks' && (
        <div className="space-y-4">
          {ngvBanks.map(bank => (
            <div key={bank.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-700 mb-4">{isRtl ? bank.bank_name_ar : bank.bank_name_en}</h4>
              {isEditingNgvBank === bank.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">{t.offices.bankAccount}</label>
                    <input 
                      type="text"
                      value={editNgvBankNumber}
                      onChange={(e) => setEditNgvBankNumber(e.target.value)}
                      className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">{t.offices.accountHolder}</label>
                    <input 
                      type="text"
                      value={editNgvBankHolder}
                      onChange={(e) => setEditNgvBankHolder(e.target.value)}
                      className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateNgvBank(bank.id)}
                      className="flex-1 p-3 bg-ngv-green text-white rounded-xl font-bold"
                    >
                      {t.admin.save}
                    </button>
                    <button 
                      onClick={() => setIsEditingNgvBank(null)}
                      className="flex-1 p-3 bg-slate-100 text-slate-600 rounded-xl font-bold"
                    >
                      {isRtl ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-500">{t.offices.bankAccount}</p>
                    <p className="font-mono font-bold text-ngv-green">{bank.account_number}</p>
                    <p className="text-sm text-slate-500 mt-2">{t.offices.accountHolder}</p>
                    <p className="font-bold">{bank.account_holder}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsEditingNgvBank(bank.id);
                      setEditNgvBankNumber(bank.account_number);
                      setEditNgvBankHolder(bank.account_holder);
                    }}
                    className="p-2 text-ngv-green hover:bg-slate-50 rounded-lg"
                  >
                    <Settings size={20} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeAdminTab === 'orgs' && (
        <div className="space-y-4">
          {adminOrgs.map(org => (
            <div key={org.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-ngv-green">{org.name}</h4>
                  <p className="text-xs text-ngv-green">{org.sector}</p>
                  <p className="text-[10px] text-slate-400">{new Date(org.created_at).toLocaleString()}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${org.status === 'Approved' ? 'bg-green-100 text-green-700' : org.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {org.status}
                </span>
              </div>
              
              <div className="text-sm text-slate-600 mb-4 line-clamp-2">
                {org.description}
              </div>

              <div className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 mb-1">{isRtl ? 'رابط المتابعة المالية' : 'Financial Follow-up Link'}</p>
                {editingOrgId === org.id ? (
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={editOrgFinancialLink}
                      onChange={(e) => setEditOrgFinancialLink(e.target.value)}
                      className="flex-1 p-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      placeholder="https://t.me/..."
                    />
                    <button 
                      onClick={() => updateOrgDetails(org.id, editOrgFinancialLink)}
                      className="px-3 bg-ngv-green text-white rounded-lg text-xs font-bold"
                    >
                      {isRtl ? 'حفظ' : 'Save'}
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <span className="text-xs truncate max-w-[200px]">{org.financial_followup_link || (isRtl ? 'لا يوجد' : 'None')}</span>
                    <button 
                      onClick={() => {
                        setEditingOrgId(org.id);
                        setEditOrgFinancialLink(org.financial_followup_link || '');
                      }}
                      className="text-ngv-green text-xs font-bold"
                    >
                      {isRtl ? 'تعديل' : 'Edit'}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                {org.status !== 'Approved' && (
                  <button 
                    onClick={() => updateOrgStatus(org.id, 'Approved')}
                    className="flex-1 p-2 bg-green-500 text-white rounded-xl text-xs font-bold"
                  >
                    {t.admin.approve}
                  </button>
                )}
                {org.status !== 'Rejected' && (
                  <button 
                    onClick={() => updateOrgStatus(org.id, 'Rejected')}
                    className="flex-1 p-2 bg-red-500 text-white rounded-xl text-xs font-bold"
                  >
                    {t.admin.reject}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className={`min-h-screen bg-slate-50 text-ngv-black font-sans ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border border-ngv-red shadow-sm">
            <img src={LOGO_URL} alt="NGV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="font-bold text-ngv-green text-xl">{t.appName}</div>
        </div>
        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-ngv-green rounded-full text-sm font-bold"
        >
          <Globe size={16} />
          {t.langToggle}
        </button>
      </header>

      <main className="pt-20 pb-24 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (user ? memberTab : '')}
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? -20 : 20 }}
            transition={{ duration: 0.2 }}
          >
            {view === 'home' && renderHome()}
            {view === 'donationFlow' && renderDonationFlow()}
            {view === 'login' && renderLogin()}
            {view === 'registration' && renderRegistration()}
            {view === 'knowMore' && renderKnowMore()}
            {view === 'contentDetail' && renderContentDetail()}
            {view === 'departments' && renderMemberArea()}
            {view === 'deptDetail' && renderDeptDetail()}
            {view === 'adminAuth' && renderAdminAuth()}
            {view === 'adminPanel' && renderAdminPanel()}
            {view === 'thankYou' && renderThankYou()}
            {view === 'changePassword' && renderChangePassword()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
