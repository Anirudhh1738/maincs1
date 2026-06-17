import { useState } from "react";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import MenuDrawer from "./components/MenuDrawer";
import Hero from "./components/Hero";
import BrandPartners from "./components/BrandPartners";
import Services from "./components/Services";
import ProcessTimeline from "./components/ProcessTimeline";
import Stats from "./components/Stats";
import CEOSection from "./components/CEOSection";
import AwardsSection from "./components/AwardsSection";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CallbackWidget from "./components/CallbackWidget";
import FloatingButtons from "./components/FloatingButtons";
import LiveChatWidget from "./components/LiveChatWidget";
import AuthModal from "./components/AuthModal";
import UserProfileModal from "./components/UserProfileModal";
import RegisterModal from "./components/RegisterModal";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  // Navigation & Drawers State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Registration Dialog (incorporation fillings) State
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  // Auth Modals State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<"login" | "register">("login");
  
  // Profile Modals State
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Administrative Workstation Dashboard State
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Open Registration form with specific preset choice
  const openRegisterWithPreset = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsRegisterOpen(true);
  };

  // Open specific login or registration tabs in Auth Dialog
  const openAuthWithTab = (tab: "login" | "register") => {
    setAuthInitialTab(tab);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative font-sans text-slate-800 antialiased" id="portal-root-viewport">
      
      {/* 1. Global Alert and Client Credentials Strip */}
      <TopBar 
        onOpenLogin={() => openAuthWithTab("login")} 
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* 2. Main Navigation Brand branding */}
      <Header 
        onToggleDrawer={() => setIsDrawerOpen(true)} 
        onOpenRegister={() => { setSelectedService(undefined); setIsRegisterOpen(true); }}
      />

      {/* 3. Collapsible Core Services Navigator Drawer */}
      <MenuDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onSelectService={openRegisterWithPreset}
      />

      {/* Main Flow Content */}
      <main className="flex-grow">
        {/* 4. Immersive Business Showcase Intro banner */}
        <Hero onOpenRegister={() => { setSelectedService(undefined); setIsRegisterOpen(true); }} />

        {/* 5. Trust Brands Portfolio slider strip */}
        <BrandPartners />

        {/* 6. Active Registered Legal Services offerings bento grid */}
        <Services onOpenRegisterWithService={openRegisterWithPreset} />

        {/* 7. Corporate Legal Compliance Blueprint Methodology flowchart */}
        <ProcessTimeline />

        {/* 8. Organizational Trust Stats analytics */}
        <Stats />

        {/* 9. Leadership Story & Vision narrative layout */}
        <CEOSection />

        {/* 10. Official Accreditations, ISO, TEDx & Startup Awards */}
        <AwardsSection />

        {/* 11. Customer Success testimonials with feedback submission box */}
        <Testimonials />

        {/* 12. Accordion QA queries with Instant Catalog Keyword Browsing filters */}
        <FAQ />

        {/* 13. High-Conversion Assistant Hotlines & CTA Segment */}
        <ContactSection />
      </main>

      {/* 14. Comprehensive Site Directory with regulatory legal and trademark disclaimers */}
      <Footer onSelectService={openRegisterWithPreset} />

      {/* 15. Real-Time Customer Hotline Callbacks logging */}
      <CallbackWidget />

      {/* 16. Fast Contact floating triggers (WhatsApp link, Phone, Email) */}
      <FloatingButtons />

      {/* 17. Real-Time Support Team chat workspace with dynamic notifications */}
      <LiveChatWidget />

      {/* =========================================================================
                                INTERACTIVE POPUPS & PORTALS
          ========================================================================= */}

      {/* Register application form */}
      {isRegisterOpen && (
        <RegisterModal 
          isOpen={isRegisterOpen} 
          onClose={() => setIsRegisterOpen(false)} 
          selectedServicePreset={selectedService}
        />
      )}

      {/* Auth Modals (Client Entry Sign In & Account Creator) */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialTab={authInitialTab}
      />

      {/* Profile Modal */}
      <UserProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Secure CA/CS Operational Admin Dashboard */}
      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
}
