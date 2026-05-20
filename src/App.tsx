import "@xyflow/react/dist/style.css";
import {
  Activity,
  ArrowRight,
  Atom,
  Brain,
  CircuitBoard,
  CircleDotDashed,
  Database,
  Dna,
  HeartPulse,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Sprout,
  Waypoints,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { Background, Controls, ReactFlow, type Edge, type Node } from "@xyflow/react";
import type { CSSProperties, ReactNode } from "react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";
import { MintSelectedObjectButton, WalletControl } from "./components/wallet/WalletControl";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { useLifecycle } from "./hooks/use-lifecycle";
import { staticRelationships, useWorldStore } from "./stores/world.store";
import type { LivingObject, MutationEvent, Relationship, WorldEvent } from "./types";

type NodeColorStyle = CSSProperties & {
  "--node-color": string;
};

function nodeColorStyle(color: string): NodeColorStyle {
  return { "--node-color": color };
}

function App() {
  const { t } = useTranslation();
  useLifecycle();

  const navItems = [
    [t("nav.protocol"), "/"],
    [t("nav.launchApp"), "/app"],
    [t("nav.world"), "/world"],
    [t("nav.relationships"), "/relationships"],
    [t("nav.mutations"), "/mutations"],
  ] as const;

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <Atom size={18} />
          </span>
          <span>{t("app.title")}</span>
        </Link>
        <nav>
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
        <LanguageSwitcher />
        <WalletControl />
      </header>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppDemoPage />} />
        <Route path="/world" element={<WorldPage />} />
        <Route path="/objects/:id" element={<ObjectDetailPage />} />
        <Route path="/relationships" element={<RelationshipsPage />} />
        <Route path="/mutations" element={<MutationsPage />} />
      </Routes>
    </div>
  );
}

function LandingPage() {
  const { t } = useTranslation();
  const objects = useWorldStore((state) => state.objects);
  const mutations = useWorldStore((state) => state.mutations);
  const latestMutation = mutations[0];

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <div className="hero-copy">
          <h1>
            {t("app.title")}
            <span>{t("app.subtitle")}</span>
          </h1>
          <p>{t("app.description")}</p>
          <div className="hero-actions">
            <Link to="/app" className="primary-action">
              {t("hero.exploreEcosystem")} <ArrowRight size={16} />
            </Link>
            <Link to="/world" className="secondary-action">
              {t("hero.viewObjectWorld")}
            </Link>
          </div>
          <div className="hero-pillars">
            <Pillar
              icon={<Sprout size={18} />}
              title={t("pillars.evolve.title")}
              text={t("pillars.evolve.text")}
            />
            <Pillar
              icon={<Brain size={18} />}
              title={t("pillars.remember.title")}
              text={t("pillars.remember.text")}
            />
            <Pillar
              icon={<Network size={18} />}
              title={t("pillars.relate.title")}
              text={t("pillars.relate.text")}
            />
            <Pillar
              icon={<Zap size={18} />}
              title={t("pillars.mutate.title")}
              text={t("pillars.mutate.text")}
            />
          </div>
        </div>

        <section className="ecosystem-preview">
          <div className="preview-header">
            <span>{t("ecosystem.title")}</span>
            <span className="live-chip">
              <Radio size={12} /> {t("ecosystem.live")}
            </span>
          </div>
          <div className="preview-body">
            <div className="preview-stats">
              <StatCard
                label={t("ecosystem.objects")}
                value={objects.length.toString()}
                delta="+24h"
              />
              <StatCard
                label={t("ecosystem.mutations")}
                value={mutations.length.toString()}
                delta="+18%"
              />
              <StatCard
                label={t("ecosystem.relationships")}
                value={staticRelationships.length.toString()}
                delta="+6"
              />
            </div>
            <WorldCanvas objects={objects} />
          </div>
        </section>
      </section>

      <section className="testnet-strip" aria-label="Sui testnet status">
        <StatusItem label={t("status.testnetStatus")} value={t("status.operational")} />
        <StatusItem label={t("status.network")} value={t("status.suiTestnet")} />
        <StatusItem label={t("status.package")} value="0xb05b...2cd0" />
        <StatusItem label={t("status.mode")} value={t("status.demoWallet")} />
      </section>

      <section className="landing-sections">
        <InfoPanel
          index="01"
          title={t("infoPanels.protocolThesis.title")}
          icon={<ShieldCheck size={20} />}
          text={t("infoPanels.protocolThesis.text")}
        >
          <div className="mini-flow">
            <span>{t("flow.birth")}</span>
            <span>{t("flow.growth")}</span>
            <span>{t("flow.evolution")}</span>
            <span>{t("flow.mutation")}</span>
          </div>
        </InfoPanel>

        <InfoPanel
          index="02"
          title={t("infoPanels.lifecycleEngine.title")}
          icon={<CircuitBoard size={20} />}
          text={t("infoPanels.lifecycleEngine.text")}
        >
          <div className="engine-steps">
            {[
              t("flow.tick"),
              t("flow.state"),
              t("flow.interact"),
              t("flow.mutation"),
              t("flow.sync"),
            ].map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </InfoPanel>

        <InfoPanel
          index="03"
          title={t("infoPanels.objectRelationships.title")}
          icon={<Waypoints size={20} />}
          text={t("infoPanels.objectRelationships.text")}
        >
          <div className="relationship-mini-map">
            {objects.slice(0, 5).map((object) => (
              <span key={object.id} style={nodeColorStyle(object.color)} />
            ))}
          </div>
        </InfoPanel>

        <InfoPanel
          index="04"
          title={t("infoPanels.mutationAI.title")}
          icon={<Sparkles size={20} />}
          text={t("infoPanels.mutationAI.text")}
        >
          {latestMutation ? (
            <div className="latest-mutation">
              <strong>{latestMutation.mutationType}</strong>
              <p>{latestMutation.description}</p>
            </div>
          ) : null}
        </InfoPanel>

        <InfoPanel
          index="05"
          title={t("infoPanels.suiInfrastructure.title")}
          icon={<Database size={20} />}
          text={t("infoPanels.suiInfrastructure.text")}
        >
          <div className="sui-stack">
            <span>{t("suiStack.moveModule")}</span>
            <span>{t("suiStack.suiTsSdk")}</span>
            <span>{t("suiStack.dAppKit")}</span>
          </div>
        </InfoPanel>
      </section>
    </main>
  );
}

