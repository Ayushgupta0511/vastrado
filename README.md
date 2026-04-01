# Vastrado 🛍️ — India's #1 Reused Clothing Marketplace

> A premium second-hand clothing marketplace built as a college project. Buy, sell, and negotiate gently-used clothes with AI-powered condition detection.

![Vastrado](img/hero.png)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🤖 **AI Condition Detection** | Upload a photo → TensorFlow.js analyses fabric condition → Excellent / Good / Fair / Poor |
| 💬 **Negotiate Prices** | Chat-style offer/counter-offer flow (3 rounds) with the seller |
| 🛒 **Cart & Checkout** | Add items, enter delivery address, view full receipt with delivery ETA |
| 🔍 **Smart Filters** | Filter by category, condition, price sort, and keyword search |
| 📤 **Sell in 4 Steps** | Upload → AI Scan → Fill Details → Go Live instantly |
| 📦 **Order Receipt** | Price breakdown, savings, Vastrado discount, estimated delivery date |

---

## 🗂️ Project Structure

```
Vastrado/
├── index.html      # 6-section single-page app
├── style.css       # Full design system (glassmorphism, animations)
├── app.js          # Product data, cart, negotiate, sell, checkout logic
├── ai.js           # TensorFlow.js MobileNet condition detection
└── img/            # AI-generated product & hero images
```

---

## 🚀 Run Locally

Just open `index.html` in your browser, or serve it:

```bash
python3 -m http.server 8765
# then open http://localhost:8765
```

---

## 🎨 Design

- **Palette:** Saffron `#F4A300` · Terracotta `#C1440E` · Ivory `#FAF3E0`
- **Fonts:** Playfair Display (headings) + Inter (body)
- **Style:** Glassmorphism cards, scroll fade-ins, hover micro-animations
- **Responsive:** Mobile → Tablet → Desktop

---

## 🏗️ Built With

- HTML5 + Vanilla CSS + Vanilla JavaScript
- [TensorFlow.js](https://www.tensorflow.org/js) + MobileNet v2
- Google Fonts

---

## 👥 Team

Made with ❤️ by **Team JPRO** — College Project Demo

---

## 📄 License

For educational/demo purposes only.
