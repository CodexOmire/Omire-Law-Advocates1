import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import NavigationNew from "./components/NavigationNew";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const CorporateCommercial = lazy(
  () => import("./pages/practice-areas/CorporateCommercial"),
);
const RealEstate = lazy(() => import("./pages/practice-areas/RealEstate"));
const Immigration = lazy(() => import("./pages/practice-areas/Immigration"));
const Litigation = lazy(() => import("./pages/practice-areas/Litigation"));
const FamilyLaw = lazy(() => import("./pages/practice-areas/FamilyLaw"));
const EmploymentLabour = lazy(
  () => import("./pages/practice-areas/EmploymentLabour"),
);

const OmireCheryl = lazy(() => import("./pages/team/OmireCheryl"));
const OdhiamboAwuor = lazy(() => import("./pages/team/OdhiamboAwuor"));
const NyamitaIver = lazy(() => import("./pages/team/NyamitaIver"));

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Analytics = lazy(() => import("./pages/Analytics"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));

const BlogPage = lazy(() => import("./pages/Blog"));
const BlogPostPage = lazy(() => import("./pages/BlogPost"));
const AdminBlogList = lazy(() => import("./pages/admin/BlogList"));
const AdminBlogEditor = lazy(() => import("./pages/admin/BlogEditor"));
const AdminEnquiries = lazy(() => import("./pages/admin/Enquiries"));

const Chatbot = lazy(() => import("./components/Chatbot"));
const FloatingCTA = lazy(() => import("./components/FloatingCTA"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <NavigationNew />
        <main className="min-h-screen">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/contact" element={<ContactPage />} />

              <Route
                path="/practice-areas/corporate-commercial"
                element={<CorporateCommercial />}
              />
              <Route
                path="/practice-areas/real-estate"
                element={<RealEstate />}
              />
              <Route
                path="/practice-areas/immigration"
                element={<Immigration />}
              />
              <Route
                path="/practice-areas/litigation"
                element={<Litigation />}
              />
              <Route
                path="/practice-areas/family-law"
                element={<FamilyLaw />}
              />
              <Route
                path="/practice-areas/employment-labour"
                element={<EmploymentLabour />}
              />

              <Route path="/team/omire-cheryl" element={<OmireCheryl />} />
              <Route path="/team/odhiambo-awuor" element={<OdhiamboAwuor />} />
              <Route path="/team/nyamita-iver" element={<NyamitaIver />} />

              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />

              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/analytics"
                element={
                  <ProtectedRoute>
                    <Analytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/enquiries"
                element={
                  <ProtectedRoute>
                    <AdminEnquiries />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/blog"
                element={
                  <ProtectedRoute>
                    <AdminBlogList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/blog/new"
                element={
                  <ProtectedRoute>
                    <AdminBlogEditor />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/blog/:id"
                element={
                  <ProtectedRoute>
                    <AdminBlogEditor />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Suspense fallback={null}>
          <Chatbot />
          <FloatingCTA />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
