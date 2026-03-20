const colors = {
  Easy: { background: '#d4edda', color: '#155724' },
  Medium: { background: '#fff3cd', color: '#856404' },
  Tough: { background: '#f8d7da', color: '#721c24' },
};

const LevelBadge = ({ level }) => {
  const style = colors[level] || { background: '#e2e3e5', color: '#383d41' };
  return (
    <span className="level-badge" style={style}>
      {level}
    </span>
  );
};

export default LevelBadge;
