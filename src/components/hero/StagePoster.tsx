export default function StagePoster() {
  return <div className="workflow-poster" aria-hidden="true">
    <span className="workflow-poster__shadow" />
    <span className="workflow-poster__ring workflow-poster__ring--outer" />
    <span className="workflow-poster__ring workflow-poster__ring--inner" />
    <span className="workflow-poster__orb"><i /><i /><i /></span>
    <span className="workflow-poster__spark workflow-poster__spark--a" />
    <span className="workflow-poster__spark workflow-poster__spark--b" />
  </div>;
}
