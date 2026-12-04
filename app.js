/**
 * CampusConnect - Enhanced Application JavaScript
 * Complete functionality for Student Community Portal
 */

// ========================================
// Data Store & State Management
// ========================================

const AppState = {
    // Initialize with default data
    users: [],
    groups: [],
    events: [],
    resources: [],
    activity: [],
    notifications: [],
    activitySeries: [],
    
    // Load from localStorage or use defaults
    init() {
        const savedUsers = localStorage.getItem('campusUsers');
        const savedGroups = localStorage.getItem('campusGroups');
        const savedEvents = localStorage.getItem('campusEvents');
        const savedActivity = localStorage.getItem('campusActivity');
        const savedNotifications = localStorage.getItem('campusNotifications');
        const savedSeries = localStorage.getItem('campusActivitySeries');
        
        if (savedUsers) this.users = JSON.parse(savedUsers);
        if (savedGroups) this.groups = JSON.parse(savedGroups);
        if (savedEvents) this.events = JSON.parse(savedEvents);
        if (savedActivity) this.activity = JSON.parse(savedActivity);
        if (savedNotifications) this.notifications = JSON.parse(savedNotifications);
        if (savedSeries) this.activitySeries = JSON.parse(savedSeries);
        
        // Set defaults if empty
        if (this.users.length === 0) {
            this.users = [
                {
                    id: 1,
                    name: 'Admin',
                    email: 'admin@campus.edu',
                    password: 'admin',
                    role: 'admin',
                    avatar: null
                },
                {
                    id: 2,
                    name: 'Student',
                    email: 'student@campus.edu',
                    password: 'student',
                    role: 'student',
                    avatar: null
                }
            ];
        }

        // Migrate the built-in demos from older saved data to generic account names.
        this.users = this.users.map(user => {
            const email = String(user.email || '').toLowerCase();
            if (email === 'admin@campus.edu') return { ...user, name: 'Admin', role: 'admin' };
            if (email === 'student@campus.edu') return { ...user, name: 'Student', role: 'student' };
            return user;
        });
        
        if (this.groups.length === 0) {
            this.groups = [
                { id: 1, name: 'Tech Enthusiasts', icon: '💻', description: 'A group for students interested in technology, coding, and innovation.', members: 45, active: true },
                { id: 2, name: 'Sports Club', icon: '⚽', description: 'Join us for football, cricket, basketball, and other sports activities.', members: 78, active: true },
                { id: 3, name: 'Music Lovers', icon: '🎵', description: 'Music appreciation, concerts, and creative expression.', members: 62, active: true },
                { id: 4, name: 'Book Club', icon: '📖', description: 'Discuss books, share recommendations, and attend reading sessions.', members: 38, active: true },
                { id: 5, name: 'Startup Hub', icon: '🚀', description: 'Entrepreneurship, hackathons, and startup ideas.', members: 52, active: true },
                { id: 6, name: 'Art Circle', icon: '🎨', description: 'Art exhibitions, painting sessions, and creative workshops.', members: 41, active: true }
            ];
        }
        
        if (this.events.length === 0) {
            const now = Date.now();
            this.events = [
                { id: 1, title: 'Tech Symposium 2026', date: new Date(now + 86400000 * 3).toISOString(), location: 'Main Auditorium', description: 'Annual technology symposium featuring workshops, talks, and networking sessions.', icon: '💻' },
                { id: 2, title: 'Inter-College Sports Meet', date: new Date(now + 86400000 * 7).toISOString(), location: 'Sports Complex', description: 'Exciting sports competition with multiple events.', icon: '⚽' },
                { id: 3, title: 'Music Festival', date: new Date(now + 86400000 * 14).toISOString(), location: 'Garden Grounds', description: 'Live music performances and DJ sets.', icon: '🎵' },
                { id: 4, title: 'Career Fair 2026', date: new Date(now + 86400000 * 21).toISOString(), location: 'Convention Center', description: 'Meet top recruiters and explore career opportunities.', icon: '💼' },
                { id: 5, title: 'Science Exhibition', date: new Date(now + 86400000 * 28).toISOString(), location: 'Science Hall', description: 'Innovative science projects and demonstrations.', icon: '🔬' }
            ];
        }
        
        if (this.resources.length === 0) {
            this.resources = [
                { id: 1, title: 'Library', icon: '📚', description: 'Access books, journals, and research materials.', url: '#' },
                { id: 2, title: 'Computer Lab', icon: '💻', description: 'State-of-the-art computers and software resources.', url: '#' },
                { id: 3, title: 'Study Rooms', icon: '📝', description: 'Quiet spaces for focused study and group work.', url: '#' },
                { id: 4, title: 'Cafeteria', icon: '☕', description: 'Food services and dining areas.', url: '#' },
                { id: 5, title: 'Sports Complex', icon: '🏃', description: 'Gym, swimming pool, and sports facilities.', url: '#' }
            ];
        }

        if (this.activity.length === 0) {
            const now = Date.now();
            this.activity = [
                { id: 'sample-campus-events', title: `${this.events.filter(event => new Date(event.date) > new Date()).length} events are on the campus calendar`, icon: '▦', at: new Date(now - 55 * 60000).toISOString(), userName: 'Campus bulletin', userId: null },
                { id: 'sample-campus-groups', title: `${this.groups.length} student communities are open to join`, icon: '◉', at: new Date(now - 3 * 3600000).toISOString(), userName: 'Campus bulletin', userId: null }
            ];
        }

        if (this.activitySeries.length !== 7) this.activitySeries = [18, 23, 21, 29, 27, 36, 33];
        const todayKey = new Date().toISOString().slice(0, 10);
        const seriesDate = localStorage.getItem('campusActivitySeriesDate');
        if (!seriesDate) localStorage.setItem('campusActivitySeriesDate', todayKey);
        else {
            const dayGap = Math.min(7, Math.max(0, Math.floor((new Date(todayKey) - new Date(seriesDate)) / 86400000)));
            for (let day = 0; day < dayGap; day++) this.activitySeries.push(0), this.activitySeries.shift();
            localStorage.setItem('campusActivitySeriesDate', todayKey);
        }
        if (this.notifications.length === 0) {
            this.notifications = [{ id: `welcome-${todayKey}`, title: 'Welcome to CampusConnect', message: 'Explore student communities and discover what’s happening on campus.', at: new Date().toISOString(), read: false, kind: 'welcome' }];
        }
        
        this.save();
    },
    
    save() {
        localStorage.setItem('campusUsers', JSON.stringify(this.users));
        localStorage.setItem('campusGroups', JSON.stringify(this.groups));
        localStorage.setItem('campusEvents', JSON.stringify(this.events));
        localStorage.setItem('campusActivity', JSON.stringify(this.activity));
        localStorage.setItem('campusNotifications', JSON.stringify(this.notifications));
        localStorage.setItem('campusActivitySeries', JSON.stringify(this.activitySeries));
    },
    
    // Get current user from session
    getCurrentUser() {
        const sessionVersion = 'campusconnect-session-2';
        if (sessionStorage.getItem('campusSessionVersion') !== sessionVersion) {
            sessionStorage.removeItem('campusUser');
            sessionStorage.setItem('campusSessionVersion', sessionVersion);
            return null;
        }
        const saved = sessionStorage.getItem('campusUser');
        if (!saved) return null;
        const sessionUser = JSON.parse(saved);
        return this.users.find(user => String(user.email || '').toLowerCase() === String(sessionUser.email || '').toLowerCase()) || sessionUser;
    }
};

