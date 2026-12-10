require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();

// Prevent process crash from unhandled async errors or puppeteer disconnects
process.on('uncaughtException', (err) => {
    console.error('[Global Uncaught Exception]:', err?.message || err);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('[Global Unhandled Rejection]:', reason?.message || reason);
});

// Connect Mongoose
if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log('❌ MongoDB Connect Error:', err));
}
// Class notifications cron disabled: ONLY official BEU notices are allowed
// const startDailyCron = require('./cron/dailyNotifier');
// startDailyCron();

// Start daily cron job to fetch hackathons
const { startHackathonCron } = require('./cron/hackathonFetcher');
startHackathonCron();

// Start BEU Notification Scraper & AI Auto-Broadcaster (Gemini 2.5 Flash + WhatsApp)
const { initBeuBroadcaster, syncBeuAndBroadcast } = require('./cron/beuAutoBroadcaster');
initBeuBroadcaster();

// Start WhatsApp Bot Session (only starts headless browser if explicitly enabled or via Admin UI)
const whatsappBotService = require('./services/whatsappBotService');
if (process.env.ENABLE_WHATSAPP_BOT === 'true') {
    whatsappBotService.start().catch(err => console.warn('[WhatsApp Bot Auto-Start]:', err.message));
}

// Removed route to place it below CORS middleware

// 1. APP VERSION & BLOCKED BINARY DOWNLOADS (Hosted on Google Drive to save Render bandwidth)
app.get('/api/app-version', (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Content-Type', 'application/json');
    res.json({
        latestVersionCode: 1,
        latestVersionName: "1.0",
        minRequiredVersionCode: 1,
        forceUpdate: false,
        apkUrl: "",
        directApkUrl: "",
        title: "Update Available! 🚀",
        message: "Naya version (v1.0) aa gaya hai! BEU official notices aur naye features paane ke liye abhi update karein."
    });
});

app.get(['/api/download-apk', '/api/download-windows', '/:filename.apk', '/admin-assets/:filename.apk'], (req, res) => {
    res.status(410).json({ error: 'Direct binary downloads removed from server to save bandwidth. Please use the Google Drive link.' });
});

// GOOGLE ADSENSE, ADMOB & SEARCH ENGINE CRAWLER ROUTES (HIGHEST PRIORITY)
app.get(['/ads.txt', '/app-ads.txt'], (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('google.com, pub-4005389118070865, DIRECT, f08c47fec0942fa0\n');
});

app.get('/robots.txt', (req, res) => {
    const robotsPath = path.join(__dirname, 'public', 'robots.txt');
    if (fs.existsSync(robotsPath)) {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        return res.sendFile(robotsPath);
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send("User-agent: *\nAllow: /\nDisallow: /p/\nDisallow: /dashboard/\nDisallow: /admin\nDisallow: /api/\nDisallow: /search/\nDisallow: /*?*\n\nUser-agent: Googlebot\nAllow: /\nDisallow: /p/\nDisallow: /dashboard/\nDisallow: /api/\nDisallow: /search/\nDisallow: /*?*\n\nUser-agent: Mediapartners-Google\nAllow: /\n\nSitemap: https://www.apnacollegebihar.online/sitemap.xml\n");
});

const { publicLimiter, authenticatedLimiter } = require('./middleware/rateLimiter');
const { protect, adminOnly } = require('./middleware/authMiddleware');
const { errorHandler, asyncHandler } = require('./middleware/errorHandler');

// 2. Middleware
app.use(helmet({
  crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" }
}));
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(compression());
app.use(express.json());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-user-email', 'x-admin-secret', 'x-founder-auth']
}));

// Apply moderate public rate limiting by default on API endpoints
app.use('/api/', publicLimiter);

// 3. Static Files (Block heavy binaries/large PDFs + enable 7-day browser caching)
const publicPath = path.join(__dirname, 'public');
app.use((req, res, next) => {
    if (/\.(apk|exe|zip|aab|tar\.gz|dmg|appimage)$/i.test(req.path) || req.path === '/data/PROS_UGEAC26.pdf') {
        return res.status(410).json({ error: 'File moved to Google Drive to save server bandwidth.' });
    }
    next();
});
app.use(express.static(publicPath, { maxAge: '7d', etag: true }));

