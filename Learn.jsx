import { useState } from "react";
import { scamTypes } from "../data/scamTypes";

function Learn() {
  // the id of the card that is open (only one at a time)
  const [openId, setOpenId] = useState("");

  function toggleCard(id) {
    if (openId === id) {
      setOpenId("");
    } else {
      setOpenId(id);
    }
  }

  return (
    <div className="page">
      <h1>The tricks scammers use</h1>
      <p className="page-sub">Tap a card to see the red flags and what you should do.</p>

      <div className="learn-grid">
        {scamTypes.map((scam) => (
          <div key={scam.id} className={"scam-card " + scam.color}>
            <button className="scam-head" onClick={() => toggleCard(scam.id)}>
              <h3>{scam.name}</h3>
              <p>{scam.story}</p>
            </button>

            {openId === scam.id && (
              <div className="scam-body">
                <h4>Red flags</h4>
                <ul>
                  {scam.flags.map((flag, index) => (
                    <li key={index}>{flag}</li>
                  ))}
                </ul>

                <h4>What to do</h4>
                <ul>
                  {scam.todo.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Learn;