// ========================================
// DOM Elements Cache
// ========================================

const elements = {
    navbar: document.getElementById('navbar'),
    navMenu: document.getElementById('navMenu'),
    searchBtn: document.getElementById('searchBtn'),
    profileImage: document.getElementById('profileImage'),
    profileName: document.getElementById('profileName'),
    logoutBtn: document.getElementById('logoutBtn'),
    adminDashboardBtn: document.getElementById('adminDashboardBtn'),
    
    loginModal: document.getElementById('loginModal'),
    loginClose: document.getElementById('loginClose'),
    loginForm: document.getElementById('loginForm'),
    
    registerModal: document.getElementById('registerModal'),
    registerClose: document.getElementById('registerClose'),
    registerForm: document.getElementById('registerForm'),
    
    addEventModal: document.getElementById('addEventModal'),
    addEventClose: document.getElementById('addEventClose'),
    addEventForm: document.getElementById('addEventForm'),
    
    addGroupModal: document.getElementById('addGroupModal'),
    addGroupClose: document.getElementById('addGroupClose'),
    addGroupForm: document.getElementById('addGroupForm'),
    
    categoriesGrid: document.getElementById('categoriesGrid'),
    categoryModal: document.getElementById('categoryModal'),
    modalBody: document.getElementById('modalBody'),
    
    groupsList: document.getElementById('groupsList'),
    totalGroups: document.getElementById('totalGroups'),
    totalMembers: document.getElementById('totalMembers'),
    activeDiscussions: document.getElementById('activeDiscussions'),
    
    eventsGrid: document.getElementById('eventsGrid'),
    resourcesGrid: document.getElementById('resourcesGrid'),
    
    toast: document.getElementById('toast'),
    
    // New elements
    searchContainer: document.getElementById('searchContainer'),
    searchInput: document.getElementById('searchInput'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    darkModeBtn: document.getElementById('darkModeBtn'),
    
    getStartedBtn: document.getElementById('getStartedBtn'),
    exploreMoreBtn: document.getElementById('exploreMoreBtn')
};

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

let motionObserver;
function setupMotion() {
    const targets = document.querySelectorAll('.portal-view.is-current .metric-card, .portal-view.is-current .panel-card, .portal-view.is-current .view-heading, .portal-view.is-current .category-card, .portal-view.is-current .group-card, .portal-view.is-current .event-card, .portal-view.is-current .resource-card');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach(target => target.classList.add('motion-revealed'));
        return;
    }
    motionObserver ||= new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('motion-revealed');
            motionObserver.unobserve(entry.target);
        });
    }, { threshold: .12, rootMargin: '0px 0px -28px 0px' });
    targets.forEach((target, index) => {
        if (target.classList.contains('motion-revealed') || target.dataset.motionBound) return;
        target.dataset.motionBound = 'true';
        target.style.setProperty('--motion-delay', `${Math.min(index % 5, 4) * 55}ms`);
        target.classList.add('motion-ready');
        motionObserver.observe(target);
    });
}

function setupHeroMotion() {
    const hero = document.querySelector('.hero');
    if (!hero || hero.dataset.motionPointer) return;
    hero.dataset.motionPointer = 'true';
    hero.addEventListener('pointermove', event => {
        const bounds = hero.getBoundingClientRect();
        hero.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
        hero.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    });
    hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--pointer-x', '72%');
        hero.style.setProperty('--pointer-y', '42%');
    });
}

function initApp() {
    // Initialize app state
    AppState.init();
    
    // Load and display user data
    loadUserData();
    
    // Render all sections
    renderAllSections();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update navbar
    updateNavbar();
    
    // Apply dark mode if enabled
    applyDarkMode();
    setupMotion();
    setupHeroMotion();
    setInterval(updateLiveClock, 30000);

    // Make the sign-in screen the first view for new visitors.
    if (!AppState.getCurrentUser()) openLoginModal();
}

// ========================================
// User Management
// ========================================

function loadUserData() {
    const currentUser = AppState.getCurrentUser();
    document.getElementById('navProfile')?.classList.remove('hidden');
    if (currentUser) {
        document.body.classList.add('portal-authenticated');
        document.getElementById('appSidebar')?.classList.remove('hidden');
        elements.profileImage.src = currentUser.avatar || getInitialsAvatar(currentUser.name);
        elements.profileName.textContent = currentUser.name;
        elements.profileImage.classList.remove('hidden');
        elements.profileName.classList.remove('hidden');
        elements.logoutBtn.classList.remove('hidden');
        elements.adminDashboardBtn.classList.toggle('hidden', currentUser.role !== 'admin');
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) heroTitle.textContent = `Welcome, ${currentUser.name.split(' ')[0]}`;
        if (elements.getStartedBtn) elements.getStartedBtn.textContent = 'Explore communities';
        document.getElementById('sidebarUserName').textContent = currentUser.name;
        document.getElementById('sidebarUserRole').textContent = currentUser.role === 'admin' ? 'Campus administrator' : 'Student account';
        const initials = currentUser.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
        document.getElementById('sidebarAvatar').textContent = initials;
        document.getElementById('profileAvatarLarge').textContent = initials;
        document.getElementById('profileDisplayName').textContent = currentUser.name;
        document.getElementById('profileDisplayRole').textContent = currentUser.role === 'admin' ? 'Campus administrator' : 'Student account';
        document.getElementById('profileFullName').value = currentUser.name;
        document.getElementById('profileEmailAddress').value = currentUser.email;
        document.getElementById('profileBioText').value = currentUser.bio || '';
        document.getElementById('adminSidebarLink').classList.toggle('hidden', currentUser.role !== 'admin');
        setPortalView('overview');
        renderDashboard();
    } else {
        document.body.classList.remove('portal-authenticated');
        document.getElementById('appSidebar')?.classList.add('hidden');
        elements.profileImage.classList.add('hidden');
        elements.profileName.classList.add('hidden');
        elements.logoutBtn.classList.add('hidden');
        elements.adminDashboardBtn.classList.add('hidden');
        document.getElementById('adminSidebarLink').classList.add('hidden');
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) heroTitle.textContent = 'Welcome to CampusConnect';
        if (elements.getStartedBtn) elements.getStartedBtn.textContent = 'Get Started';
        setPortalView('home');
        document.getElementById('adminModal')?.classList.add('hidden');
    }
}