// SHORTLINK REDIRECT ROUTE (Direct & Fast 302 Redirect to YouTube / target)
app.get('/p/:shortId', async (req, res, next) => {
    try {
        const { shortId } = req.params;
        if (!shortId || !/^[a-zA-Z0-9_\-]{1,64}$/.test(shortId)) {
            return next();
        }
        const adminSdk = require('./firebaseAdmin');
        if (adminSdk && adminSdk.apps && adminSdk.apps.length) {
            const db = adminSdk.firestore();
            const docSnap = await db.collection('shortlinks').doc(shortId).get();
            if (docSnap.exists && docSnap.data().longUrl) {
                return res.redirect(302, docSnap.data().longUrl);
            }
        }
    } catch (err) {
        console.error('Error resolving shortlink redirect:', err.message);
    }
    next();
});

// SHORTLINK API LOOKUP (For Client SPA / fallback)
app.get('/api/shortlinks/:shortId', asyncHandler(async (req, res) => {
    const { shortId } = req.params;
    if (!shortId || !/^[a-zA-Z0-9_\-]{1,64}$/.test(shortId)) {
        return res.status(400).json({ success: false, message: 'Invalid shortlink identifier format' });
    }
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Service temporarily unavailable' });
    }
    const db = adminSdk.firestore();
    const docSnap = await db.collection('shortlinks').doc(shortId).get();
    if (docSnap.exists && docSnap.data().longUrl) {
        return res.json({ success: true, longUrl: docSnap.data().longUrl });
    }
    return res.status(404).json({ success: false, message: 'Shortlink not found' });
}));

// 4. API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/documents', require('./routes/documentRoutes'));
app.use('/api/mentorship', require('./routes/mentorshipRoutes'));
app.use('/api/beu', require('./routes/beuRoutes'));

// Manual Sync Endpoint for BEU Scraper (with AI WhatsApp pipeline)
app.post('/api/admin/sync-beu', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const result = await syncBeuAndBroadcast();
    if (result && result.success) {
        res.json({ success: true, message: `Synced successfully! Found ${result.newCount} new notices, processed ${result.aiCount} AI captions.` });
    } else {
        res.status(500).json({ success: false, message: 'Sync failed to complete' });
    }
}));
app.use('/api/tasks', require('./routes/taskRoutes'));

// 5. Health Check & Debug (Without Information Leakage)
app.get('/_health', (req, res) => res.json({ status: 'ok', serverTime: new Date() }));

// Redirect 127.0.0.1 browser visits to localhost so Firebase Auth authorized domain works automatically
app.use((req, res, next) => {
    if (req.method === 'GET' && req.hostname === '127.0.0.1' && !req.path.startsWith('/api/')) {
        return res.redirect(302, `http://localhost:${process.env.PORT || 5000}${req.originalUrl}`);
    }
    next();
});

