import SectionTitle from "./SectionTitle";
import SkillBadge from "./SkillBadge";

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section">
      <SectionTitle title="Skills" subtitle="Technologies I use regularly" />

      <div className="badges">
        {skills.map((s) => (
          <SkillBadge key={s.name} name={s.name} level={s.level} />
        ))}
      </div>
    </section>
  );
}