function getInitialsAvatar(name) {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    // Inline SVG keeps generated profile images available when the portal is opened offline.
    const safeInitials = initials.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#6366f1"/><text x="40" y="51" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#fff">${safeInitials}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function setPortalView(viewName) {
    document.querySelectorAll('.portal-view').forEach(view => view.classList.toggle('is-current', view.dataset.view === viewName));
    document.querySelectorAll('.sidebar-link[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === viewName));
    document.getElementById('appSidebar')?.classList.remove('is-open');
    document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
    const navTargets = { home: 'home', overview: 'home', explore: 'explore', community: 'community', events: 'events', resources: 'resources' };
    document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${navTargets[viewName]}`));
    if (viewName === 'notifications') renderNotifications();
    setupMotion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function logPortalActivity(title, kind = 'community') {
    const user = AppState.getCurrentUser();
    const now = new Date().toISOString();
    const icons = { community: '◉', event: '▦', admin: '✦' };
    const activity = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title, kind, icon: icons[kind] || '✦', at: now, userId: user?.id || null, userName: user?.name || 'CampusConnect' };
    AppState.activity.unshift(activity);
    AppState.activity = AppState.activity.slice(0, 30);
    AppState.activitySeries[6] = (AppState.activitySeries[6] || 0) + 1;
    if (localStorage.getItem('campusCommunityUpdates') !== 'false') {
        AppState.notifications.unshift({ id: `activity-${activity.id}`, title: 'Community update', message: title, at: now, read: false, kind, userId: user?.id || null });
        AppState.notifications = AppState.notifications.slice(0, 30);
    }
    AppState.save();
    renderDashboard();
}

function getPortalNotifications() {
    const notices = [...AppState.notifications];
    if (localStorage.getItem('campusEventReminders') !== 'false') {
        const now = Date.now();
        const readEvents = JSON.parse(localStorage.getItem('campusReadEventNotices') || '[]');
        AppState.events.filter(event => new Date(event.date).getTime() > now).slice(0, 3).forEach(event => {
            const days = Math.max(0, Math.ceil((new Date(event.date).getTime() - now) / 86400000));
            notices.push({ id: `event-${event.id}`, title: 'Upcoming campus event', message: `${event.title} · ${event.location} · ${days === 0 ? 'today' : `in ${days} days`}`, at: event.date, read: readEvents.includes(String(event.id)), kind: 'event' });
        });
    }
    return notices.sort((a, b) => new Date(b.at) - new Date(a.at));
}

function escapeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function relativeTime(date) {
    const seconds = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 1000));
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

function updateLineChart(lineId, areaId, dotsId, labelsId) {
    const values = AppState.activitySeries.slice(-7);
    const max = Math.max(10, ...values) * 1.12;
    const points = values.map((value, index) => ({ x: 10 + index * (600 / Math.max(1, values.length - 1)), y: 195 - (value / max) * 175 }));
    const path = points.map((point, index) => `${index ? 'L' : 'M'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
    const line = document.getElementById(lineId);
    const area = document.getElementById(areaId);
    const dots = document.getElementById(dotsId);
    if (!line || !area || !dots) return;
    line.setAttribute('d', path);
    area.setAttribute('d', `${path} L${points.at(-1).x},220 L${points[0].x},220 Z`);
    const labels = [...Array(7)].map((_, index) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - index));
        return date.toLocaleDateString('en', { weekday: 'short' });
    });
    const fullLabels = [...Array(7)].map((_, index) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - index));
        return date.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' });
    });
    dots.innerHTML = points.map((point, index) => `<circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="4"/><circle class="chart-hit" cx="${point.x}" cy="${point.y}" r="13" tabindex="0" role="img" aria-label="${fullLabels[index]}: ${values[index]} activity points" data-x="${point.x}" data-y="${point.y}" data-value="${values[index]}" data-label="${fullLabels[index]}"/>`).join('');
    const labelNode = document.getElementById(labelsId);
    if (labelNode) labelNode.innerHTML = labels.map(label => `<span>${label}</span>`).join('');

    const svg = line.closest('svg');
    const wrap = svg?.closest('.line-chart-wrap');
    if (!svg || !wrap) return;
    let focusLine = svg.querySelector('.chart-crosshair');
    if (!focusLine) {
        focusLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        focusLine.setAttribute('class', 'chart-crosshair');
        focusLine.setAttribute('y1', '0');
        focusLine.setAttribute('y2', '220');
        focusLine.setAttribute('visibility', 'hidden');
        svg.insertBefore(focusLine, dots);
    }
    let tooltip = wrap.querySelector('.chart-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.className = 'chart-tooltip';
        tooltip.setAttribute('role', 'status');
        tooltip.setAttribute('aria-live', 'polite');
        tooltip.hidden = true;
        wrap.appendChild(tooltip);
    }
    if (!svg.dataset.interactive) {
        const showPoint = target => {
            if (!target?.classList.contains('chart-hit')) return;
            const x = Number(target.dataset.x);
            const y = Number(target.dataset.y);
            const rect = svg.getBoundingClientRect();
            const wrapRect = wrap.getBoundingClientRect();
            focusLine.setAttribute('x1', String(x));
            focusLine.setAttribute('x2', String(x));
            focusLine.setAttribute('visibility', 'visible');
            tooltip.textContent = `${target.dataset.label} · ${target.dataset.value} activity points`;
            tooltip.hidden = false;
            const tooltipX = rect.left - wrapRect.left + (x / 620) * rect.width;
            tooltip.style.left = `${Math.max(tooltip.offsetWidth / 2, Math.min(wrap.clientWidth - tooltip.offsetWidth / 2, tooltipX))}px`;
            tooltip.style.top = `${Math.max(38, rect.top - wrapRect.top + (y / 220) * rect.height)}px`;
        };
        const hidePoint = () => {
            focusLine.setAttribute('visibility', 'hidden');
            tooltip.hidden = true;
        };
        svg.addEventListener('pointerover', event => showPoint(event.target.closest('.chart-hit')));
        svg.addEventListener('pointermove', event => {
            const rect = svg.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 620;
            const nearest = [...dots.querySelectorAll('.chart-hit')].reduce((best, point) => Math.abs(Number(point.dataset.x) - x) < Math.abs(Number(best.dataset.x) - x) ? point : best);
            showPoint(nearest);
        });
        svg.addEventListener('focusin', event => showPoint(event.target.closest('.chart-hit')));
        svg.addEventListener('pointerleave', hidePoint);
        svg.addEventListener('focusout', event => { if (!svg.contains(event.relatedTarget)) hidePoint(); });
        svg.dataset.interactive = 'true';
    }
}

function renderMemberBars(containerId) {
    const node = document.getElementById(containerId);
    if (!node) return;
    const groups = [...AppState.groups].sort((a, b) => b.members - a.members).slice(0, 6);
    const max = Math.max(1, ...groups.map(group => group.members));
    node.innerHTML = groups.length ? groups.map(group => `<div class="member-bar-row"><span title="${escapeText(group.name)}">${escapeText(group.name)}</span><div class="member-bar-track"><div class="member-bar-fill" style="width:${Math.max(4, group.members / max * 100)}%"></div></div><span class="member-bar-count">${group.members}</span></div>`).join('') : '<p class="empty-state">No communities yet.</p>';
}