let cachedPyqDocs = null;
let cachedPyqTime = 0;
app.get('/api/pyq-docs', async (req, res) => {
    try {
        if (cachedPyqDocs && Date.now() - cachedPyqTime < 60 * 60 * 1000) {
            return res.json({ success: true, docs: cachedPyqDocs });
        }
        const snap = await admin.firestore().collection('documents').where('category', '==', 'PYQ').get();
        cachedPyqDocs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        cachedPyqTime = Date.now();
        res.json({ success: true, docs: cachedPyqDocs });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});
app.get('/_debug', (req, res) => {
    const downloadsExist = fs.existsSync(path.join(__dirname, 'downloads'));
    const apkExists = fs.existsSync(path.join(__dirname, 'downloads', 'ACB.apk'));
    // Never leak __dirname or internal paths
    res.json({ downloadsExist, apkExists, status: 'operational' });
});


// 5.1 Dynamic 10/10 Sitemap Generator
const admin = require('./firebaseAdmin');
let cachedSitemap = null;
let sitemapCacheTime = 0;

app.get('/sitemap.xml', async (req, res) => {
    res.header('Content-Type', 'application/xml');
    const staticSitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
    if (fs.existsSync(staticSitemapPath)) {
        return res.sendFile(staticSitemapPath);
    }
    
    // Serve from cache if it is less than 12 hours old
    if (cachedSitemap && (Date.now() - sitemapCacheTime < 12 * 60 * 60 * 1000)) {
        return res.send(cachedSitemap);
    }

    try {
        let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Core Pages -->
  <url><loc>https://apnacollegebihar.online/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>https://apnacollegebihar.online/notes</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://apnacollegebihar.online/pyq</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://apnacollegebihar.online/syllabus</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://apnacollegebihar.online/cgpa</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://apnacollegebihar.online/ugeac-predictor</loc><changefreq>yearly</changefreq><priority>0.9</priority></url>
  <url><loc>https://apnacollegebihar.online/blog</loc><changefreq>daily</changefreq><priority>0.95</priority></url>
  <url><loc>https://apnacollegebihar.online/about</loc><changefreq>monthly</changefreq><priority>0.85</priority></url>
  <url><loc>https://apnacollegebihar.online/contact</loc><changefreq>monthly</changefreq><priority>0.85</priority></url>
  <url><loc>https://apnacollegebihar.online/privacy-policy</loc><changefreq>monthly</changefreq><priority>0.85</priority></url>
  <url><loc>https://apnacollegebihar.online/terms</loc><changefreq>monthly</changefreq><priority>0.75</priority></url>
  <url><loc>https://apnacollegebihar.online/disclaimer</loc><changefreq>monthly</changefreq><priority>0.75</priority></url>`;

        // Fetch dynamic routes from Firestore
        if (admin && admin.firestore) {
            const db = admin.firestore();
            const docsSnap = await db.collection('documents').get();
            
            const branches = new Set();
            const branchSemesters = new Set();
            
            docsSnap.forEach(doc => {
                const data = doc.data();
                if (data.branch) {
                    const b = data.branch.toLowerCase();
                    branches.add(b);
                    if (data.semester) {
                        branchSemesters.add(`${b}/${data.semester}`);
                    }
                }
            });

            // Add branch pages
            branches.forEach(branch => {
                sitemap += `\n  <url><loc>https://apnacollegebihar.online/notes/${branch}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
                sitemap += `\n  <url><loc>https://apnacollegebihar.online/pyq/${branch}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
                sitemap += `\n  <url><loc>https://apnacollegebihar.online/syllabus/${branch}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`;
            });

            // Add branch+semester pages
            branchSemesters.forEach(bs => {
                sitemap += `\n  <url><loc>https://apnacollegebihar.online/notes/${bs}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`;
                sitemap += `\n  <url><loc>https://apnacollegebihar.online/pyq/${bs}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`;
            });
        }

        sitemap += `\n</urlset>`;
        
        cachedSitemap = sitemap;
        sitemapCacheTime = Date.now();
        
        res.send(sitemap);
    } catch (err) {
        console.error("Sitemap generation error:", err);
        // Fallback to basic static sitemap
        res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://apnacollegebihar.online/</loc><priority>1.0</priority></url></urlset>`);
    }
});

// 5.3 PUBLIC CACHED HOME DATA (Eliminates 95% of client Firestore reads)
let homeDataCache = null;
let homeDataCacheTime = 0;
const HOME_CACHE_TTL = 10 * 60 * 1000; // 10 minutes in-memory cache

app.get('/api/public/home-stats', asyncHandler(async (req, res) => {
    const now = Date.now();
    if (homeDataCache && (now - homeDataCacheTime < HOME_CACHE_TTL)) {
        return res.json({ success: true, ...homeDataCache, cached: true });
    }

    try {
        const adminSdk = require('./firebaseAdmin');
        let localNoticesList = [];
        try {
            const { loadLocalNotices } = require('./cron/beuAutoBroadcaster');
            const localNotices = loadLocalNotices();
            localNoticesList = Object.entries(localNotices)
                .filter(([key]) => key !== '_meta')
                .map(([, val]) => val);
            localNoticesList.sort((a, b) => {
                const timeA = new Date(a.date || a.noticedate || a.createdAt || 0).getTime() || 0;
                const timeB = new Date(b.date || b.noticedate || b.createdAt || 0).getTime() || 0;
                if (timeB !== timeA) return timeB - timeA;
                const numA = Number(String(a.id).replace(/\D/g, '')) || 0;
                const numB = Number(String(b.id).replace(/\D/g, '')) || 0;
                return numB - numA;
            });
        } catch (e) {
            console.warn('Error reading local notices for home-stats:', e.message);
        }

        if (!adminSdk || !adminSdk.apps.length) {
            if (homeDataCache) return res.json({ success: true, ...homeDataCache, cached: true });
            return res.json({
                success: true,
                stats: { notes: 244, pyqs: 13, users: 272, colleges: 38, groups: 0 },
                donors: [],
                notices: localNoticesList.slice(0, 15)
            });
        }
        const db = adminSdk.firestore();

        const [metaSnap, donorsSnap, noticesSnap, usersCountSnap, groupsCountSnap] = await Promise.all([
            db.collection('documents').doc('unique_counts_metadata').get().catch(() => null),
            db.collection('donors').orderBy('amount', 'desc').limit(4).get().catch(() => ({ docs: [] })),
            db.collection('beu_notifications').limit(15).get().catch(() => ({ docs: [] })),
            db.collection('users').count().get().catch(() => null),
            db.collection('groups').count().get().catch(() => null)
        ]);

        const metaData = (metaSnap && metaSnap.exists) ? metaSnap.data() : {};
        const donors = donorsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const fsNotices = noticesSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const notices = localNoticesList.length > 0 ? localNoticesList.slice(0, 15) : fsNotices;
        const rawUsersCount = (usersCountSnap && usersCountSnap.data) ? usersCountSnap.data().count : (metaData.totalUsersCount || 272);
        const groupsCount = (groupsCountSnap && groupsCountSnap.data) ? groupsCountSnap.data().count : 0;

        let uniqueNotesCount = metaData.uniqueNotesCount;
        let uniquePyqsCount = metaData.uniquePyqsCount;

        // Fallback compute deduplicated unique counts across branches if not present
        if (!uniqueNotesCount || !uniquePyqsCount) {
            try {
                const docsSnap = await db.collection('documents').where('type', '==', 'file').select('category', 'fileUrl').get();
                const notesSet = new Set();
                const pyqSet = new Set();
                docsSnap.forEach(d => {
                    const data = d.data();
                    if (data.fileUrl) {
                        if (data.category === 'NOTES') notesSet.add(data.fileUrl.trim());
                        else if (data.category === 'PYQ') pyqSet.add(data.fileUrl.trim());
                    }
                });
                uniqueNotesCount = notesSet.size || 244;
                uniquePyqsCount = pyqSet.size || 13;
            } catch (_) {
                uniqueNotesCount = 244;
                uniquePyqsCount = 13;
            }
        }

        homeDataCache = {
            stats: {
                notes: uniqueNotesCount,
                pyqs: uniquePyqsCount,
                users: rawUsersCount,
                colleges: 38,
                groups: groupsCount
            },
            donors,
            notices
        };
        homeDataCacheTime = now;

        res.json({ success: true, ...homeDataCache, cached: false });
    } catch (err) {
        console.error('Home stats caching error:', err.message);
        if (homeDataCache) {
            return res.json({ success: true, ...homeDataCache, cached: true });
        }
        let fallbackNotices = [];
        try {
            const { loadLocalNotices } = require('./cron/beuAutoBroadcaster');
            const localNotices = loadLocalNotices();
            fallbackNotices = Object.entries(localNotices)
                .filter(([key]) => key !== '_meta')
                .map(([, val]) => val)
                .slice(0, 15);
        } catch (_) {}
        res.json({
            success: true,
            stats: { notes: 244, pyqs: 13, users: 272, colleges: 38, groups: 0 },
            donors: [],
            notices: fallbackNotices
        });
    }
}));

// 5.4 ADMIN STATS & HUB API (Direct Firestore Admin SDK)
app.get('/api/admin/stats', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Authentication service temporarily unavailable' });
    }
    const db = adminSdk.firestore();

    const [usersSnap, groupsSnap, GroupsSnap, docsSnap] = await Promise.all([
        db.collection('users').get().catch(() => ({ size: 0, docs: [] })),
        db.collection('groups').get().catch(() => ({ size: 0, docs: [] })),
        db.collection('Groups').get().catch(() => ({ size: 0, docs: [] })),
        db.collection('documents').get().catch(() => ({ size: 0, docs: [] }))
    ]);

    const users = usersSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    const groupMap = new Map();
    groupsSnap.docs.forEach(d => groupMap.set(d.id, { id: d.id, ...d.data() }));
    GroupsSnap.docs.forEach(d => {
        const dData = d.data();
        groupMap.set(d.id, {
            id: d.id,
            ...dData,
            name: dData.name || dData.groupName || 'Study Hub',
            code: dData.code || dData.groupCode || 'N/A',
            memberCount: dData.memberCount || (Array.isArray(dData.members) ? dData.members.length : 1)
        });
    });
    const groups = Array.from(groupMap.values());

    const totalUsers = users.length;
    const adminsCount = users.filter(u => u.role === 'ADMIN' || u.role === 'SUPER_ADMIN').length;
    const scholarsCount = users.filter(u => u.role !== 'ADMIN' && u.role !== 'SUPER_ADMIN').length;

    res.json({
        success: true,
        stats: {
            scholars: scholarsCount || totalUsers,
            totalUsers,
            groups: groups.length,
            docs: docsSnap.size,
            admins: Math.max(1, adminsCount)
        },
        users,
        groups
    });
}));

