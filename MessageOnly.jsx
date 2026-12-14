// Temporary page: it only exists so this part can be tested alone.
// It is not needed after the parts are merged.
import MessageChecker from "../components/MessageChecker";

function MessageOnly() {
  return (
    <div className="page narrow">
      <h1>Message analyzer</h1>
      <div className="card">
        <MessageChecker />
      </div>
    </div>
  );
}

export default MessageOnly;
