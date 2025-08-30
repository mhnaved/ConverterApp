# 📄 ConverterApp (Word to PDF Converter)

A simple web application to convert Word documents (`.doc`, `.docx`) into PDF format online.  
Built with **React** (frontend) and **Node.js + Express** (backend).

---

## 🚀 Features
- Upload `.doc` or `.docx` files
- Convert Word files to PDF instantly
- Download the converted PDF file
- Clean UI with Tailwind CSS
- Error handling for failed conversions
- Secure API using Axios

---

## 🛠️ Tech Stack
**Frontend**
- React
- Tailwind CSS
- Axios
- React Icons  

**Backend**
- Node.js
- Express
- File handling + conversion logic  

---

## 📂 Project Structure
ConverterApp/
│── Backend/ # Node.js + Express API
│── Frontend/ # React App (UI)

yaml
Copy code

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/mhnaved/ConverterApp.git
cd ConverterApp
2️⃣ Setup Backend
bash
Copy code
cd Backend
npm install
npm start
Backend will run at http://localhost:3000

3️⃣ Setup Frontend
bash
Copy code
cd ../Frontend
npm install
npm start
Frontend will run at http://localhost:5173 (or your default React dev port)

💻 Usage
Open the frontend in your browser

Upload a .doc or .docx file

Click Convert File

Wait a few seconds for processing

Download the generated PDF ✅

📸 Screenshots
(Add screenshots of your UI here)

🔮 Future Improvements
Drag-and-drop upload support

Multiple file conversion at once

Show file size & progress indicator

Deploy live demo on Vercel/Netlify + Render/Heroku

🤝 Contributing
Pull requests are welcome!
For major changes, open an issue first to discuss what you’d like to change.

📜 License
This project is licensed under the MIT License.