app.get('/api/admin/groups', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Service unavailable' });
    }
    const db = adminSdk.firestore();
    const [groupsSnap, GroupsSnap] = await Promise.all([
        db.collection('groups').get().catch(() => ({ docs: [] })),
        db.collection('Groups').get().catch(() => ({ docs: [] }))
    ]);

    const groupMap = new Map();
    groupsSnap.docs.forEach(d => groupMap.set(d.id, { id: d.id, ...d.data() }));
    GroupsSnap.docs.forEach(d => {
        const dData = d.data();
        groupMap.set(d.id, {
            id: d.id,
            ...dData,
            name: dData.name || dData.groupName || 'Study Hub',
            code: dData.code || dData.groupCode || 'N/A',
            memberCount: dData.memberCount || (Array.isArray(dData.members) ? dData.members.length : 1)
        });
    });
    res.json({ success: true, count: groupMap.size, groups: Array.from(groupMap.values()) });
}));

// 5.5 ADMIN USERS MANAGEMENT API (Protected - Admin Only)
app.get('/api/admin/users', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Authentication service temporarily unavailable' });
    }
    const db = adminSdk.firestore();

    const userMap = new Map();

    // 1. Fetch Firestore user documents
    const firestoreUsersSnap = await db.collection('users').get().catch(() => null);
    if (firestoreUsersSnap && !firestoreUsersSnap.empty) {
        firestoreUsersSnap.docs.forEach(d => {
            const data = d.data();
            const email = (data.email || '').toLowerCase();
            const isFounder = email === 'prince8694@gmail.com' || email === 'prince86944@gmail.com';
            const userObj = {
                id: d.id,
                uid: data.uid || d.id,
                ...data,
                role: isFounder ? 'SUPER_ADMIN' : (data.role || 'STUDENT')
            };
            userMap.set(d.id, userObj);
            if (data.uid) userMap.set(data.uid, userObj);
            if (email) userMap.set(email, userObj);
        });
    }

    // 2. Fetch Firebase Auth users to catch any new user whose document wasn't created yet
    try {
        const authUsers = [];
        let pageToken;
        do {
            const result = await adminSdk.auth().listUsers(1000, pageToken);
            authUsers.push(...result.users);
            pageToken = result.pageToken;
        } while (pageToken);

        const missingInFirestore = [];
        for (const u of authUsers) {
            const email = (u.email || '').toLowerCase();
            const existing = userMap.get(u.uid) || (email ? userMap.get(email) : null);
            const isFounder = email === 'prince8694@gmail.com' || email === 'prince86944@gmail.com';

            if (!existing) {
                const newUserObj = {
                    id: u.uid,
                    uid: u.uid,
                    email: u.email || '',
                    name: u.displayName || (u.email ? u.email.split('@')[0] : 'Scholar'),
                    role: isFounder ? 'SUPER_ADMIN' : 'STUDENT',
                    createdAt: u.metadata?.creationTime ? new Date(u.metadata.creationTime) : new Date(),
                    lastLogin: u.metadata?.lastSignInTime ? new Date(u.metadata.lastSignInTime) : new Date()
                };
                if (u.phoneNumber) {
                    newUserObj.phone = u.phoneNumber;
                }
                userMap.set(u.uid, newUserObj);
                missingInFirestore.push(newUserObj);
            } else {
                if (!existing.createdAt && u.metadata?.creationTime) {
                    existing.createdAt = new Date(u.metadata.creationTime);
                }
                if (!existing.lastLogin && u.metadata?.lastSignInTime) {
                    existing.lastLogin = new Date(u.metadata.lastSignInTime);
                }
            }
        }

        // Auto-persist missing users to Firestore in background
        if (missingInFirestore.length > 0) {
            (async () => {
                try {
                    const batch = db.batch();
                    missingInFirestore.slice(0, 450).forEach(u => {
                        batch.set(db.collection('users').doc(u.uid), u, { merge: true });
                    });
                    await batch.commit();
                } catch (bErr) {
                    console.warn('[Auto-Sync Missing Users Warning]:', bErr.message);
                }
            })();
        }
    } catch (authErr) {
        console.warn('[Admin SDK listUsers error]:', authErr.message);
    }

    // Deduplicate by UID
    const finalMap = new Map();
    userMap.forEach((u) => {
        finalMap.set(u.uid || u.id, u);
    });

    const usersList = Array.from(finalMap.values());
    res.json({ success: true, count: usersList.length, users: usersList });
}));

