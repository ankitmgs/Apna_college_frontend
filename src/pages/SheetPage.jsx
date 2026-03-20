import { useState, useEffect } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TopicCard from '../components/TopicCard';

const SheetPage = () => {
  const [topics, setTopics] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sheetRes, progressRes] = await Promise.all([
          api.get('/api/sheet'),
          api.get('/api/progress'),
        ]);
        setTopics(sheetRes.data);
        const map = {};
        progressRes.data.forEach(({ problemId, done }) => {
          map[problemId] = done;
        });
        setProgressMap(map);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleToggle = async (problemId) => {
    try {
      const { data } = await api.post('/api/progress/toggle', { problemId });
      setProgressMap((prev) => ({ ...prev, [problemId]: data.done }));
    } catch (err) {
      console.error('Toggle failed:', err);
    }
  };

  const totalProblems = topics.reduce(
    (acc, t) => acc + t.topics.reduce((a, sub) => a + sub.problems.length, 0),
    0
  );
  const solvedProblems = Object.values(progressMap).filter(Boolean).length;

  if (loading) return <div className="center-text">Loading...</div>;
  if (error) return <div className="center-text error">{error}</div>;

  return (
    <div>
      <Navbar />
      <div className="sheet-container">
        <div className="progress-summary">
          <strong>Progress: {solvedProblems} / {totalProblems} problems solved</strong>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: totalProblems ? `${(solvedProblems / totalProblems) * 100}%` : '0%' }}
            />
          </div>
        </div>
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            progressMap={progressMap}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
};

export default SheetPage;
