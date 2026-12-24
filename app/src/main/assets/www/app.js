/* ==========================================================================
   Madar (مدار) v1.1.0 — Personal Finance + Luxury PDF Reports + AI Assistant
   Works offline-first inside Android WebView APK & Modern Web Browsers
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'madar_finance_v1';

  const CURRENCIES = [
    { code: 'JOD', symbol: 'د.أ', en: 'JOD', nameAr: 'دينار أردني (JOD)', nameEn: 'Jordanian Dinar (JOD)', decimals: 2, quick: [1, 2, 5, 10, 20] },
    { code: 'SAR', symbol: 'ر.س', en: 'SAR', nameAr: 'ريال سعودي (SAR)', nameEn: 'Saudi Riyal (SAR)', decimals: 2, quick: [5, 10, 20, 50, 100] },
    { code: 'AED', symbol: 'د.إ', en: 'AED', nameAr: 'درهم إماراتي (AED)', nameEn: 'UAE Dirham (AED)', decimals: 2, quick: [5, 10, 25, 50, 100] },
    { code: 'USD', symbol: '$',   en: '$',   nameAr: 'دولار أمريكي (USD)', nameEn: 'US Dollar (USD)', decimals: 2, quick: [1, 5, 10, 20, 50] },
    { code: 'EUR', symbol: '€',   en: '€',   nameAr: 'يورو (EUR)', nameEn: 'Euro (EUR)', decimals: 2, quick: [2, 5, 10, 20, 50] },
    { code: 'EGP', symbol: 'ج.م', en: 'EGP', nameAr: 'جنيه مصري (EGP)', nameEn: 'Egyptian Pound (EGP)', decimals: 0, quick: [20, 50, 100, 200, 500] },
    { code: 'KWD', symbol: 'د.ك', en: 'KWD', nameAr: 'دينار كويتي (KWD)', nameEn: 'Kuwaiti Dinar (KWD)', decimals: 2, quick: [1, 2, 5, 10, 20] },
    { code: 'QAR', symbol: 'ر.ق', en: 'QAR', nameAr: 'ريال قطري (QAR)', nameEn: 'Qatari Riyal (QAR)', decimals: 2, quick: [5, 10, 25, 50, 100] },
    { code: 'TRY', symbol: '₺',   en: '₺',   nameAr: 'ليرة تركية (TRY)', nameEn: 'Turkish Lira (TRY)', decimals: 0, quick: [50, 100, 200, 500, 1000] },
    { code: 'GBP', symbol: '£',   en: '£',   nameAr: 'جنيه إسترليني (GBP)', nameEn: 'British Pound (GBP)', decimals: 2, quick: [2, 5, 10, 20, 50] }
  ];

  const DEFAULT_CATEGORIES = [
    { id: 'food',      type: 'expense', emoji: '🍽️', color: '#F97316', ar: 'طعام وشراب',  en: 'Food & Drink' },
    { id: 'transport', type: 'expense', emoji: '🚌', color: '#0EA5E9', ar: 'مواصلات',     en: 'Transport' },
    { id: 'study',     type: 'expense', emoji: '📚', color: '#8B5CF6', ar: 'دراسة وكتب',  en: 'Study & Books' },
    { id: 'bills',     type: 'expense', emoji: '📱', color: '#14B8A6', ar: 'فواتير ونت',  en: 'Bills & Net' },
    { id: 'shopping',  type: 'expense', emoji: '🛍️', color: '#EC4899', ar: 'تسوق',        en: 'Shopping' },
    { id: 'health',    type: 'expense', emoji: '💊', color: '#EF4444', ar: 'صحة',         en: 'Health' },
    { id: 'fun',       type: 'expense', emoji: '🎮', color: '#EAB308', ar: 'ترفيه',       en: 'Leisure' },
    { id: 'housing',   type: 'expense', emoji: '🏠', color: '#6366F1', ar: 'سكن',         en: 'Housing' },
    { id: 'other_exp', type: 'expense', emoji: '📦', color: '#64748B', ar: 'أخرى',        en: 'Other' },
    { id: 'allowance', type: 'income',  emoji: '💵', color: '#10B981', ar: 'مصروف / راتب', en: 'Salary / Allowance' },
    { id: 'freelance', type: 'income',  emoji: '💻', color: '#059669', ar: 'عمل حر',      en: 'Freelance' },
    { id: 'gift',      type: 'income',  emoji: '🎁', color: '#0EA5E9', ar: 'هدية / منحة', en: 'Gift / Grant' }
  ];

  const I18N = {
    ar: {
      appName: 'مدار',
      remainingMonth: 'المتبقي من ميزانية الشهر',
      safeDaily: 'المصروف اليومي الآمن',
      todaySpent: 'صرف اليوم',
      monthIncome: 'دخل الشهر',
      quickRecord: 'تسجيل سريع',
      tapToLog: 'بضغطة واحدة',
      recentTransactions: 'أحدث العمليات',
      all: 'الكل',
      expenses: 'مصروف',
      incomes: 'دخل',
      searchPlaceholder: 'ابحث بالاسم أو التصنيف أو الملاحظة...',
      reportsTitle: 'التقارير والتحليلات',
      reportsSub: 'راقب مصاريفك واطبع تقارير PDF فخمة',
      printPdfBtn: 'طباعة PDF',
      weekly: 'أسبوعي',
      monthly: 'شهري',
      totalExpenses: 'إجمالي المصاريف',
      totalIncome: 'إجمالي الدخل',
      netBalance: 'الصافي',
      spendingTrend: 'حركة المصاريف',
      categoryBreakdown: 'توزيع الفئات',
      savingsGoals: 'أهداف الادخار',
      newGoal: 'هدف جديد',
      totalSaved: 'إجمالي المدخرات',
      totalTarget: 'إجمالي الأهداف',
      debtsTitle: 'دفتر الديون والقطّات',
      debtsSub: 'تابع ما لك وما عليك بكل وضوح',
      addDebt: 'إضافة',
      owedToMe: 'لي عند الناس',
      iOwe: 'عليّ للناس',
      activeDebts: 'قيد السداد',
      settledDebts: 'تم السداد',
      aiTitle: 'مساعد مدار الذكي ✨',
      aiKeyBtn: '⚙️ مفتاح API',
      aiPlaceholder: 'اسأل عن مصاريفك، ميزانيتك، أو خطة التوفير...',
      settingsMore: 'الإعدادات والأدوات',
      recurringExpenses: 'المصاريف الثابتة والمتكررة',
      add: '+ إضافة',
      generalSettings: 'التفضيلات العامة',
      monthlyBudget: 'الميزانية الشهرية',
      monthlyBudgetDesc: 'تُستخدم لحساب المصروف اليومي الآمن والتنبيهات',
      edit: 'تعديل',
      currency: 'العملة',
      currencyDesc: 'اختر عملتك المحلية أو أي عملة عالمية',
      language: 'اللغة / Language',
      languageDesc: 'تبديل فوري بين العربية والإنجليزية',
      customCategories: 'التصنيفات المخصصة',
      customCategoriesDesc: 'أضف تصنيفات تناسب نمط حياتك',
      manage: 'إدارة',
      aiConfigRow: 'إعدادات الذكاء الاصطناعي (API)',
      aiConfigDesc: 'ربط مفتاح Gemini أو OpenAI للتحليل الذكي',
      configure: 'إعداد',
      backupExport: 'الطباعة والنسخ الاحتياطي',
      printPdfRange: 'طباعة تقرير PDF',
      exportExcel: 'تصدير Excel (CSV)',
      backupJson: 'نسخة احتياطية',
      restoreJson: 'استعادة نسخة',
      resetAll: 'مسح جميع البيانات',
      navHome: 'الرئيسية',
      navReports: 'التقارير',
      navGoals: 'الأهداف',
      navDebts: 'الديون',
      navMore: 'المزيد',
      statusSafe: 'وضع آمن',
      statusWarn: 'قاربت الحد',
      statusOver: 'تجاوزت الميزانية',
      noTx: 'لا توجد عمليات مسجلة بعد. اضغط زر + لإضافة أول مصروف!',
      noGoals: 'لم تضف أهداف ادخار بعد. ابدأ بهدف بسيط اليوم!',
      noDebts: 'لا توجد ديون مسجلة في هذه القائمة.',
      noRecurring: 'لا توجد مصاريف متكررة بعد (مثل الإنترنت أو السكن).',
      savedMsg: 'تم الحفظ بنجاح',
      deletedMsg: 'تم الحذف'
    },
    en: {
      appName: 'Madar',
      remainingMonth: 'Remaining Monthly Budget',
      safeDaily: 'Safe Daily Spend',
      todaySpent: 'Spent Today',
      monthIncome: 'Month Income',
      quickRecord: 'Quick Log',
      tapToLog: 'One-tap entry',
      recentTransactions: 'Recent Activity',
      all: 'All',
      expenses: 'Expense',
      incomes: 'Income',
      searchPlaceholder: 'Search by item, category, or note...',
      reportsTitle: 'Reports & Analytics',
      reportsSub: 'Track trends and print styled PDF reports',
      printPdfBtn: 'Print PDF',
      weekly: 'Weekly',
      monthly: 'Monthly',
      totalExpenses: 'Total Spent',
      totalIncome: 'Total Income',
      netBalance: 'Net Balance',
      spendingTrend: 'Spending Trend',
      categoryBreakdown: 'Category Breakdown',
      savingsGoals: 'Savings Goals',
      newGoal: 'New Goal',
      totalSaved: 'Total Saved',
      totalTarget: 'Total Target',
      debtsTitle: 'Debts & Splits',
      debtsSub: 'Track who owes whom effortlessly',
      addDebt: 'Add',
      owedToMe: 'Owed to Me',
      iOwe: 'I Owe',
      activeDebts: 'Active',
      settledDebts: 'Settled',
      aiTitle: 'Madar AI Assistant ✨',
      aiKeyBtn: '⚙️ API Key',
      aiPlaceholder: 'Ask about your spending, budget, or saving plan...',
      settingsMore: 'Settings & Tools',
      recurringExpenses: 'Recurring Bills',
      add: '+ Add',
      generalSettings: 'General Preferences',
      monthlyBudget: 'Monthly Budget',
      monthlyBudgetDesc: 'Drives Safe-to-Spend & budget alerts',
      edit: 'Edit',
      currency: 'Currency',
      currencyDesc: 'Choose any local or global currency',
      language: 'Language',
      languageDesc: 'Switch instantly between Arabic & English',
      customCategories: 'Custom Categories',
      customCategoriesDesc: 'Add categories tailored to your lifestyle',
      manage: 'Manage',
      aiConfigRow: 'AI Assistant (API Key)',
      aiConfigDesc: 'Connect Gemini or OpenAI API for smart coaching',
      configure: 'Setup',
      backupExport: 'Print & Backup',
      printPdfRange: 'Print PDF Report',
      exportExcel: 'Export Excel (CSV)',
      backupJson: 'JSON Backup',
      restoreJson: 'Restore Backup',
      resetAll: 'Reset All Data',
      navHome: 'Home',
      navReports: 'Reports',
      navGoals: 'Goals',
      navDebts: 'Debts',
      navMore: 'More',
      statusSafe: 'On Track',
      statusWarn: 'Near Limit',
      statusOver: 'Over Budget',
      noTx: 'No transactions yet. Tap + to log your first expense!',
      noGoals: 'No savings goals yet. Start with a small target today!',
      noDebts: 'No records in this list.',
      noRecurring: 'No recurring bills yet (e.g., internet, rent).',
      savedMsg: 'Saved successfully',
      deletedMsg: 'Deleted'
    }
  };

  /* -------------------- State Management -------------------- */
  function defaultState() {
    return {
      settings: {
        currency: 'JOD',
        language: 'ar',
        theme: 'light',
        monthlyBudget: 250,
        aiProvider: 'gemini',
        aiApiKey: '',
        aiModel: 'gemini-2.5-flash',
        aiBaseUrl: 'https://api.openai.com/v1/chat/completions'
      },
      categories: DEFAULT_CATEGORIES.map(c => ({ ...c })),
      transactions: [],
      goals: [],
      debts: [],
      recurring: [],
      aiChat: []
    };
  }

  let state = loadState();
  let activeTab = 'tab-home';
  let txFilter = 'all';
  let txSearch = '';
  let reportPeriod = 'week';
  let reportOffset = 0;
  let debtFilter = 'active';
  let isModalOpen = false;
  let aiBusy = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        settings: { ...base.settings, ...(parsed.settings || {}) },
        categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : base.categories,
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        goals: Array.isArray(parsed.goals) ? parsed.goals : [],
        debts: Array.isArray(parsed.debts) ? parsed.debts : [],
        recurring: Array.isArray(parsed.recurring) ? parsed.recurring : [],
        aiChat: Array.isArray(parsed.aiChat) ? parsed.aiChat : []
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Save failed', e);
    }
  }

  /* -------------------- Helpers -------------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function t(key) {
    const lang = state.settings.language || 'ar';
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function getCurrency() {
    return CURRENCIES.find(c => c.code === state.settings.currency) || CURRENCIES[0];
  }

  function fmtMoney(amount) {
    const cur = getCurrency();
    const num = Number(amount) || 0;
    const formatted = num.toLocaleString('en-US', {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
    const sym = state.settings.language === 'ar' ? cur.symbol : cur.en;
    return state.settings.language === 'ar' ? `${formatted} ${sym}` : `${sym}${formatted}`;
  }

  function todayISO() {
    const d = new Date();
    return toISO(d);
  }

  function toISO(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatDisplayDate(iso) {
    if (!iso) return '';
    const today = todayISO();
    const d = new Date(iso + 'T12:00:00');
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yestISO = toISO(yest);
    const lang = state.settings.language;
    if (iso === today) return lang === 'ar' ? 'اليوم' : 'Today';
    if (iso === yestISO) return lang === 'ar' ? 'أمس' : 'Yesterday';
    return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function getCat(id) {
    return state.categories.find(c => c.id === id) || { id: 'other', emoji: '📦', color: '#64748B', ar: 'أخرى', en: 'Other', type: 'expense' };
  }

  function catName(cat) {
    return state.settings.language === 'ar' ? (cat.ar || cat.en) : (cat.en || cat.ar);
  }

  function txDisplayTitle(tx) {
    return (tx.title && tx.title.trim()) ? tx.title.trim() : ((tx.note && tx.note.trim()) ? tx.note.trim() : catName(getCat(tx.categoryId)));
  }

  function haptic(ms = 12) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
        window.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* -------------------- Theme & Language -------------------- */
  function applyThemeAndLang() {
    const isDark = state.settings.theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    const meta = $('#meta-theme-color');
    if (meta) meta.setAttribute('content', isDark ? '#0B1117' : '#F4F7F9');
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.setThemeMode === 'function') {
        window.AndroidBridge.setThemeMode(isDark);
      }
    } catch {}

    const lang = state.settings.language || 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });

    const now = new Date();
    $('#header-date').textContent = now.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      weekday: 'long', day: 'numeric', month: 'long'
    });

    const curSel = $('#select-currency');
    if (curSel) {
      curSel.innerHTML = CURRENCIES.map(c =>
        `<option value="${c.code}" ${c.code === state.settings.currency ? 'selected' : ''}>${lang === 'ar' ? c.nameAr : c.nameEn}</option>`
      ).join('');
    }
    const langSel = $('#select-language');
    if (langSel) langSel.value = lang;
  }

  /* -------------------- Modal Controller -------------------- */
  function openModal(title, bodyHtml) {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = bodyHtml;
    $('#modal-backdrop').classList.remove('hidden');
    isModalOpen = true;
    haptic(10);
  }

  function closeModal() {
    $('#modal-backdrop').classList.add('hidden');
    $('#modal-body').innerHTML = '';
    isModalOpen = false;
  }

  window.handleAndroidBack = function () {
    if (isModalOpen) { closeModal(); return true; }
    if (activeTab !== 'tab-home') { switchTab('tab-home'); return true; }
    return false;
  };

  /* -------------------- Navigation -------------------- */
  function switchTab(tabId) {
    activeTab = tabId;
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === tabId));
    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    const fab = $('#fab-add');
    if (fab) fab.classList.toggle('hidden', tabId === 'tab-ai');
    haptic(8);
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------- Render: Home -------------------- */
  function renderHome() {
    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth();
    const today = todayISO();
    const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
    const remainingDays = Math.max(1, daysInMonth - now.getDate() + 1);

    const monthTxs = state.transactions.filter(tx => {
      const d = new Date(tx.date + 'T12:00:00');
      return d.getFullYear() === curYear && d.getMonth() === curMonth;
    });

    const monthExpense = monthTxs.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
    const monthIncome = monthTxs.filter(x => x.type === 'income').reduce((s, x) => s + Number(x.amount), 0);
    const todaySpent = monthTxs.filter(x => x.type === 'expense' && x.date === today).reduce((s, x) => s + Number(x.amount), 0);

    const budget = Number(state.settings.monthlyBudget) || 0;
    const effectiveBudget = budget > 0 ? budget : monthIncome;
    const remaining = effectiveBudget - monthExpense;
    const pct = effectiveBudget > 0 ? Math.min(100, (monthExpense / effectiveBudget) * 100) : 0;
    const safeDaily = remaining > 0 ? remaining / remainingDays : 0;

    $('#hero-remaining').textContent = fmtMoney(remaining);
    $('#hero-spent-label').textContent = `${state.settings.language === 'ar' ? 'المصروف' : 'Spent'}: ${fmtMoney(monthExpense)}`;
    $('#hero-budget-label').textContent = `${state.settings.language === 'ar' ? 'الميزانية' : 'Budget'}: ${fmtMoney(effectiveBudget)}`;
    $('#hero-safe-daily').textContent = fmtMoney(safeDaily);
    $('#hero-today-spent').textContent = fmtMoney(todaySpent);
    $('#hero-month-income').textContent = fmtMoney(monthIncome);

    const bar = $('#hero-budget-bar');
    const pill = $('#safe-status-pill');
    const pillTxt = $('#safe-status-text');
    const alertBox = $('#budget-alert');

    bar.style.width = `${pct.toFixed(1)}%`;
    bar.classList.remove('warn', 'danger');
    pill.classList.remove('warn', 'danger');
    alertBox.classList.add('hidden');
    alertBox.classList.remove('warn', 'danger');

    if (effectiveBudget > 0 && monthExpense >= effectiveBudget) {
      bar.classList.add('danger');
      pill.classList.add('danger');
      pillTxt.textContent = t('statusOver');
      alertBox.classList.remove('hidden');
      alertBox.classList.add('danger');
      alertBox.innerHTML = state.settings.language === 'ar'
        ? `⚠️ تجاوزت ميزانية هذا الشهر بمقدار <strong>${fmtMoney(monthExpense - effectiveBudget)}</strong>.`
        : `⚠️ You exceeded this month's budget by <strong>${fmtMoney(monthExpense - effectiveBudget)}</strong>.`;
    } else if (effectiveBudget > 0 && pct >= 80) {
      bar.classList.add('warn');
      pill.classList.add('warn');
      pillTxt.textContent = t('statusWarn');
      alertBox.classList.remove('hidden');
      alertBox.classList.add('warn');
      alertBox.innerHTML = state.settings.language === 'ar'
        ? `💡 استهلكت <strong>${Math.round(pct)}%</strong> من ميزانية الشهر. حافظ على المصروف اليومي الآمن!`
        : `💡 You've used <strong>${Math.round(pct)}%</strong> of your monthly budget. Stay within your safe daily limit!`;
    } else {
      pillTxt.textContent = t('statusSafe');
    }

    // Quick Add Chips
    const cur = getCurrency();
    const quickPresets = [
      { catId: 'food', amount: cur.quick[1] },
      { catId: 'transport', amount: cur.quick[0] },
      { catId: 'study', amount: cur.quick[2] },
      { catId: 'bills', amount: cur.quick[3] },
      { catId: 'fun', amount: cur.quick[2] }
    ];
    $('#quick-chips').innerHTML = quickPresets.map(p => {
      const cat = getCat(p.catId);
      return `
        <button class="quick-chip" data-qcat="${cat.id}" data-qamt="${p.amount}">
          <span class="qc-emoji">${cat.emoji}</span>
          <span class="qc-text">
            <span class="qc-name">${escapeHtml(catName(cat))}</span>
            <span class="qc-amt">+ ${fmtMoney(p.amount)}</span>
          </span>
        </button>`;
    }).join('');

    $$('.quick-chip').forEach(btn => {
      btn.onclick = () => {
        const catId = btn.dataset.qcat;
        const amount = Number(btn.dataset.qamt);
        const cat = getCat(catId);
        state.transactions.unshift({
          id: uid(),
          type: 'expense',
          title: catName(cat),
          amount,
          categoryId: catId,
          note: '',
          date: todayISO()
        });
        saveState();
        haptic(18);
        showToast(state.settings.language === 'ar' ? `تم تسجيل ${fmtMoney(amount)} (${catName(cat)})` : `Logged ${fmtMoney(amount)} (${catName(cat)})`);
        renderAll();
      };
    });

    // Recurring Due Reminder
    const currentMonthKey = `${curYear}-${String(curMonth + 1).padStart(2, '0')}`;
    const dueItems = state.recurring.filter(r => r.lastAppliedMonth !== currentMonthKey && now.getDate() >= Number(r.dayOfMonth || 1));
    const dueBox = $('#recurring-due-box');
    if (dueItems.length > 0) {
      const first = dueItems[0];
      dueBox.classList.remove('hidden');
      dueBox.innerHTML = `
        <div>
          <div class="due-info">🔔 ${escapeHtml(first.title)} (${fmtMoney(first.amount)})</div>
          <div class="due-sub">${state.settings.language === 'ar' ? 'مصروف متكرر مستحق هذا الشهر' : 'Recurring bill due this month'}</div>
        </div>
        <button class="btn-primary sm" id="btn-apply-due">${state.settings.language === 'ar' ? 'تسجيل' : 'Log'}</button>
      `;
      $('#btn-apply-due').onclick = () => applyRecurring(first.id);
    } else {
      dueBox.classList.add('hidden');
    }

    // Filtered Transactions List
    let list = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
    if (txFilter !== 'all') list = list.filter(x => x.type === txFilter);
    if (txSearch.trim()) {
      const q = txSearch.trim().toLowerCase();
      list = list.filter(x => {
        const c = getCat(x.categoryId);
        return (x.title || '').toLowerCase().includes(q) ||
               (x.note || '').toLowerCase().includes(q) ||
               catName(c).toLowerCase().includes(q) ||
               String(x.amount).includes(q);
      });
    }

    const txContainer = $('#tx-list');
    if (list.length === 0) {
      txContainer.innerHTML = `<div class="empty-state"><div class="es-emoji">🧾</div><p>${t('noTx')}</p></div>`;
      return;
    }

    const groups = {};
    list.slice(0, 80).forEach(tx => {
      if (!groups[tx.date]) groups[tx.date] = [];
      groups[tx.date].push(tx);
    });

    txContainer.innerHTML = Object.keys(groups).map(date => `
      <div class="tx-date-group">${formatDisplayDate(date)} • ${date}</div>
      ${groups[date].map(tx => {
        const cat = getCat(tx.categoryId);
        const sign = tx.type === 'expense' ? '-' : '+';
        const cls = tx.type === 'expense' ? 'expense-txt' : 'income-txt';
        const mainTitle = txDisplayTitle(tx);
        const hasSeparateNote = tx.note && tx.note.trim() && tx.note.trim() !== mainTitle;
        return `
          <div class="tx-item" data-tx-id="${tx.id}">
            <div class="tx-icon" style="background:${cat.color}1F">${cat.emoji}</div>
            <div class="tx-info">
              <div class="tx-title">${escapeHtml(mainTitle)}</div>
              <div class="tx-meta">${escapeHtml(catName(cat))}</div>
              ${hasSeparateNote ? `<div class="tx-note-preview">📝 ${escapeHtml(tx.note)}</div>` : ''}
            </div>
            <div class="tx-amount ${cls}">${sign}${fmtMoney(tx.amount)}</div>
          </div>`;
      }).join('')}
    `).join('');

    $$('.tx-item').forEach(el => {
      el.onclick = () => openTransactionModal(el.dataset.txId);
    });
  }

  /* -------------------- Render: Reports -------------------- */
  function getPeriodRange(period, offset) {
    const now = new Date();
    const lang = state.settings.language;
    if (period === 'week') {
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset * 7);
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      const prevEnd = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1);
      const prevStart = new Date(prevEnd.getFullYear(), prevEnd.getMonth(), prevEnd.getDate() - 6);
      const fmt = d => d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' });
      const label = offset === 0 ? (lang === 'ar' ? 'آخر 7 أيام' : 'Last 7 Days') : `${fmt(start)} – ${fmt(end)}`;
      return { start, end, prevStart, prevEnd, label };
    } else {
      const target = new Date(now.getFullYear(), now.getMonth() + offset, 1);
      const start = new Date(target.getFullYear(), target.getMonth(), 1);
      const end = new Date(target.getFullYear(), target.getMonth() + 1, 0);
      const prevStart = new Date(target.getFullYear(), target.getMonth() - 1, 1);
      const prevEnd = new Date(target.getFullYear(), target.getMonth(), 0);
      const label = start.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' });
      return { start, end, prevStart, prevEnd, label };
    }
  }

  function renderReports() {
    const { start, end, prevStart, prevEnd, label } = getPeriodRange(reportPeriod, reportOffset);
    const startISO = toISO(start), endISO = toISO(end);
    const prevStartISO = toISO(prevStart), prevEndISO = toISO(prevEnd);
    const lang = state.settings.language;

    $('#report-period-label').textContent = label;
    $('#report-next').disabled = reportOffset >= 0;
    $('#report-next').style.opacity = reportOffset >= 0 ? '0.35' : '1';

    const curTxs = state.transactions.filter(x => x.date >= startISO && x.date <= endISO);
    const prevTxs = state.transactions.filter(x => x.date >= prevStartISO && x.date <= prevEndISO);

    const totalExp = curTxs.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
    const totalInc = curTxs.filter(x => x.type === 'income').reduce((s, x) => s + Number(x.amount), 0);
    const prevExp = prevTxs.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
    const net = totalInc - totalExp;

    const daysCount = Math.max(1, Math.round((end - start) / 86400000) + 1);
    const dailyAvg = totalExp / daysCount;

    $('#rep-total-exp').textContent = fmtMoney(totalExp);
    $('#rep-total-inc').textContent = fmtMoney(totalInc);
    $('#rep-net').textContent = fmtMoney(net);
    $('#rep-net').className = `kpi-val ${net >= 0 ? 'income-txt' : 'expense-txt'}`;

    if (prevExp > 0) {
      const diffPct = Math.round(((totalExp - prevExp) / prevExp) * 100);
      const arrow = diffPct > 0 ? '▲' : (diffPct < 0 ? '▼' : '•');
      $('#rep-exp-delta').textContent = `${arrow} ${Math.abs(diffPct)}% ${lang === 'ar' ? 'عن السابق' : 'vs prev'}`;
    } else {
      $('#rep-exp-delta').textContent = lang === 'ar' ? 'فترة جديدة' : 'New period';
    }

    const saveRate = totalInc > 0 ? Math.max(0, Math.round(((totalInc - totalExp) / totalInc) * 100)) : 0;
    $('#rep-savings-rate').textContent = `${lang === 'ar' ? 'ادخار' : 'Saved'} ${saveRate}%`;
    $('#rep-daily-avg').textContent = `${lang === 'ar' ? 'معدل يومي' : 'Avg/day'} ${fmtMoney(dailyAvg)}`;

    const buckets = [];
    if (reportPeriod === 'week') {
      for (let i = 0; i < 7; i++) {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const iso = toISO(d);
        const val = curTxs.filter(x => x.type === 'expense' && x.date === iso).reduce((s, x) => s + Number(x.amount), 0);
        buckets.push({ label: d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'narrow' }), value: val });
      }
      $('#bar-chart-sub').textContent = lang === 'ar' ? 'صرف كل يوم' : 'Daily spend';
    } else {
      for (let w = 0; w < 4; w++) {
        const bStart = w * 7 + 1;
        const bEnd = w === 3 ? 31 : (w + 1) * 7;
        const val = curTxs.filter(x => {
          if (x.type !== 'expense') return false;
          const day = Number(x.date.slice(8, 10));
          return day >= bStart && day <= bEnd;
        }).reduce((s, x) => s + Number(x.amount), 0);
        buckets.push({ label: lang === 'ar' ? `أ${w + 1}` : `W${w + 1}`, value: val });
      }
      $('#bar-chart-sub').textContent = lang === 'ar' ? 'حسب الأسابيع' : 'By week';
    }

    renderBarChart(buckets);

    const catTotals = {};
    curTxs.filter(x => x.type === 'expense').forEach(x => {
      catTotals[x.categoryId] = (catTotals[x.categoryId] || 0) + Number(x.amount);
    });
    const sortedCats = Object.entries(catTotals)
      .map(([id, value]) => ({ cat: getCat(id), value }))
      .sort((a, b) => b.value - a.value);

    $('#donut-chart-sub').textContent = `${sortedCats.length} ${lang === 'ar' ? 'فئات' : 'categories'}`;
    renderDonutChart(sortedCats, totalExp);

    const insightEl = $('#report-insight');
    if (sortedCats.length === 0) {
      insightEl.innerHTML = lang === 'ar'
        ? '📊 سجل مصاريفك خلال هذه الفترة ليقوم <strong>مدار</strong> بتحليل عادات الإنفاق وإعطائك نصائح ذكية.'
        : '📊 Log expenses during this period so <strong>Madar</strong> can analyze your spending habits.';
    } else {
      const top = sortedCats[0];
      const topPct = Math.round((top.value / totalExp) * 100);
      insightEl.innerHTML = lang === 'ar'
        ? `✨ أكبر بند صرف لديك هو <strong>${top.cat.emoji} ${escapeHtml(catName(top.cat))}</strong> بنسبة <strong>${topPct}%</strong> (${fmtMoney(top.value)})، بمعدل إنفاق يومي <strong>${fmtMoney(dailyAvg)}</strong>.`
        : `✨ Your top spending category is <strong>${top.cat.emoji} ${escapeHtml(catName(top.cat))}</strong> at <strong>${topPct}%</strong> (${fmtMoney(top.value)}), averaging <strong>${fmtMoney(dailyAvg)}/day</strong>.`;
    }
  }

  function renderBarChart(buckets) {
    const maxVal = Math.max(1, ...buckets.map(b => b.value));
    const W = 340, H = 165, padTop = 22, padBot = 28, padX = 14;
    const chartH = H - padTop - padBot;
    const step = (W - padX * 2) / buckets.length;
    const barW = Math.min(34, step * 0.56);

    const bars = buckets.map((b, i) => {
      const h = b.value > 0 ? Math.max(6, (b.value / maxVal) * chartH) : 4;
      const x = padX + i * step + (step - barW) / 2;
      const y = padTop + chartH - h;
      const fill = b.value > 0 ? 'url(#barGrad)' : 'var(--surface-alt)';
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="7" fill="${fill}" />
          ${b.value > 0 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">${b.value >= 1000 ? (b.value / 1000).toFixed(1) + 'k' : Math.round(b.value)}</text>` : ''}
          <text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">${escapeHtml(b.label)}</text>
        </g>`;
    }).join('');

    $('#bar-chart-container').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10B981"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>
        </defs>
        ${bars}
      </svg>`;
  }

  function renderDonutChart(items, total) {
    const box = $('#donut-chart-container');
    const legend = $('#category-breakdown-list');

    if (!items.length || total <= 0) {
      box.innerHTML = `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="none" stroke="var(--surface-alt)" stroke-width="14"/><text x="60" y="64" text-anchor="middle" font-size="12" fill="var(--text-muted)">0%</text></svg>`;
      legend.innerHTML = `<p class="muted-sub">${state.settings.language === 'ar' ? 'لا توجد مصاريف في هذه الفترة' : 'No expenses in this period'}</p>`;
      return;
    }

    const r = 44, C = 2 * Math.PI * r;
    let offset = 0;
    const circles = items.map(item => {
      const frac = item.value / total;
      const dash = frac * C;
      const seg = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${item.cat.color}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${(C - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 60 60)" />`;
      offset += dash;
      return seg;
    }).join('');

    box.innerHTML = `
      <svg viewBox="0 0 120 120">
        ${circles}
        <text x="60" y="57" text-anchor="middle" font-size="10" fill="var(--text-muted)">${state.settings.language === 'ar' ? 'الإجمالي' : 'Total'}</text>
        <text x="60" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">${Math.round(total)}</text>
      </svg>`;

    legend.innerHTML = items.slice(0, 6).map(item => {
      const pct = Math.round((item.value / total) * 100);
      return `
        <div class="cat-legend-row">
          <div class="cat-legend-left">
            <span class="cat-dot" style="background:${item.cat.color}"></span>
            <span>${item.cat.emoji} ${escapeHtml(catName(item.cat))} (${pct}%)</span>
          </div>
          <span class="cat-legend-val">${fmtMoney(item.value)}</span>
        </div>`;
    }).join('');
  }

  /* -------------------- Luxury Colorful PDF Report Generator -------------------- */
  function buildLuxuryPdfHtml(fromDate, toDate, typeFilter) {
    const ar = state.settings.language === 'ar';
    const dir = ar ? 'rtl' : 'ltr';
    const filtered = state.transactions
      .filter(tx => tx.date >= fromDate && tx.date <= toDate && (typeFilter === 'all' || tx.type === typeFilter))
      .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

    const totalExp = filtered.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
    const totalInc = filtered.filter(x => x.type === 'income').reduce((s, x) => s + Number(x.amount), 0);
    const net = totalInc - totalExp;

    // Category summary for colored badges
    const catMap = {};
    filtered.filter(x => x.type === 'expense').forEach(x => {
      catMap[x.categoryId] = (catMap[x.categoryId] || 0) + Number(x.amount);
    });
    const topCats = Object.entries(catMap)
      .map(([id, val]) => ({ cat: getCat(id), val }))
      .sort((a, b) => b.val - a.val);

    const catBarsHtml = topCats.length ? `
      <div class="section-box">
        <div class="sec-title">${ar ? 'توزيع المصاريف حسب الفئة' : 'Expenses by Category'}</div>
        <div class="cat-bars">
          ${topCats.map(item => {
            const pct = totalExp > 0 ? Math.round((item.val / totalExp) * 100) : 0;
            return `
              <div class="cb-row">
                <div class="cb-label"><span>${item.cat.emoji} ${escapeHtml(catName(item.cat))}</span><strong>${fmtMoney(item.val)} (${pct}%)</strong></div>
                <div class="cb-track"><div class="cb-fill" style="width:${pct}%;background:${item.cat.color}"></div></div>
              </div>`;
          }).join('')}
        </div>
      </div>` : '';

    const rowsHtml = filtered.length ? filtered.map((tx, idx) => {
      const cat = getCat(tx.categoryId);
      const isExp = tx.type === 'expense';
      const title = txDisplayTitle(tx);
      const note = (tx.note && tx.note.trim() && tx.note.trim() !== title) ? tx.note.trim() : '—';
      return `
        <tr>
          <td class="num-col">${idx + 1}</td>
          <td class="date-col">${escapeHtml(tx.date)}</td>
          <td class="title-col"><strong>${escapeHtml(title)}</strong></td>
          <td><span class="cat-pill" style="background:${cat.color}20;color:${cat.color};border:1px solid ${cat.color}40">${cat.emoji} ${escapeHtml(catName(cat))}</span></td>
          <td class="note-col">${escapeHtml(note)}</td>
          <td class="amt-col ${isExp ? 'exp' : 'inc'}">${isExp ? '-' : '+'}${fmtMoney(tx.amount)}</td>
        </tr>`;
    }).join('') : `
        <tr><td colspan="6" style="text-align:center;padding:24px;color:#64748B">${ar ? 'لا توجد عمليات مسجلة خلال هذه الفترة.' : 'No transactions recorded in this period.'}</td></tr>`;

    return `<!DOCTYPE html>
<html lang="${ar ? 'ar' : 'en'}" dir="${dir}">
<head>
<meta charset="UTF-8"/>
<title>${ar ? 'تقرير مدار المالي' : 'Madar Financial Report'}</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { font-family: 'IBM Plex Sans Arabic', 'Cairo', 'Segoe UI', Tahoma, sans-serif; margin: 0; color: #0F172A; background: #FFFFFF; font-size: 12.5px; line-height: 1.5; }
  .banner { background: linear-gradient(135deg, #064E3B 0%, #059669 55%, #10B981 100%); color: #FFFFFF; padding: 22px 24px; border-radius: 16px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
  .brand-h { font-size: 24px; font-weight: 800; margin: 0; letter-spacing: -0.01em; }
  .brand-sub { font-size: 12px; opacity: 0.9; margin: 4px 0 0; }
  .range-box { background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.28); padding: 10px 14px; border-radius: 12px; text-align: end; font-size: 12px; }
  .range-box strong { display: block; font-size: 13.5px; margin-top: 2px; }
  .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 18px; }
  .kpi { border-radius: 12px; padding: 12px 14px; border: 1px solid #E2E8F0; background: #F8FAFC; }
  .kpi.exp-card { background: #FEF2F2; border-color: #FECACA; }
  .kpi.inc-card { background: #ECFDF5; border-color: #A7F3D0; }
  .kpi.net-card { background: #EFF6FF; border-color: #BFDBFE; }
  .kpi span { display: block; font-size: 11px; color: #475569; font-weight: 700; }
  .kpi strong { display: block; font-size: 16px; font-weight: 800; margin-top: 4px; }
  .exp { color: #DC2626; }
  .inc { color: #059669; }
  .section-box { border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px 16px; margin-bottom: 18px; background: #FAFCFF; }
  .sec-title { font-size: 14px; font-weight: 800; color: #064E3B; margin-bottom: 10px; }
  .cat-bars { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; }
  .cb-label { display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 4px; }
  .cb-track { height: 7px; background: #E2E8F0; border-radius: 99px; overflow: hidden; }
  .cb-fill { height: 100%; border-radius: 99px; }
  table { width: 100%; border-collapse: separate; border-spacing: 0; border-radius: 12px; overflow: hidden; border: 1px solid #CBD5E1; }
  thead th { background: #064E3B; color: #FFFFFF; padding: 10px 9px; font-size: 12px; font-weight: 700; text-align: start; }
  tbody td { padding: 9px; border-bottom: 1px solid #E2E8F0; vertical-align: middle; }
  tbody tr:nth-child(even) { background: #F8FAFC; }
  tbody tr:last-child td { border-bottom: none; }
  .num-col { width: 34px; text-align: center; color: #64748B; font-weight: 700; }
  .date-col { white-space: nowrap; color: #334155; font-size: 11.5px; }
  .note-col { color: #475569; font-size: 11.5px; max-width: 170px; }
  .amt-col { white-space: nowrap; font-weight: 800; text-align: end; }
  .cat-pill { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; white-space: nowrap; }
  tfoot td { background: #ECFDF5; font-weight: 800; padding: 11px 9px; border-top: 2px solid #059669; color: #064E3B; }
  .footer { margin-top: 18px; display: flex; justify-content: space-between; font-size: 11px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 10px; }
</style>
</head>
<body>
  <div class="banner">
    <div>
      <h1 class="brand-h">${ar ? 'مدار — كشف المصاريف المالي' : 'Madar — Financial Statement'}</h1>
      <p class="brand-sub">${ar ? 'تقرير مفصّل ومنظّم لحركة المصاريف والدخل' : 'Detailed Statement of Expenses & Income'}</p>
    </div>
    <div class="range-box">
      <span>${ar ? 'الفترة المحددة' : 'Selected Period'}</span>
      <strong>${escapeHtml(fromDate)} ⟵ ${escapeHtml(toDate)}</strong>
    </div>
  </div>

  <div class="kpi-row">
    <div class="kpi exp-card"><span>${ar ? 'إجمالي المصاريف' : 'Total Expenses'}</span><strong class="exp">${fmtMoney(totalExp)}</strong></div>
    <div class="kpi inc-card"><span>${ar ? 'إجمالي الدخل' : 'Total Income'}</span><strong class="inc">${fmtMoney(totalInc)}</strong></div>
    <div class="kpi net-card"><span>${ar ? 'الصافي' : 'Net Balance'}</span><strong class="${net >= 0 ? 'inc' : 'exp'}">${fmtMoney(net)}</strong></div>
    <div class="kpi"><span>${ar ? 'عدد العمليات' : 'Transactions'}</span><strong>${filtered.length}</strong></div>
  </div>

  ${catBarsHtml}

  <table>
    <thead>
      <tr>
        <th style="text-align:center">#</th>
        <th>${ar ? 'التاريخ' : 'Date'}</th>
        <th>${ar ? 'الشيء / البند' : 'Item'}</th>
        <th>${ar ? 'التصنيف' : 'Category'}</th>
        <th>${ar ? 'الملاحظة' : 'Note'}</th>
        <th style="text-align:end">${ar ? 'المبلغ' : 'Amount'}</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
    <tfoot>
      <tr>
        <td colspan="5">${ar ? 'ملخص الفترة (المصاريف / الدخل / الصافي)' : 'Period Totals'}</td>
        <td style="text-align:end">${fmtMoney(totalExp)}</td>
      </tr>
    </tfoot>
  </table>

  <div class="footer">
    <span>${ar ? 'تم التوليد بواسطة تطبيق مدار للإدارة المالية' : 'Generated by Madar Finance App'}</span>
    <span>${ar ? 'تاريخ الطباعة:' : 'Printed:'} ${todayISO()}</span>
  </div>
</body>
</html>`;
  }

  function openPdfPrintModal() {
    const ar = state.settings.language === 'ar';
    const now = new Date();
    const firstOfMonth = toISO(new Date(now.getFullYear(), now.getMonth(), 1));
    const today = todayISO();

    openModal(ar ? 'طباعة تقرير PDF ملوّن' : 'Print Styled PDF Report', `
      <div class="quick-amt-row" style="margin-top:0;margin-bottom:13px">
        <button type="button" class="quick-amt-pill" data-pdf-preset="month">${ar ? 'هذا الشهر' : 'This Month'}</button>
        <button type="button" class="quick-amt-pill" data-pdf-preset="prevMonth">${ar ? 'الشهر الماضي' : 'Last Month'}</button>
        <button type="button" class="quick-amt-pill" data-pdf-preset="week">${ar ? 'آخر 7 أيام' : 'Last 7 Days'}</button>
        <button type="button" class="quick-amt-pill" data-pdf-preset="all">${ar ? 'كل السجلات' : 'All Time'}</button>
      </div>

      <div class="form-row-2">
        <div class="form-group">
          <label class="form-label">${ar ? 'من تاريخ' : 'From Date'}</label>
          <input type="date" id="f-pdf-from" class="form-input" value="${firstOfMonth}" />
        </div>
        <div class="form-group">
          <label class="form-label">${ar ? 'إلى تاريخ' : 'To Date'}</label>
          <input type="date" id="f-pdf-to" class="form-input" value="${today}" />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">${ar ? 'نوع العمليات' : 'Include'}</label>
        <select id="f-pdf-type" class="form-select">
          <option value="all">${ar ? 'الكل (مصاريف ودخل)' : 'All (Expenses & Income)'}</option>
          <option value="expense">${ar ? 'المصاريف فقط' : 'Expenses Only'}</option>
          <option value="income">${ar ? 'الدخل فقط' : 'Income Only'}</option>
        </select>
      </div>

      <div class="pdf-preview-summary" id="pdf-range-count"></div>

      <button type="button" class="btn-primary btn-block" id="btn-run-pdf">
        🖨️ ${ar ? 'توليد وحفظ كملف PDF فخم' : 'Generate & Save PDF'}
      </button>
    `);

    function updatePreviewCount() {
      const from = $('#f-pdf-from').value || '1970-01-01';
      const to = $('#f-pdf-to').value || '2999-12-31';
      const type = $('#f-pdf-type').value;
      const matched = state.transactions.filter(tx => tx.date >= from && tx.date <= to && (type === 'all' || tx.type === type));
      const sumExp = matched.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
      $('#pdf-range-count').textContent = ar
        ? `📄 عدد العمليات في الفترة: ${matched.length} • إجمالي المصاريف: ${fmtMoney(sumExp)}`
        : `📄 Matching records: ${matched.length} • Total expenses: ${fmtMoney(sumExp)}`;
    }

    updatePreviewCount();
    $('#f-pdf-from').onchange = updatePreviewCount;
    $('#f-pdf-to').onchange = updatePreviewCount;
    $('#f-pdf-type').onchange = updatePreviewCount;

    $$('[data-pdf-preset]').forEach(btn => {
      btn.onclick = () => {
        const p = btn.dataset.pdfPreset;
        const n = new Date();
        if (p === 'month') {
          $('#f-pdf-from').value = toISO(new Date(n.getFullYear(), n.getMonth(), 1));
          $('#f-pdf-to').value = todayISO();
        } else if (p === 'prevMonth') {
          $('#f-pdf-from').value = toISO(new Date(n.getFullYear(), n.getMonth() - 1, 1));
          $('#f-pdf-to').value = toISO(new Date(n.getFullYear(), n.getMonth(), 0));
        } else if (p === 'week') {
          const w = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 6);
          $('#f-pdf-from').value = toISO(w);
          $('#f-pdf-to').value = todayISO();
        } else if (p === 'all') {
          const dates = state.transactions.map(x => x.date).sort();
          $('#f-pdf-from').value = dates[0] || firstOfMonth;
          $('#f-pdf-to').value = dates[dates.length - 1] || todayISO();
        }
        updatePreviewCount();
      };
    });

    $('#btn-run-pdf').onclick = () => {
      const from = $('#f-pdf-from').value;
      const to = $('#f-pdf-to').value;
      const type = $('#f-pdf-type').value;
      if (!from || !to || from > to) {
        showToast(ar ? 'تأكد أن تاريخ البداية قبل تاريخ النهاية' : 'Start date must be before end date');
        return;
      }
      const html = buildLuxuryPdfHtml(from, to, type);
      const jobName = `Madar_Report_${from}_to_${to}`;
      closeModal();
      if (window.AndroidBridge && typeof window.AndroidBridge.printHtmlToPdf === 'function') {
        window.AndroidBridge.printHtmlToPdf(html, jobName);
      } else {
        const w = window.open('', '_blank');
        if (w) {
          w.document.open();
          w.document.write(html);
          w.document.close();
          setTimeout(() => w.print(), 350);
        } else {
          showToast(ar ? 'اسمح بالنوافذ المنبثقة للطباعة' : 'Allow popups to print PDF');
        }
      }
    };
  }

  /* -------------------- AI Financial Assistant (Gemini / OpenAI + Local Fallback) -------------------- */
  function buildFinancialContextPrompt() {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthTxs = state.transactions.filter(x => x.date.startsWith(ym));
    const mExp = monthTxs.filter(x => x.type === 'expense').reduce((s, x) => s + Number(x.amount), 0);
    const mInc = monthTxs.filter(x => x.type === 'income').reduce((s, x) => s + Number(x.amount), 0);
    const catTotals = {};
    monthTxs.filter(x => x.type === 'expense').forEach(x => {
      const n = catName(getCat(x.categoryId));
      catTotals[n] = (catTotals[n] || 0) + Number(x.amount);
    });
    const recent = state.transactions.slice(0, 12).map(x => `${x.date} | ${x.type} | ${txDisplayTitle(x)} | ${x.amount} ${state.settings.currency}`).join('\n');
    const goalsTxt = state.goals.map(g => `${g.title}: ${g.saved}/${g.target}`).join(', ') || 'None';
    const activeDebts = state.debts.filter(d => !d.settled).map(d => `${d.person} (${d.direction === 'in' ? 'owes user' : 'user owes'} ${d.amount})`).join(', ') || 'None';

    return `You are Madar AI (مساعد مدار الذكي), a concise, warm, practical personal finance coach. Reply in the user's language (Arabic if they write Arabic).
User Financial Snapshot (${todayISO()}):
- Currency: ${state.settings.currency}
- Monthly Budget: ${state.settings.monthlyBudget}
- This Month Spent: ${mExp.toFixed(2)} | Income: ${mInc.toFixed(2)}
- Category Breakdown This Month: ${JSON.stringify(catTotals)}
- Savings Goals: ${goalsTxt}
- Active Debts: ${activeDebts}
- Recent Transactions:\n${recent || 'No transactions yet.'}
Give concrete, actionable, structured advice based directly on these numbers.`;
  }

  function runOfflineSmartReply(question) {
    const ar = state.settings.language === 'ar';
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthExp = state.transactions.filter(x => x.type === 'expense' && x.date.startsWith(ym));
    const totalExp = monthExp.reduce((s, x) => s + Number(x.amount), 0);
    const budget = Number(state.settings.monthlyBudget) || 0;
    const daysLeft = Math.max(1, new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1);
    const safeDaily = Math.max(0, (budget - totalExp) / daysLeft);

    const catMap = {};
    monthExp.forEach(x => { catMap[x.categoryId] = (catMap[x.categoryId] || 0) + Number(x.amount); });
    const topEntry = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];
    const topText = topEntry ? `${catName(getCat(topEntry[0]))} (${fmtMoney(topEntry[1])})` : (ar ? 'لا يوجد بعد' : 'None yet');

    if (ar) {
      return `📊 تحليل سريع لوضعك المالي (الوضع المحلي):\n• مصاريف هذا الشهر: ${fmtMoney(totalExp)} من ميزانية ${fmtMoney(budget)}.\n• المصروف اليومي الآمن المتبقي: ${fmtMoney(safeDaily)} لباقي ${daysLeft} يوم.\n• أعلى فئة صرف: ${topText}.\n• أهدافك الحالية: ${state.goals.length} | ديون قيد السداد: ${state.debts.filter(d => !d.settled).length}.\n\n💡 لتفعيل المحادثة الكاملة بالذكاء الاصطناعي (Gemini أو OpenAI)، اضغط على "⚙️ مفتاح API" بالأعلى وأدخل مفتاحك.`;
    }
    return `📊 Quick Local Financial Analysis:\n• Spent this month: ${fmtMoney(totalExp)} of ${fmtMoney(budget)} budget.\n• Safe daily spend: ${fmtMoney(safeDaily)} for ${daysLeft} days left.\n• Top category: ${topText}.\n\n💡 Tap "⚙️ API Key" above to connect Gemini or OpenAI for full AI coaching.`;
  }

  async function sendAiMessage(text) {
    const clean = (text || '').trim();
    if (!clean || aiBusy) return;
    const ar = state.settings.language === 'ar';

    state.aiChat.push({ role: 'user', text: clean });
    saveState();
    renderAiTab();

    const apiKey = (state.settings.aiApiKey || '').trim();
    if (!apiKey) {
      state.aiChat.push({ role: 'bot', text: runOfflineSmartReply(clean) });
      saveState();
      renderAiTab();
      return;
    }

    aiBusy = true;
    state.aiChat.push({ role: 'bot', text: ar ? 'جاري التحليل...' : 'Thinking...', pending: true });
    renderAiTab();

    try {
      const systemPrompt = buildFinancialContextPrompt();
      let reply = '';

      if (state.settings.aiProvider === 'gemini') {
        const model = state.settings.aiModel || 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: clean }] }]
          })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data?.error?.message || `HTTP ${resp.status}`);
        reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } else {
        const url = (state.settings.aiBaseUrl || 'https://api.openai.com/v1/chat/completions').trim();
        const model = state.settings.aiModel || 'gpt-4o-mini';
        const resp = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: clean }
            ]
          })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data?.error?.message || `HTTP ${resp.status}`);
        reply = data?.choices?.[0]?.message?.content || '';
      }

      state.aiChat = state.aiChat.filter(m => !m.pending);
      state.aiChat.push({ role: 'bot', text: reply || (ar ? 'لم يتم استلام رد من النموذج.' : 'Empty response received.') });
    } catch (err) {
      state.aiChat = state.aiChat.filter(m => !m.pending);
      state.aiChat.push({
        role: 'bot',
        text: ar
          ? `⚠️ تعذّر الاتصال بـ API (${err.message}). تأكد من الاتصال بالإنترنت وصحة مفتاح API.`
          : `⚠️ API Error (${err.message}). Check internet connection and your API key.`
      });
    } finally {
      aiBusy = false;
      if (state.aiChat.length > 40) state.aiChat = state.aiChat.slice(-40);
      saveState();
      renderAiTab();
    }
  }

  function renderAiTab() {
    const ar = state.settings.language === 'ar';
    const hasKey = !!(state.settings.aiApiKey && state.settings.aiApiKey.trim());
    $('#ai-status-sub').textContent = hasKey
      ? (ar ? `متصل عبر ${state.settings.aiProvider === 'gemini' ? 'Google Gemini' : 'OpenAI API'} (${state.settings.aiModel})` : `Connected via ${state.settings.aiProvider} (${state.settings.aiModel})`)
      : (ar ? 'وضع التحليل المحلي — أضف مفتاح API لتفعيل الذكاء الاصطناعي الكامل' : 'Local mode — add an API key for full AI chat');

    const prompts = ar
      ? ['حلل مصاريفي هذا الشهر', 'كيف أوفر أكثر هذا الأسبوع؟', 'قيّم تقدم أهدافي', 'ملخص ديوني']
      : ['Analyze my monthly spending', 'How can I save more?', 'Review my goals', 'Summarize my debts'];

    $('#ai-quick-prompts').innerHTML = prompts.map(p => `<button class="ai-prompt-chip" data-qp="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('');
    $$('.ai-prompt-chip').forEach(b => { b.onclick = () => sendAiMessage(b.dataset.qp); });

    const box = $('#ai-chat-box');
    if (!state.aiChat.length) {
      box.innerHTML = `<div class="chat-msg bot">${ar ? 'أهلاً بك في مساعد مدار الذكي ✨\nاسألني أي سؤال عن مصاريفك أو ميزانيتك، أو اضغط "⚙️ مفتاح API" لربط Gemini أو OpenAI.' : 'Welcome to Madar AI ✨\nAsk anything about your budget or expenses, or tap "⚙️ API Key" to connect Gemini or OpenAI.'}</div>`;
    } else {
      box.innerHTML = state.aiChat.map(m => `<div class="chat-msg ${m.role}">${escapeHtml(m.text)}</div>`).join('');
    }
    box.scrollTop = box.scrollHeight;
  }

  function openAiSettingsModal() {
    const ar = state.settings.language === 'ar';
    openModal(ar ? 'إعدادات الذكاء الاصطناعي (API)' : 'AI API Configuration', `
      <div class="form-group">
        <label class="form-label">${ar ? 'مزوّد الذكاء الاصطناعي' : 'AI Provider'}</label>
        <select id="f-ai-provider" class="form-select">
          <option value="gemini" ${state.settings.aiProvider === 'gemini' ? 'selected' : ''}>Google Gemini API (موصى به)</option>
          <option value="openai" ${state.settings.aiProvider === 'openai' ? 'selected' : ''}>OpenAI / Groq / OpenRouter Compatible</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">${ar ? 'مفتاح API (يُحفظ على جهازك فقط)' : 'API Key (stored locally only)'}</label>
        <input type="password" id="f-ai-key" class="form-input" placeholder="AIza... / sk-..." value="${escapeHtml(state.settings.aiApiKey || '')}" />
      </div>
      <div class="form-group">
        <label class="form-label">${ar ? 'اسم النموذج (Model)' : 'Model Name'}</label>
        <input type="text" id="f-ai-model" class="form-input" value="${escapeHtml(state.settings.aiModel || 'gemini-2.5-flash')}" />
      </div>
      <div class="form-group ${state.settings.aiProvider === 'gemini' ? 'hidden' : ''}" id="ai-baseurl-wrap">
        <label class="form-label">Base Endpoint URL</label>
        <input type="url" id="f-ai-url" class="form-input" value="${escapeHtml(state.settings.aiBaseUrl || 'https://api.openai.com/v1/chat/completions')}" />
      </div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <button type="button" class="btn-primary" style="flex:1" id="btn-save-ai-cfg">${ar ? 'حفظ الإعدادات' : 'Save'}</button>
        <button type="button" class="btn-outline" id="btn-clear-ai-chat">${ar ? 'مسح المحادثة' : 'Clear Chat'}</button>
      </div>
    `);

    $('#f-ai-provider').onchange = (e) => {
      const isGemini = e.target.value === 'gemini';
      $('#ai-baseurl-wrap').classList.toggle('hidden', isGemini);
      $('#f-ai-model').value = isGemini ? 'gemini-2.5-flash' : 'gpt-4o-mini';
    };

    $('#btn-save-ai-cfg').onclick = () => {
      state.settings.aiProvider = $('#f-ai-provider').value;
      state.settings.aiApiKey = $('#f-ai-key').value.trim();
      state.settings.aiModel = $('#f-ai-model').value.trim() || (state.settings.aiProvider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
      state.settings.aiBaseUrl = $('#f-ai-url').value.trim() || 'https://api.openai.com/v1/chat/completions';
      saveState();
      closeModal();
      showToast(t('savedMsg'));
      renderAiTab();
    };

    $('#btn-clear-ai-chat').onclick = () => {
      state.aiChat = [];
      saveState();
      closeModal();
      renderAiTab();
      showToast(t('deletedMsg'));
    };
  }

  /* -------------------- Render: Goals & Debts & More -------------------- */
  function renderGoals() {
    const totalSaved = state.goals.reduce((s, g) => s + Number(g.saved || 0), 0);
    const totalTarget = state.goals.reduce((s, g) => s + Number(g.target || 0), 0);
    $('#goals-total-saved').textContent = fmtMoney(totalSaved);
    $('#goals-total-target').textContent = fmtMoney(totalTarget);

    const list = $('#goals-list');
    if (!state.goals.length) {
      list.innerHTML = `<div class="empty-state"><div class="es-emoji">🎯</div><p>${t('noGoals')}</p></div>`;
      return;
    }

    const ar = state.settings.language === 'ar';
    list.innerHTML = state.goals.map(g => {
      const pct = g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
      return `
        <div class="goal-card">
          <div class="goal-head">
            <div class="goal-title-wrap">
              <div class="goal-emoji">${escapeHtml(g.emoji || '🎯')}</div>
              <div>
                <div class="goal-name">${escapeHtml(g.title)}</div>
                <div class="goal-meta">${pct}% ${ar ? 'مكتمل' : 'complete'}</div>
              </div>
            </div>
            <button class="icon-btn sm" data-del-goal="${g.id}" aria-label="Delete">🗑️</button>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="goal-nums">
            <span>${fmtMoney(g.saved)}</span>
            <span class="muted-sub">${ar ? 'من' : 'of'} ${fmtMoney(g.target)}</span>
          </div>
          <div class="card-actions">
            <button class="btn-ghost sm" style="flex:1" data-dep-goal="${g.id}">${ar ? '+ إضافة مبلغ' : '+ Deposit'}</button>
            <button class="btn-outline sm" data-wd-goal="${g.id}">${ar ? '- سحب' : '- Withdraw'}</button>
          </div>
        </div>`;
    }).join('');

    $$('[data-dep-goal]').forEach(b => b.onclick = () => openGoalAdjustModal(b.dataset.depGoal, 1));
    $$('[data-wd-goal]').forEach(b => b.onclick = () => openGoalAdjustModal(b.dataset.wdGoal, -1));
    $$('[data-del-goal]').forEach(b => b.onclick = () => {
      state.goals = state.goals.filter(x => x.id !== b.dataset.delGoal);
      saveState(); showToast(t('deletedMsg')); renderAll();
    });
  }

  function renderDebts() {
    const active = state.debts.filter(d => !d.settled);
    const totalIn = active.filter(d => d.direction === 'in').reduce((s, d) => s + Number(d.amount), 0);
    const totalOut = active.filter(d => d.direction === 'out').reduce((s, d) => s + Number(d.amount), 0);
    $('#debt-total-in').textContent = fmtMoney(totalIn);
    $('#debt-total-out').textContent = fmtMoney(totalOut);

    const list = state.debts.filter(d => debtFilter === 'active' ? !d.settled : d.settled);
    const container = $('#debts-list');
    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><div class="es-emoji">🤝</div><p>${t('noDebts')}</p></div>`;
      return;
    }

    const ar = state.settings.language === 'ar';
    container.innerHTML = list.map(d => {
      const badgeCls = d.settled ? 'done' : (d.direction === 'in' ? 'in' : 'out');
      const badgeTxt = d.settled ? (ar ? 'مسدد' : 'Settled') : (d.direction === 'in' ? (ar ? 'لي عنده' : 'Owes me') : (ar ? 'عليّ له' : 'I owe'));
      return `
        <div class="debt-card">
          <div class="debt-head">
            <div>
              <div class="debt-person">${escapeHtml(d.person)}</div>
              <div class="debt-note">${escapeHtml(d.note || formatDisplayDate(d.date))}</div>
            </div>
            <div style="text-align:end">
              <div class="tx-amount ${d.direction === 'in' ? 'income-txt' : 'expense-txt'}">${fmtMoney(d.amount)}</div>
              <span class="badge ${badgeCls}">${badgeTxt}</span>
            </div>
          </div>
          <div class="card-actions">
            ${!d.settled
              ? `<button class="btn-ghost sm" style="flex:1" data-settle-debt="${d.id}">${ar ? '✓ تم السداد' : '✓ Mark Settled'}</button>`
              : `<button class="btn-outline sm" style="flex:1" data-reopen-debt="${d.id}">${ar ? 'إعادة فتح' : 'Reopen'}</button>`}
            <button class="btn-danger sm" data-del-debt="${d.id}">${ar ? 'حذف' : 'Delete'}</button>
          </div>
        </div>`;
    }).join('');

    $$('[data-settle-debt]').forEach(b => b.onclick = () => {
      const d = state.debts.find(x => x.id === b.dataset.settleDebt);
      if (d) { d.settled = true; saveState(); haptic(18); showToast(t('savedMsg')); renderAll(); }
    });
    $$('[data-reopen-debt]').forEach(b => b.onclick = () => {
      const d = state.debts.find(x => x.id === b.dataset.reopenDebt);
      if (d) { d.settled = false; saveState(); renderAll(); }
    });
    $$('[data-del-debt]').forEach(b => b.onclick = () => {
      state.debts = state.debts.filter(x => x.id !== b.dataset.delDebt);
      saveState(); showToast(t('deletedMsg')); renderAll();
    });
  }

  function renderMore() {
    const ar = state.settings.language === 'ar';
    const recEl = $('#recurring-list');
    if (!state.recurring.length) {
      recEl.innerHTML = `<p class="muted-sub" style="margin:4px 0">${t('noRecurring')}</p>`;
    } else {
      recEl.innerHTML = state.recurring.map(r => {
        const cat = getCat(r.categoryId);
        return `
          <div class="rec-row">
            <div>
              <div style="font-weight:700;font-size:13.5px">${cat.emoji} ${escapeHtml(r.title)}</div>
              <div class="muted-sub">${fmtMoney(r.amount)} • ${ar ? `يوم ${r.dayOfMonth} شهرياً` : `Day ${r.dayOfMonth} monthly`}</div>
            </div>
            <div style="display:flex;gap:6px">
              <button class="btn-ghost sm" data-apply-rec="${r.id}">${ar ? 'تسجيل' : 'Log'}</button>
              <button class="btn-danger sm" data-del-rec="${r.id}">✕</button>
            </div>
          </div>`;
      }).join('');
      $$('[data-apply-rec]').forEach(b => b.onclick = () => applyRecurring(b.dataset.applyRec));
      $$('[data-del-rec]').forEach(b => b.onclick = () => {
        state.recurring = state.recurring.filter(x => x.id !== b.dataset.delRec);
        saveState(); showToast(t('deletedMsg')); renderAll();
      });
    }
  }

  function applyRecurring(id) {
    const r = state.recurring.find(x => x.id === id);
    if (!r) return;
    const now = new Date();
    r.lastAppliedMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    state.transactions.unshift({
      id: uid(),
      type: 'expense',
      title: r.title,
      amount: Number(r.amount),
      categoryId: r.categoryId,
      note: state.settings.language === 'ar' ? 'مصروف متكرر' : 'Recurring bill',
      date: todayISO()
    });
    saveState(); haptic(18); showToast(t('savedMsg')); renderAll();
  }

  /* -------------------- Modals: Add / Edit Transaction -------------------- */
  function openTransactionModal(editId = null) {
    const ar = state.settings.language === 'ar';
    const existing = editId ? state.transactions.find(x => x.id === editId) : null;
    let type = existing ? existing.type : 'expense';
    let selectedCat = existing ? existing.categoryId : state.categories.find(c => c.type === type)?.id;
    const cur = getCurrency();

    function drawForm() {
      const cats = state.categories.filter(c => c.type === type);
      if (!cats.some(c => c.id === selectedCat)) selectedCat = cats[0]?.id;

      openModal(
        existing ? (ar ? 'تعديل العملية' : 'Edit Transaction') : (ar ? 'تسجيل عملية جديدة' : 'New Transaction'),
        `
        <div class="segmented-control" id="tx-type-seg">
          <button type="button" class="seg-btn ${type === 'expense' ? 'active' : ''}" data-t="expense">${ar ? 'مصروف' : 'Expense'}</button>
          <button type="button" class="seg-btn ${type === 'income' ? 'active' : ''}" data-t="income">${ar ? 'دخل' : 'Income'}</button>
        </div>

        <div class="form-group">
          <label class="form-label">${ar ? (type === 'expense' ? 'اسم الشيء الذي اشتريته' : 'مصدر الدخل') : (type === 'expense' ? 'Item Purchased' : 'Income Source')}</label>
          <input type="text" id="f-tx-title" class="form-input" placeholder="${ar ? (type === 'expense' ? 'مثال: قهوة، كتاب، غداء، مواصلات...' : 'مثال: مصروف شهري، عمل حر...') : 'e.g. Coffee, Book, Bus...'}" value="${escapeHtml(existing ? (existing.title || '') : '')}" />
        </div>

        <div class="form-group">
          <label class="form-label">${ar ? 'المبلغ' : 'Amount'} (${cur.code})</label>
          <input type="number" step="any" inputmode="decimal" id="f-tx-amount" class="form-input amount-input" placeholder="0.00" value="${existing ? existing.amount : ''}" />
          <div class="quick-amt-row">
            ${cur.quick.map(v => `<button type="button" class="quick-amt-pill" data-qa="${v}">+${v}</button>`).join('')}
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">${ar ? 'التصنيف' : 'Category'}</label>
          <div class="cat-grid">
            ${cats.map(c => `
              <button type="button" class="cat-option ${c.id === selectedCat ? 'selected' : ''}" data-cid="${c.id}">
                <span class="ce">${c.emoji}</span>
                <span>${escapeHtml(catName(c))}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">${ar ? 'التاريخ' : 'Date'} <span class="auto-badge">${ar ? 'تلقائي — قابل للتعديل' : 'Auto — Editable'}</span></label>
          <input type="date" id="f-tx-date" class="form-input" value="${existing ? existing.date : todayISO()}" />
        </div>

        <div class="form-group">
          <label class="form-label">${ar ? 'ملاحظة (اختياري)' : 'Note (optional)'}</label>
          <textarea id="f-tx-note" class="form-textarea" placeholder="${ar ? 'أضف أي تفاصيل أو ملاحظات إضافية هنا...' : 'Add any extra notes here...'}">${escapeHtml(existing ? (existing.note || '') : '')}</textarea>
        </div>

        <div style="display:flex;gap:8px;margin-top:14px">
          <button type="button" class="btn-primary btn-block" id="btn-save-tx">${ar ? 'حفظ العملية' : 'Save'}</button>
          ${existing ? `<button type="button" class="btn-danger" id="btn-del-tx">${ar ? 'حذف' : 'Delete'}</button>` : ''}
        </div>
        `
      );

      $$('#tx-type-seg .seg-btn').forEach(b => {
        b.onclick = () => { type = b.dataset.t; drawForm(); };
      });

      $$('.quick-amt-pill').forEach(b => {
        b.onclick = () => {
          const inp = $('#f-tx-amount');
          inp.value = ((Number(inp.value) || 0) + Number(b.dataset.qa)).toString();
          haptic(8);
        };
      });

      $$('.cat-option').forEach(b => {
        b.onclick = () => {
          selectedCat = b.dataset.cid;
          $$('.cat-option').forEach(x => x.classList.toggle('selected', x.dataset.cid === selectedCat));
          haptic(6);
        };
      });

      $('#btn-save-tx').onclick = () => {
        const amount = parseFloat($('#f-tx-amount').value);
        if (!amount || amount <= 0) {
          showToast(ar ? 'الرجاء إدخال مبلغ صحيح' : 'Please enter a valid amount');
          return;
        }
        const title = $('#f-tx-title').value.trim() || catName(getCat(selectedCat));
        const note = $('#f-tx-note').value.trim();
        const date = $('#f-tx-date').value || todayISO();

        if (existing) {
          existing.type = type;
          existing.title = title;
          existing.amount = amount;
          existing.categoryId = selectedCat;
          existing.note = note;
          existing.date = date;
        } else {
          state.transactions.unshift({ id: uid(), type, title, amount, categoryId: selectedCat, note, date });
        }
        saveState(); closeModal(); haptic(16); showToast(t('savedMsg')); renderAll();
      };

      if (existing) {
        $('#btn-del-tx').onclick = () => {
          state.transactions = state.transactions.filter(x => x.id !== existing.id);
          saveState(); closeModal(); showToast(t('deletedMsg')); renderAll();
        };
      }
    }

    drawForm();
  }

  /* -------------------- Other Modals -------------------- */
  function openNewGoalModal() {
    const ar = state.settings.language === 'ar';
    openModal(ar ? 'هدف ادخار جديد' : 'New Savings Goal', `
      <div class="form-group"><label class="form-label">${ar ? 'اسم الهدف' : 'Goal Name'}</label><input type="text" id="f-g-title" class="form-input" placeholder="${ar ? 'مثال: لابتوب، طوارئ، سفر...' : 'e.g. Laptop, Emergency fund...'}" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'المبلغ المستهدف' : 'Target Amount'}</label><input type="number" step="any" inputmode="decimal" id="f-g-target" class="form-input" placeholder="500" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'المبلغ المدخر حالياً (اختياري)' : 'Initial Saved'}</label><input type="number" step="any" inputmode="decimal" id="f-g-saved" class="form-input" placeholder="0" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'أيقونة' : 'Icon'}</label><div class="quick-amt-row" id="g-emoji-row">${['🎯', '💻', '📱', '✈️', '🚗', '🎓', '🛡️', '🏠'].map(e => `<button type="button" class="quick-amt-pill" data-ge="${e}" style="font-size:18px">${e}</button>`).join('')}</div></div>
      <button type="button" class="btn-primary btn-block" id="btn-save-goal">${ar ? 'حفظ الهدف' : 'Save Goal'}</button>
    `);
    let emoji = '🎯';
    $$('#g-emoji-row button').forEach(b => {
      b.onclick = () => {
        emoji = b.dataset.ge;
        $$('#g-emoji-row button').forEach(x => x.style.borderColor = x === b ? 'var(--primary)' : 'var(--border)');
      };
    });
    $('#btn-save-goal').onclick = () => {
      const title = $('#f-g-title').value.trim();
      const target = parseFloat($('#f-g-target').value);
      const saved = parseFloat($('#f-g-saved').value) || 0;
      if (!title || !target || target <= 0) { showToast(ar ? 'أدخل اسم الهدف والمبلغ المستهدف' : 'Enter goal name & target'); return; }
      state.goals.unshift({ id: uid(), title, target, saved, emoji });
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  function openGoalAdjustModal(goalId, dir) {
    const ar = state.settings.language === 'ar';
    const g = state.goals.find(x => x.id === goalId);
    if (!g) return;
    openModal(dir > 0 ? (ar ? `إضافة إلى: ${g.title}` : `Deposit to: ${g.title}`) : (ar ? `سحب من: ${g.title}` : `Withdraw from: ${g.title}`), `
      <div class="form-group"><label class="form-label">${ar ? 'المبلغ' : 'Amount'}</label><input type="number" step="any" inputmode="decimal" id="f-ga-amt" class="form-input amount-input" placeholder="0.00" /></div>
      <button type="button" class="btn-primary btn-block" id="btn-ga-save">${ar ? 'تأكيد' : 'Confirm'}</button>
    `);
    $('#btn-ga-save').onclick = () => {
      const amt = parseFloat($('#f-ga-amt').value);
      if (!amt || amt <= 0) return;
      g.saved = Math.max(0, Number(g.saved || 0) + dir * amt);
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  function openNewDebtModal() {
    const ar = state.settings.language === 'ar';
    let direction = 'in';
    openModal(ar ? 'إضافة دين / قطّة' : 'Add Debt / Split', `
      <div class="segmented-control" id="debt-dir-seg">
        <button type="button" class="seg-btn active" data-d="in">${ar ? 'لي عنده' : 'Owes Me'}</button>
        <button type="button" class="seg-btn" data-d="out">${ar ? 'عليّ له' : 'I Owe'}</button>
      </div>
      <div class="form-group"><label class="form-label">${ar ? 'اسم الشخص' : 'Person Name'}</label><input type="text" id="f-d-person" class="form-input" placeholder="${ar ? 'مثال: أحمد' : 'e.g. Alex'}" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'المبلغ' : 'Amount'}</label><input type="number" step="any" inputmode="decimal" id="f-d-amt" class="form-input amount-input" placeholder="0.00" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'السبب / ملاحظة' : 'Note'}</label><input type="text" id="f-d-note" class="form-input" placeholder="${ar ? 'مثال: كافتيريا / مواصلات' : 'e.g. Lunch split'}" /></div>
      <button type="button" class="btn-primary btn-block" id="btn-save-debt">${ar ? 'حفظ' : 'Save'}</button>
    `);
    $$('#debt-dir-seg .seg-btn').forEach(b => {
      b.onclick = () => { direction = b.dataset.d; $$('#debt-dir-seg .seg-btn').forEach(x => x.classList.toggle('active', x.dataset.d === direction)); };
    });
    $('#btn-save-debt').onclick = () => {
      const person = $('#f-d-person').value.trim();
      const amount = parseFloat($('#f-d-amt').value);
      const note = $('#f-d-note').value.trim();
      if (!person || !amount || amount <= 0) { showToast(ar ? 'أدخل الاسم والمبلغ' : 'Enter name and amount'); return; }
      state.debts.unshift({ id: uid(), direction, person, amount, note, date: todayISO(), settled: false });
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  function openNewRecurringModal() {
    const ar = state.settings.language === 'ar';
    const expCats = state.categories.filter(c => c.type === 'expense');
    openModal(ar ? 'مصروف شهري متكرر' : 'Recurring Monthly Bill', `
      <div class="form-group"><label class="form-label">${ar ? 'الاسم' : 'Title'}</label><input type="text" id="f-r-title" class="form-input" placeholder="${ar ? 'مثال: اشتراك الإنترنت، السكن' : 'e.g. Internet, Rent'}" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'المبلغ' : 'Amount'}</label><input type="number" step="any" inputmode="decimal" id="f-r-amt" class="form-input" placeholder="15" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'التصنيف' : 'Category'}</label><select id="f-r-cat" class="form-select">${expCats.map(c => `<option value="${c.id}">${c.emoji} ${escapeHtml(catName(c))}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">${ar ? 'يوم الاستحقاق في الشهر (1-28)' : 'Due Day (1-28)'}</label><input type="number" min="1" max="28" id="f-r-day" class="form-input" value="1" /></div>
      <button type="button" class="btn-primary btn-block" id="btn-save-rec">${ar ? 'حفظ' : 'Save'}</button>
    `);
    $('#btn-save-rec').onclick = () => {
      const title = $('#f-r-title').value.trim();
      const amount = parseFloat($('#f-r-amt').value);
      const categoryId = $('#f-r-cat').value;
      const dayOfMonth = Math.min(28, Math.max(1, parseInt($('#f-r-day').value, 10) || 1));
      if (!title || !amount || amount <= 0) return;
      state.recurring.push({ id: uid(), title, amount, categoryId, dayOfMonth, lastAppliedMonth: '' });
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  function openBudgetModal() {
    const ar = state.settings.language === 'ar';
    openModal(ar ? 'تحديد الميزانية الشهرية' : 'Set Monthly Budget', `
      <div class="form-group"><label class="form-label">${ar ? 'ميزانيتك الشهرية' : 'Monthly Budget'} (${getCurrency().code})</label><input type="number" step="any" inputmode="decimal" id="f-budget" class="form-input amount-input" value="${state.settings.monthlyBudget}" /></div>
      <button type="button" class="btn-primary btn-block" id="btn-save-budget">${ar ? 'حفظ الميزانية' : 'Save Budget'}</button>
    `);
    $('#btn-save-budget').onclick = () => {
      const val = parseFloat($('#f-budget').value);
      if (isNaN(val) || val < 0) return;
      state.settings.monthlyBudget = val;
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  function openCategoriesModal() {
    const ar = state.settings.language === 'ar';
    openModal(ar ? 'إضافة تصنيف مخصص' : 'Add Custom Category', `
      <div class="form-group"><label class="form-label">${ar ? 'النوع' : 'Type'}</label><select id="f-c-type" class="form-select"><option value="expense">${ar ? 'مصروف' : 'Expense'}</option><option value="income">${ar ? 'دخل' : 'Income'}</option></select></div>
      <div class="form-group"><label class="form-label">${ar ? 'اسم التصنيف' : 'Category Name'}</label><input type="text" id="f-c-name" class="form-input" placeholder="${ar ? 'مثال: قهوة، نادي رياضي...' : 'e.g. Coffee, Gym...'}" /></div>
      <div class="form-group"><label class="form-label">${ar ? 'الأيقونة (إيموجي)' : 'Emoji Icon'}</label><input type="text" id="f-c-emoji" class="form-input" value="☕" maxlength="4" /></div>
      <button type="button" class="btn-primary btn-block" id="btn-save-cat">${ar ? 'إضافة التصنيف' : 'Add Category'}</button>
    `);
    $('#btn-save-cat').onclick = () => {
      const name = $('#f-c-name').value.trim();
      const emoji = $('#f-c-emoji').value.trim() || '🏷️';
      const type = $('#f-c-type').value;
      if (!name) return;
      const palette = ['#0EA5E9', '#8B5CF6', '#EC4899', '#F97316', '#14B8A6', '#10B981', '#EAB308'];
      state.categories.push({ id: 'cat_' + uid(), type, emoji, color: palette[state.categories.length % palette.length], ar: name, en: name });
      saveState(); closeModal(); showToast(t('savedMsg')); renderAll();
    };
  }

  /* -------------------- Export & Backup -------------------- */
  function triggerExport(filename, content, mimeType) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.exportFile === 'function') {
        window.AndroidBridge.exportFile(filename, content, mimeType);
        return;
      }
    } catch (e) { console.error(e); }
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCSV() {
    const bom = '\uFEFF';
    const header = ['Date', 'Type', 'Item', 'Category', 'Amount', 'Currency', 'Note'].join(',');
    const rows = state.transactions.map(tx => {
      const item = txDisplayTitle(tx).replace(/"/g, '""');
      const cat = catName(getCat(tx.categoryId)).replace(/"/g, '""');
      const note = (tx.note || '').replace(/"/g, '""');
      return `${tx.date},${tx.type},"${item}","${cat}",${tx.amount},${state.settings.currency},"${note}"`;
    });
    triggerExport(`madar-expenses-${todayISO()}.csv`, bom + [header, ...rows].join('\n'), 'text/csv');
    showToast(state.settings.language === 'ar' ? 'جاري تصدير ملف CSV...' : 'Exporting CSV...');
  }

  function exportJSON() {
    triggerExport(`madar-backup-${todayISO()}.json`, JSON.stringify(state, null, 2), 'application/json');
    showToast(state.settings.language === 'ar' ? 'تم تجهيز النسخة الاحتياطية' : 'Backup ready');
  }

  /* -------------------- Master Render & Events -------------------- */
  function renderAll() {
    applyThemeAndLang();
    renderHome();
    if (activeTab === 'tab-reports') renderReports();
    if (activeTab === 'tab-goals') renderGoals();
    if (activeTab === 'tab-debts') renderDebts();
    if (activeTab === 'tab-ai') renderAiTab();
    if (activeTab === 'tab-more') renderMore();
  }

  function bindEvents() {
    $$('.nav-item').forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });

    $('#btn-open-ai').onclick = () => switchTab('tab-ai');
    $('#btn-open-pdf-top').onclick = openPdfPrintModal;
    $('#btn-open-pdf-reports').onclick = openPdfPrintModal;
    $('#btn-export-pdf-more').onclick = openPdfPrintModal;

    $('#btn-toggle-theme').onclick = () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveState(); haptic(10); applyThemeAndLang();
    };
    $('#btn-edit-budget').onclick = openBudgetModal;
    $('#fab-add').onclick = () => openTransactionModal(null);

    $('#modal-close').onclick = closeModal;
    $('#modal-backdrop').onclick = (e) => { if (e.target === $('#modal-backdrop')) closeModal(); };

    $$('[data-tx-filter]').forEach(b => {
      b.onclick = () => {
        txFilter = b.dataset.txFilter;
        $$('[data-tx-filter]').forEach(x => x.classList.toggle('active', x === b));
        renderHome();
      };
    });
    $('#tx-search').oninput = (e) => { txSearch = e.target.value; renderHome(); };

    $$('[data-report-period]').forEach(b => {
      b.onclick = () => {
        reportPeriod = b.dataset.reportPeriod;
        reportOffset = 0;
        $$('[data-report-period]').forEach(x => x.classList.toggle('active', x === b));
        renderReports();
      };
    });
    $('#report-prev').onclick = () => { reportOffset--; renderReports(); };
    $('#report-next').onclick = () => { if (reportOffset < 0) { reportOffset++; renderReports(); } };

    $('#btn-add-goal').onclick = openNewGoalModal;
    $('#btn-add-debt').onclick = openNewDebtModal;
    $$('[data-debt-filter]').forEach(b => {
      b.onclick = () => {
        debtFilter = b.dataset.debtFilter;
        $$('[data-debt-filter]').forEach(x => x.classList.toggle('active', x === b));
        renderDebts();
      };
    });
    $('#btn-add-recurring').onclick = openNewRecurringModal;
    $('#btn-manage-cats').onclick = openCategoriesModal;

    // AI events
    $('#btn-ai-settings').onclick = openAiSettingsModal;
    $('#btn-ai-settings-more').onclick = openAiSettingsModal;
    $('#btn-ai-send').onclick = () => {
      const inp = $('#ai-user-input');
      const val = inp.value;
      inp.value = '';
      sendAiMessage(val);
    };
    $('#ai-user-input').onkeydown = (e) => {
      if (e.key === 'Enter') {
        const val = e.target.value;
        e.target.value = '';
        sendAiMessage(val);
      }
    };

    $('#select-currency').onchange = (e) => { state.settings.currency = e.target.value; saveState(); renderAll(); showToast(t('savedMsg')); };
    $('#select-language').onchange = (e) => { state.settings.language = e.target.value; saveState(); renderAll(); };

    $('#btn-export-csv').onclick = exportCSV;
    $('#btn-export-json').onclick = exportJSON;
    $('#btn-import-json').onclick = () => $('#import-file-input').click();
    $('#import-file-input').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !parsed.settings) throw new Error('Invalid');
          state = { ...defaultState(), ...parsed };
          saveState(); renderAll();
          showToast(state.settings.language === 'ar' ? 'تمت الاستعادة بنجاح' : 'Restored successfully');
        } catch {
          showToast(state.settings.language === 'ar' ? 'ملف غير صالح' : 'Invalid backup file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    };

    $('#btn-reset-data').onclick = () => {
      const ar = state.settings.language === 'ar';
      openModal(ar ? 'تأكيد مسح البيانات' : 'Reset All Data', `
        <p style="margin-top:0;color:var(--text-muted)">${ar ? 'سيتم حذف جميع المصاريف والأهداف والديون نهائياً. يُنصح بأخذ نسخة احتياطية أولاً.' : 'This will permanently erase all transactions, goals, and debts.'}</p>
        <div style="display:flex;gap:8px;margin-top:16px">
          <button type="button" class="btn-outline" style="flex:1" id="btn-cancel-reset">${ar ? 'إلغاء' : 'Cancel'}</button>
          <button type="button" class="btn-danger" style="flex:1" id="btn-confirm-reset">${ar ? 'مسح نهائي' : 'Erase All'}</button>
        </div>
      `);
      $('#btn-cancel-reset').onclick = closeModal;
      $('#btn-confirm-reset').onclick = () => {
        state = defaultState(); saveState(); closeModal(); renderAll(); showToast(t('deletedMsg'));
      };
    };
  }

  // Expose testable helpers on window for automated QA verification
  window.__MadarTestAPI = {
    buildLuxuryPdfHtml,
    buildFinancialContextPrompt,
    runOfflineSmartReply,
    getState: () => state,
    setState: (s) => { state = s; saveState(); }
  };

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderAll();
  });
})();