app.post('/api/admin/sync-users', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Authentication service temporarily unavailable' });
    }
    const db = adminSdk.firestore();
    const authUsers = [];
    let pageToken;
    do {
        const result = await adminSdk.auth().listUsers(1000, pageToken);
        authUsers.push(...result.users);
        pageToken = result.pageToken;
    } while (pageToken);

    // Read mentorship students to enrich missing profiles
    let mentorshipStudents = [];
    try {
        const mSnap = await db.collection('mentorship').doc('data').get();
        if (mSnap.exists) {
            mentorshipStudents = mSnap.data().students || [];
        }
    } catch (_) {}

    const batchSize = 400;
    let batch = db.batch();
    let count = 0;

    for (const u of authUsers) {
        const isFounder = u.email === 'prince8694@gmail.com' || u.email === 'prince86944@gmail.com';
        const userDocRef = db.collection('users').doc(u.uid);
        const data = {
            uid: u.uid,
            email: u.email || '',
            name: u.displayName || 'Scholar',
            role: isFounder ? 'SUPER_ADMIN' : 'STUDENT',
            createdAt: u.metadata.creationTime ? new Date(u.metadata.creationTime) : new Date(),
            lastLogin: u.metadata.lastSignInTime ? new Date(u.metadata.lastSignInTime) : new Date()
        };
        if (u.phoneNumber) {
            data.phone = u.phoneNumber;
        }

        // Cross-reference with mentorship records if available
        if (u.email) {
            const mMatch = mentorshipStudents.find(s => s.email && s.email.toLowerCase().trim() === u.email.toLowerCase().trim());
            if (mMatch) {
                if (mMatch.whatsapp && !data.phone) data.phone = mMatch.whatsapp;
                if (mMatch.college) data.collegeName = mMatch.college;
                if (mMatch.branch) data.branch = mMatch.branch;
            }
        }

        batch.set(userDocRef, data, { merge: true });
        count++;
        if (count % batchSize === 0) {
            await batch.commit();
            batch = db.batch();
        }
    }
    if (count % batchSize !== 0) {
        await batch.commit();
    }

    res.json({ success: true, message: `Synced ${count} users successfully!`, count });
}));

