# 💪 FitLog — Fitness Tracker with Workout Logs & Visualizations

A modern, responsive Angular web application for tracking workouts, visualizing fitness progress with interactive charts, and setting/monitoring fitness goals. Built as a frontend project demonstrating modern Angular development practices, state management, responsive design, and data visualization.

---

## 🚀 Project Overview

**FitLog** is a single-page application (SPA) designed to help users:
- **Log workouts** with detailed information (exercises, sets, reps, duration, calories)
- **Track progress** over time with interactive visualizations
- **Set and monitor goals** (distance, duration, frequency, weight)
- **Filter and search workouts** by type and keywords
- **Manage profile** and preferences (units, theme)
- **Offline-first support** with automatic data syncing

---

## ✨ Features

### Core Functionality
- ✅ **6 distinct reusable components**: Dashboard, WorkoutLog, WorkoutForm, Goals, Profile, Header
- ✅ **Client-side routing**: Multiple views with Angular Router
- ✅ **State management**: RxJS BehaviorSubject pattern with NgRx store structure
- ✅ **Responsive design**: Mobile-first, works on desktop, tablet, and mobile
- ✅ **Data visualization**: Interactive charts using Chart.js and ng2-charts
- ✅ **Asynchronous data handling**: LocalStorage with offline-first architecture
- ✅ **Dynamic filtering**: Filter workouts by type, search by name
- ✅ **CRUD operations**: Create, Read, Update, Delete workouts and goals

### Interesting Technical Challenges
- 🔄 **Offline-first sync**: LocalStorage-based persistence with sync indicator
- 📊 **Data aggregation & visualization**: Weekly progress charts, workout type distribution
- 🎯 **Goal progress tracking**: Real-time progress calculation with visual indicators
- 🔍 **Dynamic filtering & search**: Client-side filtering with multiple criteria

---

## 🛠 Tech Stack

### Frontend Framework & Tools
- **Framework**: Angular 21 (standalone components)
- **Language**: TypeScript (strict mode enabled)
- **Build Tool**: Angular CLI with esbuild
- **State Management**: NgRx Store + RxJS
- **Routing**: Angular Router (client-side)

### UI & Styling
- **CSS**: Custom responsive CSS (no framework dependencies for styles)
- **Charts**: Chart.js with ng2-charts for data visualization
- **Icons**: Emoji-based for lightweight, accessible UI

### Data & Persistence
- **Storage**: LocalStorage (client-side persistence)
- **Offline Support**: Service-based offline sync with connectivity detection
- **Data Models**: TypeScript interfaces for type safety

---

## 📂 Project Structure

```
fitness-tracker/
├── src/
│   ├── app/
│   │   ├── components/           # Feature components
│   │   │   ├── dashboard/        # Main dashboard with stats & charts
│   │   │   ├── workout-log/      # Workout list with filtering
│   │   │   ├── workout-form/     # Create/edit workout form
│   │   │   ├── goals/            # Goals management
│   │   │   ├── profile/          # User profile & settings
│   │   │   └── header/           # Navigation header
│   │   ├── models/               # TypeScript interfaces
│   │   │   └── workout.model.ts  # Workout, Exercise, Goal, UserProfile
│   │   ├── services/             # Business logic services
│   │   │   ├── workout.ts        # Workout CRUD operations
│   │   │   ├── auth.ts           # User authentication (mock)
│   │   │   └── offline-sync.ts   # Offline sync service
│   │   ├── store/                # NgRx state management
│   │   │   └── workout/          # Workout state, actions, reducers, selectors
│   │   ├── app.config.ts         # App configuration with providers
│   │   ├── app.routes.ts         # Route definitions
│   │   ├── app.ts                # Root component
│   │   └── app.html              # Root template
│   ├── styles.css                # Global styles
│   ├── index.html                # HTML entry point
│   └── main.ts                   # Bootstrap file
├── angular.json                  # Angular CLI configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18 or higher
- **npm**: v10 or higher
- **Angular CLI**: Installed globally or via npx

### Installation

1. **Navigate to project directory**:
   ```bash
   cd fitness-tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm start
   # or
   ./node_modules/.bin/ng serve
   ```

4. **Open in browser**:
   Navigate to `http://localhost:4200/`

5. **Build for production**:
   ```bash
   ng build --configuration production
   ```

---

## 📱 Usage & Features

### Dashboard
- View key stats: Total workouts, duration, calories burned, this week's count
- Interactive charts showing weekly progress and workout type distribution
- Recent workouts list

### Workout Log
- View all logged workouts with filtering and search
- Filter by workout type (cardio, strength, flexibility, sports)
- Search by workout name
- Edit or delete existing workouts
- See sync status (offline indicator)