function renderNotifications() {
    const notices = getPortalNotifications();
    const unread = notices.filter(notice => !notice.read).length;
    document.querySelectorAll('.notification-badge').forEach(badge => { badge.textContent = unread > 9 ? '9+' : String(unread); badge.classList.toggle('hidden', unread === 0); });
    const sideCount = document.getElementById('sidebarNotificationCount');
    if (sideCount) { sideCount.textContent = String(unread); sideCount.classList.toggle('hidden', unread === 0); }
    const summary = document.getElementById('notificationSummary');
    if (summary) summary.textContent = unread ? `${unread} unread update${unread === 1 ? '' : 's'}` : 'You’re all caught up.';
    const list = document.getElementById('notificationList');
    if (!list) return;
    list.innerHTML = notices.length ? notices.map(notice => `<article class="notification-item ${notice.read ? '' : 'unread'}"><span class="feed-icon">${notice.kind === 'event' ? '▦' : '✦'}</span><div><h3>${escapeText(notice.title)}</h3><p>${escapeText(notice.message)}</p></div><time>${relativeTime(notice.at)}</time></article>`).join('') : '<p class="empty-state">Nothing to show yet. Event reminders and community updates will appear here.</p>';
}

function renderDashboard() {
    const currentUser = AppState.getCurrentUser();
    const members = AppState.groups.reduce((sum, group) => sum + (Number(group.members) || 0), 0);
    const upcoming = AppState.events.filter(event => new Date(event.date).getTime() >= Date.now()).sort((a, b) => new Date(a.date) - new Date(b.date));
    const joinedGroups = currentUser?.joinedGroupIds?.length || 0;
    const byId = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
    byId('dashGroupCount', AppState.groups.length);
    byId('dashMemberCount', members.toLocaleString());
    byId('dashEventCount', upcoming.length);
    byId('dashMyGroups', joinedGroups);
    byId('dashboardGreeting', `Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, ${currentUser?.name?.split(' ')[0] || 'there'}`);
    byId('dashboardDate', new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }));
    byId('lastUpdated', new Date().toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }));
    updateLineChart('activityLine', 'activityArea', 'activityDots', 'activityLabels');
    updateLineChart('analyticsLine', 'analyticsArea', 'analyticsDots', 'analyticsLabels');
    renderMemberBars('membershipBars');
    renderMemberBars('analyticsBars');
    const preview = document.getElementById('upcomingEventsPreview');
    if (preview) preview.innerHTML = upcoming.length ? upcoming.slice(0, 3).map(event => {
        const date = new Date(event.date);
        const days = Math.max(0, Math.ceil((date.getTime() - Date.now()) / 86400000));
        return `<div class="compact-event"><span class="event-date-tile">${date.toLocaleDateString('en', { month: 'short', day: 'numeric' })}</span><div><strong>${escapeText(event.title)}</strong><small>${escapeText(event.location)}</small></div><span class="days-away">${days === 0 ? 'Today' : `${days}d`}</span></div>`;
    }).join('') : '<p class="empty-state">No upcoming events. Check back soon.</p>';
    const feed = document.getElementById('activityFeed');
    if (feed) feed.innerHTML = AppState.activity.slice(0, 4).map(item => `<div class="feed-item"><span class="feed-icon">${item.icon || '✦'}</span><div><strong>${escapeText(item.title)}</strong><small>${escapeText(item.userName || 'CampusConnect')} · ${relativeTime(item.at)}</small></div></div>`).join('') || '<p class="empty-state">Your campus updates will appear here.</p>';
    renderNotifications();
}

function updateLiveClock() {
    const today = new Date().toISOString().slice(0, 10);
    const savedDay = localStorage.getItem('campusActivitySeriesDate');
    if (savedDay && today !== savedDay) {
        const gap = Math.min(7, Math.max(1, Math.floor((new Date(today) - new Date(savedDay)) / 86400000)));
        for (let day = 0; day < gap; day++) { AppState.activitySeries.shift(); AppState.activitySeries.push(0); }
        localStorage.setItem('campusActivitySeriesDate', today);
        AppState.save();
    }
    // This standalone demo has no server feed, so evolve its sample activity on each refresh.
    const pulses = [1, -1, 2, 0, -1, 2];
    AppState.livePulseStep = ((AppState.livePulseStep || 0) + 1) % pulses.length;
    AppState.activitySeries[6] = Math.max(6, Math.min(70, (Number(AppState.activitySeries[6]) || 0) + pulses[AppState.livePulseStep]));
    AppState.save();
    renderDashboard();
}

// ========================================
// Rendering Functions
// ========================================

function renderAllSections() {
    renderCategories();
    renderGroups();
    renderEvents();
    renderResources();
    updateStats();
    renderDashboard();
    setupMotion();
}

function renderCategories() {
    const categories = [
        { name: 'Technology', icon: '💻', desc: 'Coding, AI, ML, Web Dev' },
        { name: 'Sports', icon: '⚽', desc: 'Football, Cricket, Basketball' },
        { name: 'Music', icon: '🎵', desc: 'Singing, Instruments, DJing' },
        { name: 'Arts', icon: '🎨', desc: 'Painting, Drawing, Design' },
        { name: 'Science', icon: '🔬', desc: 'Physics, Chemistry, Biology' },
        { name: 'Business', icon: '💼', desc: 'Finance, Marketing, Management' }
    ];
    
    elements.categoriesGrid.innerHTML = categories.map(cat => `
        <div class="category-card" data-category="${cat.name}">
            <div class="category-icon">${cat.icon}</div>
            <span class="category-name">${cat.name}</span>
            <p class="category-description">${cat.desc}</p>
        </div>
    `).join('');
    
    // Add click handlers
    elements.categoriesGrid.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => openCategoryModal(card.dataset.category));
    });
    setupMotion();
}

function renderGroups() {
    const totalMembers = AppState.groups.reduce((sum, g) => sum + g.members, 0);
    
    elements.totalGroups.textContent = AppState.groups.length;
    elements.totalMembers.textContent = totalMembers.toLocaleString();
    
    // Generate active discussions
    const discussionTopics = [
        'Campus Elections', 'Study Group Formation', 'Event Planning', 
        'Project Collaboration', 'Research Opportunities', 'Internship Sharing'
    ];
    elements.activeDiscussions.textContent = discussionTopics.length;
    
    elements.groupsList.innerHTML = AppState.groups.map(group => `
        <div class="group-card">
            <div class="group-header">
                <span class="group-icon">${group.icon}</span>
                <div>
                    <h3 class="group-title">${group.name}</h3>
                    <div class="group-meta">
                        <span>${group.members} members</span>
                        <span>•</span>
                        <span>${group.active ? 'Active' : 'Inactive'}</span>
                    </div>
                </div>
            </div>
            <p class="group-description">${group.description}</p>
            <div class="group-actions">
                <button class="btn-primary" onclick="joinGroup(${group.id})">${AppState.getCurrentUser()?.joinedGroupIds?.includes(group.id) ? 'Leave group' : 'Join group'}</button>
                <button class="btn-secondary" onclick="showToast('${group.members} students are in ${group.name}.')">Members</button>
            </div>
        </div>
    `).join('');
    
    // Render admin groups list if admin is logged in
    if (AppState.getCurrentUser()?.role === 'admin') {
        renderAdminGroups();
    }
    setupMotion();
    setupMotion();
}

