import { useState } from 'react';
import { db } from '../services/firebase';
import { doc, setDoc, getDoc, updateDoc, collection } from 'firebase/firestore';

export const useRoadmap = () => {
  const [loading, setLoading] = useState(false);

  const saveRoadmap = async (userId, roadmap) => {
    setLoading(true);
    try {
      const roadmapId = `${Date.now()}`;
      const roadmapRef = doc(db, `users/${userId}/roadmaps/${roadmapId}`);
      await setDoc(roadmapRef, {
        ...roadmap,
        createdAt: new Date(),
        id: roadmapId
      });
      return roadmapId;
    } catch (err) {
      console.error("Error saving roadmap:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateMilestoneStatus = async (userId, roadmapId, milestoneId, status) => {
    try {
      const roadmapRef = doc(db, `users/${userId}/roadmaps/${roadmapId}`);
      const roadmapSnap = await getDoc(roadmapRef);
      if (roadmapSnap.exists()) {
        const milestones = roadmapSnap.data().milestones.map(m =>
          m.id === milestoneId ? { ...m, status } : m
        );
        await updateDoc(roadmapRef, { milestones });
      }
    } catch (err) {
      console.error("Error updating milestone:", err);
      throw err;
    }
  };

  return { loading, saveRoadmap, updateMilestoneStatus };
};
