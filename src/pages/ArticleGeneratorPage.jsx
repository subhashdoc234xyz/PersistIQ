import React, { useState } from 'react';
import { Search, Brain, PenTool, FileDown, CheckCircle, RefreshCw } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ShareButton from '../components/ui/ShareButton';
import { useGemini } from '../hooks/useGemini';
import { buildArticlePDF, downloadPDF } from '../services/pdfService';
import toast from 'react-hot-toast';

const ArticleGeneratorPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    topic: '',
    pages: '4 pages',
    pageSize: 'a4',
    style: 'Academic'
  });

  const { loading, getArticle } = useGemini();
  const [result, setResult] = useState(null);
  const [genStep, setGenStep] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStep(2);

    try {
      setGenStep(1); // Searching
      const { article, searchResults } = await getArticle(formData);

      setGenStep(3); // Writing (simplified steps for UI)
      setResult({ article, searchResults });

      setGenStep(4); // Building PDF
      setStep(3);
    } catch (error) {
      toast.error("Generation failed. Please try again.");
      setStep(1);
    }
  };

  const handleDownload = () => {
    const doc = buildArticlePDF({
      title: formData.topic,
      content: result.article,
      sources: result.searchResults,
      pageSize: formData.pageSize
    });
    downloadPDF(doc, `${formData.topic.replace(/\s+/g, '_')}.pdf`);
  };


  return (
    <PageWrapper>
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <PenTool className="text-obsidian-accent" /> Article Generator
        </h1>

        {step === 1 && (
          <GlassCard className="animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="What's your topic?"
                placeholder="e.g. The Impact of Quantum Computing on Cryptography"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-text-secondary ml-1">Article Length</label>
                  <select
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-obsidian-accent appearance-none"
                    value={formData.pages}
                    onChange={(e) => setFormData({...formData, pages: e.target.value})}
                  >
                    {['2 pages', '4 pages', '6 pages', '8 pages', '10 pages'].map(p => (
                      <option key={p} value={p} className="bg-obsidian-mid">{p}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-text-secondary ml-1">Page Size</label>
                  <select
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-obsidian-accent appearance-none"
                    value={formData.pageSize}
                    onChange={(e) => setFormData({...formData, pageSize: e.target.value})}
                  >
                    <option value="a4" className="bg-obsidian-mid">A4</option>
                    <option value="letter" className="bg-obsidian-mid">Letter (US)</option>
                    <option value="a3" className="bg-obsidian-mid">A3</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-text-secondary ml-1">Writing Style</label>
                  <select
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-obsidian-accent appearance-none"
                    value={formData.style}
                    onChange={(e) => setFormData({...formData, style: e.target.value})}
                  >
                    {['Academic', 'Beginner Friendly', 'Technical Deep Dive', 'News Article'].map(s => (
                      <option key={s} value={s} className="bg-obsidian-mid">{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg">
                Generate Article
              </Button>
            </form>
          </GlassCard>
        )}

        {step === 2 && (
          <GlassCard className="py-12 flex flex-col items-center">
            <div className="w-full max-w-md space-y-8">
              {[
                { id: 1, text: "Searching the web for latest sources...", icon: <Search size={20} /> },
                { id: 2, text: "Analyzing content with Gemini 2.5...", icon: <Brain size={20} /> },
                { id: 3, text: "Writing your article...", icon: <PenTool size={20} /> },
                { id: 4, text: "Building your PDF...", icon: <FileDown size={20} /> },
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

        {step === 3 && result && (
          <div className="space-y-6 animate-fade-in">
            <GlassCard>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{formData.topic}</h2>
                  <p className="text-text-secondary text-sm">
                    {formData.pages} · {formData.style} · {new Date().toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                  <Button variant="primary" className="px-4 py-2" onClick={handleDownload}>
                    <FileDown size={18} className="mr-2" /> Download PDF
                  </Button>
                  <ShareButton
                    getBlobFn={async () => {
                      const doc = buildArticlePDF({
                        title: formData.topic,
                        content: result.article,
                        sources: result.searchResults,
                        pageSize: formData.pageSize
                      });
                      return doc.output("blob");
                    }}
                    folder="articles"
                    filename={`${formData.topic.replace(/\s+/g, "-").toLowerCase()}.pdf`}
                    label="🔗 Share Link"
                  />
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 mb-8 max-h-[400px] overflow-y-auto">
                <div className="prose prose-invert max-w-none">
                  <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">
                    {result.article}
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-4">Sources Consulted</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.searchResults.map((src, i) => (
                  <a
                    key={i}
                    href={src.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg bg-white/5 border border-white/5 hover:border-obsidian-accent/30 transition-all text-sm truncate text-text-secondary"
                  >
                    <div className="font-medium text-text-primary mb-1 truncate">{src.title}</div>
                    <div className="text-xs text-obsidian-accent truncate">{src.link}</div>
                  </a>
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <Button variant="ghost" onClick={() => setStep(1)} className="flex gap-2">
                  <RefreshCw size={18} /> Generate Another
                </Button>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default ArticleGeneratorPage;
