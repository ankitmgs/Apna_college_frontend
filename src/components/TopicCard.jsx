import { useState } from 'react';
import ProblemRow from './ProblemRow';

const TopicCard = ({ topic, progressMap, onToggle }) => {
  const [open, setOpen] = useState(true);

  const totalProblems = topic.topics.reduce((acc, sub) => acc + sub.problems.length, 0);
  const solvedProblems = topic.topics.reduce(
    (acc, sub) => acc + sub.problems.filter((p) => progressMap[p.id]).length,
    0
  );

  return (
    <div className="topic-card">
      <div className="topic-header" onClick={() => setOpen(!open)}>
        <h2>{topic.title}</h2>
        <span>
          {solvedProblems}/{totalProblems} solved {open ? '▲' : '▼'}
        </span>
      </div>

      {open && (
        <div className="topic-body">
          {topic.topics.map((subtopic) => (
            <div key={subtopic.id} className="subtopic">
              <h3>{subtopic.title}</h3>
              <table className="problem-table">
                <thead>
                  <tr>
                    <th>Done</th>
                    <th>Problem</th>
                    <th>Level</th>
                    <th>YouTube</th>
                    <th>LeetCode</th>
                    <th>Article</th>
                  </tr>
                </thead>
                <tbody>
                  {subtopic.problems.map((problem) => (
                    <ProblemRow
                      key={problem.id}
                      problem={problem}
                      done={progressMap[problem.id]}
                      onToggle={onToggle}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopicCard;
