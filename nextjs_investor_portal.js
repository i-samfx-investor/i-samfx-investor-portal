// NEXT.JS PROJECT STRUCTURE (copy into your project)
// -----------------------------------------------
// i-samfx-investor-portal/
// ├─ app/
// │  ├─ globals.css
// │  ├─ layout.js
// │  └─ page.js
// ├─ components/
// │  └─ InvestorForms.js
// ├─ package.json
// ├─ tailwind.config.js
// ├─ postcss.config.js
// └─ README.md

// =============================
// FILE: app/layout.js
// =============================

export const metadata = {
  title: "i-SamFX Investor Portal",
  description: "Managed Forex Investment Portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}

// =============================
// FILE: app/page.js
// =============================
import InvestorForms from "../components/InvestorForms";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <InvestorForms />
    </main>
  );
}

// =============================
// FILE: components/InvestorForms.js
// =============================
"use client";
import { useState } from "react";

export default function InvestorForms() {
  const [primary, setPrimary] = useState({ name: "", phone: "", amount: "" });
  const [secondary, setSecondary] = useState({ email: "", location: "", business: "" });

  const handlePrimary = (e) => setPrimary({ ...primary, [e.target.name]: e.target.value });
  const handleSecondary = (e) => setSecondary({ ...secondary, [e.target.name]: e.target.value });

  return (
    <div className="w-full max-w-3xl relative overflow-hidden rounded-2xl shadow-xl p-10 bg-gradient-to-br from-yellow-600 to-black transform -skew-y-2">
      <div className="skew-y-2">
        <h1 className="text-4xl font-bold mb-4 text-center">i-SamFX Investor Portal</h1>
        <p className="text-center mb-10 text-lg opacity-85">
          Join the fastest-growing managed forex investment community.
        </p>

        {/* PRIMARY FORM */}
        <div className="bg-black/40 p-6 rounded-xl mb-10 shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Investor Registration Form</h2>
          <div className="grid gap-4">
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Full Name"
              name="name"
              value={primary.name}
              onChange={handlePrimary}
            />
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Phone Number"
              name="phone"
              value={primary.phone}
              onChange={handlePrimary}
            />
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Investment Amount (₦)"
              name="amount"
              value={primary.amount}
              onChange={handlePrimary}
            />
            <button className="w-full bg-yellow-600 text-black font-bold p-3 rounded-xl">
              Submit Primary Form
            </button>
          </div>
        </div>

        {/* SECONDARY FORM */}
        <div className="bg-black/40 p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Investor Details Form</h2>
          <div className="grid gap-4">
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Email Address"
              name="email"
              value={secondary.email}
              onChange={handleSecondary}
            />
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="City / Location"
              name="location"
              value={secondary.location}
              onChange={handleSecondary}
            />
            <input
              className="p-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Business Type"
              name="business"
              value={secondary.business}
              onChange={handleSecondary}
            />
            <button className="w-full bg-yellow-600 text-black font-bold p-3 rounded-xl">
              Submit Secondary Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================
// FILE: app/globals.css
// =============================

@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: sans-serif;
}

// =============================
// FILE: package.json
// =============================

{
  "name": "i-samfx-investor-portal",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.24",
    "autoprefixer": "^10.4.14"
  }
}

// =============================
// FILE: tailwind.config.js
// =============================

module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};

// =============================
// FILE: postcss.config.js
// =============================

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};