function AppDemoPage() {
  const { t } = useTranslation();
  const objects = useWorldStore((state) => state.objects);
  const selectedId = useWorldStore((state) => state.selectedId);
  const selected = objects.find((object) => object.id === selectedId) ?? objects[0];

  return (
    <main className="dashboard-grid">
      <section className="world-panel">
        <div className="section-heading">
          <div>
            <h1>{t("dashboard.title")}</h1>
            <p>{t("dashboard.subtitle")}</p>
          </div>
          <div className="chain-status">
            <Radio size={15} />
            {t("dashboard.demoMode")}
          </div>
        </div>
        <WorldCanvas objects={objects} />
      </section>

      <ObjectInspector object={selected} />
      <ObjectGrid objects={objects} />
      <EcosystemFeed />
      <MutationFeed compact />
      <ProtocolPanel />
    </main>
  );
}

function Pillar({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <article className="pillar">
      {icon}
      <strong>{title}</strong>
      <span>{text}</span>
    </article>
  );
}

function StatCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <article className="preview-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{delta}</small>
    </article>
  );
}

function StatusItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="status-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function InfoPanel({
  index,
  title,
  icon,
  text,
  children,
}: {
  index: string;
  title: string;
  icon: ReactNode;
  text: string;
  children: ReactNode;
}) {
  return (
    <article className="info-panel">
      <div className="info-panel-title">
        <span>{index}</span>
        <h2>{title}</h2>
        {icon}
      </div>
      <p>{text}</p>
      {children}
    </article>
  );
}

function WorldPage() {
  const { t } = useTranslation();
  const objects = useWorldStore((state) => state.objects);

  return (
    <main className="page-stack">
      <div className="page-heading">
        <h1>{t("world.title")}</h1>
        <p>{t("world.subtitle")}</p>
      </div>
      <section className="wide-panel graph-page">
        <WorldCanvas objects={objects} large />
      </section>
      <EcosystemFeed />
    </main>
  );
}

