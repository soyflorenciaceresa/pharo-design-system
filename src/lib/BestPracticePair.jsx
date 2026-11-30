import Verdict from './Verdict.jsx';

// Par correcto / incorrecto: dos contenedores azules con su nota debajo.
export default function Pair({ title, good, bad, goodText, badText }) {
  return (
    <>
      <h3 className="bpTitle bpTitleNext">{title}</h3>
      <div className="bpPair">
        <div>
          <div className="demo demoHero bpStage bpStageSm">{good}</div>
          <Verdict ok>{goodText}</Verdict>
        </div>
        <div>
          <div className="demo demoHero bpStage bpStageSm">{bad}</div>
          <Verdict>{badText}</Verdict>
        </div>
      </div>
    </>
  );
}