function renderAdminGroups() {
    const container = document.getElementById('adminGroupsList');
    if (container) {
        container.innerHTML = AppState.groups.map(group => `
            <div class="group-admin-card">
                <div class="user-header">
                    <span style="font-size: 2.5rem;">${group.icon}</span>
                    <div class="user-info">
                        <h4>${group.name}</h4>
                        <p>${group.members} members • ${group.description.substring(0, 80)}...</p>
                    </div>
                </div>
                <div style="display: flex; gap: 0.5em;">
                    <button class="btn-primary" onclick="editGroup(${group.id})">Edit</button>
                    <button class="btn-secondary" onclick="deleteGroup(${group.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
}

function renderEvents() {
    const upcoming = AppState.events.filter(event => new Date(event.date).getTime() > Date.now()).sort((a, b) => new Date(a.date) - new Date(b.date));
    elements.eventsGrid.innerHTML = upcoming.length ? upcoming.map(event => {
        const dateObj = new Date(event.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
        
        return `
            <div class="event-card">
                <div class="event-image">${event.icon}</div>
                <div class="event-content">
                    <span class="event-date">${formattedDate}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-location">📍 ${event.location}</p>
                    <p class="event-description">${event.description}</p>
                    <button class="btn-primary event-rsvp" onclick="rsvpEvent(${event.id})">${AppState.getCurrentUser()?.joinedEventIds?.includes(event.id) ? 'You’re on the list' : 'I’m interested'}</button>
                </div>
            </div>
        `;
    }).join('') : '<p class="empty-state">There are no upcoming events at the moment.</p>';
    setupMotion();
    setupMotion();
}

function renderResources() {
    elements.resourcesGrid.innerHTML = AppState.resources.map(resource => `
        <div class="resource-card" role="button" tabindex="0" onclick="showToast('${resource.title}: ${resource.description}')" onkeydown="if(event.key==='Enter'||event.key===' ')showToast('${resource.title}: ${resource.description}')">
            <div class="resource-icon">${resource.icon}</div>
            <h3 class="resource-title">${resource.title}</h3>
            <p class="resource-desc">${resource.description}</p>
            <span class="resource-btn">Visit</span>
        </div>
    `).join('');
    setupMotion();
}

function updateStats() {
    // Stats are updated in renderGroups()
}

// ========================================
function joinGroup(groupId) {
    const sessionUser = AppState.getCurrentUser();
    if (!sessionUser) {
        openLoginModal();
        showToast('Sign in to join a community group.', 'error');
        return;
    }
    const user = AppState.users.find(item => item.id === sessionUser.id);
    const group = AppState.groups.find(item => item.id === groupId);
    if (!user || !group) return;
    user.joinedGroupIds ||= [];
    const joined = user.joinedGroupIds.includes(groupId);
    user.joinedGroupIds = joined ? user.joinedGroupIds.filter(id => id !== groupId) : [...user.joinedGroupIds, groupId];
    group.members = Math.max(0, group.members + (joined ? -1 : 1));
    sessionStorage.setItem('campusUser', JSON.stringify(user));
    AppState.save();
    renderGroups();
    logPortalActivity(joined ? `Left ${group.name}` : `Joined ${group.name}`, 'community');
    showToast(joined ? `You left ${group.name}.` : `You joined ${group.name}.`);
}

function rsvpEvent(eventId) {
    const sessionUser = AppState.getCurrentUser();
    if (!sessionUser) {
        openLoginModal();
        showToast('Sign in to save your place at an event.', 'error');
        return;
    }
    const user = AppState.users.find(item => item.id === sessionUser.id);
    const event = AppState.events.find(item => item.id === eventId);
    if (!user || !event) return;
    user.joinedEventIds ||= [];
    if (user.joinedEventIds.includes(eventId)) {
        showToast(`You're already on the list for ${event.title}.`);
        return;
    }
    user.joinedEventIds.push(eventId);
    sessionStorage.setItem('campusUser', JSON.stringify(user));
    AppState.save();
    renderEvents();
    logPortalActivity(`RSVP’d to ${event.title}`, 'event');
    showToast(`You're on the list for ${event.title}.`);
}

// Modal Functions
// ========================================

function openCategoryModal(categoryName) {
    const category = AppState.groups.find(g => g.name === categoryName) || 
                     findMatchingGroup(categoryName);
    
    if (category) {
        elements.modalBody.innerHTML = `
            <div class="category-modal-content">
                <div style="font-size: 5rem; margin-bottom: 1em;">${category.icon}</div>
                <h2 class="category-modal-title">${category.name}</h2>
                <p class="category-modal-desc">${category.description}</p>
                <div style="display: flex; gap: 1em; justify-content: center;">
                    <button class="btn-primary" onclick="closeCategoryModal()">Join Group</button>
                    <button class="btn-secondary" onclick="closeCategoryModal()">Learn More</button>
                </div>
            </div>
        `;
        elements.categoryModal.classList.remove('hidden');
    }
}

function findMatchingGroup(categoryName) {
    const nameMap = {
        'Technology': 'Tech Enthusiasts',
        'Sports': 'Sports Club',
        'Music': 'Music Lovers',
        'Arts': 'Art Circle',
        'Science': 'Startup Hub',
        'Business': 'Startup Hub'
    };
    return AppState.groups.find(g => g.name === nameMap[categoryName]);
}

function closeCategoryModal() {
    elements.categoryModal.classList.add('hidden');
}

// Close modal on overlay click
elements.categoryModal.addEventListener('click', (e) => {
    if (e.target === elements.categoryModal) {
        closeCategoryModal();
    }
});

function openLoginModal() {
    elements.registerModal.classList.add('hidden');
    elements.loginModal.classList.remove('hidden');
}

function openRegisterModal() {
    elements.loginModal.classList.add('hidden');
    elements.registerModal.classList.remove('hidden');
}

function switchAuthView(view) {
    if (view === 'register') openRegisterModal();
    else openLoginModal();
    elements.toast.classList.remove('show');
    elements.toast.classList.add('hidden');
    const firstField = (view === 'register' ? elements.registerForm : elements.loginForm).querySelector('input');
    requestAnimationFrame(() => firstField?.focus());
    return false;
}

function openAddEventModal() {
    elements.addEventModal.classList.remove('hidden');
}

function openAddGroupModal() {
    elements.addGroupModal.classList.remove('hidden');
}

function closeLoginModal() {
    elements.loginModal.classList.add('hidden');
}

function closeRegisterModal() {
    elements.registerModal.classList.add('hidden');
}

function closeAddEventModal() {
    elements.addEventModal.classList.add('hidden');
}

function closeAddGroupModal() {
    elements.addGroupModal.classList.add('hidden');
}

// ========================================
// Form Handlers
// ========================================

elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = elements.loginForm.email.value.trim().toLowerCase();
    const password = elements.loginForm.password.value;
    
    const user = AppState.users.find(u => u.email.toLowerCase() === email && u.password === password);
    
    if (user) {
        sessionStorage.setItem('campusSessionVersion', 'campusconnect-session-2');
        sessionStorage.setItem('campusUser', JSON.stringify(user));
        elements.toast.classList.remove('show');
        elements.toast.classList.add('hidden');
        
        // Clear form
        elements.loginForm.reset();
        closeLoginModal();
        
        // Reload user data
        loadUserData();
    } else {
        showToast('Invalid credentials!', 'error');
    }
});