// 5.6 Admin Direct Phone Update (Bypasses any client Firestore permissions/quota)
app.post('/api/admin/update-user-phone', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const { uid, phone } = req.body;
    if (!uid) {
        return res.status(400).json({ success: false, message: 'UID is required' });
    }
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Firebase Admin SDK unavailable' });
    }
    const cleanPhone = String(phone || '').replace(/\D/g, '').trim();
    await adminSdk.firestore().collection('users').doc(uid).set({
        phone: cleanPhone,
        updatedAt: new Date()
    }, { merge: true });

    res.json({ success: true, message: 'Phone updated successfully', phone: cleanPhone });
}));

app.post('/api/admin/update-user-academics', protect, adminOnly, authenticatedLimiter, asyncHandler(async (req, res) => {
    const { uid, collegeName, branch, district, dob, phone } = req.body;
    if (!uid) {
        return res.status(400).json({ success: false, message: 'UID is required' });
    }
    const adminSdk = require('./firebaseAdmin');
    if (!adminSdk || !adminSdk.apps.length) {
        return res.status(503).json({ success: false, message: 'Firebase Admin SDK unavailable' });
    }
    const updateData = { updatedAt: new Date() };
    if (collegeName !== undefined) updateData.collegeName = String(collegeName).trim();
    if (branch !== undefined) updateData.branch = String(branch).trim();
    if (district !== undefined) updateData.district = String(district).trim();
    if (dob !== undefined) updateData.dob = String(dob).trim();
    if (phone !== undefined) {
        const cleanPhone = String(phone).replace(/\D/g, '').trim();
        if (cleanPhone) updateData.phone = cleanPhone;
    }
    await adminSdk.firestore().collection('users').doc(uid).set(updateData, { merge: true });

    res.json({ success: true, message: 'Academic details updated successfully', data: updateData });
}));

