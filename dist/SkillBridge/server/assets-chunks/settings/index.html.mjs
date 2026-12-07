export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>SkillBridge</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&amp;family=Oswald:wght@500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <script src="https://unpkg.com/@phosphor-icons/web"></script>
<link rel="stylesheet" href="styles.css"><style ng-app-id="ng">@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@400;500;600&display=swap";


[_nghost-ng-c3416805250], 
.dashboard-container[_ngcontent-ng-c3416805250] {
  --amber: #FDB913;
  --amber-soft: #FFF4D1;
  --lime: #DDE05A;
  --blue: #7BBDE8;
  --orange: #FF8A1F;
  --ink: #111827;
  --ink-soft: #1F2937;
  --glass:
    linear-gradient(
      135deg,
      rgba(255,255,255,.78),
      rgba(255,255,255,.42));
  --glass-border: 1px solid rgba(255,255,255,.85);
  --glass-shadow:
    0 14px 34px rgba(60, 50, 20, .10),
    0 2px 6px rgba(60, 50, 20, .05),
    inset 0 1px 0 rgba(255,255,255,.9);
}
*[_ngcontent-ng-c3416805250] {
  box-sizing: border-box;
}
html[_ngcontent-ng-c3416805250], 
body[_ngcontent-ng-c3416805250] {
  margin: 0;
  height: 100%;
  overflow: hidden;
}
.dashboard-container[_ngcontent-ng-c3416805250] {
  height: 100vh;
  display: grid;
  grid-template-columns: clamp(70px, 7vw, 90px) minmax(0, 1fr);
  grid-template-rows: clamp(60px, 8.5vh, 78px) minmax(0, 1fr);
  gap: clamp(14px, 2.6vh, 26px) clamp(20px, 2.4vw, 34px);
  padding: clamp(14px, 3vh, 28px) clamp(16px, 2.4vw, 30px);
  font-family: "Inter", sans-serif;
  color: var(--ink);
  background:
    radial-gradient(
      circle at 8% 12%,
      rgba(253, 185, 19, .14),
      transparent 38%),
    radial-gradient(
      circle at 92% 88%,
      rgba(123, 189, 232, .18),
      transparent 40%),
    radial-gradient(
      circle at 60% 100%,
      rgba(221, 224, 90, .18),
      transparent 35%),
    #FFFEF8;
  overflow: hidden;
}
.header[_ngcontent-ng-c3416805250], 
.sidebar[_ngcontent-ng-c3416805250], 
.card[_ngcontent-ng-c3416805250] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  border-radius: clamp(14px, 2vw, 22px);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.header[_ngcontent-ng-c3416805250] {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(16px, 2.6vw, 32px);
}
.logo[_ngcontent-ng-c3416805250] {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.2vw, 14px);
  font-size: clamp(16px, 2vw, 20px);
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c3416805250]   i[_ngcontent-ng-c3416805250] {
  font-size: clamp(24px, 3vw, 32px);
}
.header-actions[_ngcontent-ng-c3416805250] {
  display: flex;
  gap: clamp(8px, 1vw, 12px);
}
.icon-button[_ngcontent-ng-c3416805250] {
  width: clamp(38px, 4.8vw, 48px);
  height: clamp(38px, 4.8vw, 48px);
  border: none;
  background: rgba(255, 255, 255, .65);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(18px, 2.2vw, 22px);
  color: var(--ink-soft);
  transition: all 0.2s;
}
.icon-button[_ngcontent-ng-c3416805250]:hover {
  background: rgba(255, 255, 255, .95);
  transform: translateY(-1px);
}
.sidebar[_ngcontent-ng-c3416805250] {
  display: flex;
  flex-direction: column;
  padding: clamp(16px, 2.4vh, 24px) 0;
}
.sidebar-content[_ngcontent-ng-c3416805250] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(10px, 1.6vh, 16px);
  flex: 1;
}
.nav-item[_ngcontent-ng-c3416805250] {
  position: relative;
  width: clamp(44px, 5.6vw, 56px);
  height: clamp(44px, 5.6vw, 56px);
  border-radius: clamp(12px, 1.6vw, 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(22px, 2.8vw, 28px);
  cursor: pointer;
  transition: all 0.2s;
  color: var(--ink-soft);
}
.nav-item[_ngcontent-ng-c3416805250]:hover {
  background: rgba(255, 255, 255, .5);
}
.nav-item.active[_ngcontent-ng-c3416805250] {
  background: var(--ink);
  color: white;
}
.nav-item[_ngcontent-ng-c3416805250]   .badge[_ngcontent-ng-c3416805250] {
  position: absolute;
  top: 6px;
  right: 6px;
  background: #EF4444;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}
.nav-divider[_ngcontent-ng-c3416805250] {
  width: 32px;
  height: 1px;
  background: rgba(17, 24, 39, .15);
  margin: clamp(6px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c3416805250] {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(17, 24, 39, .2) transparent;
}
.main-content[_ngcontent-ng-c3416805250]::-webkit-scrollbar {
  width: 6px;
}
.main-content[_ngcontent-ng-c3416805250]::-webkit-scrollbar-thumb {
  background: rgba(17, 24, 39, .2);
  border-radius: 3px;
}
.settings-content[_ngcontent-ng-c3416805250] {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.8vh, 28px);
  padding-bottom: clamp(20px, 2.8vh, 28px);
}
.page-header[_ngcontent-ng-c3416805250] {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.page-title[_ngcontent-ng-c3416805250] {
  font-size: clamp(28px, 3.6vw, 40px);
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}
.settings-grid[_ngcontent-ng-c3416805250] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(20px, 2.8vw, 28px);
}
.card[_ngcontent-ng-c3416805250] {
  padding: clamp(24px, 3.2vw, 32px);
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.8vh, 24px);
}
.card-header[_ngcontent-ng-c3416805250]   h3[_ngcontent-ng-c3416805250] {
  font-size: clamp(18px, 2.4vw, 20px);
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}
.profile-section[_ngcontent-ng-c3416805250] {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 20px);
  padding: clamp(16px, 2.2vh, 20px);
  background: rgba(255, 255, 255, .5);
  border-radius: clamp(12px, 1.6vw, 16px);
}
.profile-photo[_ngcontent-ng-c3416805250] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.2vh, 10px);
}
.photo-placeholder[_ngcontent-ng-c3416805250] {
  width: clamp(70px, 9vw, 90px);
  height: clamp(70px, 9vw, 90px);
  background: #E5E7EB;
  border-radius: clamp(12px, 1.6vw, 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(32px, 4.2vw, 42px);
  color: var(--ink-soft);
}
.photo-label[_ngcontent-ng-c3416805250] {
  font-size: clamp(11px, 1.4vw, 12px);
  color: var(--ink-soft);
  font-weight: 500;
}
.change-photo-btn[_ngcontent-ng-c3416805250] {
  padding: clamp(10px, 1.4vh, 12px) clamp(16px, 2vw, 20px);
  border: 1px solid rgba(17, 24, 39, .2);
  background: white;
  border-radius: clamp(8px, 1.2vw, 10px);
  cursor: pointer;
  font-size: clamp(13px, 1.6vw, 14px);
  font-weight: 500;
  color: var(--ink);
  transition: all 0.2s;
}
.change-photo-btn[_ngcontent-ng-c3416805250]:hover {
  background: rgba(255, 255, 255, .8);
  border-color: var(--ink);
  transform: translateY(-1px);
}
.form-group[_ngcontent-ng-c3416805250] {
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 1.2vh, 10px);
}
.form-group[_ngcontent-ng-c3416805250]   label[_ngcontent-ng-c3416805250] {
  font-size: clamp(13px, 1.6vw, 14px);
  font-weight: 500;
  color: var(--ink-soft);
}
.form-input[_ngcontent-ng-c3416805250], 
.form-textarea[_ngcontent-ng-c3416805250] {
  padding: clamp(10px, 1.4vh, 12px) clamp(14px, 1.8vw, 16px);
  border: 1px solid rgba(17, 24, 39, .15);
  background: rgba(255, 255, 255, .8);
  border-radius: clamp(8px, 1.2vw, 10px);
  font-size: clamp(14px, 1.8vw, 15px);
  color: var(--ink);
  font-family: "Inter", sans-serif;
  transition: all 0.2s;
}
.form-input[_ngcontent-ng-c3416805250]:focus, 
.form-textarea[_ngcontent-ng-c3416805250]:focus {
  outline: none;
  border-color: var(--ink);
  background: white;
}
.form-textarea[_ngcontent-ng-c3416805250] {
  resize: vertical;
  min-height: clamp(80px, 12vh, 100px);
}
.preference-item[_ngcontent-ng-c3416805250] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(14px, 2vh, 16px);
  background: rgba(255, 255, 255, .5);
  border-radius: clamp(10px, 1.4vw, 12px);
}
.preference-label[_ngcontent-ng-c3416805250] {
  font-size: clamp(14px, 1.8vw, 15px);
  font-weight: 500;
  color: var(--ink);
}
.toggle-switch[_ngcontent-ng-c3416805250] {
  position: relative;
  display: inline-block;
  width: clamp(44px, 5.6vw, 52px);
  height: clamp(24px, 3.2vw, 28px);
}
.toggle-switch[_ngcontent-ng-c3416805250]   input[_ngcontent-ng-c3416805250] {
  opacity: 0;
  width: 0;
  height: 0;
}
.toggle-slider[_ngcontent-ng-c3416805250] {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #E5E7EB;
  transition: 0.3s;
  border-radius: clamp(12px, 1.6vw, 14px);
}
.toggle-slider[_ngcontent-ng-c3416805250]:before {
  position: absolute;
  content: "";
  height: clamp(18px, 2.4vw, 22px);
  width: clamp(18px, 2.4vw, 22px);
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}
input[_ngcontent-ng-c3416805250]:checked    + .toggle-slider[_ngcontent-ng-c3416805250] {
  background-color: var(--ink);
}
input[_ngcontent-ng-c3416805250]:checked    + .toggle-slider[_ngcontent-ng-c3416805250]:before {
  transform: translateX(clamp(18px, 2.4vw, 22px));
}
.divider[_ngcontent-ng-c3416805250] {
  height: 1px;
  background: rgba(17, 24, 39, .1);
  margin: clamp(10px, 1.6vh, 14px) 0;
}
.security-item[_ngcontent-ng-c3416805250] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(14px, 2vh, 16px);
  background: rgba(255, 255, 255, .5);
  border-radius: clamp(10px, 1.4vw, 12px);
  cursor: pointer;
  transition: all 0.2s;
}
.security-item[_ngcontent-ng-c3416805250]:hover {
  background: rgba(255, 255, 255, .85);
  transform: translateX(4px);
}
.security-label[_ngcontent-ng-c3416805250] {
  font-size: clamp(14px, 1.8vw, 15px);
  font-weight: 500;
  color: var(--ink);
}
.security-item[_ngcontent-ng-c3416805250]   i[_ngcontent-ng-c3416805250] {
  font-size: clamp(18px, 2.2vw, 20px);
  color: var(--ink-soft);
}
.save-btn[_ngcontent-ng-c3416805250] {
  margin-top: clamp(10px, 1.6vh, 14px);
  padding: clamp(12px, 1.6vh, 14px) clamp(20px, 2.6vw, 28px);
  border: none;
  background: var(--ink);
  color: white;
  border-radius: clamp(10px, 1.4vw, 12px);
  cursor: pointer;
  font-size: clamp(14px, 1.8vw, 15px);
  font-weight: 600;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(17, 24, 39, .15);
}
.save-btn[_ngcontent-ng-c3416805250]:hover {
  background: var(--ink-soft);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(17, 24, 39, .2);
}
.save-btn[_ngcontent-ng-c3416805250]:active {
  transform: translateY(0);
}
@media (max-width: 1024px) {
  .settings-grid[_ngcontent-ng-c3416805250] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .dashboard-container[_ngcontent-ng-c3416805250] {
    grid-template-columns: clamp(56px, 10vw, 70px) minmax(0, 1fr);
    padding: clamp(10px, 2vh, 14px);
    gap: clamp(10px, 2vh, 14px);
  }
  .logo[_ngcontent-ng-c3416805250]   span[_ngcontent-ng-c3416805250] {
    display: none;
  }
  .profile-section[_ngcontent-ng-c3416805250] {
    flex-direction: column;
  }
}
/*# sourceMappingURL=/settings.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","input","compositionstart","compositionend","change"],["blur"]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-settings _nghost-ng-c3416805250="" ngh="0"><div _ngcontent-ng-c3416805250="" class="dashboard-container"><header _ngcontent-ng-c3416805250="" class="header"><div _ngcontent-ng-c3416805250="" class="logo"><i _ngcontent-ng-c3416805250="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c3416805250="">SkillBridge.TN</span></div><div _ngcontent-ng-c3416805250="" class="header-actions"><button _ngcontent-ng-c3416805250="" class="icon-button"><i _ngcontent-ng-c3416805250="" class="ph ph-bell"></i></button><button _ngcontent-ng-c3416805250="" class="icon-button"><i _ngcontent-ng-c3416805250="" class="ph ph-moon"></i></button><button _ngcontent-ng-c3416805250="" class="icon-button"><i _ngcontent-ng-c3416805250="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c3416805250="" class="sidebar"><div _ngcontent-ng-c3416805250="" class="sidebar-content"><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-house"></i></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-folder"></i></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-clipboard-text"></i><span _ngcontent-ng-c3416805250="" class="badge">2</span></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-chat-circle"></i><span _ngcontent-ng-c3416805250="" class="badge">1</span></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c3416805250="" class="nav-divider"></div><div _ngcontent-ng-c3416805250="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-gear"></i></div><div _ngcontent-ng-c3416805250="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3416805250="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c3416805250="" class="main-content"><div _ngcontent-ng-c3416805250="" class="settings-content"><div _ngcontent-ng-c3416805250="" class="page-header"><h1 _ngcontent-ng-c3416805250="" class="page-title">Settings</h1></div><div _ngcontent-ng-c3416805250="" class="settings-grid"><div _ngcontent-ng-c3416805250="" class="card account-card"><div _ngcontent-ng-c3416805250="" class="card-header"><h3 _ngcontent-ng-c3416805250="">Account Settings</h3></div><div _ngcontent-ng-c3416805250="" class="profile-section"><div _ngcontent-ng-c3416805250="" class="profile-photo"><div _ngcontent-ng-c3416805250="" class="photo-placeholder"><i _ngcontent-ng-c3416805250="" class="ph ph-user"></i></div><span _ngcontent-ng-c3416805250="" class="photo-label">Profile photo</span></div><button _ngcontent-ng-c3416805250="" class="change-photo-btn" jsaction="click:;">Change Photo</button></div><div _ngcontent-ng-c3416805250="" class="form-group"><label _ngcontent-ng-c3416805250="" for="fullName">Full Name</label><input _ngcontent-ng-c3416805250="" type="text" id="fullName" class="form-input ng-untouched ng-pristine ng-valid" value="Nour Ben Ali" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c3416805250="" class="form-group"><label _ngcontent-ng-c3416805250="" for="email">Email Address</label><input _ngcontent-ng-c3416805250="" type="email" id="email" class="form-input ng-untouched ng-pristine ng-valid" value="nour.benali@isamm.tn" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c3416805250="" class="form-group"><label _ngcontent-ng-c3416805250="" for="bio">Bio</label><textarea _ngcontent-ng-c3416805250="" id="bio" rows="4" class="form-textarea ng-untouched ng-pristine ng-valid" jsaction="input:;blur:;compositionstart:;compositionend:;">Passionate about design and UI/UX.</textarea></div></div><div _ngcontent-ng-c3416805250="" class="card preferences-card"><div _ngcontent-ng-c3416805250="" class="card-header"><h3 _ngcontent-ng-c3416805250="">Preferences</h3></div><div _ngcontent-ng-c3416805250="" class="preference-item"><div _ngcontent-ng-c3416805250="" class="preference-label">Email Notifications</div><label _ngcontent-ng-c3416805250="" class="toggle-switch"><input _ngcontent-ng-c3416805250="" type="checkbox" class="ng-untouched ng-pristine ng-valid" checked="" jsaction="change:;blur:;"><span _ngcontent-ng-c3416805250="" class="toggle-slider"></span></label></div><div _ngcontent-ng-c3416805250="" class="preference-item"><div _ngcontent-ng-c3416805250="" class="preference-label">New Request Alerts</div><label _ngcontent-ng-c3416805250="" class="toggle-switch"><input _ngcontent-ng-c3416805250="" type="checkbox" class="ng-untouched ng-pristine ng-valid" checked="" jsaction="change:;blur:;"><span _ngcontent-ng-c3416805250="" class="toggle-slider"></span></label></div><div _ngcontent-ng-c3416805250="" class="preference-item"><div _ngcontent-ng-c3416805250="" class="preference-label">Marketing Updates</div><label _ngcontent-ng-c3416805250="" class="toggle-switch"><input _ngcontent-ng-c3416805250="" type="checkbox" class="ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><span _ngcontent-ng-c3416805250="" class="toggle-slider"></span></label></div><div _ngcontent-ng-c3416805250="" class="divider"></div><div _ngcontent-ng-c3416805250="" class="card-header"><h3 _ngcontent-ng-c3416805250="">Security</h3></div><div _ngcontent-ng-c3416805250="" class="security-item" jsaction="click:;"><div _ngcontent-ng-c3416805250="" class="security-label">Change Password</div><i _ngcontent-ng-c3416805250="" class="ph ph-arrow-right"></i></div><div _ngcontent-ng-c3416805250="" class="preference-item"><div _ngcontent-ng-c3416805250="" class="preference-label">Two-Factor Authentication</div><label _ngcontent-ng-c3416805250="" class="toggle-switch"><input _ngcontent-ng-c3416805250="" type="checkbox" class="ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><span _ngcontent-ng-c3416805250="" class="toggle-slider"></span></label></div><button _ngcontent-ng-c3416805250="" class="save-btn" jsaction="click:;">Save Changes</button></div></div></div></main></div></app-settings><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{},{"c":{"0":[{"i":"c3416805250","r":1}]}}]}</script></body></html>`;