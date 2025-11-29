/* ================= 基础与变量 ================= */
:root{
  --bg: #0f0f0f;
  --panel: #141414;
  --gold: #d7b46a;
  --muted: #b9b9b9;
  --container: 1200px;
  --ease: cubic-bezier(.2,.9,.3,1);
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  font-family: "Noto Serif SC", "Noto Sans SC", "Microsoft Yahei", serif;
  background:var(--bg);
  color:#eaeaea;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.7;
  overflow-x:hidden;
}
.container{width:90%;max-width:var(--container);margin:0 auto}

/* ================= 导航 ================= */
.nav-wrap{position:fixed;top:0;left:0;right:0;z-index:200}
.nav{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:18px 0;
  gap:20px;
  backdrop-filter: blur(8px);
  background: linear-gradient(180deg, rgba(15,15,15,0.55), rgba(15,15,15,0.28));
  transition: all .28s var(--ease);
}
.nav.scrolled{ padding:10px 0; background: linear-gradient(180deg, rgba(10,10,10,0.78), rgba(10,10,10,0.38)); box-shadow: 0 6px 30px rgba(0,0,0,0.6); }

.logo{ color:var(--gold); font-weight:700; font-size:18px; letter-spacing:1px }

/* 导航链接 */
.nav-links{ display:flex; gap:18px; align-items:center; list-style:none; margin:0; padding:0 }
.nav-links a{ color:var(--muted); text-decoration:none; font-weight:500; transition: all .22s ease }
.nav-links a:hover{ color:var(--gold); transform:translateY(-2px) }
.auth{ padding:8px 12px; border:1px solid rgba(255,255,255,0.06); border-radius:6px; color:#fff; background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.005)) }

/* 汉堡(移动) */
.hamburger{ display:none; background:transparent; border:0; padding:8px; cursor:pointer }
.hamburger span{ display:block; width:22px; height:2px; background:#ddd; margin:4px 0; border-radius:2px; transition:all .18s }

/* ================= Hero(首屏) ================= */
.hero{
  height:92vh;
  display:flex;
  align-items:center;
  justify-content:center;
  position:relative;
  color:#fff;
  text-align:center;
  /* 占位背景:如需使用你的 DALL·E 图,请替换为 url('images/hero.jpg') */
  background-image: url('https://picsum.photos/1500/1000?grayscale');
  background-size:cover;
  background-position:center;
  background-repeat:no-repeat;
}
.hero-overlay{ position:absolute; inset:0; background: linear-gradient(180deg, rgba(7,7,7,0.62), rgba(10,10,10,0.68)); mix-blend-mode:multiply; z-index:1; transition:transform .6s var(--ease) }

/* 内容 */
.hero-inner{ position:relative; z-index:2; padding:40px 20px; width:100% }
.hero-title h1{ margin:0; color:var(--gold); font-size:clamp(36px,8vw,84px); letter-spacing:4px; line-height:0.96; font-weight:700; text-shadow: 0 6px 30px rgba(0,0,0,0.6); font-family:"Noto Serif SC", serif; transform: translateY(12px); opacity:0; }
.subtitle{ margin-top:14px; color:#e5e0d5; font-size:clamp(14px,2.5vw,20px); opacity:0; transform: translateY(12px) }

/* CTA */
.hero-ctas{ margin-top:26px; display:flex; gap:14px; justify-content:center; flex-wrap:wrap; opacity:0; transform: translateY(12px) }
.btn{ display:inline-block; padding:12px 26px; border-radius:8px; text-decoration:none; font-weight:600; transition: all .22s var(--ease) }
.btn-primary{ border:2px solid var(--gold); color:var(--gold); background:transparent }
.btn-primary:hover{ background:var(--gold); color:var(--bg); transform:translateY(-4px) }
.btn-ghost{ border:1px solid rgba(255,255,255,0.06); color:rgba(255,255,255,0.9); background:transparent }
.btn-ghost:hover{ transform:translateY(-3px); color:var(--gold) }

/* scroll hint */
.scroll-hint{ position:absolute; bottom:22px; left:50%; transform:translateX(-50%); font-size:22px; color:rgba(255,255,255,0.6); animation: bob 1.8s infinite; z-index:3 }
@keyframes bob{ 0%{transform:translate(-50%,0)}50%{transform:translate(-50%,6px)}100%{transform:translate(-50%,0)} }

/* ================= 通用内容区 ================= */
.section{ padding:88px 0 }
.section.small{ padding:48px 0 }
.section.dark{ background:linear-gradient(180deg, rgba(255,255,255,0.02), transparent) }
.narrow{ max-width:900px; margin:0 auto }

.section-title{ color:var(--gold); font-size:28px; margin:0 0 18px 0; font-weight:700 }
.lead{ color:var(--muted); font-size:18px; margin-bottom:6px }
.content{ color:#d4d4d4; font-size:16px; line-height:1.8 }

/* 引用/书摘卡片 */
.quotes .quote{ background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border-left:4px solid var(--gold); padding:22px; margin:18px 0; font-style:italic; color:#efe9dd; border-radius:6px; transform:translateY(6px); opacity:0 }
.quote .cite{ margin-top:8px; color:var(--muted); font-style:normal; font-size:14px }

/* 相关书籍卡片 */
.cards{ display:flex; gap:18px; flex-wrap:wrap; margin-top:20px }
.card{ background: linear-gradient(180deg, rgba(255,255,255,0.02), transparent); padding:20px; border-radius:8px; min-width:220px; flex:1; box-shadow: 0 8px 30px rgba(0,0,0,0.45); transform:translateY(6px); opacity:0; transition: transform .6s var(--ease), box-shadow .2s }
.card:hover{ transform:translateY(-6px); box-shadow: 0 18px 60px rgba(0,0,0,0.6) }
.card-title{ font-size:18px; color:var(--gold); font-weight:700 }
.card-desc{ color:var(--muted); margin-top:8px; font-size:14px }

/* 页脚 */
.site-footer{ padding:40px 0; color:#8f8f8f; text-align:center; border-top:1px solid rgba(255,255,255,0.03) }

/* ================ 入场动画(当类名被添加时) ================= */
.animate.visible{ opacity:1; transform:none; transition: all .72s var(--ease) }
.stagger{ transition-delay: calc(var(--stagger-index,0) * 120ms) }

/* 初始化状态(将被 JS 激活) */
.animate{ opacity:0; transform: translateY(18px) }
.hero-title .animate{ opacity:0 }

/* ================= 响应式:移动菜单 ================= */
@media (max-width:980px){
  .nav-links{
    position:fixed; right:20px; top:74px; flex-direction:column;
    background:linear-gradient(180deg, rgba(10,10,10,0.96), rgba(10,10,10,0.96));
    padding:18px; border-radius:10px;
    opacity:0; pointer-events:none; transform:translateY(-8px); transition:all .22s;
    box-shadow:0 8px 30px rgba(0,0,0,0.7);
  }
  .nav-links.open{ opacity:1; pointer-events:auto; transform:translateY(0) }
  .nav-links a{ padding:8px 6px; display:block }
  .hamburger{ display:block }
}

/* 更小屏幕微调 */
@media (max-width:520px){
  .hero-title h1{ letter-spacing:2px }
  .nav{ padding:12px 10px }
  .hero{ height:80vh }
}