### Log New Workout
- Add workout details: name, type, date, duration, calories
- Add multiple exercises with sets, reps, and weight
- Add notes for each workout
- Form validation for required fields

### Goals
- Create fitness goals with target values
- Track progress with visual progress bars
- Update current progress values
- Goal completion indicators
- Delete goals when completed

### Profile
- Manage personal information (name, age, weight, height)
- Configure measurement units (metric/imperial)
- Choose app theme (light/dark - UI ready)
- Logout functionality

---

## 🎯 Meeting Assignment Requirements

### Technical Requirements ✅
- [x] **Component-based architecture**: 6 standalone components (Dashboard, WorkoutLog, WorkoutForm, Goals, Profile, Header)
- [x] **Client-side routing**: 6 routes with Angular Router
- [x] **State management**: NgRx store structure + RxJS BehaviorSubjects
- [x] **Responsive design**: Mobile-first CSS with breakpoints (@media queries)
- [x] **User interaction beyond forms**: Dynamic filtering, charts, interactive elements
- [x] **Asynchronous data handling**: LocalStorage with Promise-based sync service
- [x] **Interesting technical challenge**: Offline-first sync with connectivity detection

### Code Quality ✅
- [x] **TypeScript**: Strict mode enabled throughout
- [x] **Clean structure**: Clear separation of concerns (components, services, models, store)
- [x] **Git history**: Meaningful commits showing iterative development

### Backend Considerations ✅
- [x] **Fully functional frontend**: Works with LocalStorage (no backend required)
- [x] **Mock backend ready**: Service layer designed for easy Firebase/Supabase integration
- [x] **Sync architecture**: Offline-first design with sync indicators

---

## 🔄 Offline-First Sync Feature

The app implements an offline-first architecture:

1. **Automatic Storage**: All workouts are immediately saved to LocalStorage
2. **Sync Indicator**: Workouts show sync status (synced/unsynced)
3. **Connectivity Detection**: Service monitors online/offline state
4. **Auto-sync**: When connection is restored, unsynced data is automatically synced
5. **Mock API**: Ready to integrate with real backend (Firebase/Supabase)

### Extending with Real Backend

To integrate with Firebase or Supabase:

1. Install Firebase/Supabase SDK:
   ```bash
   npm install firebase
   # or
   npm install @supabase/supabase-js
   ```

2. Update `offline-sync.service.ts` to use real API calls
3. Replace mock API calls with actual HTTP requests
4. Add authentication flow in `auth.service.ts`

---

## 📊 Charts & Visualizations

Using **Chart.js** and **ng2-charts**:

- **Line Chart**: Weekly duration tracking (last 7 days)
- **Doughnut Chart**: Workout type distribution
- Responsive, interactive charts
- Real-time data updates

---

## 🚀 Deployment

### Build for Production
```bash
ng build --configuration production
```

Output location: `dist/fitness-tracker/`

### Hosting Options
- **Firebase Hosting**: `firebase deploy`
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Use `angular-cli-ghpages`
- **Netlify**: Drag & drop `dist/` folder

---

## 📝 Development Notes

### Code Standards
- **TypeScript strict mode** enabled
- **Standalone components** (no NgModule)
- **Reactive programming** with RxJS
- **Type safety** with interfaces for all data models
- **Accessibility** considerations (semantic HTML, ARIA labels)

### Performance Optimizations
- Lazy loading ready (add async routes if needed)
- Change detection optimized
- Bundle size: ~2MB development, optimized for production

### Future Enhancements
- [ ] Add authentication with Firebase/Supabase
- [ ] Real-time multi-device sync with WebSockets
- [ ] Export workouts to CSV/PDF
- [ ] Social features (share workouts)
- [ ] More chart types (calories burned trends, PRs)
- [ ] Dark theme implementation
- [ ] PWA support with Service Workers
- [ ] IndexedDB for larger datasets

---

## 📄 License

This project is for educational purposes as part of a frontend development class.

---

## 👨‍💻 Author

**Project**: FitLog - Fitness Tracker  
**Course**: Frontend Development  
**Deadline**: December 28, 2025  
**Technologies**: Angular 21, TypeScript, Chart.js, NgRx, RxJS

---

## ✅ Project Checklist

- [x] Project idea approved
- [x] 6+ reusable components created
- [x] Client-side routing implemented
- [x] State management with NgRx/RxJS
- [x] Responsive design (mobile & desktop)
- [x] Data visualization with charts
- [x] Offline-first sync feature
- [x] TypeScript with strict mode
- [x] Clean code structure
- [x] Git commit history
- [x] README documentation
- [x] Working demo
- [x] Build successful

---

**Status**: ✅ Production Ready  
**Last Updated**: December 30, 2025
