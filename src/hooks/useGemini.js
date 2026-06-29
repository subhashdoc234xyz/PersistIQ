import { useState } from 'react';
import { searchWeb } from '../services/searchService';
import { generateArticle, generateRoadmap } from '../services/geminiService';
import toast from 'react-hot-toast';

export const useGemini = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getArticle = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const searchResults = await searchWeb(params.topic);
      if (searchResults.length === 0) {
        toast("⚠️ Live search unavailable — generating from AI knowledge only.", {
          icon: "🧠",
          style: { background: "#1B3A6B", color: "#F0F4FF" }
        });
      }
      const article = await generateArticle({ ...params, searchResults });
      return { article, searchResults };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getRoadmap = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const searchResults = await searchWeb(params.topic);
      if (searchResults.length === 0) {
        toast("⚠️ Live search unavailable — generating from AI knowledge only.", {
          icon: "🧠",
          style: { background: "#1B3A6B", color: "#F0F4FF" }
        });
      }
      const roadmap = await generateRoadmap({ ...params, searchResults });
      return roadmap;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, getArticle, getRoadmap };
};
