
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/projects"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/student-dashboard"
  },
  {
    "renderMode": 2,
    "route": "/my-projects"
  },
  {
    "renderMode": 2,
    "route": "/add-project"
  },
  {
    "renderMode": 2,
    "route": "/project-details"
  },
  {
    "renderMode": 0,
    "route": "/project-details/*"
  },
  {
    "renderMode": 2,
    "route": "/my-orders"
  },
  {
    "renderMode": 0,
    "route": "/order-details/*"
  },
  {
    "renderMode": 2,
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "route": "/earnings"
  },
  {
    "renderMode": 2,
    "route": "/settings"
  },
  {
    "renderMode": 2,
    "redirectTo": "/admin/dashboard",
    "relativeRedirect": true,
    "route": "/admin"
  },
  {
    "renderMode": 2,
    "route": "/admin/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/admin/users"
  },
  {
    "renderMode": 2,
    "route": "/admin/projects"
  },
  {
    "renderMode": 2,
    "route": "/admin/transactions"
  },
  {
    "renderMode": 2,
    "route": "/admin/reports"
  },
  {
    "renderMode": 2,
    "route": "/admin/settings"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "relativeRedirect": true,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 852, hash: "db89d313cea3f322", text: () => import("./assets-chunks/index.csr.html.mjs").then(m => m.default)},
    "index.server.html": {size: 1392, hash: "01c006b6ad7de51b", text: () => import("./assets-chunks/index.server.html.mjs").then(m => m.default)},
    "project-details/index.html": {size: 26334, hash: "d5f12fa81f4fc422", text: () => import("./assets-chunks/project-details/index.html.mjs").then(m => m.default)},
    "register/index.html": {size: 23730, hash: "6588d511cb36c145", text: () => import("./assets-chunks/register/index.html.mjs").then(m => m.default)},
    "admin/users/index.html": {size: 30903, hash: "44e7e0cdbc3b5fb4", text: () => import("./assets-chunks/admin/users/index.html.mjs").then(m => m.default)},
    "student-dashboard/index.html": {size: 30109, hash: "9a77ba3601e42093", text: () => import("./assets-chunks/student-dashboard/index.html.mjs").then(m => m.default)},
    "add-project/index.html": {size: 25815, hash: "865b756898f10c74", text: () => import("./assets-chunks/add-project/index.html.mjs").then(m => m.default)},
    "projects/index.html": {size: 23245, hash: "227d99e64910ab4c", text: () => import("./assets-chunks/projects/index.html.mjs").then(m => m.default)},
    "admin/settings/index.html": {size: 16944, hash: "0c8220a0ffdeb892", text: () => import("./assets-chunks/admin/settings/index.html.mjs").then(m => m.default)},
    "login/index.html": {size: 12234, hash: "d101e352d2e4a2a3", text: () => import("./assets-chunks/login/index.html.mjs").then(m => m.default)},
    "admin/projects/index.html": {size: 26677, hash: "b0f00a8e1d182895", text: () => import("./assets-chunks/admin/projects/index.html.mjs").then(m => m.default)},
    "admin/reports/index.html": {size: 21684, hash: "ce5f1cec3d8184d6", text: () => import("./assets-chunks/admin/reports/index.html.mjs").then(m => m.default)},
    "admin/transactions/index.html": {size: 18202, hash: "ce5a2936d6052639", text: () => import("./assets-chunks/admin/transactions/index.html.mjs").then(m => m.default)},
    "admin/dashboard/index.html": {size: 24340, hash: "809db03622a57b75", text: () => import("./assets-chunks/admin/dashboard/index.html.mjs").then(m => m.default)},
    "contact/index.html": {size: 25401, hash: "0f4242aae743a677", text: () => import("./assets-chunks/contact/index.html.mjs").then(m => m.default)},
    "my-projects/index.html": {size: 28495, hash: "9f308e5358e8a744", text: () => import("./assets-chunks/my-projects/index.html.mjs").then(m => m.default)},
    "settings/index.html": {size: 19319, hash: "346c76337c1f8bc2", text: () => import("./assets-chunks/settings/index.html.mjs").then(m => m.default)},
    "index.html": {size: 79671, hash: "8b6a896ee0829af7", text: () => import("./assets-chunks/index.html.mjs").then(m => m.default)},
    "my-orders/index.html": {size: 21118, hash: "7bd4011b106d2718", text: () => import("./assets-chunks/my-orders/index.html.mjs").then(m => m.default)},
    "home/index.html": {size: 79659, hash: "311ca893bc5d3b9c", text: () => import("./assets-chunks/home/index.html.mjs").then(m => m.default)},
    "earnings/index.html": {size: 22847, hash: "07c27c535fa8c3d5", text: () => import("./assets-chunks/earnings/index.html.mjs").then(m => m.default)},
    "about/index.html": {size: 24109, hash: "3ec834a10b8cce42", text: () => import("./assets-chunks/about/index.html.mjs").then(m => m.default)},
    "calendar/index.html": {size: 23939, hash: "1e96413ba22cdcdc", text: () => import("./assets-chunks/calendar/index.html.mjs").then(m => m.default)}
  },
};
