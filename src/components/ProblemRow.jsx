import LevelBadge from './LevelBadge';

const ProblemRow = ({ problem, done, onToggle }) => {
  return (
    <tr className={done ? 'problem-row done' : 'problem-row'}>
      <td>
        <input
          type="checkbox"
          checked={!!done}
          onChange={() => onToggle(problem.id)}
        />
      </td>
      <td>{problem.title}</td>
      <td>
        <LevelBadge level={problem.level} />
      </td>
      <td>
        <a href={problem.youtubeUrl} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
      </td>
      <td>
        <a href={problem.leetcodeUrl} target="_blank" rel="noopener noreferrer">
          LeetCode
        </a>
      </td>
      <td>
        <a href={problem.articleUrl} target="_blank" rel="noopener noreferrer">
          Article
        </a>
      </td>
    </tr>
  );
};

export default ProblemRow;