elements.registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = elements.registerForm.regName.value.trim();
    const email = elements.registerForm.regEmail.value.trim().toLowerCase();
    const password = elements.registerForm.regPassword.value;
    const role = 'student';

    if (AppState.users.some(user => user.email.toLowerCase() === email)) {
        showToast('An account with this email already exists. Try signing in.', 'error');
        return;
    }
    
    const newUser = {
        id: Math.max(0, ...AppState.users.map(user => Number(user.id) || 0)) + 1,
        name,
        email,
        password,
        role,
        avatar: getInitialsAvatar(name)
    };
    
    AppState.users.push(newUser);
    AppState.save();
    sessionStorage.setItem('campusSessionVersion', 'campusconnect-session-2');
    sessionStorage.setItem('campusUser', JSON.stringify(newUser));
    
    elements.toast.classList.remove('show');
    elements.toast.classList.add('hidden');
    elements.registerForm.reset();
    closeRegisterModal();
    loadUserData();
    logPortalActivity(`${name} joined CampusConnect`, 'community');
});

elements.addEventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = elements.addEventForm.eventTitle.value;
    const date = elements.addEventForm.eventDate.value;
    const location = elements.addEventForm.eventLocation.value;
    const description = elements.addEventForm.eventDescription.value;
    
    if (new Date(date).getTime() <= Date.now()) {
        showToast('Choose a future date for your event.', 'error');
        return;
    }
    const newEvent = {
        id: Math.max(0, ...AppState.events.map(event => Number(event.id) || 0)) + 1,
        title,
        date,
        location,
        description,
        icon: '📅'
    };
    
    AppState.events.push(newEvent);
    AppState.save();
    renderEvents();
    refreshAdminOverview();
    renderAdminEvents();
    logPortalActivity(`Added event: ${title}`, 'admin');
    showToast('Event created successfully!');
    
    elements.addEventForm.reset();
    closeAddEventModal();
});

elements.addGroupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = elements.addGroupForm.groupName.value;
    const description = elements.addGroupForm.groupDescription.value;
    
    const newGroup = {
        id: Math.max(0, ...AppState.groups.map(group => Number(group.id) || 0)) + 1,
        name,
        icon: '🎯',
        description,
        members: 0,
        active: true
    };
    
    AppState.groups.push(newGroup);
    AppState.save();
    renderGroups();
    refreshAdminOverview();
    renderAdminGroups();
    logPortalActivity(`Created community: ${name}`, 'admin');
    showToast('Group created successfully!');
    
    elements.addGroupForm.reset();
    closeAddGroupModal();
});

// ========================================
// Event Listeners Setup
// ========================================

function setupEventListeners() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    mobileMenuBtn?.addEventListener('click', () => {
        const sidebar = document.getElementById('appSidebar');
        const isOpen = document.body.classList.contains('portal-authenticated')
            ? sidebar.classList.toggle('is-open')
            : elements.navMenu.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
    // Navbar search toggle
    elements.searchToggleBtn.addEventListener('click', () => {
        elements.searchContainer.classList.toggle('hidden');
        if (!elements.searchContainer.classList.contains('hidden')) {
            elements.searchInput.focus();
        }
    });
    elements.searchBtn.addEventListener('click', runPortalSearch);
    elements.searchInput.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); runPortalSearch(); } });
    document.getElementById('notificationBtn')?.addEventListener('click', (event) => {
        event.preventDefault();
        setPortalView('notifications');
    });
    document.querySelectorAll('.sidebar-link[data-view]').forEach(button => button.addEventListener('click', () => setPortalView(button.dataset.view)));
    document.querySelectorAll('[data-go-view]').forEach(button => button.addEventListener('click', () => setPortalView(button.dataset.goView)));
    document.getElementById('adminSidebarLink').addEventListener('click', openAdminPanel);
    document.getElementById('refreshDashboardBtn').addEventListener('click', () => { updateLiveClock(); showToast('Campus data refreshed.'); });
    const eventDateInput = document.getElementById('eventDate');
    if (eventDateInput) eventDateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    document.getElementById('markNotificationsRead').addEventListener('click', () => {
        AppState.notifications = AppState.notifications.map(notice => ({ ...notice, read: true }));
        const readEvents = JSON.parse(localStorage.getItem('campusReadEventNotices') || '[]');
        localStorage.setItem('campusReadEventNotices', JSON.stringify([...new Set([...readEvents, ...AppState.events.map(event => String(event.id))])]));
        AppState.save();
        renderDashboard();
    });
    document.getElementById('profileForm').addEventListener('submit', event => {
        event.preventDefault();
        const sessionUser = AppState.getCurrentUser();
        const user = AppState.users.find(item => item.id === sessionUser?.id);
        if (!user) return;
        user.name = document.getElementById('profileFullName').value.trim();
        user.bio = document.getElementById('profileBioText').value.trim();
        AppState.save();
        sessionStorage.setItem('campusUser', JSON.stringify(user));
        elements.profileName.textContent = user.name;
        document.getElementById('sidebarUserName').textContent = user.name;
        document.getElementById('profileDisplayName').textContent = user.name;
        const initials = user.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
        document.getElementById('sidebarAvatar').textContent = initials;
        document.getElementById('profileAvatarLarge').textContent = initials;
        renderDashboard();
        logPortalActivity('Updated your campus profile', 'community');
        showToast('Profile saved.');
    });
    document.getElementById('settingsThemeToggle').addEventListener('click', toggleDarkMode);
    document.getElementById('eventReminderSetting').checked = localStorage.getItem('campusEventReminders') !== 'false';
    document.getElementById('communityUpdateSetting').checked = localStorage.getItem('campusCommunityUpdates') !== 'false';
    document.getElementById('eventReminderSetting').addEventListener('change', event => {
        localStorage.setItem('campusEventReminders', String(event.target.checked));
        renderDashboard();
    });
    document.getElementById('communityUpdateSetting').addEventListener('change', event => localStorage.setItem('campusCommunityUpdates', String(event.target.checked)));
    document.getElementById('clearLocalDataBtn').addEventListener('click', () => {
        const user = AppState.getCurrentUser();
        AppState.activity = AppState.activity.filter(item => item.userId !== user?.id);
        AppState.notifications = AppState.notifications.filter(item => item.userId !== user?.id);
        AppState.activitySeries[6] = 0;
        AppState.save();
        renderDashboard();
        showToast('Your activity history was cleared.');
    });
    document.getElementById('modalClose')?.addEventListener('click', closeCategoryModal);
    elements.categoryModal.addEventListener('click', event => {
        if (event.target === elements.categoryModal || event.target.classList.contains('modal-overlay')) closeCategoryModal();
    });
    
    // Search functionality
    elements.searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        // Filter groups and events based on search
        filterContent(searchTerm);
    });
    
    // Get Started button
    elements.getStartedBtn.addEventListener('click', () => AppState.getCurrentUser() ? setPortalView('explore') : openRegisterModal());
    
    // Explore More button
    elements.exploreMoreBtn.addEventListener('click', () => {
        setPortalView('explore');
    });
    
    // Logout
    elements.logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('campusUser');
        loadUserData();
        openLoginModal();
        elements.toast.classList.remove('show');
        elements.toast.classList.add('hidden');
    });
    elements.adminDashboardBtn.addEventListener('click', openAdminPanel);
    
    // Close modals
    elements.loginClose.addEventListener('click', closeLoginModal);
    elements.registerClose.addEventListener('click', closeRegisterModal);
    document.addEventListener('click', (event) => {
        if (event.target.id === 'adminModal') event.target.classList.add('hidden');
        const tabButton = event.target.closest('#adminModal .tab-btn');
        if (tabButton) {
            const panel = document.getElementById('adminModal');
            panel.querySelectorAll('.tab-btn').forEach(button => button.classList.toggle('active', button === tabButton));
            panel.querySelectorAll('.admin-tab-content').forEach(content => content.classList.toggle('active', content.id === `${tabButton.dataset.tab}Tab`));
            if (tabButton.dataset.tab === 'users') renderAdminUsers();
            if (tabButton.dataset.tab === 'groups') renderAdminGroups();
            if (tabButton.dataset.tab === 'events') renderAdminEvents();
        }
        if (event.target.closest('#adminClose')) document.getElementById('adminModal')?.classList.add('hidden');
    });
    document.addEventListener('submit', (event) => {
        if (!event.target.matches('.settings-form')) return;
        event.preventDefault();
        const settings = {
            name: document.getElementById('portalName').value.trim(),
            tagline: document.getElementById('portalTagline').value.trim(),
            supportEmail: document.getElementById('supportEmail').value.trim()
        };
        localStorage.setItem('campusPortalSettings', JSON.stringify(settings));
        showToast('Portal settings saved.');
    });
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(modal => modal.classList.add('hidden'));
    });
    elements.addEventClose.addEventListener('click', closeAddEventModal);
    elements.addGroupClose.addEventListener('click', closeAddGroupModal);
    
    // Close on overlay click
    elements.loginModal.addEventListener('click', (e) => {
        if (e.target === elements.loginModal) closeLoginModal();
    });
    
    elements.registerModal.addEventListener('click', (e) => {
        if (e.target === elements.registerModal) closeRegisterModal();
    });
    
    // Dark mode toggle
    elements.darkModeBtn.addEventListener('click', toggleDarkMode);
}

