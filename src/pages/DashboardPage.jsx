import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Map, ArrowRight } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <PageWrapper>
      <div className="container mx-auto px-6 py-12">
        {user?.isAnonymous && (
          <div className="mb-8 p-4 bg-obsidian-accent/10 border border-obsidian-accent/20 rounded-xl flex items-center justify-between">
            <p className="text-obsidian-accent text-sm">
              You're using PersistIQ as a guest. Sign up to save your work permanently.
            </p>
            <button
              onClick={() => navigate('/auth')}
              className="text-xs font-bold uppercase tracking-wider hover:underline"
            >
              Sign Up →
            </button>
          </div>
        )}

        <div className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome, {user?.displayName || 'Scholar'}
          </h1>
          <p className="text-text-secondary">What would you like to do today?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            onClick={() => navigate('/article')}
            className="group cursor-pointer"
          >
            <GlassCard className="h-full border-transparent hover:border-obsidian-accent/30 transition-all group-hover:-translate-y-1">
              <div className="w-14 h-14 bg-obsidian-accent/20 rounded-2xl flex items-center justify-center text-obsidian-accent mb-6 group-hover:scale-110 transition-transform">
                <FileText size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Article Generator</h3>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Transform any topic into a professional, research-backed article. Complete with citations and a polished PDF cover page.
              </p>
              <div className="flex items-center text-obsidian-accent font-bold group-hover:gap-2 transition-all">
                <span>Generate Article</span>
                <ArrowRight size={20} className="ml-1" />
              </div>
            </GlassCard>
          </div>

          <div
            onClick={() => navigate('/roadmap')}
            className="group cursor-pointer"
          >
            <GlassCard className="h-full border-transparent hover:border-success/30 transition-all group-hover:-translate-y-1">
              <div className="w-14 h-14 bg-success/20 rounded-2xl flex items-center justify-center text-success mb-6 group-hover:scale-110 transition-transform">
                <Map size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Learning Roadmap</h3>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Create a structured path to master any skill. Get curated resources and track your progress through milestones.
              </p>
              <div className="flex items-center text-success font-bold group-hover:gap-2 transition-all">
                <span>Build Roadmap</span>
                <ArrowRight size={20} className="ml-1" />
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default DashboardPage;
