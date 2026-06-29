import React, { useState } from 'react';
import { Map, Calendar, Search, Brain, CheckCircle, RefreshCw, ExternalLink } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ShareButton from '../components/ui/ShareButton';
import { useGemini } from '../hooks/useGemini';
import { useRoadmap } from '../hooks/useRoadmap';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

const LearningRoadmapPage = () => {
  const [step, setStep] = useState(1);
  const [periodType, setPeriodType] = useState('days');
  const [formData, setFormData] = useState({
    topic: '',
    period: 7,
  });

  const { loading, getRoadmap } = useGemini();
  const { saveRoadmap, updateMilestoneStatus } = useRoadmap();
  const { user } = useAuth();

  const [roadmap, setRoadmap] = useState(null);
  const [roadmapId, setRoadmapId] = useState(null);
  const [genStep, setGenStep] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStep(2);

    try {
      setGenStep(1); // Searching
      const roadmapData = await getRoadmap({
        topic: formData.topic,
        period: formData.period,
        periodType
      });

      setGenStep(3); // Designing
      const id = await saveRoadmap(user.uid, roadmapData);

      setRoadmap(roadmapData);
      setRoadmapId(id);
      setGenStep(4);
      setStep(3);
    } catch (error) {
      toast.error("Generation failed. Please try again.");
      setStep(1);
    }
  };

  const handleStatusChange = async (milestoneId, status) => {
    try {
      await updateMilestoneStatus(user.uid, roadmapId, milestoneId, status);
      setRoadmap(prev => ({
        ...prev,
        milestones: prev.milestones.map(m => m.id === milestoneId ? { ...m, status } : m)
      }));
      toast.success(`Marked as ${status}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const progress = roadmap
    ? (roadmap.milestones.filter(m => m.status === 'completed').length / roadmap.milestones.length) * 100
    : 0;

  return (
    <PageWrapper>
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <Map className="text-success" /> Learning Roadmap
        </h1>

        {step === 1 && (
          <GlassCard className="animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-8">
              <Input
                label="What do you want to learn?"
                placeholder="e.g. Master React.js, Introduction to Machine Learning"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                required
              />

              <div className="space-y-4">
                <label className="text-sm font-medium text-text-secondary ml-1">Learning Period</label>
                <div className="flex bg-white/5 p-1 rounded-xl w-fit">
                  <button
                    type="button"
                    onClick={() => setPeriodType('days')}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${periodType === 'days' ? 'bg-obsidian-accent text-white shadow-lg' : 'text-text-muted hover:text-text-secondary'}`}
                  >
                    Short (Days)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodType('weeks')}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${periodType === 'weeks' ? 'bg-obsidian-accent text-white shadow-lg' : 'text-text-muted hover:text-text-secondary'}`}
                  >
                    Extended (Weeks)
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  {(periodType === 'days' ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4]).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setFormData({...formData, period: n})}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all ${formData.period === n ? 'border-obsidian-accent bg-obsidian-accent/10 text-obsidian-accent font-bold' : 'border-white/10 bg-white/5 text-text-muted hover:border-white/20'}`}
                    >
                      {n}
                    </button>
                  ))}
                  <span className="self-center ml-2 text-text-secondary font-medium">
                    {periodType === 'days' ? (formData.period === 1 ? 'Day' : 'Days') : (formData.period === 1 ? 'Week' : 'Weeks')}
                  </span>
                </div>
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg">
                Generate Roadmap
              </Button>
            </form>
          </GlassCard>
        )}

        {step === 2 && (
          <GlassCard className="py-12 flex flex-col items-center">
            <div className="w-full max-w-md space-y-8">
              {[
                { id: 1, text: "Scanning resources for your curriculum...", icon: <Search size={20} /> },
                { id: 2, text: "Designing your learning path with Gemini 2.5...", icon: <Brain size={20} /> },
                { id: 3, text: "Structuring milestones and resources...", icon: <Map size={20} /> },
                { id: 4, text: "Finalizing your roadmap...", icon: <CheckCircle size={20} /> },
              ].map((s) => (
                <div key={s.id} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${genStep >= s.id ? 'bg-success text-white' : 'bg-white/5 text-text-muted border border-white/10'}`}>
                    {genStep > s.id ? <CheckCircle size={20} /> : s.icon}
                  </div>
                  <p className={`text-sm font-medium ${genStep === s.id ? 'text-white animate-pulse' : genStep > s.id ? 'text-success' : 'text-text-muted'}`}>
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {step === 3 && roadmap && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">{roadmap.title}</h2>
                <p className="text-text-secondary text-sm mb-4">
                  {roadmap.totalPeriods} {roadmap.periodType}s · {roadmap.milestones.length} Milestones
                </p>
                <ShareButton
                  getBlobFn={async () => {
                    const json = JSON.stringify(roadmap, null, 2);
                    return new Blob([json], { type: "application/json" });
                  }}
                  folder="roadmaps"
                  filename={`${formData.topic.replace(/\s+/g, "-").toLowerCase()}-roadmap.json`}
                  label="🔗 Share Roadmap"
                />
              </div>
              <div className="w-full md:w-64">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                  <span>Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="relative border-l-2 border-white/5 ml-4 pl-8 space-y-12">
              {roadmap.milestones.map((milestone, idx) => (
                <div key={milestone.id} className="relative">
                  {/* Timeline Node */}
                  <div className={`absolute -left-[41px] top-0 w-5 h-5 rounded-full border-4 border-obsidian-dark z-10 transition-colors ${milestone.status === 'completed' ? 'bg-success' : milestone.status === 'ongoing' ? 'bg-warning' : 'bg-white/10'}`}></div>

                  <GlassCard className={`relative transition-all duration-300 ${milestone.status === 'ongoing' ? 'ring-2 ring-warning/30 scale-[1.02]' : ''}`}>
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-widest text-text-muted border border-white/5">
                            {milestone.period}
                          </span>
                          <h4 className="text-lg font-bold text-white">{milestone.heading}</h4>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed mb-6">
                          {milestone.summary}
                        </p>

                        <div className="space-y-2">
                          <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">Resources</p>
                          {milestone.resources.map((res, i) => (
                            <a
                              key={i}
                              href={res.url}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-obsidian-accent/30 transition-all group"
                            >
                              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{res.title}</span>
                              <ExternalLink size={14} className="text-text-muted group-hover:text-obsidian-accent transition-colors" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="flex md:flex-col gap-2 md:w-32">
                        <button
                          onClick={() => handleStatusChange(milestone.id, 'todo')}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${milestone.status === 'todo' || !milestone.status ? 'bg-white/10 border-white/10 text-white' : 'border-white/5 text-text-muted hover:bg-white/5'}`}
                        >
                          Todo
                        </button>
                        <button
                          onClick={() => handleStatusChange(milestone.id, 'ongoing')}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${milestone.status === 'ongoing' ? 'bg-warning/20 border-warning text-warning shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'border-white/5 text-text-muted hover:bg-white/5'}`}
                        >
                          Ongoing
                        </button>
                        <button
                          onClick={() => handleStatusChange(milestone.id, 'completed')}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${milestone.status === 'completed' ? 'bg-success/20 border-success text-success shadow-[0_0_10px_rgba(16,185,129,0.2)]' : 'border-white/5 text-text-muted hover:bg-white/5'}`}
                        >
                          Completed
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center pb-12">
              <Button variant="ghost" onClick={() => setStep(1)} className="flex gap-2">
                <RefreshCw size={18} /> Build Another Roadmap
              </Button>
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default LearningRoadmapPage;
