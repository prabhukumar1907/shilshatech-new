import { Suspense, lazy } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import PageLoader from "./lib/PageLoader";
import Home from "./pages/Home";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import PortfolioList from "./pages/PortfolioList";
import PortfolioDetail from "./pages/PortfolioDetail";
import { AuthProvider } from "./admin/context/AuthContext";
import AdminLogin from "./admin/pages/AdminLogin";
import EditorLogin from "./admin/pages/EditorLogin";
import AdminLayout from "./admin/components/AdminLayout";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import PermissionRoute from "./admin/components/PermissionRoute";
import Dashboard from "./admin/pages/Dashboard";
import Contacts from "./admin/pages/Contacts";
import Blogs from "./admin/pages/Blogs";
import BlogForm from "./admin/pages/BlogForm";
import HireRequests from "./admin/pages/HireRequests";
import ChangePassword from "./admin/pages/ChangePassword";
import Notifications from "./admin/pages/Notifications";
import UserManagement from "./admin/pages/UserManagement";
import Forbidden from "./admin/pages/Forbidden";
import Jobs from "./admin/pages/Jobs";
import JobForm from "./admin/pages/JobForm";
import JobApplications from "./admin/pages/JobApplications";
import ApplicationDetail from "./admin/pages/ApplicationDetail";
import Portfolios from "./admin/pages/Portfolios";
import PortfolioForm from "./admin/pages/PortfolioForm";
import NavLinkManagement from "./admin/pages/NavLinkManagement";
import { PERMISSIONS } from "./admin/utils/permissions";
const MobileAppDevelopment = lazy(() => import("./pages/services/MobileAppDevelopment"));
const WebAppDevelopment = lazy(() => import("./pages/services/WebAppDevelopment"));
const CustomSoftwareDevelopment = lazy(
  () => import("./pages/services/CustomSoftwareDevelopment"),
);
const ProductEngineering = lazy(
  () => import("./pages/services/ProductEngineering"),
);
const QualityAssurance = lazy(
  () => import("./pages/services/QualityAssurance"),
);
const AppSupport = lazy(() => import("./pages/services/AppSupport"));
const AIRPASolutions = lazy(() => import("./pages/services/AIRPASolutions"));
const Careers = lazy(() => import("./pages/careers/Careers"));
const JobDetail = lazy(() => import("./pages/careers/JobDetail"));
const JobApplicationForm = lazy(() => import("./pages/careers/JobApplicationForm"));
const HireADeveloper = lazy(() => import("./pages/HireADeveloper"));
const FullStackDeveloper = lazy(
  () => import("./pages/hireDeveloper/FullStackDeveloper"),
);
const AIMLDeveloper = lazy(() => import("./pages/hireDeveloper/AIMLDeveloper"));
const ReactDeveloper = lazy(
  () => import("./pages/hireDeveloper/ReactDeveloper"),
);
const NodejsDeveloper = lazy(
  () => import("./pages/hireDeveloper/NodejsDeveloper"),
);

const FrontendDeveloper = lazy(
  () => import("./pages/hireDeveloper/FrontendDeveloper"),
);

const DevOpsEngineer = lazy(
  () => import("./pages/hireDeveloper/DevOpsEngineer"),
);

const DotnetDeveloper = lazy(
  () => import("./pages/hireDeveloper/DotnetDeveloper"),
);

const MEANStackDeveloper = lazy(
  () => import("./pages/hireDeveloper/MEANStackDeveloper"),
);
const BackendDeveloper = lazy(
  () => import("./pages/hireDeveloper/BackendDeveloper"),
);
const MERNStackDeveloper = lazy(
  () => import("./pages/hireDeveloper/MERNStackDeveloper"),
);

const MobileAppDeveloper = lazy(
  () => import("./pages/hireDeveloper/MobileAppDeveloper"),
);