function ObjectDetailPage() {
  const { t } = useTranslation();
  const objects = useWorldStore((state) => state.objects);
  const selectedId = useWorldStore((state) => state.selectedId);
  const object = objects.find((item) => item.id === selectedId) ?? objects[0];

  return (
    <main className="detail-layout">
      <ObjectInspector object={object} expanded />
      <section className="wide-panel">
        <div className="section-heading">
          <div>
            <h2>{t("detail.lifecycleSnapshot")}</h2>
            <p>{t("detail.subtitle")}</p>
          </div>
        </div>
        <div className="snapshot-grid">
          <Metric
            label={t("inspector.energy")}
            value={`${object.energy}`}
            icon={<Zap size={16} />}
          />
          <Metric label={t("inspector.mood")} value={object.mood} icon={<HeartPulse size={16} />} />
          <Metric
            label={t("inspector.age")}
            value={`${object.age}`}
            icon={<Activity size={16} />}
          />
          <Metric
            label={t("inspector.stage")}
            value={`${t("inspector.stage")} ${object.evolutionStage}`}
            icon={<Sparkles size={16} />}
          />
        </div>
        <div className="dna-block">
          {object.dna.map((trait) => (
            <span key={trait}>{trait}</span>
          ))}
        </div>
      </section>
      <MutationFeed />
    </main>
  );
}

function RelationshipsPage() {
  const { t } = useTranslation();
  const objects = useWorldStore((state) => state.objects);
  const flow = useRelationshipFlow(objects, staticRelationships);

  return (
    <main className="page-stack">
      <div className="page-heading">
        <h1>{t("relationshipGraph.title")}</h1>
        <p>{t("relationshipGraph.subtitle")}</p>
      </div>
      <section className="wide-panel relationship-flow">
        <ReactFlow
          nodes={flow.nodes}
          edges={flow.edges}
          fitView
          nodesDraggable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#274044" gap={24} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </section>
    </main>
  );
}

function MutationsPage() {
  const { t } = useTranslation();

  return (
    <main className="page-stack">
      <div className="page-heading">
        <h1>{t("mutationsPage.title")}</h1>
        <p>{t("mutationsPage.subtitle")}</p>
      </div>
      <MutationFeed />
    </main>
  );
}

function WorldCanvas({ objects, large = false }: { objects: LivingObject[]; large?: boolean }) {
  const { t } = useTranslation();
  const setSelectedId = useWorldStore((state) => state.setSelectedId);
  const selectedId = useWorldStore((state) => state.selectedId);

  return (
    <div className={large ? "world-canvas world-canvas-large" : "world-canvas"}>
      <div className="relationship-lines">
        {staticRelationships.map((relationship) => (
          <span key={relationship.id} className={`line line-${relationship.id}`} />
        ))}
      </div>
      {objects.map((object, index) => (
        <motion.button
          type="button"
          key={object.id}
          className={object.id === selectedId ? "life-node selected" : "life-node"}
          style={{
            left: `${object.x}%`,
            top: `${object.y}%`,
            ...nodeColorStyle(object.color),
          }}
          animate={{ scale: object.id === selectedId ? [1, 1.08, 1] : [1, 1.035, 1] }}
          transition={{ duration: 2.4 + index * 0.12, repeat: Infinity }}
          onClick={() => setSelectedId(object.id)}
        >
          <span className="node-core" />
          <span className="node-label">{object.name}</span>
          <span className="node-stage">S{object.evolutionStage}</span>
        </motion.button>
      ))}
      <div className="world-readout">
        <span>{t("world.lifecycleTick")}</span>
        <span>
          {objects.length} {t("world.activeObjects")}
        </span>
      </div>
    </div>
  );
}

function ObjectInspector({
  object,
  expanded = false,
}: {
  object: LivingObject;
  expanded?: boolean;
}) {
  const { t } = useTranslation();

  return (
    <aside className={expanded ? "inspector expanded" : "inspector"}>
      <div className="object-title-row">
        <div>
          <p className="muted-label">{t("inspector.selectedObject")}</p>
          <h2>{object.name}</h2>
          <span>{object.species}</span>
        </div>
        <Link to={`/objects/${object.id}`} className="icon-link" aria-label={`Open ${object.name}`}>
          <CircleDotDashed size={18} />
        </Link>
      </div>
      <div className="object-orb" style={nodeColorStyle(object.color)}>
        <span />
      </div>
      <div className="stat-list">
        <Stat label={t("inspector.energy")} value={object.energy} max={100} />
        <Stat label={t("inspector.reputation")} value={object.reputation} max={100} />
        <Stat label={t("inspector.age")} value={object.age} max={140} />
      </div>
      <div className="inspector-grid">
        <Metric label={t("inspector.mood")} value={object.mood} icon={<HeartPulse size={16} />} />
        <Metric
          label={t("inspector.stage")}
          value={`${object.evolutionStage}`}
          icon={<Sparkles size={16} />}
        />
      </div>
      <div className="thought">
        <Brain size={17} />
        <p>{object.thought}</p>
      </div>
      <div className="dna-block">
        {object.dna.map((trait) => (
          <span key={trait}>{trait}</span>
        ))}
      </div>
      <div className="sui-object">
        <span>{t("inspector.suiObjectId")}</span>
        <code>{object.suiObjectId}</code>
      </div>
    </aside>
  );
}

