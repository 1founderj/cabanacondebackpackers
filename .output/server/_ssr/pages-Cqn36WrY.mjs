import { r as __toESM } from "../_runtime.mjs";
import { a as ROOMS, c as localeLinks, d as waLink, i as PATHS, l as mapsUrl, n as BUSINESS, o as formatDate, r as LAST_UPDATED, s as getDict, t as BUSES } from "./i18n-CLAnqQVp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as DialogOverlay, c as DialogTrigger, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { a as ChevronDown, i as ChevronRight, n as Globe, o as Check, r as Circle, t as X } from "../_libs/lucide-react.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-Cqn36WrY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
/**
* Selector de idioma: botón con menú desplegable accesible (Radix).
*
* - Solo lista los idiomas publicados (`PUBLIC_LOCALES`), así el portugués no
*   aparece hasta que el traductor termine.
* - Cada opción navega a la MISMA página en el otro idioma (`localeLinks`).
* - Teclado completo: Enter/Espacio abre, flechas navegan, Esc cierra y
*   devuelve el foco al botón.
*/
function LanguageMenu({ locale, page, align = "end", className }) {
	const t = getDict(locale);
	const options = localeLinks(page, locale);
	if (options.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-label": `${t.nav.language}: ${t.label}`,
			className: cn("group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border/80", "bg-card/50 px-3 text-sm font-semibold text-foreground/90", "transition-[background-color,border-color,box-shadow,transform] duration-200", "hover:-translate-y-px hover:border-primary/40 hover:bg-card hover:text-foreground", "data-[state=open]:border-primary/50 data-[state=open]:bg-card", className),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
					"aria-hidden": "true",
					className: "size-4 text-primary transition-transform duration-300 group-data-[state=open]:rotate-[18deg]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: locale,
					className: "hidden sm:inline",
					children: t.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "sm:hidden",
					children: t.shortLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					"aria-hidden": "true",
					className: "size-3.5 opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180"
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align,
		sideOffset: 10,
		className: cn("min-w-[14rem] rounded-2xl border-border bg-popover/95 p-1.5", "shadow-[0_18px_40px_-12px_oklch(0.19_0.012_70/0.28)] backdrop-blur-md"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, {
			className: "px-3 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
			children: t.nav.language
		}), options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			asChild: true,
			className: cn("cursor-pointer gap-3 rounded-xl px-2.5 py-2 outline-none", "focus:bg-secondary focus:text-foreground", option.isCurrent && "bg-secondary/60"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: option.href,
				hrefLang: option.locale,
				lang: option.locale,
				"aria-current": option.isCurrent ? "true" : void 0,
				"aria-label": option.name,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: cn("grid size-7 shrink-0 place-items-center rounded-md text-[0.62rem] font-bold uppercase tracking-wider", option.isCurrent ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
						children: option.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold leading-tight",
						children: option.name
					}),
					option.isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						"aria-hidden": "true",
						className: "ml-auto size-4 text-primary"
					})
				]
			})
		}, option.locale))]
	})] });
}
function roomList(locale) {
	const t = getDict(locale);
	return ROOMS.map((r) => ({
		...r,
		name: t.roomNames[r.id]
	}));
}
function WhatsAppIcon({ className = "size-5" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		className,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" })
	});
}
function ArrowIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 20 20",
		"aria-hidden": "true",
		className: "size-4",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 10h12M11 5l5 5-5 5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function WaButton({ message, children, variant = "btn", large }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: waLink(message),
		target: "_blank",
		rel: "noopener noreferrer",
		className: `${variant === "btn" ? "btn" : variant}${large ? " btn-lg" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}), children]
	});
}
function PhoneLink({ className = "font-semibold underline underline-offset-4" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: `tel:${BUSINESS.phoneE164}`,
		className,
		children: BUSINESS.phoneDisplay
	});
}
function DataNotice({ locale, kind }) {
	const t = getDict(locale);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "notice",
		children: t.notices[kind](formatDate(LAST_UPDATED, locale))
	});
}
function PageIntro({ eyebrow, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "container-lg pt-14 pb-10 md:pt-20 md:pb-14 reveal",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 max-w-4xl text-5xl md:text-7xl font-bold",
				children: title
			}),
			children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 max-w-2xl text-lg text-muted-foreground",
				children
			})
		]
	});
}
function MountainArt() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 400 520",
		className: "h-full w-full",
		preserveAspectRatio: "xMidYMid slice",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "400",
				height: "520",
				fill: "var(--ochre)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "270",
				cy: "170",
				r: "54",
				fill: "var(--background)",
				opacity: "0.85"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 300 L80 210 L140 260 L220 160 L300 250 L360 200 L400 240 V520 H0Z",
				fill: "var(--primary)",
				opacity: "0.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 360 L60 300 L130 350 L210 270 L290 340 L350 300 L400 330 V520 H0Z",
				fill: "var(--primary-hover)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 430 L90 370 L170 420 L260 360 L340 410 L400 380 V520 H0Z",
				fill: "var(--night)",
				opacity: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M150 520 C 180 470, 200 450, 260 440",
				stroke: "var(--ochre)",
				strokeWidth: "3",
				fill: "none",
				strokeDasharray: "6 8"
			})
		]
	});
}
/** Páginas del menú principal; la etiqueta visible sale de t.nav. */
var NAV = [
	"rooms",
	"services",
	"colca",
	"gettingHere"
];
var NAV_WITH_BOOK = [...NAV, "book"];
function SiteLayout({ lang, page, children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const t = getDict(lang);
	const wa = waLink(t.wa.general);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		lang,
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "skip-link",
				children: t.layout.skip
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 bg-background/90 backdrop-blur border-b",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide flex items-center justify-between gap-4",
					style: { height: "var(--nav-height)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.home[lang],
							className: "flex flex-col leading-none min-h-[44px] justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display font-bold text-lg md:text-xl tracking-tight",
								children: BUSINESS.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[0.7rem] uppercase tracking-[0.18em] text-primary font-semibold mt-1",
								children: BUSINESS.descriptor
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": t.nav.main,
							className: "hidden lg:flex items-center gap-7",
							children: [
								NAV.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: PATHS[key][lang],
									className: "text-sm font-medium hover:text-primary data-[status=active]:text-primary",
									activeProps: { "aria-current": "page" },
									children: t.nav[key]
								}, key)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenu, {
									locale: lang,
									page
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: wa,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
										" ",
										t.common.bookWhatsapp
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex lg:hidden items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenu, {
								locale: lang,
								page
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
								open,
								onOpenChange: setOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
									"aria-label": t.layout.openMenu,
									"aria-expanded": open,
									className: "inline-flex size-11 items-center justify-center rounded-full border",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										className: "size-5",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M4 7h16M4 12h16M4 17h16",
											strokeLinecap: "round"
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
									side: "right",
									className: "bg-background w-[85vw] max-w-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
											className: "font-display text-xl",
											children: BUSINESS.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
											className: "mt-8 flex flex-col",
											children: NAV_WITH_BOOK.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: PATHS[key][lang],
												onClick: () => setOpen(false),
												className: "font-display text-2xl font-semibold py-3 border-b min-h-[44px]",
												children: t.nav[key]
											}, key))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: wa,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "btn mt-8 w-full",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
												" ",
												t.common.bookWhatsapp
											]
										})
									]
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				className: "flex-1 pb-20 lg:pb-0",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 lg:hidden p-3 bg-background/95 backdrop-blur border-t",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: wa,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "btn w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
						" ",
						t.common.bookWhatsapp
					]
				})
			})
		]
	});
}
function Footer({ lang }) {
	const t = getDict(lang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "section-dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wide py-14 grid gap-10 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl font-bold",
							children: BUSINESS.fullName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 opacity-80",
							children: BUSINESS.locality
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 opacity-80",
							children: t.layout.onPlaza
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: t.layout.contact
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [
							t.layout.whatsappPhone,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, { className: "font-semibold underline underline-offset-4 inline-block py-2" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm opacity-80",
						children: t.layout.checkInOut(BUSINESS.checkIn, BUSINESS.checkOut)
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": t.nav.footer,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: t.layout.explore
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1",
						children: NAV_WITH_BOOK.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: PATHS[key][lang],
							className: "inline-block py-1.5 hover:text-ochre",
							children: key === "book" ? t.nav.bookShort : t.nav[key]
						}) }, key))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-wide pb-10 text-xs opacity-60",
			children: t.layout.disclaimer
		})]
	});
}
function HomePage({ lang }) {
	const t = getDict(lang);
	const h = t.home;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-wide pt-10 pb-16 md:pt-16 md:pb-24 grid gap-10 lg:grid-cols-12 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: h.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 text-5xl sm:text-6xl xl:text-8xl font-bold",
							children: [
								h.titleBefore,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: h.titleAccent
								}),
								h.titleAfter
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-lg md:text-xl text-muted-foreground",
							children: h.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
								message: t.wa.general,
								large: true,
								children: t.common.bookWhatsapp
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: PATHS.rooms[lang],
								className: "btn btn-secondary btn-lg",
								children: t.common.seeRooms
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "media-arch aspect-[4/5] max-w-md mx-auto lg:ml-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MountainArt, {})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": h.quickFacts.aria,
				className: "border-y bg-secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "container-wide grid grid-cols-2 md:grid-cols-4 divide-x divide-border",
					children: [
						[h.quickFacts.from, h.quickFacts.fromValue],
						[h.quickFacts.checkIn, BUSINESS.checkIn],
						[h.quickFacts.checkOut, BUSINESS.checkOut],
						[h.quickFacts.breakfast, h.quickFacts.breakfastValue]
					].map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-6 md:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "eyebrow",
							children: key
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-2 font-display text-3xl font-bold",
							children: value
						})]
					}, key))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-wide grid gap-12 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: h.trek.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 text-4xl md:text-5xl font-bold",
							children: h.trek.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.services[lang],
							className: "link-arrow mt-6",
							children: [
								t.common.allServices,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "lg:col-span-7 grid sm:grid-cols-2 gap-x-10",
					children: h.trek.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t py-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-primary text-sm font-bold",
								children: step.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-2xl font-bold",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: step.body
							})
						]
					}, step.n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide grid gap-10 md:grid-cols-2 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: h.terrace.eyebrow
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl md:text-5xl font-bold",
						children: h.terrace.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-muted-foreground",
						children: h.terrace.body
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-wide",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-4xl md:text-5xl font-bold",
							children: h.roomsSection.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.rooms[lang],
							className: "link-arrow",
							children: [
								t.common.detailsAndRates,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-5 md:grid-cols-3",
						children: roomList(lang).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-room",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-2xl font-bold",
									children: room.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: h.roomCard.describe(room.count)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-6 font-display text-4xl font-bold",
									children: ["S/ ", room.price]
								}),
								room.breakfast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "chip mt-3",
									children: h.roomCard.breakfastChip
								})
							]
						}, room.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
							locale: lang,
							kind: "rates"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide grid gap-10 md:grid-cols-2 items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: h.location.eyebrow
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl md:text-6xl font-bold",
						children: h.location.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-3 md:justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: PATHS.gettingHere[lang],
							className: "btn btn-inverse btn-lg",
							children: t.common.busesAndMap
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, { lang })
		]
	});
}
function FinalCta({ lang }) {
	const t = getDict(lang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section container-lg text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-4xl md:text-6xl font-bold",
				children: t.home.finalCta.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-muted-foreground",
				children: t.home.finalCta.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
					message: t.wa.general,
					large: true,
					children: t.common.bookWhatsapp
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						t.common.orCall,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {})
					]
				})]
			})
		]
	});
}
function RoomsPage({ lang }) {
	const t = getDict(lang);
	const r = t.rooms;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "rooms",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: r.intro.eyebrow,
				title: r.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.intro.body })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg grid gap-6",
				children: [roomList(lang).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card-room grid gap-6 md:grid-cols-12 items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-3xl md:text-4xl font-bold",
								children: room.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: r.card.count(room.count)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "md:col-span-4 space-y-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.sharedBathroom }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.hotWater }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.wifi }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: room.breakfast ? r.card.breakfastIncluded : r.card.breakfastAsk })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-3 md:text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-5xl font-bold",
								children: ["S/ ", room.price]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
									message: t.wa.room(room.name.toLowerCase()),
									children: t.common.ask
								})
							})]
						})
					]
				}, room.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
					locale: lang,
					kind: "rates"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-lg grid gap-10 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-bold",
					children: r.includes.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: r.includes.body
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Policies, { lang })]
			})
		]
	});
}
function Policies({ lang }) {
	const p = getDict(lang).rooms.policies;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-3xl font-bold",
		children: p.title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "mt-4 divide-y border-y",
		children: [
			[p.checkIn, BUSINESS.checkIn],
			[p.checkOut, BUSINESS.checkOut],
			[p.cancellation, p.cancellationValue]
		].map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-muted-foreground",
				children: key
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "font-semibold",
				children: value
			})]
		}, key))
	})] });
}
function ServicesPage({ lang }) {
	const t = getDict(lang);
	const s = t.services;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "services",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: s.intro.eyebrow,
			title: s.intro.title,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.intro.body })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-lg pb-20",
			children: [s.groups.map((group, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 md:grid-cols-12 border-t py-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-primary font-bold",
						children: ["0", index + 1]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl font-bold",
						children: group.title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "md:col-span-8 grid sm:grid-cols-2 gap-6",
					children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-display text-xl font-semibold",
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-muted-foreground",
						children: item.body
					})] }, item.name))
				})]
			}, group.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
				message: t.wa.general,
				children: t.common.askWhatsapp
			})]
		})]
	});
}
function ColcaPage({ lang }) {
	const c = getDict(lang).colca;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "colca",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: c.intro.eyebrow,
				title: c.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "notice",
					children: c.intro.notice
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg grid gap-10 md:grid-cols-2 pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl md:text-4xl font-bold",
					children: c.condor.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: c.condor.body
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl md:text-4xl font-bold",
						children: c.ticket.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground",
						children: c.ticket.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://www.colcaperu.gob.pe/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "link-arrow mt-3",
						children: [
							c.ticket.link,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table-data",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: c.routes.caption }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.route
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.difficulty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.duration
								})
							] }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: c.routes.items.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "row",
									className: "font-semibold",
									children: row.route
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.difficulty }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.duration })
							] }, row.route)) })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "notice mt-6",
						children: c.routes.notice(formatDate(LAST_UPDATED, lang))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, { lang })
		]
	});
}
function GettingHerePage({ lang }) {
	const t = getDict(lang);
	const g = t.gettingHere;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "gettingHere",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageIntro, {
				eyebrow: g.intro.eyebrow,
				title: g.intro.title,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: g.intro.body }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: mapsUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "btn btn-secondary",
						children: t.common.openMaps
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
						message: t.wa.general,
						children: t.common.bookWhatsapp
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table-data",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: g.buses.caption }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: g.buses.company
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: g.buses.departure
							})] }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: BUSES.map((bus) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "row",
								className: "font-semibold",
								children: g.buses.names[bus.company]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: bus.times.join(" · ") })] }, bus.company)) })
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
						locale: lang,
						kind: "buses"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg grid gap-10 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold",
								children: g.columns.puno.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: g.columns.puno.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
									message: t.wa.puno,
									children: g.columns.puno.button
								})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							children: g.columns.local.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: g.columns.local.body
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							children: g.columns.parking.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: g.columns.parking.body
						})] })
					]
				})
			})
		]
	});
}
function BookPage({ lang }) {
	const t = getDict(lang);
	const b = t.book;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "book",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: b.intro.eyebrow,
				title: b.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WaButton, {
						message: t.wa.general,
						large: true,
						children: ["WhatsApp ", BUSINESS.phoneDisplay]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base",
						children: [
							t.common.orCall,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "container-lg pb-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid gap-6 md:grid-cols-3",
					children: b.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "card-room",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl font-bold text-primary",
							children: index + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg",
							children: step
						})]
					}, step))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg grid gap-12 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Policies, { lang })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl font-bold",
							children: b.faqTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "faq mt-4 border-t",
							children: b.faq.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.a })] }, item.q))
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { RoomsPage as a, HomePage as i, ColcaPage as n, ServicesPage as o, GettingHerePage as r, BookPage as t };
