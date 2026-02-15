import "./App.css";
import bntpic from "./imagez/bntpic.jpeg";

function App() {
  function Avatar() {
    return (
      <img
        src={bntpic}
        alt="Bnt Faqeeh"
        className="avatar"
      />
    );
  }

  function Intro() {
    return (
      <div>
        <h1>Bnt Faqeeh</h1>
        <p>
         im a computer science student and passionate young girl who believes tech can solve, if not every problem,
          but most problems.
        </p>
      </div>
    );
  }

  function Skill(props) {
    return (
      <div className={`skill ${props.className}`}>
        <span>{props.skill}</span> {props.emoji}
      </div>
    );
  }

  function SkillList() {
    return (
      <div className="skill-list">
        <Skill skill="React" emoji="💪" className="react" />
        <Skill skill="HTML/CSS" emoji="👍" className="html" />
        <Skill skill="JavaScript" emoji="✨" className="js" />
        <Skill skill="Node.js" emoji="🚀" className="node" />
      </div>
    );
  }

  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

export default App;
