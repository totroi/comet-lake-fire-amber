import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CCeNNhnj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PILE_CAP = 5;
function Home() {
	const [bell, setBell] = (0, import_react.useState)(false);
	const [pile, setPile] = (0, import_react.useState)(3);
	const [note, setNote] = (0, import_react.useState)("One bell. A pile that stops.");
	const [marks, setMarks] = (0, import_react.useState)([
		"light",
		"heavy",
		"light",
		"heavy",
		"light"
	]);
	function ring() {
		if (bell) {
			setNote("The bell is already taken.");
			return;
		}
		setBell(true);
		setNote("You rang the one bell.");
	}
	function stack() {
		if (pile >= PILE_CAP) {
			setNote("The pile stops here.");
			return;
		}
		setPile((count) => count + 1);
		setNote("Another copy stacks.");
	}
	function place(index) {
		const next = marks.slice();
		next[index] = next[index] === "heavy" ? "light" : "heavy";
		if (next.some((mark, i) => mark === "heavy" && next[i - 1] === "heavy" && next[i + 1] === "heavy")) {
			setNote("Three heavy marks in a row do not sit.");
			return;
		}
		setMarks(next);
		setNote("The row holds.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen w-full max-w-lg flex-col gap-8 px-5 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.22em] text-amber-200/70 uppercase",
					children: "North kiln-yard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-3xl font-semibold tracking-tight",
					children: "Não Plano"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-right text-sm text-stone-400",
					children: ["visible", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-mono text-2xl text-amber-100",
						children: pile
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-stone-300",
				role: "status",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: ring,
					className: "rounded-2xl border border-amber-200/20 bg-stone-900 px-4 py-5 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-stone-400",
						children: "Bell"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-2 block text-lg",
						children: bell ? "Taken" : "Ring once"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: stack,
					className: "rounded-2xl border border-amber-200/20 bg-stone-900 px-4 py-5 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-stone-400",
						children: "Pile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-2 block text-lg",
						children: [
							pile,
							" / ",
							PILE_CAP
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-sm text-stone-400",
				children: "Marks"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-5 gap-2",
				children: marks.map((mark, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": mark === "heavy",
					onClick: () => place(index),
					className: "aspect-square rounded-xl border " + (mark === "heavy" ? "border-amber-300/50 bg-amber-200 text-stone-950" : "border-stone-700 bg-stone-900 text-stone-500"),
					children: mark === "heavy" ? "8" : "·"
				}, index))
			})] })
		]
	});
}
export { Home as component };
