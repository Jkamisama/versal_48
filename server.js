const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Demo users. Add more as needed.
const users = [
  { email: "E23cseu1415@bennett.edu.in", pass: "28-08-2005" },
  { email: "E23cseu1414@bennett.edu.in", pass: "03-03-2005" },
  { email: "E23cseu1423@bennett.edu.in", pass: "BU@#1423" },
  { email: "E23cseu1411@bennett.edu.in", pass: "14-08-2005" },
];

const attendanceUrl = "https://student.bennetterp.camu.in/api/Attendance/record-online-attendance";

app.use(express.json());
app.use(express.static(__dirname));

function extractAttendanceId(qrText) {
  if (!qrText) return null;
  const match = String(qrText).match(/[a-f0-9]{24}_[a-f0-9]{24}/i);
  return match ? match[0] : null;
}

async function loginUser(user) {
  try {
    const response = await axios.post(
      'https://student.bennetterp.camu.in/login/validate',
      { dtype: "M", Email: user.email, pwd: user.pass },
      {
        headers: {
          'content-type': 'application/json'
        },
        withCredentials: true
      }
    );

    const stuID = response.data.output.data.logindetails.Student[0].StuID;

    const setCookieHeader = response.headers['set-cookie'];
    let connectSid = null;
    if (setCookieHeader) {
      const sidCookie = setCookieHeader.find(cookie => cookie.startsWith('connect.sid='));
      if (sidCookie) connectSid = sidCookie.split(';')[0].split('=')[1];
    }

    return { email: user.email, StuID: stuID, connectSid };
  } catch (err) {
    return { email: user.email, error: err.response?.data || err.message };
  }
}

async function markAttendanceForUser({ email, StuID, connectSid }, attendanceId) {
  try {
    if (!StuID || !connectSid) throw new Error("Missing StuID or connectSid");
    if (!attendanceId) throw new Error("Missing attendanceId");

    const response = await axios.post(
      attendanceUrl,
      { attendanceId, StuID, offQrCdEnbld: true },
      {
        headers: {
          "accept": "application/json, text/plain, */*",
          "accept-language": "en-US,en;q=0.6",
          "appversion": "v2",
          "cache-control": "no-cache",
          "clienttzofst": "330",
          "content-type": "application/json",
          "cookie": `connect.sid=${connectSid}`,
          "dnt": "1",
          "origin": "https://student.bennetterp.camu.in",
          "pragma": "no-cache",
          "referer": "https://student.bennetterp.camu.in/v2/timetable",
          "sec-ch-ua": '"Not)A;Brand";v="8", "Chromium";v="138", "Brave";v="138"',
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": '"macOS"',
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-origin",
          "sec-gpc": "1",
          "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36"
        }
      }
    );

    // Determine success strictly by backend code === "SUCCESS"
    const code = response?.data?.output?.data?.code;
    if (code === 'SUCCESS') {
      return `${email}:ATTENDANCE SUCCESS`;
    }
    const payload = typeof response.data === 'object' ? JSON.stringify(response.data) : String(response.data);
    return `${email}:ATTENDANCE FAILED - ${payload}`;
  } catch (err) {
    const raw = err.response?.data;
    const reason = typeof raw === 'string' ? raw : (raw ? JSON.stringify(raw) : err.message);
    return `${email}:ERROR ${reason}`;
  }
}

app.post('/mark_attendance', async (req, res) => {
  try {
    const { qr_code: qrCode } = req.body || {};
    const attendanceId = extractAttendanceId(qrCode) || String(qrCode || '').trim();

    if (!attendanceId) {
      res.status(400).json({ error: 'Invalid or missing QR code / attendanceId' });
      return;
    }

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Transfer-Encoding', 'chunked');

    const loginResults = await Promise.all(users.map(u => loginUser(u)));
    const successful = loginResults.filter(u => !u.error);

    if (successful.length === 0) {
      res.write(`SYSTEM:ATTENDANCE FAILED - login failed for all users\n`);
      res.end();
      return;
    }

    await Promise.all(successful.map(async (userData) => {
      const line = await markAttendanceForUser(userData, attendanceId);
      res.write(`${line}\n`);
    }));

    res.end();
  } catch (e) {
    res.status(500).end(`SYSTEM:ATTENDANCE FAILED - ${e.message}\n`);
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