function ObjectGrid({ objects }: { objects: LivingObject[] }) {
  const { t } = useTranslation();
  const setSelectedId = useWorldStore((state) => state.setSelectedId);
  const selectedId = useWorldStore((state) => state.selectedId);

  return (
    <section className="wide-panel object-grid-panel">
      <div className="section-heading">
        <div>
          <h2>{t("grid.title")}</h2>
          <p>{t("grid.subtitle")}</p>
        </div>
        <Dna size={19} />
      </div>
      <div className="object-grid">
        {objects.map((object) => (
          <button
            type="button"
            key={object.id}
            className={object.id === selectedId ? "object-card active" : "object-card"}
            onClick={() => setSelectedId(object.id)}
          >
            <span className="mini-orb" style={nodeColorStyle(object.color)} />
            <strong>{object.name}</strong>
            <span>{object.species}</span>
            <small>
              E{object.energy} · {object.mood} · {t("inspector.stage")} {object.evolutionStage}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}

function EcosystemFeed() {
  const { t } = useTranslation();
  const events = useWorldStore((state) => state.events);

  return (
    <section className="feed-panel">
      <div className="section-heading compact">
        <h2>{t("feed.title")}</h2>
        <Radio size={17} />
      </div>
      <div className="event-list">
        {events.map((event) => (
          <EventRow key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}

function MutationFeed({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const mutations = useWorldStore((state) => state.mutations);

  return (
    <section className={compact ? "mutation-panel compact-mutations" : "mutation-panel"}>
      <div className="section-heading compact">
        <h2>{t("mutationFeed.title")}</h2>
        <Zap size={17} />
      </div>
      <div className="mutation-list">
        {mutations.map((mutation) => (
          <MutationRow key={mutation.id} mutation={mutation} />
        ))}
      </div>
    </section>
  );
}

function ProtocolPanel() {
  const { t } = useTranslation();

  return (
    <section className="protocol-panel">
      <h2>{t("protocolPanel.title")}</h2>
      <div className="protocol-flow">
        <span>{t("protocolPanel.lifecycleTick")}</span>
        <span>{t("protocolPanel.dbSnapshot")}</span>
        <span>{t("protocolPanel.relayerQueue")}</span>
        <span>{t("protocolPanel.suiEvent")}</span>
      </div>
      <MintSelectedObjectButton />
      <p>{t("protocolPanel.description")}</p>
    </section>
  );
}

function EventRow({ event }: { event: WorldEvent }) {
  return (
    <article className={`event-row ${event.type}`}>
      <span className="event-dot" />
      <div>
        <strong>{event.title}</strong>
        <p>{event.body}</p>
      </div>
      <time>{event.timestamp}</time>
    </article>
  );
}

function MutationRow({ mutation }: { mutation: MutationEvent }) {
  return (
    <article className="mutation-row">
      <div>
        <strong>{mutation.mutationType}</strong>
        <p>{mutation.description}</p>
      </div>
      <span>{mutation.trait}</span>
    </article>
  );
}

function Stat({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="stat">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <meter value={value} max={max} />
    </div>
  );
}

function Metric({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="metric">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function useRelationshipFlow(objects: LivingObject[], rels: Relationship[]) {
  return useMemo(() => {
    const nodes: Node[] = objects.map((object) => ({
      id: object.id,
      position: { x: object.x * 8, y: object.y * 4.8 },
      data: { label: `${object.name} · S${object.evolutionStage}` },
      style: {
        background: "rgba(9, 18, 22, 0.92)",
        border: `1px solid ${object.color}`,
        boxShadow: `0 0 28px ${object.color}55`,
        color: "#e9fbf6",
        borderRadius: 8,
        padding: 12,
      },
    }));

    const edges: Edge[] = rels.map((relationship) => ({
      id: relationship.id,
      source: relationship.source,
      target: relationship.target,
      label: `${relationship.type} ${relationship.strength}`,
      animated: relationship.type === "bonded" || relationship.type === "rival",
      style: {
        stroke: relationship.type === "hostile" ? "#ff6b4a" : "#38d8b6",
        strokeWidth: 1 + relationship.strength / 34,
      },
      labelStyle: { fill: "#b8cac7", fontSize: 11 },
    }));

    return { nodes, edges };
  }, [objects, rels]);
}

export default App;
