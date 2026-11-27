import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router'
import { Navigation } from './components/Navigation'
import { RouteEffects } from './components/RouteEffects'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { NotFound } from './pages/Placeholder'
import { ExperiencePage } from './pages/Experience'
import { ExperienceDetailPage } from './components/ExperienceDetail'
import { ProjectsPage } from './pages/Projects'
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudy'
import { ErrorBoundary } from './components/ErrorBoundary'
const ContactPage = lazy(() => import('./pages/Contact').then(module => ({ default: module.ContactPage })))
const SkillsPage = lazy(() => import('./pages/Skills').then(module => ({ default: module.SkillsPage })))
const CredentialsPage = lazy(() => import('./pages/Credentials').then(module => ({ default: module.CredentialsPage })))
const CredentialDetailPage = lazy(() => import('./pages/CredentialDetail').then(module => ({ default: module.CredentialDetailPage })))
const MilestonesPage = lazy(() => import('./pages/Milestones').then(module => ({ default: module.MilestonesPage })))
const MilestoneDetailPage = lazy(() => import('./pages/MilestoneDetail').then(module => ({ default: module.MilestoneDetailPage })))
const MicrosoftLearnPage = lazy(() => import('./pages/MicrosoftLearn').then(module => ({ default: module.MicrosoftLearnPage })))

function LearningOutlet() {
  const { pathname } = useLocation()
  return <ErrorBoundary key={pathname} fallback={<section className="placeholder-page" role="alert"><h1>This section could not be opened.</h1><p>Please reload to try again. The navigation above remains available.</p><button className="button button-dark" onClick={() => window.location.reload()}>Reload section</button></section>}><Suspense fallback={<section className="placeholder-page" role="status"><p className="mono">OPENING SECTION</p><p>The next section is opening.</p></section>}><Outlet /></Suspense></ErrorBoundary>
}

export default function App() {
  return <BrowserRouter><RouteEffects /><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><main id="main-content" tabIndex={-1}><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/experience" element={<ExperiencePage />} />
    <Route path="/experience/:slug" element={<ExperienceDetailPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route element={<LearningOutlet />}>
      <Route path="/skills" element={<SkillsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/credentials" element={<CredentialsPage />} />
      <Route path="/credentials/:slug" element={<CredentialDetailPage />} />
      <Route path="/achievements" element={<MilestonesPage key="all" />} />
      <Route path="/achievements/robotics" element={<MilestonesPage key="robotics" area="Robotics" />} />
      <Route path="/achievements/leadership" element={<MilestonesPage key="leadership" area="Leadership & awards" />} />
      <Route path="/achievements/hackathons" element={<MilestonesPage key="hackathons" area="Hackathons" />} />
      <Route path="/achievements/microsoft-learn" element={<MicrosoftLearnPage />} />
      <Route path="/achievements/:slug" element={<MilestoneDetailPage />} />
    </Route>
    <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer /></BrowserRouter>
}
