# latihan frontend
aplikasi untuk latihan murid calerate dan juga sebagia contoh dari project tugas yang akan di buat.

## fitur-fitur
- authentikasi dan middleware
- crud
- react router

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

## persyaratan
node 18+ (rekomendasi)
npm, pnpm, yarn 
## Cara install

### `npm run dev`

untuk menjalankan

### `npm run build`

untuk build ke server

### `npm run test`

untuk testing

## Struktur project
```
latihan-frontend/
├── 📁 public/                    # Static public assets
│   ├── 🖼️ favicon.ico           # Website favicon
│   ├── 📄 index.html            # Main HTML template
│   ├── 🖼️ logo192.png          # App logo (192x192)
│   ├── 🖼️ logo512.png          # App logo (512x512)
│   ├── 📄 manifest.json         # PWA manifest
│   └── 📄 robots.txt            # Search engine crawler instructions
│
├── 📁 src/                      # Source code directory
│   ├── 📄 App.js                # Main App component
│   ├── 🎨 App.css               # App-specific styles
│   ├── 📄 index.js              # Application entry point
│   ├── 🎨 index.css             # Global styles
│   │
│   ├── 📁 components/           # Reusable React components
│   │   ├── ⚡ Counter.jsx       # Counter component
│   │   ├── 👋 Hello.jsx         # Hello greeting component
│   │   ├── 🎨 Hello.Module.css  # CSS modules for Hello component
│   │   ├── 📝 ModalCreate.jsx   # Create modal component
│   │   ├── 🗑️ ModalDelete.jsx   # Delete modal component
│   │   ├── 📰 Post.jsx          # Post display component
│   │   └── 🔒 PrivateRoute.jsx  # Protected route component
│   │
│   ├── 📁 config/               # Configuration files
│   │   └── 📁 router/           # Routing configuration
│   │       └── 📄 index.jsx     # Main router setup
│   │
│   ├── 📁 context/              # React Context providers
│   │   └── 🔐 AuthContext.js    # Authentication context
│   │
│   ├── 📁 hooks/                # Custom React hooks
│   │   └── 🎣 useAuth.js        # Authentication hook
│   │
│   └── 📁 pages/                # Page components
│       ├── ❌ 404.jsx           # Not found page
│       ├── ℹ️ about.jsx         # About page
│       ├── 📊 dashboard.jsx     # Dashboard page
│       ├── 🔍 detail.jsx        # Detail view page
│       ├── 🏠 home.jsx          # Home page
│       ├── 🔑 Login.jsx         # Login page
│       └── 📝 Register.jsx      # Registration page
│
├── 📄 package.json              # Project dependencies and scripts
├── 📄 package-lock.json         # Locked dependency versions
├── 📄 README.md                 # Project documentation
├── 📄 .gitignore               # Git ignore rules
├── 📄 .env                     # Environment variables
└── 📁 node_modules/             # Installed dependencies
```

### Contribusi

Contributions are what make the open source community such an amazing place to be learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### lisensi

This project is for demonstration and portfolio purposes.