const PythonDeveloper = lazy(
  () => import("./pages/hireDeveloper/PythonDeveloper"),
);
const FlutterDeveloper = lazy(
  () => import("./pages/hireDeveloper/FlutterDeveloper"),
);
const LaravelDeveloper = lazy(
  () => import("./pages/hireDeveloper/LaravelDeveloper"),
);

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const ServicesPage = lazy(() => import("./pages/Services"));
const ReactServicesPage = lazy(() => import("./pages/technologies/ReactJs"));
const AngularServicesPage = lazy(() => import("./pages/technologies/Angular"));
const LaravelServicesPage = lazy(() => import("./pages/technologies/Laravel"));
const NextJsServicePage = lazy(() => import("./pages/technologies/NextJs"));
const VueJsServicePage = lazy(() => import("./pages/technologies/VueJs"));
const SvelteServicesPage = lazy(() => import("./pages/technologies/Svelte"));
const JavaServicesPage = lazy(() => import("./pages/technologies/Java"));
const NodeJsServicesPage = lazy(() => import("./pages/technologies/NodeJs"));
const DotNetServicesPage = lazy(() => import("./pages/technologies/DotNet"));
const PythonServicesPage = lazy(() => import("./pages/technologies/Python"));
const SpringBootServicesPage = lazy(() => import("./pages/technologies/SpringBoot"));
const ReactNativeServicesPage = lazy(
  () => import("./pages/technologies/ReactNative"),
);
const FlutterServicesPage = lazy(() => import("./pages/technologies/Flutter"));
const IOSServicesPage = lazy(() => import("./pages/technologies/iOS"));
const AndroidServicesPage = lazy(() => import("./pages/technologies/Android"));
const DotNetMauiServicesPage = lazy(
  () => import("./pages/technologies/Xamarin"),
);
const AwsServicesPage = lazy(() => import("./pages/technologies/AWS"));
const JenkinsServicesPage = lazy(() => import("./pages/technologies/Jenkins"));
const KubernetesServicesPage = lazy(
  () => import("./pages/technologies/Kubernetes"),
);
const DockerServicesPage = lazy(() => import("./pages/technologies/Docker"));
const AzureServicesPage = lazy(
  () => import("./pages/technologies/MicrosoftAzure"),
);
const GcpServicesPage = lazy(() => import("./pages/technologies/GCP"));
const MysqlServicesPage = lazy(() => import("./pages/technologies/MySQL"));
const MongodbServicesPage = lazy(() => import("./pages/technologies/MongoDB"));
const PostgresqlServicesPage = lazy(
  () => import("./pages/technologies/PostgreSQL"),
);
const RedisServicesPage = lazy(() => import("./pages/technologies/Redis"));
const SQLServerServicesPage = lazy(() => import("./pages/technologies/SQLServer"));
const QaAutomationServicesPage = lazy(
  () => import("./pages/technologies/QAAndAutomation"),
);
const ManualTestingServicesPage = lazy(
  () => import("./pages/technologies/ManualTesting"),
);
const AutomationTestingServicesPage = lazy(
  () => import("./pages/technologies/AutomationTesting"),
);
const SeleniumServicesPage = lazy(
  () => import("./pages/technologies/Selenium"),
);
const ProductDesignServicesPage = lazy(
  () => import("./pages/technologies/ProductDesign"),
);
const MobileAppDesignServicesPage = lazy(
  () => import("./pages/technologies/MobileAppDesign"),
);
const WebDesignServicesPage = lazy(
  () => import("./pages/technologies/WebDesign"),
);
const GraphicDesignServicesPage = lazy(
  () => import("./pages/technologies/GraphicDesign"),
);
const UiUxDesignServicesPage = lazy(
  () => import("./pages/technologies/UIUXDesign"),
);
const SeoServicesPage = lazy(() => import("./pages/technologies/SEO"));
const SmoServicesPage = lazy(() => import("./pages/technologies/SMO"));
const PpcCampaignsPage = lazy(
  () => import("./pages/technologies/PPCCampaigns"),
);
const OrmServicesPage = lazy(() => import("./pages/technologies/ORM"));
const AiDevelopmentPage = lazy(() => import("./pages/AiDevelopmentPage"));
const AiCapabilityPage = lazy(() => import("./pages/AiCapabilityPage"));
const GenerativeAiPage = lazy(() => import("./pages/GenerativeAI"));
const ModelTrainingPage = lazy(() => import("./pages/ModelTrainingPage"));
const NaturalLanguageProcessingPage = lazy(() => import("./pages/NLP"));
const LlmDevelopmentPage = lazy(() => import("./pages/LlmDevelopmentPage"));
const AiConsultingPage = lazy(() => import("./pages/AiConsultingPage"));
const Team = lazy(() => import("./pages/Team"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* ── Admin routes (no Navbar / Footer) ── */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/login" element={<EditorLogin />} />
        <Route path="/admin/forbidden" element={<Forbidden />} />
        <Route path="/admin" element={<Navigate to="/" replace />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.DASHBOARD}>
              <Dashboard />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/contacts"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.CONTACTS}>
              <Contacts />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/hire-requests"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.HIRE_REQUESTS}>
              <HireRequests />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/blogs"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.BLOGS}>
              <Blogs />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/blogs/new"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.BLOGS}>
              <BlogForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/blogs/:id/edit"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.BLOGS}>
              <BlogForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/change-password"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ChangePassword />} />
        </Route>

        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.NOTIFICATIONS}>
              <Notifications />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.DASHBOARD}>
              <UserManagement />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/jobs"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.JOBS}>
              <Jobs />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/jobs/new"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.JOBS}>
              <JobForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/jobs/:id/edit"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.JOBS}>
              <JobForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/jobs/applications"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.JOBS}>
              <JobApplications />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/portfolios"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.PORTFOLIOS}>
              <Portfolios />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/portfolios/new"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.PORTFOLIOS}>
              <PortfolioForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/portfolios/:id/edit"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.PORTFOLIOS}>
              <PortfolioForm />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/jobs/applications/:id"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.JOBS}>
              <ApplicationDetail />
            </PermissionRoute>
          } />
        </Route>

        <Route
          path="/admin/nav-links"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={
            <PermissionRoute permission={PERMISSIONS.DASHBOARD}>
              <NavLinkManagement />
            </PermissionRoute>
          } />
        </Route>

        {/* ── Public site routes ── */}
        <Route
          path="/*"
          element={
            <>
              <ScrollToTop />
              <Navbar />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/blogs" element={<BlogList />} />
                  <Route path="/blog/:slug" element={<BlogDetail />} />
                  <Route path="/portfolios" element={<PortfolioList />} />
                  <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
                  <Route path="/ai-development" element={<AiDevelopmentPage />} />
                  <Route
                    path="/ai-development/:capability"
                    element={<AiCapabilityPage />}
                  />
                  <Route path="/ai-consulting-company" element={<AiConsultingPage />} />
                  <Route
                    path="/ai-consulting-company/:capability"
                    element={<AiCapabilityPage />}
                  />
                  <Route path="/ai-model-training" element={<ModelTrainingPage />} />
                  <Route
                    path="/ai-model-training/:capability"
                    element={<AiCapabilityPage />}
                  />
                  <Route path="/generative-ai" element={<GenerativeAiPage />} />
                  <Route
                    path="/generative-ai/:capability"
                    element={<AiCapabilityPage />}
                  />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/careers/:id" element={<JobDetail />} />
                  <Route path="/careers/:id/apply" element={<JobApplicationForm />} />
                  <Route path="/team" element={<Team />} />
                  <Route
                    path="/services/application-support"
                    element={<AppSupport />}
                  />

                  <Route
                    path="/services/web-application-development"
                    element={<WebAppDevelopment />}
                  />

                  <Route
                    path="/services/custom-software-development"
                    element={<CustomSoftwareDevelopment />}
                  />

                  <Route
                    path="/services/product-engineering"
                    element={<ProductEngineering />}
                  />

                  <Route
                    path="/services/qa-automation"
                    element={<QualityAssurance />}
                  />

                  <Route
                    path="/services/mobile-app-development"
                    element={<MobileAppDevelopment />}
                  />

                  <Route
                    path="/services/ai-rpa-solutions"
                    element={<AIRPASolutions />}
                  />

                  <Route
                    path="/natural-language-processing"
                    element={<NaturalLanguageProcessingPage />}
                  />
                  <Route
                    path="/natural-language-processing/:capability"
                    element={<AiCapabilityPage />}
                  />
                  <Route path="/llm-development" element={<LlmDevelopmentPage />} />
                  <Route path="/hire-developers" element={<HireADeveloper />} />
                  <Route
                    path="/flutter-development-company-in-india"
                    element={<FlutterDeveloper />}
                  />
                  <Route
                    path="/laravel-development-company"
                    element={<LaravelDeveloper />}
                  />
                  <Route
                    path="/hire-developers/flutter-developer"
                    element={<Navigate to="/flutter-development-company-in-india" replace />}
                  />
                  <Route
                    path="/hire-developers/laravel-developer"
                    element={<Navigate to="/laravel-development-company" replace />}
                  />

                  <Route
                    path="/hire-developers/full-stack-developer"
                    element={<FullStackDeveloper />}
                  />
                  <Route
                    path="/hire-developers/ai-ml-developer"
                    element={<AIMLDeveloper />}
                  />
                  <Route
                    path="/hire-developers/react-developer"
                    element={<ReactDeveloper />}
                  />
                  <Route
                    path="/hire-developers/nodejs-developer"
                    element={<NodejsDeveloper />}
                  />
                  <Route
                    path="/hire-developers/mern-stack-developer"
                    element={<MERNStackDeveloper />}
                  />
                  <Route
                    path="/hire-developers/mean-stack-developer"
                    element={<MEANStackDeveloper />}
                  />
                  <Route
                    path="/hire-developers/frontend-developer"
                    element={<FrontendDeveloper />}
                  />
                  <Route
                    path="/hire-developers/devops-engineer"
                    element={<DevOpsEngineer />}
                  />

                  <Route
                    path="/hire-developers/dotnet-developer"
                    element={<DotnetDeveloper />}
                  />

                  <Route
                    path="/hire-developers/mobile-app-developer"
                    element={<MobileAppDeveloper />}
                  />

                  <Route
                    path="/hire-developers/backend-developer"
                    element={<BackendDeveloper />}
                  />

                  <Route
                    path="/hire-developers/python-developer"
                    element={<PythonDeveloper />}
                  />

                  <Route path="/about-us" element={<AboutUs />} />
                  <Route path="/contact-us" element={<ContactUs />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route
                    path="/terms-and-conditions"
                    element={<TermsAndConditions />}
                  />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />

                  <Route path="technologies" element={<Outlet />}>
                    <Route path="react-js" element={<ReactServicesPage />} />
                    <Route path="angular" element={<AngularServicesPage />} />
                    <Route path="vue-js" element={<VueJsServicePage />} />
                    <Route path="next-js" element={<NextJsServicePage />} />
                    <Route path="svelte" element={<SvelteServicesPage />} />
                    <Route
                      path="java-development-services"
                      element={<JavaServicesPage />}
                    />
                    <Route
                      path="nodejs-development-services"
                      element={<NodeJsServicesPage />}
                    />
                    <Route
                      path="dot-net-development-company"
                      element={<DotNetServicesPage />}
                    />
                    <Route
                      path="python-development-company"
                      element={<PythonServicesPage />}
                    />
                    <Route
                      path="laravel-development-company"
                      element={<LaravelServicesPage />}
                    />
                    <Route
                      path="spring-boot"
                      element={<SpringBootServicesPage />}
                    />
                    <Route
                      path="react-native-app-development"
                      element={<ReactNativeServicesPage />}
                    />
                    <Route
                      path="react-native-app-development"
                      element={<ReactNativeServicesPage />}
                    />
                    <Route
                      path="flutter-development-company"
                      element={<FlutterServicesPage />}
                    />
                    <Route
                      path="ios-app-development-company"
                      element={<IOSServicesPage />}
                    />
                    <Route
                      path="android-app-development-company"
                      element={<AndroidServicesPage />}
                    />
                    <Route
                      path="xamarin-app-development-company"
                      element={<DotNetMauiServicesPage />}
                    />
                    <Route path="aws-services" element={<AwsServicesPage />} />
                    <Route path="gcp-services" element={<GcpServicesPage />} />
                    <Route path="azure-services" element={<AzureServicesPage />} />
                    <Route path="docker" element={<DockerServicesPage />} />
                    <Route path="kubernetes" element={<KubernetesServicesPage />} />
                    <Route path="jenkins" element={<JenkinsServicesPage />} />
                    <Route
                      path="mysql-database-development-services-company"
                      element={<MysqlServicesPage />}
                    />
                    <Route
                      path="mongodb-development-services-company"
                      element={<MongodbServicesPage />}
                    />
                    <Route
                      path="postgresql-development-services"
                      element={<PostgresqlServicesPage />}
                    />
                    <Route path="redis" element={<RedisServicesPage />} />
                    <Route path="sql-server" element={<SQLServerServicesPage />} />
                    <Route
                      path="qa-automation"
                      element={<QaAutomationServicesPage />}
                    />
                    <Route
                      path="manual-testing"
                      element={<ManualTestingServicesPage />}
                    />
                    <Route
                      path="automation-testing"
                      element={<AutomationTestingServicesPage />}
                    />
                    <Route path="selenium" element={<SeleniumServicesPage />} />
                    <Route path="ui-ux-design" element={<UiUxDesignServicesPage />} />
                    <Route
                      path="graphic-design"
                      element={<GraphicDesignServicesPage />}
                    />
                    <Route path="web-design" element={<WebDesignServicesPage />} />
                    <Route
                      path="mobile-app-design"
                      element={<MobileAppDesignServicesPage />}
                    />
                    <Route
                      path="product-design"
                      element={<ProductDesignServicesPage />}
                    />
                    <Route path="best-seo-services" element={<SeoServicesPage />} />
                    <Route path="smo-services-company" element={<SmoServicesPage />} />
                    <Route path="ppc-services" element={<PpcCampaignsPage />} />
                    <Route path="best-orm-services" element={<OrmServicesPage />} />
                  </Route>
                   <Route path="/404" element={<NotFound />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </>
          }
        />
      </Routes>
    </AuthProvider>
  );
};

export default App;
