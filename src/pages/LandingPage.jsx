import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Map, Globe, Shield, Zap } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';

const LandingPage = () => {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-12 pb-24 text-center">
        <div className="animate-slide-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-obsidian-accent/10 border border-obsidian-accent/20 text-obsidian-accent text-xs font-bold uppercase tracking-wider mb-6">
            AI-Powered Research & Learning
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Persist. Learn. <span className="bg-gradient-to-r from-obsidian-accent to-blue-400 bg-clip-text text-transparent">Create.</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate deep-dive articles and personalized learning roadmaps, powered by Gemini 2.5 and real-time internet research.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/auth">
              <Button variant="primary" className="px-8 py-4 text-lg">
                Start for Free <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Button variant="ghost" className="px-8 py-4 text-lg">
              See How It Works
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-text-muted text-sm font-medium">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-obsidian-accent" />
              <span>Free Forever</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-obsidian-accent" />
              <span>Gemini 2.5</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-obsidian-accent" />
              <span>Live Web Search</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard animate delay="0s" className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-obsidian-accent/20 rounded-xl flex items-center justify-center text-obsidian-accent">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">AI Article Generator</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Generate multi-page, research-backed PDF articles with real internet citations and a custom PersistIQ cover page.
              </p>
            </GlassCard>

            <GlassCard animate delay="0.3s" className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center text-success">
                <Map size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Learning Roadmap</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Choose 1–7 days or 1–4 weeks. Get a broken-down roadmap with curated resource links and milestone tracking.
              </p>
            </GlassCard>

            <GlassCard animate delay="0.6s" className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center text-warning">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Live Web Research</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Every output is powered by real-time internet search. No hallucinated citations — only verified links.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white/5 border-y border-glass-border">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-obsidian-accent flex items-center justify-center text-white text-2xl font-bold">1</div>
              <h4 className="text-xl font-bold text-white">Choose your tool</h4>
              <p className="text-text-muted text-sm">Select between Article Generator or Learning Roadmap.</p>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-obsidian-accent flex items-center justify-center text-white text-2xl font-bold">2</div>
              <h4 className="text-xl font-bold text-white">Enter preferences</h4>
              <p className="text-text-muted text-sm">Provide your topic, length, and style requirements.</p>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-obsidian-accent flex items-center justify-center text-white text-2xl font-bold">3</div>
              <h4 className="text-xl font-bold text-white">Get your output</h4>
              <p className="text-text-muted text-sm">Receive a polished PDF or an interactive roadmap.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 container mx-auto px-6">
        <GlassCard className="py-16 text-center bg-gradient-to-br from-obsidian-accent/10 to-transparent">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to build something that persists?</h2>
          <p className="text-text-secondary mb-10 max-w-lg mx-auto">Join thousands of researchers and learners today.</p>
          <Link to="/auth">
            <Button variant="primary" className="px-10 py-4 font-bold">
              Create Your Account — It's Free
            </Button>
          </Link>
        </GlassCard>
      </section>
    </PageWrapper>
  );
};

export default LandingPage;