// ========================================
// Search & Filter Functions
// ========================================

function filterContent(searchTerm) {
    searchTerm = searchTerm.toLowerCase();
    
    // Filter groups
    const filteredGroups = AppState.groups.filter(g => 
        g.name.toLowerCase().includes(searchTerm) || 
        g.description.toLowerCase().includes(searchTerm)
    );
    
    // Filter events
    const filteredEvents = AppState.events.filter(e => new Date(e.date).getTime() > Date.now()).filter(e =>
        e.title.toLowerCase().includes(searchTerm) || 
        e.location.toLowerCase().includes(searchTerm) ||
        e.description.toLowerCase().includes(searchTerm)
    );
    
    // Update UI with filtered results
    elements.groupsList.innerHTML = filteredGroups.length ? filteredGroups.map(group => `
        <div class="group-card">
            <div class="group-header">
                <span class="group-icon">${group.icon}</span>
                <div>
                    <h3 class="group-title">${group.name}</h3>
                    <div class="group-meta">
                        <span>${group.members} members</span>
                        <span>•</span>
                        <span>${group.active ? 'Active' : 'Inactive'}</span>
                    </div>
                </div>
            </div>
            <p class="group-description">${group.description}</p>
            <div class="group-actions">
                <button class="btn-primary" onclick="joinGroup(${group.id})">${AppState.getCurrentUser()?.joinedGroupIds?.includes(group.id) ? 'Leave group' : 'Join group'}</button>
                <button class="btn-secondary" onclick="showToast('${group.members} students are in ${group.name}.')">Members</button>
            </div>
        </div>
    `).join('') : '<p class="empty-state">No communities matched this search.</p>';
    
    elements.eventsGrid.innerHTML = filteredEvents.length ? filteredEvents.map(event => {
        const dateObj = new Date(event.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
        
        return `
            <div class="event-card">
                <div class="event-image">${event.icon}</div>
                <div class="event-content">
                    <span class="event-date">${formattedDate}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-location">📍 ${event.location}</p>
                    <p class="event-description">${event.description}</p>
                    <button class="btn-primary event-rsvp" onclick="rsvpEvent(${event.id})">${AppState.getCurrentUser()?.joinedEventIds?.includes(event.id) ? 'You’re on the list' : 'I’m interested'}</button>
                </div>
            </div>
        `;
    }).join('') : '<p class="empty-state">No events matched this search.</p>';
    setupMotion();
}

function runPortalSearch() {
    const query = elements.searchInput.value.trim();
    filterContent(query);
    if (!query) return setPortalView('overview');
    const hasGroupMatch = AppState.groups.some(group => `${group.name} ${group.description}`.toLowerCase().includes(query.toLowerCase()));
    setPortalView(hasGroupMatch ? 'community' : 'events');
}

// ========================================
// Utility Functions
// ========================================

function showToast(message, type = 'success') {
    const toast = elements.toast;
    clearTimeout(showToast.timer);
    toast.classList.remove('hidden');
    toast.textContent = message;
    toast.style.background = type === 'error' ? 'var(--danger)' : 'var(--dark)';
    toast.classList.add('show');
    
    showToast.timer = setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hidden');
    }, 3000);
}

function updateNavbar() {
    elements.navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').slice(1);
            setPortalView(target === 'home' ? (AppState.getCurrentUser() ? 'overview' : 'home') : target);
            elements.navMenu.classList.remove('is-open');
            document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
        });
    });
}

// ========================================
// Dark Mode Functions
// ========================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    // Save preference
    localStorage.setItem('campusDarkMode', isDark);
    document.getElementById('settingsThemeToggle')?.setAttribute('aria-pressed', String(isDark));
    elements.darkModeBtn?.setAttribute('aria-pressed', String(isDark));
    elements.darkModeBtn?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    elements.darkModeBtn?.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

