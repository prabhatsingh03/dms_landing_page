import { useEffect, useRef } from 'react';
import { Layers, Zap, Activity, Cpu, ChevronRight } from 'lucide-react';
import { motion, useSpring } from 'framer-motion';
import Component from '@/components/ui/neutrino';

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 100, damping: 30 });
  const y = useSpring(0, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width - 0.5) * 20;
    const yPct = (mouseY / height - 0.5) * -20;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: y, rotateY: x, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, index }: { icon: any, title: string, description: string, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <TiltCard className="bg-bg-card/80 border border-white/10 p-10 rounded-xl transition-all duration-300 hover:border-accent/50 relative overflow-hidden group h-full">
      <div className="absolute inset-0 bg-radial-at-tl from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-accent">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-headline font-bold mb-4">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </TiltCard>
  </motion.div>
);

const TechnicalButton = ({ children, href, className = "" }: { children: React.ReactNode, href: string, className?: string }) => (
  <motion.a
    href={href}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`group relative inline-flex items-center justify-center px-8 py-4 font-mono font-bold text-accent uppercase tracking-widest overflow-hidden transition-all ${className}`}
  >
    {/* Button Background */}
    <div className="absolute inset-0 border border-accent/40 bg-accent/5 backdrop-blur-sm group-hover:bg-accent/10 group-hover:border-accent transition-all duration-300" />

    {/* Corner Brackets */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-accent opacity-60 group-hover:opacity-100 transition-opacity" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-accent opacity-60 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-accent opacity-60 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-accent opacity-60 group-hover:opacity-100 transition-opacity" />

    {/* Inner Scanline Effect */}
    <div className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-500 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-accent animate-[scan_2s_linear_infinite]" />
    </div>

    <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
      {children}
    </span>

    {/* Outer Glow */}
    <div className="absolute inset-0 shadow-[0_0_20px_rgba(245,166,35,0)] group-hover:shadow-[0_0_30px_rgba(245,166,35,0.2)] transition-all duration-300" />
  </motion.a>
);

const ConnectionLine = () => (
  <div className="hidden lg:block absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-0.5 overflow-hidden">
    <div className="w-full h-full bg-white/5 relative">
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 w-20 h-full bg-gradient-to-r from-transparent via-accent to-transparent"
      />
    </div>
  </div>
);

const Step = ({ num, title, description, isLast = false, index }: { num: string, title: string, description: string, isLast?: boolean, index: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    className="flex-1 text-center relative group"
  >
    <div className="w-10 h-10 bg-bg-card border-2 border-accent text-accent rounded-full flex items-center justify-center mx-auto mb-6 font-mono font-bold relative z-10 shadow-[0_0_15px_rgba(245,166,35,0.2)]">
      {num}
    </div>
    <h3 className="text-lg font-headline font-bold mb-2">{title}</h3>
    <p className="text-text-secondary text-sm">{description}</p>
    {!isLast && <ConnectionLine />}
  </motion.div>
);

function App() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Component loaded
  }, []);

  return (
    <div className="min-h-screen text-white selection:bg-accent selection:text-black blueprint-grid relative">
      <div className="noise-overlay" />
      <div className="scanline" />
      <Component />

      <nav className="fixed top-0 left-0 right-0 h-20 border-b border-white/10 backdrop-blur-sm bg-bg-deep/30 z-50">
        <div className="max-w-[1200px] mx-auto px-8 h-full flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* Logo removed from here */}
          </div>
          <TechnicalButton href="/login" className="px-6 py-2 text-sm">
            Sign In
          </TechnicalButton>
        </div>
      </nav>

      <main className="pt-20 relative">
        {/* Hero Section */}
        <section ref={heroRef} className="min-h-screen flex items-center container max-w-[1200px] mx-auto px-8 relative overflow-hidden">
          <div className="flex flex-col items-center text-center w-full relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="font-mono text-5xl font-bold tracking-normal text-accent mb-14 inline-block scale-y-[2.0] scale-x-[1.7] origin-center">
                <span className="text-white">D.O.C.O.</span>M.O
              </div>
              <p className="font-mono text-xs text-accent uppercase tracking-[0.1em] mb-4">Document Control System</p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl font-headline font-bold leading-[1.1] mb-8 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent max-w-[700px]"
              >
                Document Control, Management and Optimization System
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl text-text-secondary mb-12 max-w-[700px]"
              >
                Streamline transmittals, approvals, registers, and document workflows with precision and clarity.
              </motion.p>
              <TechnicalButton href="/login" className="px-10 py-5 text-lg">
                Sign In <ChevronRight className="ml-2" />
              </TechnicalButton>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 container max-w-[1200px] mx-auto px-8 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <FeatureCard
              index={0}
              icon={Layers}
              title="Centralized Control"
              description="Maintain a single source of truth for all files across your entire organization."
            />
            <FeatureCard
              index={1}
              icon={Zap}
              title="Workflow Automation"
              description="Automate approvals, tracking, and routing to eliminate manual bottlenecks."
            />
            <FeatureCard
              index={2}
              icon={Activity}
              title="Real-time Tracking"
              description="Monitor document lifecycle and approvals with granular visibility."
            />
            <FeatureCard
              index={3}
              icon={Cpu}
              title="AI-Powered Optimization"
              description="Intelligent insights and predictive analytics for your document handling."
            />
          </div>
        </section>

        {/* How It Works */}
        <section className="py-32 container max-w-[1200px] mx-auto px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">Process Flow</p>
            <h2 className="text-4xl font-headline font-bold">How It Works</h2>
          </motion.div>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 relative">
            <Step index={0} num="01" title="Upload Documents" description="Securely ingest files into the central repository." />
            <Step index={1} num="02" title="Manage & Route" description="Assign workflows and define approval paths." />
            <Step index={2} num="03" title="Track & Approve" description="Real-time oversight and digital signatures." isLast />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 container max-w-[1200px] mx-auto px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 border border-white/10 p-20 rounded-[32px] text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h2 className="text-5xl font-headline font-bold mb-10 relative z-10">Take Control of Your Document Ecosystem</h2>
            <TechnicalButton href="/login" className="px-12 py-5 text-xl">
              Go to Login
            </TechnicalButton>
          </motion.div>
        </section>
      </main>

      <footer className="py-16 border-t border-white/10 text-center relative z-10">
        <div className="container max-w-[1200px] mx-auto px-8">
          <div className="font-mono font-bold text-2xl mb-6">
            <span className="text-white">D.O.C.O.</span><span className="text-accent">M.O.</span>
          </div>
          <div className="flex justify-center gap-8 mb-8 text-text-muted text-sm">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Contact Support</a>
          </div>
          <p className="text-text-muted text-xs">© 2026 DOCOMO System</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
