# Bennett Attendance Marker

A QR code-based attendance marking system for Bennett University students.

## 🚀 Features

- 📱 **QR Code Scanner** - Camera-based scanning with html5-qrcode
- 🎯 **Automatic Attendance** - Marks attendance for multiple students simultaneously
- 💻 **Responsive UI** - Modern interface with TailwindCSS and DaisyUI
- ⚡ **Real-time Processing** - Instant feedback and results
- 🔒 **Secure** - Direct integration with Bennett's Camu system

## 🌐 Live Demo

**Deployed on Vercel**: [Your App URL will be here]

## 📱 How to Use

1. **Open the app** in your browser
2. **Select Camera tab** for live scanning or **Upload Image tab** for QR image files
3. **Scan QR Code** - Point camera at attendance QR or upload image
4. **View Results** - See real-time attendance marking for all configured students

## 🛠️ Tech Stack

- **Frontend**: HTML5, TailwindCSS, DaisyUI, html5-qrcode
- **Backend**: Node.js, Express.js, Axios
- **Deployment**: Vercel
- **API**: Bennett Camu System Integration

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect and deploy

3. **Environment Variables** (if needed):
   - Add any sensitive data as environment variables in Vercel dashboard

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Visit http://localhost:3000
```

## ⚙️ Configuration

Update the `users` array in `server.js` with valid Bennett credentials:

```javascript
const users = [
  { email: "student1@bennett.edu.in", pass: "password1" },
  { email: "student2@bennett.edu.in", pass: "password2" },
  // Add more students as needed
];
```

## 📋 Project Structure

```
├── index.html          # Frontend UI
├── server.js           # Express backend
├── package.json        # Dependencies
├── vercel.json         # Vercel configuration
├── .gitignore          # Git ignore rules
└── README.md           # Documentation
```

## 🔧 API Endpoints

- `GET /` - Serves the main application
- `POST /mark-attendance` - Processes QR code and marks attendance

## 🛡️ Security Notes

- Credentials are configured in server.js for demo purposes
- For production, use environment variables
- Ensure compliance with Bennett University policies
- Do not commit real credentials to version control

## 📞 Support

For issues or questions about deployment, please check:
- Vercel deployment logs
- Browser console for frontend errors
- Network connectivity to Bennett's Camu system

## 📄 License

MIT License - For educational and demo purposes only.

---

**Ready for Vercel deployment!** 🚀