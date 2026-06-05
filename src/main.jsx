import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  Heart,
  ImagePlus,
  Laptop,
  Loader2,
  MonitorDown,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  WandSparkles,
} from "lucide-react";
import "./styles.css";

const DEFAULT_PET = "/assets/sample-ragdoll.png";

const traits = ["温柔", "黏人", "慢热", "爱观察"];
const memories = ["到家日", "喜欢的零食", "常睡角落"];
const devices = [
  { icon: Laptop, label: "Mac 桌面", note: "在屏幕边缘散步、休息、提醒你喝水" },
  { icon: Smartphone, label: "手机小组件", note: "锁屏和主屏显示它今天的状态" },
  { icon: Tablet, label: "平板房间", note: "打开一块安静的互动空间" },
];

function App() {
  const [petName, setPetName] = useState("Milo");
  const [imageUrl, setImageUrl] = useState(DEFAULT_PET);
  const [stage, setStage] = useState("create");
  const [isGenerating, setIsGenerating] = useState(false);

  const passportId = useMemo(() => {
    const seed = petName.trim() || "PET";
    return `PET-${seed.slice(0, 3).toUpperCase()}-${new Date().getFullYear()}`;
  }, [petName]);

  function onPickFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
  }

  function startGeneration() {
    setIsGenerating(true);
    setStage("developing");
    window.setTimeout(() => {
      setIsGenerating(false);
      setStage("passport");
    }, 2400);
  }

  return (
    <main className="app-shell">
      <Nav stage={stage} setStage={setStage} />

      {stage === "create" && (
        <CreateView
          petName={petName}
          setPetName={setPetName}
          imageUrl={imageUrl}
          onPickFile={onPickFile}
          onStart={startGeneration}
        />
      )}

      {stage === "developing" && (
        <DevelopingView petName={petName} imageUrl={imageUrl} isGenerating={isGenerating} />
      )}

      {stage === "passport" && (
        <PassportView
          petName={petName}
          imageUrl={imageUrl}
          passportId={passportId}
          onTryAgain={() => setStage("create")}
          onDevices={() => setStage("devices")}
        />
      )}

      {stage === "devices" && (
        <DevicesView petName={petName} imageUrl={imageUrl} onBack={() => setStage("passport")} />
      )}
    </main>
  );
}

function Nav({ stage, setStage }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setStage("create")} aria-label="回到开始">
        <span className="brand-mark">
          <Sparkles size={17} />
        </span>
        <span>Pet Passport</span>
      </button>
      <nav className="nav-steps" aria-label="流程">
        {[
          ["create", "上传"],
          ["developing", "显影"],
          ["passport", "通行证"],
          ["devices", "设备"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={stage === key ? "active" : ""}
            onClick={() => setStage(key)}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function CreateView({ petName, setPetName, imageUrl, onPickFile, onStart }) {
  return (
    <section className="hero-grid">
      <div className="copy-panel">
        <p className="eyebrow">不是生成一个文件，是领回一个小伙伴</p>
        <h1>把它带进你的所有屏幕。</h1>
        <p className="lede">
          上传一张照片，我们先做一张宠物身份卡。喜欢之后，再同步到电脑、手机和平板。
        </p>

        <div className="quiet-form">
          <label htmlFor="pet-name">它叫什么？</label>
          <input
            id="pet-name"
            value={petName}
            onChange={(event) => setPetName(event.target.value)}
            placeholder="例如：毛毛、Milo、布丁"
          />
        </div>

        <button className="primary-action" onClick={onStart}>
          <WandSparkles size={19} />
          开始显影
          <ArrowRight size={18} />
        </button>

        <div className="trust-row">
          <span>
            <ShieldCheck size={15} />
            先预览，满意再带走
          </span>
          <span>
            <Heart size={15} />
            保留毛色、眼神和小习惯
          </span>
        </div>
      </div>

      <label className="upload-stage">
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onPickFile} />
        <img src={imageUrl} alt="宠物预览" />
        <span className="upload-overlay">
          <ImagePlus size={18} />
          上传宠物照片
        </span>
      </label>
    </section>
  );
}

function DevelopingView({ petName, imageUrl }) {
  return (
    <section className="developing-view">
      <div className="developing-card">
        <div className="developing-image">
          <img src={imageUrl} alt={`${petName} 正在显影`} />
          <span className="scanline" />
        </div>
        <div className="developing-copy">
          <p className="eyebrow">宠物身份显影中</p>
          <h2>正在找回 {petName || "它"} 的样子。</h2>
          <ul className="progress-list">
            <li>
              <Check size={16} />
              毛色和脸型已记录
            </li>
            <li>
              <Check size={16} />
              眼神与耳朵比例已锁定
            </li>
            <li>
              <Loader2 size={16} className="spin" />
              正在生成可同步身份卡
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function PassportView({ petName, imageUrl, passportId, onTryAgain, onDevices }) {
  return (
    <section className="passport-grid">
      <article className="passport-card">
        <div className="passport-head">
          <span>Companion Passport</span>
          <b>{passportId}</b>
        </div>
        <div className="portrait-window">
          <img src={imageUrl} alt={`${petName} 通行证头像`} />
        </div>
        <div className="passport-body">
          <p className="eyebrow">数字宠物身份</p>
          <h2>{petName || "你的宠物"}</h2>
          <div className="trait-row">
            {traits.map((trait) => (
              <span key={trait}>{trait}</span>
            ))}
          </div>
        </div>
      </article>

      <div className="result-panel">
        <p className="eyebrow">预览已完成</p>
        <h1>这张身份卡，就是所有设备共享的“它”。</h1>
        <p>
          后续动作、桌面散步、手机小组件和平板房间，都会围绕这张身份卡保持一致。
        </p>

        <div className="motion-strip">
          {["待机", "巡游", "招呼", "喝水", "休息", "睡觉"].map((motion) => (
            <span key={motion}>{motion}</span>
          ))}
        </div>

        <div className="memory-box">
          {memories.map((memory) => (
            <div key={memory}>
              <span>{memory}</span>
              <b>稍后补充</b>
            </div>
          ))}
        </div>

        <div className="action-row">
          <button className="secondary-action" onClick={onTryAgain}>
            <RefreshCw size={17} />
            再试一次
          </button>
          <button className="primary-action" onClick={onDevices}>
            带到设备
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function DevicesView({ petName, imageUrl, onBack }) {
  return (
    <section className="devices-view">
      <div className="devices-intro">
        <p className="eyebrow">一次生成，多端同步</p>
        <h1>选择 {petName || "它"} 第一个回家的地方。</h1>
        <p>电脑端是真正桌宠，移动端是小组件和安静空间。不同设备用同一个身份。</p>
      </div>

      <div className="device-grid">
        {devices.map(({ icon: Icon, label, note }) => (
          <article className="device-card" key={label}>
            <Icon size={26} />
            <h3>{label}</h3>
            <p>{note}</p>
            <button>
              准备同步
              <Download size={16} />
            </button>
          </article>
        ))}
      </div>

      <div className="sync-preview">
        <img src={imageUrl} alt={`${petName} 同步预览`} />
        <div>
          <span className="eyebrow">同步包</span>
          <h2>{petName || "Pet"} 的身份、动作和记忆</h2>
          <p>未来这里会生成客户端导入包、手机小组件素材和云端状态。</p>
        </div>
        <MonitorDown size={34} />
      </div>

      <button className="secondary-action center-action" onClick={onBack}>返回身份卡</button>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