function applyDarkMode() {
    const isDark = localStorage.getItem('campusDarkMode') === 'true';
    document.body.classList.toggle('dark-mode', isDark);
    document.getElementById('settingsThemeToggle')?.setAttribute('aria-pressed', String(isDark));
    elements.darkModeBtn?.setAttribute('aria-pressed', String(isDark));
    elements.darkModeBtn?.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

// ========================================
// Admin Functions
// ========================================

function openAdminPanel() {
    // Create admin modal if it doesn't exist
    if (!document.getElementById('adminModal')) {
        createAdminModal();
    }
    
    // Show admin panel
    const adminModal = document.getElementById('adminModal');
    if (adminModal) {
        adminModal.classList.remove('hidden');
        renderAdminUsers();
        renderAdminGroups();
        renderAdminEvents();
        refreshAdminOverview();
    }
}

function refreshAdminOverview() {
    const values = {
        adminTotalUsers: AppState.users.length,
        adminTotalGroups: AppState.groups.length,
        adminTotalEvents: AppState.events.length
    };
    Object.entries(values).forEach(([id, value]) => {
        const node = document.getElementById(id);
        if (node) node.textContent = value;
    });
}

function createAdminModal() {
    const portalSettings = JSON.parse(localStorage.getItem('campusPortalSettings') || '{}');
    const modalHTML = `
    <div class="modal-overlay modal-admin hidden" id="adminModal">
        <div class="modal-content modal-admin-panel">
            <button class="modal-close" id="adminClose">&times;</button>
            <h2 class="modal-title">Admin Dashboard</h2>
            
            <div class="admin-tabs">
                <button class="tab-btn active" data-tab="overview">Overview</button>
                <button class="tab-btn" data-tab="users">Users</button>
                <button class="tab-btn" data-tab="groups">Groups</button>
                <button class="tab-btn" data-tab="events">Events</button>
                <button class="tab-btn" data-tab="settings">Settings</button>
            </div>
            
            <div class="admin-content">
                <!-- Overview Tab -->
                <div class="admin-tab-content active" id="overviewTab">
                    <div class="stats-grid admin-stats">
                        <div class="stat-card">
                            <span class="stat-number" id="adminTotalUsers">${AppState.users.length}</span>
                            <span class="stat-label">Total Users</span>
                        </div>
                        <div class="stat-card">
                            <span class="stat-number" id="adminTotalGroups">${AppState.groups.length}</span>
                            <span class="stat-label">Total Groups</span>
                        </div>
                        <div class="stat-card">
                            <span class="stat-number" id="adminTotalEvents">${AppState.events.length}</span>
                            <span class="stat-label">Total Events</span>
                        </div>
                    </div>
                    
                    <h3>Quick Actions</h3>
                    <div class="quick-actions-grid">
                        <button class="btn-primary" onclick="openAddEventModal()">+ Add Event</button>
                        <button class="btn-secondary" onclick="openAddGroupModal()">+ Add Group</button>
                        <button class="btn-tertiary" onclick="document.querySelector('#adminModal [data-tab=users]').click()">View members</button>
                    </div>
                </div>
                
                <!-- Users Tab -->
                <div class="admin-tab-content" id="usersTab">
                    <div class="users-list" id="adminUsersList"></div>
                </div>
                
                <!-- Groups Tab -->
                <div class="admin-tab-content" id="groupsTab">
                    <div class="groups-admin-list" id="adminGroupsList"></div>
                </div>
                
                <!-- Events Tab -->
                <div class="admin-tab-content" id="eventsTab">
                    <div class="events-admin-list" id="adminEventsList"></div>
                </div>
                
                <!-- Settings Tab -->
                <div class="admin-tab-content" id="settingsTab">
                    <h3>Portal Settings</h3>
                    <form class="settings-form">
                        <div class="form-group">
                            <label for="portalName">Portal Name</label>
                            <input type="text" id="portalName" value="CampusConnect" required>
                        </div>
                        <div class="form-group">
                            <label for="portalTagline">Tagline</label>
                            <input type="text" id="portalTagline" value="Your gateway to the student community">
                        </div>
                        <div class="form-group">
                            <label for="supportEmail">Support Email</label>
                            <input type="email" id="supportEmail" value="support@campusconnect.edu">
                        </div>
                        <button type="submit" class="btn-primary btn-full">Save Settings</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    
    <style>
        .modal-admin-panel { max-width: 900px; }
        
        .admin-tabs { display: flex; gap: 0.5em; margin-bottom: 2em; border-bottom: 2px solid var(--light); padding-bottom: 0.5em; }
        
        .tab-btn { padding: 0.75em 1.25em; background: transparent; border: none; font-weight: 600; color: var(--gray); cursor: pointer; border-radius: var(--radius-sm); transition: var(--transition-fast); }
        
        .tab-btn:hover { background: var(--light); color: var(--dark); }
        
        .tab-btn.active { background: var(--primary); color: white; }
        
        .admin-tab-content { display: none; }
        
        .admin-tab-content.active { display: block; }
        
        .users-list, .groups-admin-list, .events-admin-list { display: grid; gap: 1rem; }
        
        .user-card, .group-admin-card, .event-admin-card { background: white; border-radius: var(--radius); padding: 1.5em; box-shadow: var(--shadow-sm); }
        
        .user-header { display: flex; align-items: center; gap: 1em; margin-bottom: 0.75em; }
        
        .user-avatar { width: 50px; height: 50px; flex: 0 0 50px; border-radius: 50%; object-fit: cover; object-position: center; }
        
        .user-info h4 { margin-bottom: 0.25em; }
        
        .user-info p { color: var(--gray); font-size: 0.875rem; }
    </style>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    if (portalSettings.name) document.getElementById('portalName').value = portalSettings.name;
    if (portalSettings.tagline) document.getElementById('portalTagline').value = portalSettings.tagline;
    if (portalSettings.supportEmail) document.getElementById('supportEmail').value = portalSettings.supportEmail;
}

// Tab switching for admin panel
// ========================================
// Additional Admin Functions
// ========================================

function renderAdminUsers() {
    const container = document.getElementById('adminUsersList');
    if (container) {
        container.innerHTML = AppState.users.map(user => `
            <div class="user-card">
                <div class="user-header">
                    <img src="${escapeText(user.avatar || getInitialsAvatar(user.name))}" class="user-avatar" alt="${escapeText(user.name)} avatar" loading="lazy" decoding="async">
                    <div class="user-info">
                        <h4>${escapeText(user.name)}</h4>
                        <p>${escapeText(user.email)} · ${escapeText(user.role)}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderAdminEvents() {
    const container = document.getElementById('adminEventsList');
    if (container) {
        container.innerHTML = AppState.events.map(event => {
            const dateObj = new Date(event.date);
            return `
                <div class="event-admin-card">
                    <h4>${event.title}</h4>
                    <p>${dateObj.toLocaleDateString()} · ${event.location}</p>
                    <button class="btn-secondary" onclick="deleteEvent(${event.id})">Remove event</button>
                </div>
            `;
        }).join('');
    }
}

function deleteEvent(eventId) {
    const event = AppState.events.find(item => item.id === eventId);
    AppState.events = AppState.events.filter(item => item.id !== eventId);
    AppState.save();
    renderEvents();
    renderAdminEvents();
    refreshAdminOverview();
    if (event) logPortalActivity(`Removed event: ${event.title}`, 'admin');
    showToast('Event removed.');
}

function editGroup(groupId) {
    // Find and update group
    const group = AppState.groups.find(g => g.id === groupId);
    if (group) {
        const newName = prompt('Edit group name:', group.name);
        if (newName) {
            group.name = newName;
            AppState.save();
            renderGroups();
            refreshAdminOverview();
            logPortalActivity(`Updated community: ${group.name}`, 'admin');
            showToast('Group updated!');
        }
    }
}

function deleteGroup(groupId) {
    const confirmDelete = confirm('Delete this group?');
    if (confirmDelete) {
        const removed = AppState.groups.find(group => group.id === groupId);
        AppState.groups = AppState.groups.filter(g => g.id !== groupId);
        AppState.save();
        renderGroups();
        refreshAdminOverview();
        if (removed) logPortalActivity(`Removed community: ${removed.name}`, 'admin');
        showToast('Group deleted!');
    }
}

// ========================================
// Export for Global Access
// ========================================

window.App = {
    AppState,
    elements,
    showToast,
    openLoginModal,
    openRegisterModal,
    openAddEventModal,
    openAddGroupModal,
    openAdminPanel,
    editGroup,
    deleteGroup,
    renderAdminUsers,
    renderAdminEvents,
    filterContent,
    toggleDarkMode,
    applyDarkMode
};
window.switchAuthView = switchAuthView;

console.log('CampusConnect initialized successfully!');

