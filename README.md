# EduBridge Career OS

A polished React + Vite + Tailwind CSS clickable prototype for an AI-powered career readiness and talent matching platform.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Routes

- `/` - Landing page
- `/login` - Login screen
- `/select-role` - Candidate, employer, and university role selection
- `/student/readiness-profile` - Adaptive Readiness Profile
- `/employer/smart-matching` - Smart Talent Matching
- `/university/alignment-overview` - Curriculum vs Market Alignment

Placeholder sidebar links route to a reusable Coming Soon page.

## Structure

```text
src/
  App.jsx
  main.jsx
  components/
    Avatar.jsx
    Badge.jsx
    Button.jsx
    Card.jsx
    DataTable.jsx
    InsightCard.jsx
    Logo.jsx
    ProgressBar.jsx
    SearchFilterBar.jsx
    Sidebar.jsx
    StatCard.jsx
    Tabs.jsx
    TopHeader.jsx
  data/
    mockEmployer.js
    mockStudent.js
    mockUniversity.js
  layouts/
    EmployerLayout.jsx
    StudentLayout.jsx
    UniversityLayout.jsx
  routes/
    ComingSoon.jsx
    LandingPage.jsx
    LoginPage.jsx
    RoleSelectionPage.jsx
    employer/
      SmartTalentMatching.jsx
    student/
      AdaptiveReadinessProfile.jsx
    university/
      CurriculumAlignment.jsx
  styles/
    index.css
```

## Extension Notes

- Add new sidebar pages by creating route files under `src/routes/<portal>/` and adding matching nested routes in `src/App.jsx`.
- Keep page data in `src/data/` so future backend/API integration can replace mock arrays cleanly.
- Reuse `Sidebar`, `TopHeader`, `Card`, `Badge`, `ProgressBar`, `SearchFilterBar`, `DataTable`, and `Tabs` for consistent portal screens.
- Authentication is intentionally mocked. The login button redirects to `/select-role`.
- AI output is simulated through mock summaries and evidence objects.
