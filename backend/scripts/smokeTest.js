/*
  Therapease Backend Smoke Test
  - Starts assuming API is running at http://localhost:5000
  - Tests auth (register/login/me), journals, posts, therapists (basic paths), dashboards
  - Also tests admin endpoints using createAdmin credentials
*/
const axios = require('axios').default;

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

// axios config
const client = axios.create({
  baseURL: `${BASE_URL}/api`,
  validateStatus: () => true,
});

function log(title, result) {
  const ok = result && result.status && result.status >= 200 && result.status < 300;
  console.log(`${ok ? '✅' : '❌'} ${title} -> status: ${result?.status}`);
  if (!ok) {
    console.log('  message:', result?.data?.message || result?.statusText);
  }
}

async function main() {
  try {
    // Health check
    const health = await client.get('/health');
    log('Health check', health);

    // Register a fresh user (unique email)
    const email = `test${Date.now()}@example.com`;
    const registerBody = {
      name: 'Smoke Tester',
      email,
      password: 'Abc12345',
    };
    const reg = await client.post('/auth/register', registerBody);
    log('Register user', reg);
    const userToken = reg.data?.token;

    // Login same user
    const login = await client.post('/auth/login', { email, password: 'Abc12345' });
    log('Login user', login);
    const userAuth = { headers: { Authorization: `Bearer ${login.data?.token || userToken}` } };

    // Get me
    const me = await client.get('/auth/me', userAuth);
    log('Get current user', me);

    // Journals flow
    const j1 = await client.post('/journals/create', { title: 'Day 1', content: 'Feeling good', mood: 'good' }, userAuth);
    log('Create journal', j1);
    const jlist = await client.get('/journals', userAuth);
    log('List journals', jlist);
    const jstats = await client.get('/journals/stats', userAuth);
    log('Journal stats', jstats);

    // Posts flow
    const p1 = await client.post('/posts/create', { content: 'Hello world', anonymous: true }, userAuth);
    log('Create post', p1);
    const pid = p1.data?.data?._id;
    const preply = await client.post(`/posts/reply/${pid}`, { content: 'Nice to meet you', anonymous: false }, userAuth);
    log('Reply to post', preply);
    const pflag = await client.post(`/posts/flag/${pid}`, { reason: 'other' }, userAuth);
    log('Flag post', pflag);
    const myposts = await client.get('/posts/my-posts', userAuth);
    log('Get my posts', myposts);

    // Therapists basic (most require admin or therapist, so just list verified, expect 200 even if empty)
    const tlist = await client.get('/therapists', userAuth);
    log('List therapists', tlist);

    // Dashboards
    // user dashboard (should 200)
    const uDash = await client.get('/dashboard/user', userAuth);
    log('User dashboard', uDash);

    // Admin flow
    // Ensure admin exists and then login
    console.log('\n-- Admin checks --');
    const adminLogin = await client.post('/auth/login', { email: 'admin@therapease.com', password: 'admin123456' });
    if (adminLogin.status >= 200 && adminLogin.status < 300) {
      log('Admin login', adminLogin);
      const adminAuth = { headers: { Authorization: `Bearer ${adminLogin.data?.token}` } };

      // Admin dashboards and admin routes
      const aDash = await client.get('/dashboard/admin', adminAuth);
      log('Admin dashboard', aDash);

      // Flagged posts fetch should work (even if none)
      const flagged = await client.get('/admin/posts/flagged', adminAuth);
      log('Admin flagged posts', flagged);

      const analytics = await client.get('/admin/analytics', adminAuth);
      log('Admin analytics', analytics);
    } else {
      log('Admin login (expected to work after running createAdmin.js)', adminLogin);
    }

    console.log('\nSmoke test complete.');
  } catch (e) {
    console.error('Smoke test crashed:', e.message);
  }
}

main();