// Unhandled API routes catch-all to prevent falling through to SPA HTML
app.all('/api/*', (req, res) => {
    res.status(404).json({ success: false, message: 'Requested API endpoint not found.' });
});

// 5.9 Permanently Purge Legacy Cutoff / Doorway Pages (HTTP 410 Gone Signals Google to Drop Them Immediately)
app.use((req, res, next) => {
    const p = req.path.toLowerCase();
    if (
        p.includes('cutoff') ||
        p.startsWith('/colleges-at-') ||
        p.startsWith('/bihar-engineering-college-list') ||
        p.startsWith('/bihar-engineering-counselling') ||
        p.startsWith('/beu-patna-syllabus') ||
        p.startsWith('/beu-notes-download') ||
        p.startsWith('/beu-sgpa-cgpa-calculator')
    ) {
        return res.status(410).set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow'
        }).send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>410 Gone - Page Permanently Removed</title><meta name="robots" content="noindex, nofollow" /></head><body style="font-family:sans-serif;text-align:center;padding:50px;"><h1>410 Gone</h1><p>This legacy doorway page has been permanently removed.</p><p><a href="/">Return to Apna College Bihar Homepage</a></p></body></html>`);
    }
    next();
});

// 6. SPA Catch-all with Dynamic SEO (auto-refreshes when index.html is rebuilt)
let cachedHtml = null;
let cachedHtmlMtime = 0;
app.get('*', (req, res) => {
    const indexPath = path.join(publicPath, 'index.html');
    if (fs.existsSync(indexPath)) {
        const mtime = fs.statSync(indexPath).mtimeMs;
        if (!cachedHtml || mtime !== cachedHtmlMtime) {
            cachedHtml = fs.readFileSync(indexPath, 'utf8');
            cachedHtmlMtime = mtime;
        }
    }
    
    if (cachedHtml) {
        let html = cachedHtml;
        const urlPath = req.path;

        let title = 'Apna College Bihar | The Largest Engineering Hub';
        let description = "Join Bihar's largest engineering community. Free B.Tech Notes, PYQs, BEU Syllabus, CGPA Calculator, and UGEAC Predictor.";
        let keywords = 'Apna College Bihar, BEU Notes, BEU PYQ, Bihar Engineering, B.Tech syllabus, CGPA Calculator, UGEAC';

        if (urlPath.startsWith('/search/')) {
            let keyword = urlPath.replace('/search/', '').replace(/-/g, ' ').trim();
            if (keyword) {
                keyword = decodeURIComponent(keyword).toUpperCase();
                title = `${keyword} B.Tech Notes & PYQ Download | Apna College Bihar`;
                description = `Download free ${keyword} study material, previous year questions (PYQ), and notes for Bihar Engineering University (BEU) students.`;
                keywords = `${keyword}, ${keyword} BEU, ${keyword} notes, ${keyword} PYQ, Bihar Engineering`;
            }
        } else if (urlPath.startsWith('/notes')) {
            title = 'BEU B.Tech Notes (All Branches & Semesters) | Apna College Bihar';
            description = 'Download free handwritten and digital B.Tech notes for all branches (CSE, Civil, Mechanical, EE) and semesters of Bihar Engineering University.';
            keywords = 'BEU notes, B.Tech notes pdf, Bihar engineering notes, CSE notes, Civil notes';
        } else if (urlPath.startsWith('/pyq')) {
            title = 'BEU Previous Year Questions (PYQ) Bank | Apna College Bihar';
            description = 'Access the largest collection of BEU Previous Year Question papers (PYQs) for all B.Tech semesters and subjects.';
            keywords = 'BEU PYQ, Bihar Engineering Question Bank, B.Tech previous year questions, AKU PYQ';
        } else if (urlPath.startsWith('/syllabus')) {
            title = 'BEU B.Tech Latest Syllabus 2026 | Apna College Bihar';
            description = 'Check and download the latest revised B.Tech syllabus for Bihar Engineering University (BEU/AKU) for all branches and semesters.';
            keywords = 'BEU syllabus, B.Tech syllabus Bihar, CSE syllabus BEU, Civil syllabus BEU';
        } else if (urlPath.startsWith('/cgpa')) {
            title = 'BEU CGPA to Percentage Calculator | Apna College Bihar';
            description = 'Calculate your BEU B.Tech CGPA and convert it to percentage instantly with our accurate BEU CGPA Calculator.';
            keywords = 'BEU CGPA calculator, CGPA to percentage BEU, Bihar Engineering CGPA';
        } else if (urlPath.startsWith('/ugeac-predictor')) {
            title = 'UGEAC College Predictor 2026 | Apna College Bihar';
            description = 'Predict your Bihar Engineering College based on your JEE Main Rank/Percentile using the UGEAC Counsellor and Predictor tool.';
            keywords = 'UGEAC Predictor, Bihar Engineering College Predictor, BCECE UGEAC, JEE Main Bihar';
        } else if (urlPath.startsWith('/hackathons')) {
            title = 'Live Hackathons & Tech Events | Apna College Bihar';
            description = 'Discover the latest live hackathons, coding competitions, and tech events happening across India and globally for engineering students.';
            keywords = 'Hackathons, coding competitions, tech events, engineering hackathon';
        }

        // Inject into HTML
        html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
        html = html.replace(/<meta name="description" content=".*?"/i, `<meta name="description" content="${description}"`);
        
        if (!html.includes('<meta name="description"')) {
            html = html.replace('</title>', `</title>\n   <meta name="description" content="${description}" />\n   <meta name="keywords" content="${keywords}" />`);
        } else {
            html = html.replace('</title>', `</title>\n   <meta name="keywords" content="${keywords}" />`);
        }

        res.send(html);
    } else {
        res.status(404).send("Frontend assets missing.");
    }
});

// Centralized Error Handling Middleware (Catches all sync/async errors and prevents data leakage)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    
    // Initialize Scrapers (Others)
    try {
        // any other scrapers if needed
    } catch (err) {
        console.error('Failed to initialize scrapers:', err.message);
    }
    
    // Render Keep-Alive - ping self every 8 minutes to prevent Render free instance from sleeping
    const selfUrl = process.env.RENDER_EXTERNAL_URL || 'https://apna-college-bihar-6-i1fb.onrender.com';
    setInterval(() => {
        const https = require('https');
        https.get(`${selfUrl}/_health`, (res) => {
            console.log(`[Keep-Alive]: Self ping status: ${res.statusCode}`);
        }).on('error', (err) => {
            console.warn('[Keep-Alive Warning]:', err.message);
        });
    }, 8 * 60 * 1000);
});
