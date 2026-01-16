# Einkauf-App (Full Stack Demo)

Eine einfache Full-Stack-Webanwendung zum Verwalten einer Einkaufsliste.  
Benutzer können Produkte hinzufügen, abhaken und löschen.

Die App besteht aus:
- **Frontend:** React + TypeScript
- **Backend:** Node.js + Express
- **Datenbank:** MongoDB (lokal oder per Docker)

Dieses Projekt ist bewusst so aufgebaut, dass es **lokal ohne Cloud-Services** lauffähig ist und von jedem reproduzierbar gestartet werden kann.

---

### 🎨 UI & Styling

Es werden **keine externen UI-Bibliotheken** (z. B. Material UI, Ant Design, Bootstrap) verwendet.  
Das Styling basiert auf einem **eigenen Atomic-Design-Ansatz** mit zentralen **Design Tokens** (`_variables.scss`).

---

## Design Tokens (_variables.scss)
- Enthält das Farb-/Theme-Set eines meiner bestehenden Projekte; die App nutzt Kernfarben (Primary/Accent/Surface/Text) plus Teile der erweiterten Palette (z. B. Glassmorphism, Web3-Varianten).
- Zusätzliche Paletten (Status, Dark Layers, weitere Web3-States) stehen bereit für spätere Themes/States und können bei Bedarf aktiviert oder ausgedünnt werden.
- Vorteil: Zentrale, erweiterbare Quelle für konsistente Styles und schnelle Theme-Anpassungen.

---

## 📦 Voraussetzungen

Bitte stelle sicher, dass folgende Software installiert ist:

### Pflicht
- **Node.js (empfohlen: LTS-Version)**  
  👉 https://nodejs.org  
  (npm ist automatisch enthalten)

---

## 🗄️ MongoDB einrichten

### ✅ Option A: MongoDB mit Docker (empfohlen)

Diese Option ist am einfachsten, wenn Docker installiert ist.

```bash
docker run -d \
  --name shopping-mongo \
  -p 27017:27017 \
  mongo:7
```

MongoDB läuft danach auf: `mongodb://localhost:27017`

Docker-Container verwalten:

```bash
docker stop shopping-mongo
docker start shopping-mongo
```

### 🧰 Option B: MongoDB lokal installieren

Diese Option ist sinnvoll, wenn kein Docker verwendet wird.

MongoDB Community Edition herunterladen
👉 https://www.mongodb.com/try/download/community

#### MongoDB starten (lokal)

**Windows** 

läuft meist automatisch als Service

**macOS (Homebrew)**

```bash
brew services start mongodb-community
```

**Linux**

```bash
sudo systemctl start mongod
```

MongoDB ist anschließend erreichbar unter: `mongodb://localhost:27017`

## ⚙️ Backend konfigurieren (Environment)

Die Backend-Konfiguration erfolgt über eine .env Datei, die nicht im Repository enthalten ist.

1️⃣ .env Datei anlegen

```bash
cd backend
cp .env.example .env
```

2️⃣ Beispielinhalt der .env

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopping-app
NODE_ENV=development
```

### ⚠️ Hinweis:
Die Datenbank shopping-app wird automatisch erstellt, sobald das Backend gestartet wird.

---

## 🚀 Anwendung starten

Backend und Frontend werden parallel in zwei Terminals gestartet.

▶️ Terminal 1 – Backend starten

```bash
cd backend
npm install
npm run dev
```

Das Backend läuft auf: `http://localhost:5000`

▶️ Terminal 2 – Frontend starten

```bash
cd frontend
npm install
npm run dev
```

Das Frontend läuft auf: `http://localhost:5173`

---

## 🧪 Anwendung testen

Öffne das Frontend im Browser unter: `http://localhost:5173`

Gib einen Produktnamen ein (z. B. Butter)

Klicke auf Hinzufügen

Markiere einen Eintrag als erledigt

Lösche einen Eintrag
