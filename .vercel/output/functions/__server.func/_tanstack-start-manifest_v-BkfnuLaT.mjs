//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-BkfnuLaT.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/tmp/cyber-athens/src/routes/__root.tsx",
		children: [
			"/",
			"/idoru",
			"/logout",
			"/media-empire",
			"/menu",
			"/api/sso/consume",
			"/api/sso/login",
			"/api/sso/logout",
			"/api/sso/profile",
			"/api/sso/session"
		],
		preloads: ["/assets/index-Enter2.js"],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-Enter2.js"
		} }]
	},
	"/": {
		filePath: "/tmp/cyber-athens/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-Enter2.js",
			"/assets/idoru-room-Enter2.js",
			"/assets/media-empire-gate-Enter2.js"
		]
	},
	"/idoru": {
		filePath: "/tmp/cyber-athens/src/routes/idoru.tsx",
		children: void 0,
		preloads: ["/assets/idoru-Enter2.js", "/assets/idoru-room-Enter2.js"]
	},
	"/media-empire": {
		filePath: "/tmp/cyber-athens/src/routes/media-empire.tsx",
		children: void 0,
		preloads: ["/assets/media-empire-Enter2.js", "/assets/media-empire-gate-Enter2.js"]
	},
	"/menu": {
		filePath: "/tmp/cyber-athens/src/routes/menu.tsx",
		children: void 0,
		preloads: ["/assets/menu-Enter2.js"]
	}
} });
//#endregion
export { tsrStartManifest };
