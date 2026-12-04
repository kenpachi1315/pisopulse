import { useCallback, useEffect, useState } from "react";
import { Activity, Check, CircleAlert, Coins, Monitor, RotateCcw, Server, X } from "lucide-react";
import { ReservationModal } from "./ReservationModal";

const workstations = ["PC1", "PC2", "PC3"] as const;

export function CoinslotDemo() {
  const [owner, setOwner] = useState<string | null>(null);
  const [offlinePc, setOfflinePc] = useState<string | null>(null);
  const [recovering, setRecovering] = useState(false);
  const [modalOwner, setModalOwner] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState("Server ready. All workstations are available.");

  useEffect(() => {
    if (!recovering) return;
    const timer = window.setTimeout(() => {
      setOwner(null);
      setOfflinePc(null);
      setRecovering(false);
      setServerMessage("Stale reservation cleared. The coinslot is available again.");
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [recovering]);

  const closeModal = useCallback(() => setModalOwner(null), []);

  function attemptReservation(pc: string) {
    if (owner) {
      setModalOwner(owner);
      return;
    }
    setOwner(pc);
    setServerMessage(`${pc} reserved the shared coinslot.`);
  }

  function releaseReservation() {
    if (!owner) return;
    const releasedBy = owner;
    setOwner(null);
    setServerMessage(`${releasedBy} released the coinslot. It is available for the shop.`);
  }

  function simulateShutdown() {
    if (!owner || recovering) return;
    setOfflinePc(owner);
    setRecovering(true);
    setServerMessage(`${owner} went offline. The server detected a stale reservation and is recovering the coinslot…`);
  }

  function resetDemo() {
    setOwner(null);
    setOfflinePc(null);
    setRecovering(false);
    setModalOwner(null);
    setServerMessage("Demo reset. All workstations are available.");
  }

  return (
    <section aria-labelledby="demo-title" className="demo-section section-pad" id="demo">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow"><span className="eyebrow-dot" /> TRY THE CONCEPT</p>
          <h2 id="demo-title">One coinslot. Three PCs. <span>One clear queue.</span></h2>
          <p>See how a central reservation could coordinate one shared coin acceptor. This is a browser-only simulation, isolated from PisoPulse software and hardware.</p>
        </div>

        <div className="simulation-label"><span className="simulation-dot" /> SIMULATION ONLY <span className="simulation-divider" /> No shop server or coinslot is connected</div>

        <div className="demo-board">
          <div className="demo-board-head">
            <div><span className="board-kicker">SHOP FLOOR PREVIEW</span><h3>Workstation access</h3></div>
            <button className="button button-outline button-small" onClick={resetDemo} type="button"><RotateCcw size={15} /> Reset demo</button>
          </div>

          <div className="server-node">
            <div className="server-node-icon"><Server size={20} aria-hidden="true" /></div>
            <div className="server-node-copy"><strong>PisoPulse Server</strong><span>Coinslot reservation manager <span className="illustration-tag">SIMULATED</span></span></div>
            <span className="server-online"><span /> Online</span>
          </div>

          <div aria-hidden="true" className="connector-lines"><span /><span /><span /></div>

          <div aria-label="Demo workstations" className="workstation-grid">
            {workstations.map((pc) => {
              const isOwner = owner === pc;
              const isOffline = offlinePc === pc;
              const status = isOffline ? "Offline" : isOwner ? (recovering ? "Recovering" : "Coinslot reserved") : "Available";
              return (
                <article className={`workstation-card${isOwner ? " is-reserved" : ""}${isOffline ? " is-offline" : ""}`} key={pc}>
                  <div className="workstation-title"><span className="monitor-icon"><Monitor size={19} aria-hidden="true" /></span><div><span className="workstation-name">{pc}</span><span className={`workstation-status${isOffline ? " status-offline" : isOwner ? " status-reserved" : ""}`}><span />{status}</span></div></div>
                  {isOwner ? (
                    <button className="button button-release" disabled={recovering} onClick={releaseReservation} type="button"><X size={15} /> Release coinslot</button>
                  ) : (
                    <button aria-label={`Insert coin on ${pc}`} className="button button-pc" disabled={isOffline} onClick={() => attemptReservation(pc)} type="button"><Coins size={16} /> Insert coin</button>
                  )}
                </article>
              );
            })}
          </div>

          <div className="demo-foot">
            <div aria-live="polite" className={`server-log${recovering ? " is-recovering" : ""}`}>
              {recovering ? <Activity className="recovery-icon" size={18} aria-hidden="true" /> : serverMessage.includes("available") || serverMessage.includes("released") || serverMessage.includes("cleared") ? <Check size={18} aria-hidden="true" /> : <CircleAlert size={18} aria-hidden="true" />}
              <span>{serverMessage}</span>
            </div>
            <button className="button button-shutdown" disabled={!owner || recovering} onClick={simulateShutdown} type="button">Simulate PC Shutdown</button>
          </div>
          <p className="demo-disclaimer">Shutdown recovery shown here is a simulation and has not been verified against a released PisoPulse build.</p>
        </div>
      </div>
      <ReservationModal owner={modalOwner} onClose={closeModal} />
    </section>
  );
}
