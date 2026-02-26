export default function SkillBadge({ name, level }) {
  return (
    <div className="badge">
      <span className="badge-name">{name}</span>
      <span className="badge-level">{level}</span>
    </div>
  );
}