module.exports = [
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-border bg-transparent hover:bg-muted hover:border-primary/50",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-muted hover:text-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            gradient: "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 hover:shadow-lg hover:shadow-primary/25",
            glass: "glass hover:bg-card/90"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3 text-xs",
            lg: "h-12 rounded-xl px-8 text-base",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, variant, size, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 45,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Button.displayName = "Button";
;
}),
"[project]/components/ui/input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input,
    "SearchInput",
    ()=>SearchInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
"use client";
;
;
;
;
const Input = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, type, icon, onClear, value, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex items-center",
        children: [
            icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-3 text-muted-foreground",
                children: icon
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 18,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex h-11 w-full rounded-xl border border-border bg-input px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200", icon && "pl-10", onClear && value && "pr-10", className),
                ref: ref,
                value: value,
                ...props
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            onClear && value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: onClear,
                className: "absolute right-3 text-muted-foreground hover:text-foreground transition-colors",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/components/ui/input.tsx",
                    lineNumber: 40,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 35,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/input.tsx",
        lineNumber: 16,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Input.displayName = "Input";
const SearchInput = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"]((props, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
        ref: ref,
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/components/ui/input.tsx",
            lineNumber: 54,
            columnNumber: 15
        }, void 0),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/input.tsx",
        lineNumber: 52,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
SearchInput.displayName = "SearchInput";
;
}),
"[project]/components/ui/badge.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
"use client";
;
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground",
            secondary: "border-transparent bg-secondary text-secondary-foreground",
            destructive: "border-transparent bg-destructive text-destructive-foreground",
            outline: "text-foreground border-border",
            ghost: "border-transparent bg-muted text-muted-foreground",
            success: "border-transparent bg-green-500/20 text-green-400",
            warning: "border-transparent bg-yellow-500/20 text-yellow-400",
            info: "border-transparent bg-blue-500/20 text-blue-400",
            premium: "border-transparent bg-gradient-to-r from-primary to-secondary text-primary-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function Badge({ className, variant, removable, onRemove, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props,
        children: [
            children,
            removable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onRemove,
                className: "ml-1 rounded-full hover:bg-foreground/20 p-0.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "h-3 w-3"
                }, void 0, false, {
                    fileName: "[project]/components/ui/badge.tsx",
                    lineNumber: 49,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/badge.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/badge.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
const Card = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 8,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
Card.displayName = "Card";
const CardHeader = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 p-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
CardHeader.displayName = "CardHeader";
const CardTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xl font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 35,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
CardTitle.displayName = "CardTitle";
const CardDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 50,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
CardDescription.displayName = "CardDescription";
const CardContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
CardContent.displayName = "CardContent";
const CardFooter = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 70,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
CardFooter.displayName = "CardFooter";
;
}),
"[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "DialogContent",
    ()=>DialogContent,
    "DialogDescription",
    ()=>DialogDescription,
    "DialogFooter",
    ()=>DialogFooter,
    "DialogHeader",
    ()=>DialogHeader,
    "DialogTitle",
    ()=>DialogTitle,
    "DialogTrigger",
    ()=>DialogTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
"use client";
;
;
;
;
const DialogContext = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](null);
function useDialog() {
    const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](DialogContext);
    if (!context) {
        throw new Error("useDialog must be used within a Dialog");
    }
    return context;
}
function Dialog({ children, open: controlledOpen, onOpenChange }) {
    const [internalOpen, setInternalOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const open = controlledOpen ?? internalOpen;
    const setOpen = onOpenChange ?? setInternalOpen;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogContext.Provider, {
        value: {
            open,
            setOpen
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
function DialogTrigger({ children, asChild }) {
    const { setOpen } = useDialog();
    if (asChild && /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidElement"](children)) {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cloneElement"](children, {
            onClick: ()=>setOpen(true)
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: ()=>setOpen(true),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
function DialogContent({ children, className }) {
    const { open, setOpen } = useDialog();
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const handleEscape = (e)=>{
            if (e.key === "Escape") setOpen(false);
        };
        if (open) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return ()=>{
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [
        open,
        setOpen
    ]);
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-background/80 backdrop-blur-sm animate-fade-in",
                onClick: ()=>setOpen(false)
            }, void 0, false, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 flex items-center justify-center p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("relative w-full max-w-2xl max-h-[90vh] overflow-auto bg-card border border-border rounded-2xl shadow-xl animate-scale-in", className),
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpen(false),
                            className: "absolute right-4 top-4 rounded-full p-1.5 hover:bg-muted transition-colors z-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "h-5 w-5 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/components/ui/dialog.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/ui/dialog.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this),
                        children
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ui/dialog.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
function DialogHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 p-6 pb-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
function DialogTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xl font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 126,
        columnNumber: 5
    }, this);
}
function DialogDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 135,
        columnNumber: 5
    }, this);
}
function DialogFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/tabs.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tabs",
    ()=>Tabs,
    "TabsContent",
    ()=>TabsContent,
    "TabsList",
    ()=>TabsList,
    "TabsTrigger",
    ()=>TabsTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const tabsVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center rounded-lg p-1 text-muted-foreground", {
    variants: {
        variant: {
            default: "bg-muted",
            ghost: "bg-transparent",
            pills: "bg-transparent gap-2"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
const TabsContext = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](null);
function useTabs() {
    const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](TabsContext);
    if (!context) {
        throw new Error("useTabs must be used within a Tabs");
    }
    return context;
}
function Tabs({ children, value: controlledValue, defaultValue = "", onValueChange, variant = "default", className }) {
    const [internalValue, setInternalValue] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](defaultValue);
    const value = controlledValue ?? internalValue;
    const handleValueChange = onValueChange ?? setInternalValue;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TabsContext.Provider, {
        value: {
            value,
            onValueChange: handleValueChange,
            variant: variant ?? "default"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: className,
            children: children
        }, void 0, false, {
            fileName: "[project]/components/ui/tabs.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/tabs.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
function TabsList({ children, className }) {
    const { variant } = useTabs();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(tabsVariants({
            variant
        }), className),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/tabs.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
function TabsTrigger({ children, value, className, disabled }) {
    const { value: selectedValue, onValueChange, variant } = useTabs();
    const isSelected = selectedValue === value;
    const triggerStyles = variant === "pills" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all", isSelected ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground", disabled && "pointer-events-none opacity-50", className) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", isSelected ? "bg-background text-foreground shadow-sm" : "hover:bg-background/50 hover:text-foreground", disabled && "pointer-events-none opacity-50", className);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: triggerStyles,
        onClick: ()=>onValueChange(value),
        disabled: disabled,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/tabs.tsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
function TabsContent({ children, value, className }) {
    const { value: selectedValue } = useTabs();
    if (selectedValue !== value) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("mt-4 animate-fade-in", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/tabs.tsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/layout.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer,
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-ssr] (ecmascript) <export default as Home>");
"use client";
;
;
;
;
;
function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 w-full glass",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container flex h-16 items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                    className: "w-5 h-5 text-primary-foreground"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/layout.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-bold text-lg hidden sm:block",
                                children: "AI工具导航"
                            }, void 0, false, {
                                fileName: "[project]/components/layout.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden md:flex items-center gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout.tsx",
                                        lineNumber: 36,
                                        columnNumber: 13
                                    }, this),
                                    "首页"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "#articles",
                                className: "text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout.tsx",
                                        lineNumber: 43,
                                        columnNumber: 13
                                    }, this),
                                    "博主文章"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden md:flex items-center gap-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "gradient",
                            size: "sm",
                            children: "提交工具"
                        }, void 0, false, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "md:hidden p-2 hover:bg-muted rounded-lg transition-colors",
                        onClick: ()=>setMobileMenuOpen(!mobileMenuOpen),
                        children: mobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 61,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden border-t border-border animate-fade-in",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "container py-4 space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors",
                            onClick: ()=>setMobileMenuOpen(false),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this),
                                "首页"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 72,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "#articles",
                            className: "flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors",
                            onClick: ()=>setMobileMenuOpen(false),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this),
                                "博主文章"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 80,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pt-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "gradient",
                                className: "w-full",
                                children: "提交工具"
                            }, void 0, false, {
                                fileName: "[project]/components/layout.tsx",
                                lineNumber: 89,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 88,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout.tsx",
                    lineNumber: 71,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "border-t border-border bg-card/50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container py-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-4 gap-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                className: "w-5 h-5 text-primary-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 109,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-bold text-lg",
                                            children: "AI工具导航"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground max-w-md",
                                    children: "全网最全的AI工具导航网站，收录数百款AI工具，提供详细评测、使用教程和官网直达。帮助你发现最适合的AI工具，提升工作效率。"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold mb-4",
                                    children: "快速链接"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 120,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2 text-sm text-muted-foreground",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/",
                                                className: "hover:text-foreground transition-colors",
                                                children: "首页"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 122,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 122,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "#articles",
                                                className: "hover:text-foreground transition-colors",
                                                children: "博主文章"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 123,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "#tools",
                                                className: "hover:text-foreground transition-colors",
                                                children: "全部工具"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 124,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 124,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold mb-4",
                                    children: "热门分类"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2 text-sm text-muted-foreground",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/?category=text",
                                                className: "hover:text-foreground transition-colors",
                                                children: "文本生成"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 132,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 132,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/?category=image",
                                                className: "hover:text-foreground transition-colors",
                                                children: "图像处理"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 133,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 133,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/?category=code",
                                                className: "hover:text-foreground transition-colors",
                                                children: "编程辅助"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 134,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 134,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/?category=audio",
                                                className: "hover:text-foreground transition-colors",
                                                children: "音频处理"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout.tsx",
                                                lineNumber: 135,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout.tsx",
                                            lineNumber: 135,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground",
                            children: "© 2024 AI工具导航. All rights reserved."
                        }, void 0, false, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4 text-sm text-muted-foreground",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "#",
                                    className: "hover:text-foreground transition-colors",
                                    children: "隐私政策"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "#",
                                    className: "hover:text-foreground transition-colors",
                                    children: "使用条款"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "#",
                                    className: "hover:text-foreground transition-colors",
                                    children: "联系我们"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout.tsx",
                            lineNumber: 144,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout.tsx",
                    lineNumber: 140,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout.tsx",
            lineNumber: 103,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout.tsx",
        lineNumber: 102,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/types.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// AI工具数据类型定义
__turbopack_context__.s([
    "articleCategories",
    ()=>articleCategories,
    "categories",
    ()=>categories,
    "pricingTypes",
    ()=>pricingTypes
]);
const categories = [
    {
        id: 'text',
        name: '文本生成',
        nameEn: 'Text Generation',
        description: '智能对话、文案写作、内容创作',
        icon: 'MessageSquare',
        color: 'cat-text'
    },
    {
        id: 'image',
        name: '图像处理',
        nameEn: 'Image Processing',
        description: 'AI绘画、图像编辑、设计工具',
        icon: 'Image',
        color: 'cat-image'
    },
    {
        id: 'audio',
        name: '音频处理',
        nameEn: 'Audio Processing',
        description: '语音合成、音乐生成、音频编辑',
        icon: 'Music',
        color: 'cat-audio'
    },
    {
        id: 'video',
        name: '视频创作',
        nameEn: 'Video Creation',
        description: '视频生成、剪辑、特效制作',
        icon: 'Video',
        color: 'cat-audio'
    },
    {
        id: 'code',
        name: '编程辅助',
        nameEn: 'Coding Assistant',
        description: '代码生成、调试、开发工具',
        icon: 'Code',
        color: 'cat-code'
    },
    {
        id: 'education',
        name: '教育学习',
        nameEn: 'Education',
        description: '智能辅导、学习助手、知识问答',
        icon: 'GraduationCap',
        color: 'cat-edu'
    },
    {
        id: 'business',
        name: '商业办公',
        nameEn: 'Business',
        description: '数据分析、自动化、效率工具',
        icon: 'Briefcase',
        color: 'cat-business'
    },
    {
        id: 'writing',
        name: '写作助手',
        nameEn: 'Writing Assistant',
        description: '论文写作、润色、翻译工具',
        icon: 'PenTool',
        color: 'cat-writing'
    },
    {
        id: 'research',
        name: '科研工具',
        nameEn: 'Research Tools',
        description: '文献检索、数据分析、学术助手',
        icon: 'Search',
        color: 'cat-research'
    }
];
const pricingTypes = [
    {
        id: 'free',
        name: '免费',
        color: 'bg-green-500/20 text-green-400'
    },
    {
        id: 'freemium',
        name: '免费增值',
        color: 'bg-blue-500/20 text-blue-400'
    },
    {
        id: 'paid',
        name: '付费',
        color: 'bg-orange-500/20 text-orange-400'
    },
    {
        id: 'enterprise',
        name: '企业版',
        color: 'bg-purple-500/20 text-purple-400'
    }
];
const articleCategories = [
    {
        id: 'review',
        name: '深度评测'
    },
    {
        id: 'tutorial',
        name: '使用教程'
    },
    {
        id: 'analysis',
        name: '行业分析'
    },
    {
        id: 'news',
        name: '资讯动态'
    },
    {
        id: 'comparison',
        name: '横向对比'
    }
];
}),
"[project]/lib/data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiTools",
    ()=>aiTools,
    "articles",
    ()=>articles,
    "authors",
    ()=>authors,
    "getArticleById",
    ()=>getArticleById,
    "getCategoryStats",
    ()=>getCategoryStats,
    "getFaviconUrl",
    ()=>getFaviconUrl,
    "getFeaturedTools",
    ()=>getFeaturedTools,
    "getNewTools",
    ()=>getNewTools,
    "getPopularTools",
    ()=>getPopularTools,
    "getRelatedArticles",
    ()=>getRelatedArticles,
    "getSiteStats",
    ()=>getSiteStats,
    "getToolById",
    ()=>getToolById,
    "getToolsByCategory",
    ()=>getToolsByCategory,
    "searchTools",
    ()=>searchTools
]);
function getFaviconUrl(domain) {
    // 使用Google Favicon服务获取网站图标
    const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    return `https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=64`;
}
const authors = [
    {
        id: 'author-1',
        name: '科技小辉',
        avatar: '/avatars/author1.png',
        bio: 'B站科技区UP主，专注AI工具评测与教程分享',
        bilibiliUrl: 'https://space.bilibili.com/xxx',
        socialLinks: {
            bilibili: 'https://space.bilibili.com/xxx',
            weibo: 'https://weibo.com/xxx'
        }
    },
    {
        id: 'author-2',
        name: 'AI探索者',
        avatar: '/avatars/author2.png',
        bio: '人工智能从业者，热衷于分享前沿AI技术与应用',
        bilibiliUrl: 'https://space.bilibili.com/yyy'
    }
];
const aiTools = [
    // ===== 文本生成 / AI助手 =====
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        slug: 'chatgpt',
        description: 'OpenAI开发的强大对话式AI，支持文本生成、问答、编程等多种任务',
        longDescription: 'ChatGPT是由OpenAI开发的大型语言模型，基于GPT架构训练而成。它能够理解和生成人类语言，可用于对话、写作、编程辅助、翻译等多种场景。最新的GPT-4版本具有更强的推理能力和更广泛的知识储备。',
        category: 'text',
        tags: [
            '对话AI',
            'GPT',
            '文本生成',
            '编程助手'
        ],
        logo: '',
        website: 'https://chat.openai.com',
        pricing: 'freemium',
        pricingDetails: '免费版可用GPT-3.5，Plus订阅$20/月可用GPT-4',
        features: [
            '自然语言对话与问答',
            '代码生成与调试',
            '文章写作与润色',
            '多语言翻译',
            '数据分析与总结'
        ],
        pros: [
            '响应速度快',
            '知识面广',
            '支持多种任务',
            '持续更新改进'
        ],
        cons: [
            '可能产生幻觉',
            '免费版有限制',
            '需要科学上网'
        ],
        tutorial: '访问chat.openai.com，注册账号后即可开始对话。',
        rating: 4.8,
        views: 125000,
        isFeatured: true,
        isNew: false,
        createdAt: '2022-11-30',
        updatedAt: '2024-01-15'
    },
    {
        id: 'claude',
        name: 'Claude',
        slug: 'claude',
        description: 'Anthropic开发的AI助手，以安全性和长文本处理能力著称',
        longDescription: 'Claude是由Anthropic公司开发的AI对话助手，注重安全性和有益性。它支持超长文本输入（最高200K tokens），特别适合处理长文档、代码分析等任务。',
        category: 'text',
        tags: [
            '对话AI',
            'Anthropic',
            '长文本',
            '安全AI'
        ],
        logo: '',
        website: 'https://claude.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有使用限制，Pro版$20/月',
        features: [
            '超长文本处理',
            '文档分析与总结',
            '代码生成与审查',
            '多轮对话记忆',
            '安全的内容过滤'
        ],
        pros: [
            '长文本处理强',
            '回答更谨慎',
            '编程能力强',
            '界面简洁'
        ],
        cons: [
            '部分地区不可用',
            '免费版限制多'
        ],
        tutorial: '访问claude.ai注册账号，即可开始与Claude对话。',
        rating: 4.7,
        views: 76000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-03-14',
        updatedAt: '2024-01-12'
    },
    {
        id: 'gemini',
        name: 'Google Gemini',
        slug: 'gemini',
        description: 'Google开发的多模态AI助手，支持文本、图像、代码等多种输入',
        longDescription: 'Gemini是Google最新的AI模型，具有强大的多模态能力，可以理解和生成文本、图像、代码等。它与Google生态深度集成，提供优秀的搜索和信息整合能力。',
        category: 'text',
        tags: [
            'Google',
            '多模态',
            'AI助手',
            '搜索'
        ],
        logo: '',
        website: 'https://gemini.google.com',
        pricing: 'freemium',
        pricingDetails: '免费版功能完整，Advanced版$20/月',
        features: [
            '多模态理解',
            '实时信息搜索',
            'Google生态集成',
            '代码生成',
            '图像分析'
        ],
        pros: [
            '信息实时更新',
            '多模态能力强',
            '免费功能丰富'
        ],
        cons: [
            '创意写作较弱',
            '部分地区受限'
        ],
        tutorial: '访问gemini.google.com，使用Google账号登录即可使用。',
        rating: 4.5,
        views: 68000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-12-06',
        updatedAt: '2024-01-10'
    },
    {
        id: 'grok',
        name: 'Grok',
        slug: 'grok',
        description: 'xAI开发的AI助手，集成在X平台，提供实时信息和图像生成',
        longDescription: 'Grok是Elon Musk的xAI公司开发的AI助手，集成在X（原Twitter）平台中。它具有幽默的个性，可以访问实时推文信息，并支持图像生成功能。',
        category: 'text',
        tags: [
            'xAI',
            'Twitter',
            '实时信息',
            '图像生成'
        ],
        logo: '',
        website: 'https://grok.com',
        pricing: 'paid',
        pricingDetails: '需要X Premium+订阅，$16/月',
        features: [
            '实时推文访问',
            '图像生成',
            '幽默对话风格',
            '推理模式'
        ],
        pros: [
            '实时信息',
            '无内容限制',
            '与X平台集成'
        ],
        cons: [
            '需付费订阅X',
            '生态较封闭'
        ],
        tutorial: '订阅X Premium+后，在X平台或grok.com使用。',
        rating: 4.3,
        views: 45000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
    },
    {
        id: 'poe',
        name: 'Poe',
        slug: 'poe',
        description: 'Quora推出的AI聚合平台，一站式使用多个AI模型',
        longDescription: 'Poe是Quora推出的AI聊天机器人聚合平台，用户可以在一个界面中使用ChatGPT、Claude、Gemini等多个AI模型，方便对比和选择。',
        category: 'text',
        tags: [
            'AI聚合',
            'Quora',
            '多模型',
            '对话'
        ],
        logo: '',
        website: 'https://poe.com',
        pricing: 'freemium',
        pricingDetails: '免费版有使用次数限制，订阅版$20/月',
        features: [
            '多AI模型聚合',
            '自定义Bot',
            '快速切换模型',
            '对话历史'
        ],
        pros: [
            '一站式多模型',
            '使用方便',
            '可创建自定义Bot'
        ],
        cons: [
            '免费额度有限',
            '响应速度受限'
        ],
        tutorial: '访问poe.com注册账号，选择想要使用的AI模型开始对话。',
        rating: 4.4,
        views: 52000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-02-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'you-chat',
        name: 'You.com',
        slug: 'you-chat',
        description: 'AI驱动的搜索引擎，提供对话式搜索体验',
        longDescription: 'You.com是一个AI驱动的搜索引擎，将传统搜索与AI对话相结合。用户可以通过自然语言提问，获得带有来源引用的综合答案。',
        category: 'text',
        tags: [
            'AI搜索',
            '对话式搜索',
            '信息检索'
        ],
        logo: '',
        website: 'https://you.com',
        pricing: 'freemium',
        pricingDetails: '免费版功能完整，Pro版$20/月',
        features: [
            'AI对话搜索',
            '来源引用',
            '多模型选择',
            '隐私保护'
        ],
        pros: [
            '搜索结果准确',
            '来源可追溯',
            '隐私友好'
        ],
        cons: [
            '知名度较低',
            '中文支持一般'
        ],
        tutorial: '访问you.com，直接输入问题即可获得AI驱动的搜索结果。',
        rating: 4.3,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-05-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'copilot',
        name: 'Microsoft Copilot',
        slug: 'copilot',
        description: '微软推出的AI助手，深度集成Windows和Office生态',
        longDescription: 'Microsoft Copilot是微软推出的AI助手，基于GPT-4构建，深度集成在Windows、Edge、Office等微软产品中，提供智能办公和生产力提升功能。',
        category: 'text',
        tags: [
            '微软',
            'Office',
            'Windows',
            'GPT-4'
        ],
        logo: '',
        website: 'https://copilot.microsoft.com',
        pricing: 'freemium',
        pricingDetails: '免费版可用，Copilot Pro $20/月',
        features: [
            'Office集成',
            'Windows集成',
            '图像生成',
            '网页搜索'
        ],
        pros: [
            '微软生态无缝集成',
            '免费可用',
            '功能全面'
        ],
        cons: [
            '依赖微软账号',
            '独立使用体验一般'
        ],
        tutorial: '使用微软账号登录copilot.microsoft.com或在Windows中直接使用。',
        rating: 4.4,
        views: 62000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-11-01',
        updatedAt: '2024-01-12'
    },
    {
        id: 'pi',
        name: 'Pi',
        slug: 'pi',
        description: 'Inflection AI开发的个人AI助手，以情感交流见长',
        longDescription: 'Pi是Inflection AI开发的个人AI助手，设计理念是成为用户的AI朋友。它擅长情感交流和日常对话，语气温暖友好。',
        category: 'text',
        tags: [
            '个人助手',
            '情感AI',
            '对话',
            '陪伴'
        ],
        logo: '',
        website: 'https://pi.ai',
        pricing: 'free',
        pricingDetails: '完全免费使用',
        features: [
            '情感化对话',
            '语音交互',
            '个性化回复',
            '无使用限制'
        ],
        pros: [
            '完全免费',
            '情感交流自然',
            '语音功能好'
        ],
        cons: [
            '专业能力有限',
            '不适合工作场景'
        ],
        tutorial: '访问pi.ai或下载App，直接开始对话即可。',
        rating: 4.2,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-05-02',
        updatedAt: '2024-01-06'
    },
    // ===== 图像生成 =====
    {
        id: 'midjourney',
        name: 'Midjourney',
        slug: 'midjourney',
        description: '顶级AI绘画工具，通过文字描述生成高质量艺术图像',
        longDescription: 'Midjourney是一款革命性的AI图像生成工具，通过Discord机器人提供服务。用户只需输入文字描述，即可生成惊人的艺术作品。它以出色的艺术风格和画面质量著称。',
        category: 'image',
        tags: [
            'AI绘画',
            '图像生成',
            '艺术创作',
            'Discord'
        ],
        logo: '',
        website: 'https://www.midjourney.com',
        pricing: 'paid',
        pricingDetails: '基础版$10/月，标准版$30/月，专业版$60/月',
        features: [
            '文字生成图像',
            '多种艺术风格',
            '图像变体生成',
            '图像混合功能',
            '高分辨率输出'
        ],
        pros: [
            '画面质量极高',
            '艺术风格独特',
            '社区活跃'
        ],
        cons: [
            '仅通过Discord使用',
            '无免费版'
        ],
        tutorial: '加入Midjourney Discord服务器，使用/imagine命令生成图像。',
        rating: 4.9,
        views: 98000,
        isFeatured: true,
        isNew: false,
        createdAt: '2022-07-12',
        updatedAt: '2024-01-10'
    },
    {
        id: 'stable-diffusion',
        name: 'Stable Diffusion',
        slug: 'stable-diffusion',
        description: '开源AI图像生成模型，支持本地部署和自定义训练',
        longDescription: 'Stable Diffusion是由Stability AI开发的开源图像生成模型。作为开源项目，它可以在本地运行，支持自定义模型训练，拥有丰富的社区资源和插件生态。',
        category: 'image',
        tags: [
            'AI绘画',
            '开源',
            '本地部署',
            'SDXL'
        ],
        logo: '',
        website: 'https://stability.ai',
        pricing: 'free',
        pricingDetails: '开源免费，可本地部署',
        features: [
            '完全开源免费',
            '支持本地部署',
            '丰富的模型库',
            '强大的插件生态',
            'ControlNet精确控制'
        ],
        pros: [
            '完全免费开源',
            '可本地运行',
            '高度可定制'
        ],
        cons: [
            '需要显卡支持',
            '配置较复杂'
        ],
        tutorial: '可通过Automatic1111或ComfyUI在本地部署。',
        rating: 4.6,
        views: 89000,
        isFeatured: true,
        isNew: false,
        createdAt: '2022-08-22',
        updatedAt: '2024-01-08'
    },
    {
        id: 'dall-e',
        name: 'DALL-E 3',
        slug: 'dall-e',
        description: 'OpenAI的图像生成模型，与ChatGPT深度集成',
        longDescription: 'DALL-E 3是OpenAI最新的图像生成模型，直接集成在ChatGPT中。它能够准确理解复杂的文字描述，生成高质量、符合要求的图像。',
        category: 'image',
        tags: [
            'OpenAI',
            '图像生成',
            'ChatGPT集成'
        ],
        logo: '',
        website: 'https://openai.com/dall-e-3',
        pricing: 'freemium',
        pricingDetails: 'ChatGPT Plus用户可用，$20/月',
        features: [
            '文字理解准确',
            '与ChatGPT集成',
            '多种风格',
            '图像编辑'
        ],
        pros: [
            '理解能力强',
            '使用便捷',
            '质量稳定'
        ],
        cons: [
            '需ChatGPT Plus',
            '风格较保守'
        ],
        tutorial: '在ChatGPT Plus中直接描述想要的图像即可生成。',
        rating: 4.6,
        views: 75000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-10-01',
        updatedAt: '2024-01-09'
    },
    {
        id: 'leonardo',
        name: 'Leonardo.AI',
        slug: 'leonardo',
        description: '专业级AI图像生成平台，提供丰富的模型和控制选项',
        longDescription: 'Leonardo.AI是一个专业的AI图像生成平台，提供多种预训练模型和精细的控制选项。特别适合游戏资产、概念艺术等专业创作场景。',
        category: 'image',
        tags: [
            'AI绘画',
            '游戏资产',
            '概念艺术',
            '专业创作'
        ],
        logo: '',
        website: 'https://leonardo.ai',
        pricing: 'freemium',
        pricingDetails: '免费版150 tokens/天，付费版从$10/月起',
        features: [
            '多种专业模型',
            '精细控制',
            '游戏资产生成',
            '批量生成'
        ],
        pros: [
            '免费额度充足',
            '专业模型丰富',
            '控制精细'
        ],
        cons: [
            '学习曲线较陡',
            '高级功能需付费'
        ],
        tutorial: '注册后选择模型，输入提示词生成图像。',
        rating: 4.5,
        views: 56000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-01-15',
        updatedAt: '2024-01-07'
    },
    {
        id: 'ideogram',
        name: 'Ideogram',
        slug: 'ideogram',
        description: 'AI图像生成工具，擅长在图像中渲染文字',
        longDescription: 'Ideogram是一款AI图像生成工具，最大的特点是能够准确地在图像中渲染文字，解决了其他AI绘画工具文字渲染不准确的问题。',
        category: 'image',
        tags: [
            'AI绘画',
            '文字渲染',
            '设计',
            'Logo'
        ],
        logo: '',
        website: 'https://ideogram.ai',
        pricing: 'freemium',
        pricingDetails: '免费版每天25次，付费版从$7/月起',
        features: [
            '准确的文字渲染',
            '多种风格',
            '免费使用',
            '简单易用'
        ],
        pros: [
            '文字渲染准确',
            '免费额度充足',
            '适合做海报Logo'
        ],
        cons: [
            '其他方面不如MJ',
            '风格选择有限'
        ],
        tutorial: '访问ideogram.ai，输入包含文字的描述即可生成。',
        rating: 4.4,
        views: 42000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-08-22',
        updatedAt: '2024-01-06'
    },
    {
        id: 'adobe-firefly',
        name: 'Adobe Firefly',
        slug: 'adobe-firefly',
        description: 'Adobe推出的AI创意工具，与Creative Cloud深度集成',
        longDescription: 'Adobe Firefly是Adobe推出的生成式AI工具，专注于创意设计领域。它与Photoshop等Adobe产品深度集成，所生成的内容可商用。',
        category: 'image',
        tags: [
            'Adobe',
            '设计',
            '商用',
            'Photoshop'
        ],
        logo: '',
        website: 'https://www.adobe.com/products/firefly.html',
        pricing: 'freemium',
        pricingDetails: 'Creative Cloud订阅包含，独立版从$5/月起',
        features: [
            '商用安全',
            'Adobe集成',
            '文字效果',
            '图像扩展',
            '内容填充'
        ],
        pros: [
            '可商用',
            '与PS集成',
            '版权安全'
        ],
        cons: [
            '风格受限',
            '需Adobe订阅'
        ],
        tutorial: '在Adobe网站或Photoshop中使用Firefly功能。',
        rating: 4.3,
        views: 48000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-03-21',
        updatedAt: '2024-01-08'
    },
    {
        id: 'flux',
        name: 'Flux',
        slug: 'flux',
        description: 'Black Forest Labs推出的开源图像生成模型',
        longDescription: 'Flux是Black Forest Labs（Stable Diffusion原团队）推出的新一代图像生成模型，在图像质量和提示词理解方面都有显著提升。',
        category: 'image',
        tags: [
            '开源',
            'AI绘画',
            '高质量',
            '新模型'
        ],
        logo: '',
        website: 'https://blackforestlabs.ai',
        pricing: 'freemium',
        pricingDetails: '开源版免费，Pro版通过合作平台使用',
        features: [
            '高质量输出',
            '准确理解提示词',
            '开源可部署',
            '多种变体'
        ],
        pros: [
            '质量媲美MJ',
            '开源可用',
            '提示理解好'
        ],
        cons: [
            '需要较好硬件',
            '生态还在建设'
        ],
        tutorial: '通过Replicate、Fal.ai等平台使用，或本地部署。',
        rating: 4.6,
        views: 38000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-08-01',
        updatedAt: '2024-01-15'
    },
    {
        id: 'canva-magic',
        name: 'Canva Magic Studio',
        slug: 'canva-magic',
        description: 'Canva的AI工具套件，提供设计、文案、图像编辑等功能',
        longDescription: 'Canva Magic Studio是Canva推出的AI工具套件，包括Magic Design、Magic Write、Magic Edit等功能，让非设计师也能轻松创作专业内容。',
        category: 'image',
        tags: [
            '设计',
            'Canva',
            'AI编辑',
            '模板'
        ],
        logo: '',
        website: 'https://www.canva.com/magic',
        pricing: 'freemium',
        pricingDetails: '免费版有限制，Pro版$13/月',
        features: [
            'AI设计生成',
            '智能文案',
            '背景移除',
            '图像扩展',
            '动画生成'
        ],
        pros: [
            '易于使用',
            '模板丰富',
            '多功能集成'
        ],
        cons: [
            '创意较模板化',
            'Pro功能需付费'
        ],
        tutorial: '在Canva中选择Magic功能，根据提示使用AI工具。',
        rating: 4.4,
        views: 65000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-10-04',
        updatedAt: '2024-01-10'
    },
    {
        id: 'remove-bg',
        name: 'Remove.bg',
        slug: 'remove-bg',
        description: 'AI自动抠图工具，一键移除图像背景',
        longDescription: 'Remove.bg是一款专业的AI抠图工具，能够在几秒内自动识别并移除图像背景，适用于人像、产品、动物等各种场景。',
        category: 'image',
        tags: [
            '抠图',
            '背景移除',
            '图像处理'
        ],
        logo: '',
        website: 'https://www.remove.bg',
        pricing: 'freemium',
        pricingDetails: '免费版有分辨率限制，付费从$0.2/张起',
        features: [
            '自动抠图',
            '批量处理',
            'API接口',
            '高精度边缘'
        ],
        pros: [
            '效果精准',
            '使用简单',
            '速度快'
        ],
        cons: [
            '高清需付费',
            '复杂场景有误差'
        ],
        tutorial: '上传图片，系统自动识别并移除背景。',
        rating: 4.5,
        views: 72000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-12-17',
        updatedAt: '2024-01-05'
    },
    {
        id: 'photoroom',
        name: 'PhotoRoom',
        slug: 'photoroom',
        description: 'AI驱动的产品图片编辑工具，适合电商卖家',
        longDescription: 'PhotoRoom是一款专为电商和社交媒体设计的AI图片编辑工具，可以快速移除背景、添加阴影、创建专业产品图。',
        category: 'image',
        tags: [
            '电商',
            '产品图',
            '背景移除',
            '批量处理'
        ],
        logo: '',
        website: 'https://www.photoroom.com',
        pricing: 'freemium',
        pricingDetails: '免费版有水印，Pro版$10/月',
        features: [
            '一键抠图',
            '专业模板',
            '批量处理',
            '阴影添加'
        ],
        pros: [
            '电商适用',
            '模板专业',
            '批量处理快'
        ],
        cons: [
            '免费版有水印',
            '高级功能需付费'
        ],
        tutorial: '上传产品图，选择模板，一键生成专业图片。',
        rating: 4.4,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-07'
    },
    // ===== 视频生成/编辑 =====
    {
        id: 'runway',
        name: 'Runway',
        slug: 'runway',
        description: '专业级AI视频编辑与生成平台',
        longDescription: 'Runway是一款集成多种AI功能的视频创作平台。其Gen-3模型可以从文字或图片生成视频，还提供背景移除、动态追踪等专业视频编辑功能。',
        category: 'video',
        tags: [
            '视频生成',
            '视频编辑',
            'Gen-3',
            '特效'
        ],
        logo: '',
        website: 'https://runwayml.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限credits，标准版$15/月',
        features: [
            '文字生成视频',
            '图片生成视频',
            '背景移除',
            '动态追踪',
            '风格转换'
        ],
        pros: [
            '功能全面',
            '视频质量高',
            '更新频繁'
        ],
        cons: [
            '免费额度少',
            '渲染较慢'
        ],
        tutorial: '注册后选择Gen-3功能，输入描述生成视频。',
        rating: 4.5,
        views: 52000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-03-20',
        updatedAt: '2024-01-11'
    },
    {
        id: 'synthesia',
        name: 'Synthesia',
        slug: 'synthesia',
        description: 'AI数字人视频生成平台，无需真人出镜',
        longDescription: 'Synthesia是一款AI视频生成平台，用户只需输入文本脚本，即可生成由AI数字人播报的视频。支持240+数字人形象和140+种语言。',
        category: 'video',
        tags: [
            '数字人',
            '视频生成',
            '多语言',
            '培训视频'
        ],
        logo: '',
        website: 'https://www.synthesia.io',
        pricing: 'paid',
        pricingDetails: 'Starter版$22/月，Creator版$67/月',
        features: [
            '240+数字人',
            '140+语言',
            '自定义头像',
            '屏幕录制',
            '字幕自动生成'
        ],
        pros: [
            '数字人逼真',
            '语言丰富',
            '适合企业培训'
        ],
        cons: [
            '价格较高',
            '自定义有限'
        ],
        tutorial: '选择数字人，输入脚本，生成视频。',
        rating: 4.4,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'heygen',
        name: 'HeyGen',
        slug: 'heygen',
        description: 'AI视频生成平台，支持数字人和视频翻译',
        longDescription: 'HeyGen是一款AI视频生成平台，提供数字人视频生成、视频翻译、口型同步等功能。支持多种真人级数字人形象。',
        category: 'video',
        tags: [
            '数字人',
            '视频翻译',
            '口型同步',
            'AI视频'
        ],
        logo: '',
        website: 'https://www.heygen.com',
        pricing: 'freemium',
        pricingDetails: '免费版1分钟/月，Creator版$24/月',
        features: [
            '数字人视频',
            '视频翻译',
            '口型同步',
            '声音克隆'
        ],
        pros: [
            '数字人真实',
            '翻译功能强',
            '口型同步自然'
        ],
        cons: [
            '免费额度少',
            '高级功能贵'
        ],
        tutorial: '选择数字人，输入脚本或上传视频进行翻译。',
        rating: 4.5,
        views: 42000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-01-01',
        updatedAt: '2024-01-09'
    },
    {
        id: 'descript',
        name: 'Descript',
        slug: 'descript',
        description: '革命性音视频编辑工具，像编辑文档一样编辑视频',
        longDescription: 'Descript是一款创新的音视频编辑工具，将音视频转录为文本，让你像编辑文档一样编辑视频。支持AI配音、背景移除等功能。',
        category: 'video',
        tags: [
            '视频编辑',
            '音频编辑',
            '转录',
            'AI配音'
        ],
        logo: '',
        website: 'https://www.descript.com',
        pricing: 'freemium',
        pricingDetails: '免费版1小时转录，Creator版$15/月',
        features: [
            '文本式视频编辑',
            '自动转录',
            'AI配音',
            '背景移除',
            '屏幕录制'
        ],
        pros: [
            '编辑方式创新',
            '转录准确',
            '功能全面'
        ],
        cons: [
            '免费版限制多',
            '处理速度一般'
        ],
        tutorial: '上传视频后自动转录，编辑文本即可编辑视频。',
        rating: 4.4,
        views: 32000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-03-15',
        updatedAt: '2024-01-04'
    },
    {
        id: 'opus-clip',
        name: 'OpusClip',
        slug: 'opus-clip',
        description: 'AI视频剪辑工具，自动将长视频转换为短视频',
        longDescription: 'OpusClip是一款AI驱动的视频剪辑工具，能够自动分析长视频内容，识别精彩片段，并转换为适合社交媒体的短视频。',
        category: 'video',
        tags: [
            '视频剪辑',
            '短视频',
            '社交媒体',
            '自动剪辑'
        ],
        logo: '',
        website: 'https://www.opus.pro',
        pricing: 'freemium',
        pricingDetails: '免费版有水印，Pro版$19/月',
        features: [
            '自动识别精彩片段',
            '一键生成短视频',
            '字幕自动添加',
            '多平台尺寸'
        ],
        pros: [
            '省时高效',
            '识别准确',
            '适合内容创作者'
        ],
        cons: [
            '免费版有水印',
            '对话类视频效果好'
        ],
        tutorial: '上传长视频，AI自动识别精彩片段生成短视频。',
        rating: 4.3,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-06-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'pika',
        name: 'Pika',
        slug: 'pika',
        description: 'AI视频生成工具，支持文字和图片生成视频',
        longDescription: 'Pika是一款AI视频生成工具，可以通过文字描述或静态图片生成短视频，支持多种风格和效果。',
        category: 'video',
        tags: [
            '视频生成',
            '图生视频',
            '文生视频',
            'AI创作'
        ],
        logo: '',
        website: 'https://pika.art',
        pricing: 'freemium',
        pricingDetails: '免费版有限制，Pro版$10/月',
        features: [
            '文字生成视频',
            '图片生成视频',
            '视频编辑',
            '多种风格'
        ],
        pros: [
            '免费可用',
            '效果不错',
            '易于使用'
        ],
        cons: [
            '视频较短',
            '风格有限'
        ],
        tutorial: '上传图片或输入描述，选择风格生成视频。',
        rating: 4.3,
        views: 35000,
        isFeatured: false,
        isNew: true,
        createdAt: '2023-11-28',
        updatedAt: '2024-01-10'
    },
    {
        id: 'luma-dream-machine',
        name: 'Luma Dream Machine',
        slug: 'luma-dream-machine',
        description: 'Luma AI推出的高质量视频生成模型',
        longDescription: 'Luma Dream Machine是Luma AI推出的视频生成模型，以快速生成和高质量著称，支持文字和图片生成视频。',
        category: 'video',
        tags: [
            '视频生成',
            'Luma',
            '高质量',
            '快速生成'
        ],
        logo: '',
        website: 'https://lumalabs.ai/dream-machine',
        pricing: 'freemium',
        pricingDetails: '免费版30次/月，Pro版$30/月',
        features: [
            '快速生成',
            '高质量输出',
            '图生视频',
            '文生视频'
        ],
        pros: [
            '生成速度快',
            '质量较高',
            '免费额度多'
        ],
        cons: [
            '风格相对单一',
            '长度有限'
        ],
        tutorial: '访问Dream Machine，输入描述或上传图片生成视频。',
        rating: 4.4,
        views: 45000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-06-12',
        updatedAt: '2024-01-12'
    },
    {
        id: 'kling',
        name: '可灵AI',
        slug: 'kling',
        description: '快手推出的AI视频生成模型，效果媲美国际顶级',
        longDescription: '可灵AI是快手推出的AI视频生成大模型，支持文字和图片生成高质量视频，在物理模拟和运动一致性方面表现出色。',
        category: 'video',
        tags: [
            '视频生成',
            '快手',
            '国产',
            '高质量'
        ],
        logo: '',
        website: 'https://klingai.kuaishou.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，会员66元/月',
        features: [
            '文生视频',
            '图生视频',
            '物理模拟真实',
            '高分辨率'
        ],
        pros: [
            '效果出色',
            '中文优化好',
            '国内可用'
        ],
        cons: [
            '排队时间长',
            '需要实名认证'
        ],
        tutorial: '访问可灵AI官网，输入描述生成视频。',
        rating: 4.5,
        views: 58000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-06-06',
        updatedAt: '2024-01-14'
    },
    // ===== 音频处理 =====
    {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        slug: 'elevenlabs',
        description: '领先的AI语音合成平台，生成逼真的人声',
        longDescription: 'ElevenLabs是一款先进的AI语音合成工具，能够生成极为逼真的人声。支持多种语言和声音风格，可用于配音、有声书、视频旁白等场景。',
        category: 'audio',
        tags: [
            '语音合成',
            'TTS',
            '配音',
            '声音克隆'
        ],
        logo: '',
        website: 'https://elevenlabs.io',
        pricing: 'freemium',
        pricingDetails: '免费版每月10000字符，付费版从$5/月起',
        features: [
            '高质量语音合成',
            '声音克隆',
            '多语言支持',
            '情感控制',
            'API接口'
        ],
        pros: [
            '音质极佳',
            '声音自然',
            '多语言'
        ],
        cons: [
            '免费额度少',
            '中文效果一般'
        ],
        tutorial: '注册账号后，选择声音，输入文本即可生成语音。',
        rating: 4.6,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-01-23',
        updatedAt: '2024-01-07'
    },
    {
        id: 'suno',
        name: 'Suno AI',
        slug: 'suno',
        description: 'AI音乐生成工具，通过文字描述创作完整歌曲',
        longDescription: 'Suno AI是一款革命性的AI音乐创作工具，可以根据文字描述生成包含人声、歌词、旋律的完整歌曲。支持多种音乐风格。',
        category: 'audio',
        tags: [
            'AI音乐',
            '歌曲生成',
            '作曲',
            '歌词'
        ],
        logo: '',
        website: 'https://suno.com',
        pricing: 'freemium',
        pricingDetails: '免费版每天10首，Pro版$10/月',
        features: [
            '文字生成歌曲',
            '多种音乐风格',
            '自动生成歌词',
            '人声合成'
        ],
        pros: [
            '生成质量高',
            '操作简单',
            '风格丰富'
        ],
        cons: [
            '版权待明确',
            '中文歌曲效果一般'
        ],
        tutorial: '注册后输入歌曲描述或风格要求，AI即可生成完整歌曲。',
        rating: 4.5,
        views: 72000,
        isFeatured: true,
        isNew: false,
        createdAt: '2024-01-02',
        updatedAt: '2024-01-15'
    },
    {
        id: 'udio',
        name: 'Udio',
        slug: 'udio',
        description: 'AI音乐生成平台，提供精细的创作控制',
        longDescription: 'Udio是一款AI音乐生成平台，由前Google DeepMind成员创立。它提供精细的创作控制选项，可以调整歌曲结构、歌词、风格等。',
        category: 'audio',
        tags: [
            'AI音乐',
            '作曲',
            '歌曲生成',
            '精细控制'
        ],
        logo: '',
        website: 'https://www.udio.com',
        pricing: 'freemium',
        pricingDetails: '免费版1200 credits/月，Pro版$10/月',
        features: [
            '文字生成音乐',
            '精细控制',
            '歌词编辑',
            '风格混合'
        ],
        pros: [
            '控制选项丰富',
            '音乐质量高',
            '免费额度多'
        ],
        cons: [
            '中文支持一般',
            '学习曲线'
        ],
        tutorial: '输入描述或歌词，选择风格，调整参数生成音乐。',
        rating: 4.4,
        views: 35000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-04-10',
        updatedAt: '2024-01-10'
    },
    {
        id: 'murf',
        name: 'Murf AI',
        slug: 'murf',
        description: 'AI配音工具，提供自然的语音合成',
        longDescription: 'Murf AI是一款专业的AI配音工具，提供多种自然语音风格，适用于视频、广告、教程等场景。',
        category: 'audio',
        tags: [
            '配音',
            'TTS',
            '语音合成',
            '视频配音'
        ],
        logo: '',
        website: 'https://murf.ai',
        pricing: 'freemium',
        pricingDetails: '免费试用，Basic版$23/月',
        features: [
            '120+声音',
            '20+语言',
            '语速调节',
            '情感控制'
        ],
        pros: [
            '声音选择多',
            '操作简单',
            '适合商用'
        ],
        cons: [
            '价格较高',
            '免费功能有限'
        ],
        tutorial: '输入文本，选择声音风格，生成配音。',
        rating: 4.3,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-06-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'play-ht',
        name: 'Play.ht',
        slug: 'play-ht',
        description: 'AI语音生成平台，支持声音克隆',
        longDescription: 'Play.ht是一款AI语音生成平台，提供高质量的文字转语音服务，支持声音克隆和多种语言。',
        category: 'audio',
        tags: [
            'TTS',
            '语音合成',
            '声音克隆',
            'API'
        ],
        logo: '',
        website: 'https://play.ht',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$39/月',
        features: [
            '900+声音',
            '142种语言',
            '声音克隆',
            'API接口'
        ],
        pros: [
            '声音库丰富',
            '语言覆盖广',
            '克隆效果好'
        ],
        cons: [
            'Pro版较贵',
            '免费额度少'
        ],
        tutorial: '输入文本，选择声音，生成语音。',
        rating: 4.4,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'adobe-podcast',
        name: 'Adobe Podcast',
        slug: 'adobe-podcast',
        description: 'Adobe的AI音频增强工具，提升录音质量',
        longDescription: 'Adobe Podcast是Adobe推出的AI音频工具，其Enhanced Speech功能可以显著提升录音质量，去除背景噪音，让声音更清晰。',
        category: 'audio',
        tags: [
            '音频增强',
            '降噪',
            'Adobe',
            '播客'
        ],
        logo: '',
        website: 'https://podcast.adobe.com',
        pricing: 'free',
        pricingDetails: '完全免费使用',
        features: [
            '音频增强',
            '背景降噪',
            '声音清晰化',
            '浏览器可用'
        ],
        pros: [
            '完全免费',
            '效果显著',
            '使用简单'
        ],
        cons: [
            '功能单一',
            '需要Adobe账号'
        ],
        tutorial: '上传音频文件，系统自动增强音质。',
        rating: 4.5,
        views: 48000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-10-01',
        updatedAt: '2024-01-04'
    },
    // ===== 编程辅助 =====
    {
        id: 'github-copilot',
        name: 'GitHub Copilot',
        slug: 'github-copilot',
        description: 'AI编程助手，实时提供代码补全和建议',
        longDescription: 'GitHub Copilot是由GitHub与OpenAI合作开发的AI编程助手。它能够理解代码上下文，实时提供智能代码补全、函数建议、甚至完整的代码片段。',
        category: 'code',
        tags: [
            '编程助手',
            '代码补全',
            'GitHub',
            'VS Code'
        ],
        logo: '',
        website: 'https://github.com/features/copilot',
        pricing: 'paid',
        pricingDetails: '个人版$10/月，企业版$19/用户/月，学生免费',
        features: [
            '智能代码补全',
            '多语言支持',
            '上下文理解',
            '测试代码生成',
            '代码解释功能'
        ],
        pros: [
            '集成度高',
            '补全准确',
            '学生免费'
        ],
        cons: [
            '需付费订阅',
            '偶有错误建议'
        ],
        tutorial: '在VS Code中安装GitHub Copilot插件，登录GitHub账号即可使用。',
        rating: 4.7,
        views: 67000,
        isFeatured: true,
        isNew: false,
        createdAt: '2021-06-29',
        updatedAt: '2024-01-05'
    },
    {
        id: 'cursor',
        name: 'Cursor',
        slug: 'cursor',
        description: 'AI原生代码编辑器，内置强大的AI编程助手',
        longDescription: 'Cursor是一款AI原生的代码编辑器，基于VS Code构建。它深度集成了Claude等AI模型，提供智能代码生成、代码解释、Bug修复等功能。',
        category: 'code',
        tags: [
            '代码编辑器',
            'AI编程',
            'Claude',
            'VS Code'
        ],
        logo: '',
        website: 'https://cursor.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限AI调用，Pro版$20/月',
        features: [
            'AI代码生成',
            '智能代码补全',
            '代码解释功能',
            'Bug自动修复',
            '多文件编辑'
        ],
        pros: [
            'AI集成深度',
            '基于VS Code',
            '响应速度快'
        ],
        cons: [
            '免费限制多',
            '占用资源多'
        ],
        tutorial: '下载安装Cursor，使用Ctrl+K唤起AI对话。',
        rating: 4.7,
        views: 58000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-10-15',
        updatedAt: '2024-01-14'
    },
    {
        id: 'replit',
        name: 'Replit',
        slug: 'replit',
        description: '在线IDE平台，集成AI编程助手',
        longDescription: 'Replit是一款在线IDE平台，支持多种编程语言，内置AI助手Ghostwriter可以帮助编写和调试代码，支持实时协作。',
        category: 'code',
        tags: [
            '在线IDE',
            'AI助手',
            '协作',
            '多语言'
        ],
        logo: '',
        website: 'https://replit.com',
        pricing: 'freemium',
        pricingDetails: '免费版功能有限，Hacker版$7/月',
        features: [
            '在线编程',
            'AI代码助手',
            '实时协作',
            '一键部署'
        ],
        pros: [
            '无需本地环境',
            '协作方便',
            '支持部署'
        ],
        cons: [
            '免费版资源有限',
            '网络依赖'
        ],
        tutorial: '访问Replit创建项目，使用AI助手编写代码。',
        rating: 4.4,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'codeium',
        name: 'Codeium',
        slug: 'codeium',
        description: '免费的AI代码补全工具，支持多种IDE',
        longDescription: 'Codeium是一款免费的AI代码补全工具，支持VS Code、JetBrains等多种IDE，提供智能代码补全和对话功能。',
        category: 'code',
        tags: [
            '代码补全',
            '免费',
            'IDE插件',
            'AI编程'
        ],
        logo: '',
        website: 'https://codeium.com',
        pricing: 'free',
        pricingDetails: '个人版完全免费，企业版按需定价',
        features: [
            '智能代码补全',
            '支持70+语言',
            '对话功能',
            '多IDE支持'
        ],
        pros: [
            '完全免费',
            '补全快速',
            'IDE支持广'
        ],
        cons: [
            '企业功能需付费',
            '知名度较低'
        ],
        tutorial: '在IDE中安装Codeium插件，登录账号即可使用。',
        rating: 4.5,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-10-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'tabnine',
        name: 'Tabnine',
        slug: 'tabnine',
        description: 'AI代码补全工具，注重隐私安全',
        longDescription: 'Tabnine是一款注重隐私的AI代码补全工具，可以在本地运行，代码不会上传到云端，适合对安全有要求的企业。',
        category: 'code',
        tags: [
            '代码补全',
            '隐私安全',
            '本地运行',
            '企业'
        ],
        logo: '',
        website: 'https://www.tabnine.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Pro版$12/月',
        features: [
            '本地运行',
            '隐私保护',
            '代码补全',
            '多IDE支持'
        ],
        pros: [
            '隐私安全',
            '可本地部署',
            '企业友好'
        ],
        cons: [
            '功能不如Copilot',
            '需要较好硬件'
        ],
        tutorial: '在IDE中安装Tabnine插件，选择本地或云端模式。',
        rating: 4.2,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'v0',
        name: 'v0 by Vercel',
        slug: 'v0',
        description: 'AI驱动的UI组件生成工具',
        longDescription: 'v0是Vercel推出的AI UI生成工具，可以通过自然语言描述生成React组件代码，支持shadcn/ui和Tailwind CSS。',
        category: 'code',
        tags: [
            'UI生成',
            'React',
            'Tailwind',
            'Vercel'
        ],
        logo: '',
        website: 'https://v0.dev',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$20/月',
        features: [
            '文字生成UI',
            'React组件',
            'Tailwind CSS',
            '代码导出'
        ],
        pros: [
            'UI设计快速',
            '代码质量高',
            '适合前端'
        ],
        cons: [
            '仅限UI组件',
            '免费额度少'
        ],
        tutorial: '描述想要的UI，v0自动生成React代码。',
        rating: 4.5,
        views: 42000,
        isFeatured: true,
        isNew: true,
        createdAt: '2023-09-14',
        updatedAt: '2024-01-12'
    },
    {
        id: 'bolt',
        name: 'Bolt.new',
        slug: 'bolt',
        description: 'AI全栈应用生成器，一键创建完整应用',
        longDescription: 'Bolt.new是StackBlitz推出的AI全栈应用生成工具，可以通过对话生成完整的Web应用，包括前端、后端和数据库。',
        category: 'code',
        tags: [
            '全栈',
            '应用生成',
            'AI开发',
            'StackBlitz'
        ],
        logo: '',
        website: 'https://bolt.new',
        pricing: 'freemium',
        pricingDetails: '免费版有限tokens，Pro版$20/月',
        features: [
            '全栈应用生成',
            '实时预览',
            '代码编辑',
            '一键部署'
        ],
        pros: [
            '生成完整应用',
            '无需本地环境',
            '部署便捷'
        ],
        cons: [
            '复杂应用有限',
            'tokens消耗快'
        ],
        tutorial: '描述想要的应用，Bolt自动生成并可实时预览。',
        rating: 4.4,
        views: 38000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-10-01',
        updatedAt: '2024-01-15'
    },
    {
        id: 'lovable',
        name: 'Lovable',
        slug: 'lovable',
        description: 'AI应用构建器，让非技术人员也能创建应用',
        longDescription: 'Lovable是一款AI应用构建工具，通过自然语言对话即可创建Web应用，适合非技术人员快速原型开发。',
        category: 'code',
        tags: [
            '无代码',
            '应用构建',
            'AI开发',
            '快速原型'
        ],
        logo: '',
        website: 'https://lovable.dev',
        pricing: 'freemium',
        pricingDetails: '免费试用，付费版按需定价',
        features: [
            '对话式开发',
            '自动生成代码',
            '实时预览',
            '部署支持'
        ],
        pros: [
            '上手简单',
            '适合非技术人员',
            '原型快速'
        ],
        cons: [
            '复杂功能受限',
            '定制有限'
        ],
        tutorial: '描述想要的功能，Lovable自动构建应用。',
        rating: 4.3,
        views: 25000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-02-01',
        updatedAt: '2024-01-10'
    },
    // ===== 写作助手 =====
    {
        id: 'notion-ai',
        name: 'Notion AI',
        slug: 'notion-ai',
        description: 'Notion内置的AI写作助手，提升笔记和文档效率',
        longDescription: 'Notion AI是集成在Notion笔记软件中的AI助手功能。它可以帮助用户进行写作、总结、翻译、头脑风暴等任务。',
        category: 'writing',
        tags: [
            '写作助手',
            'Notion',
            '笔记',
            '效率工具'
        ],
        logo: '',
        website: 'https://www.notion.so/product/ai',
        pricing: 'paid',
        pricingDetails: 'Notion AI附加功能$10/月/成员',
        features: [
            '智能写作辅助',
            '文档自动总结',
            '多语言翻译',
            '头脑风暴助手',
            '内容改写优化'
        ],
        pros: [
            '与Notion无缝集成',
            '操作便捷',
            '中文支持好'
        ],
        cons: [
            '需额外付费',
            '仅限Notion内使用'
        ],
        tutorial: '在Notion中按空格键或输入/ai即可调用AI功能。',
        rating: 4.5,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-02-22',
        updatedAt: '2024-01-03'
    },
    {
        id: 'grammarly',
        name: 'Grammarly',
        slug: 'grammarly',
        description: 'AI写作助手，实时检查语法、拼写和写作风格',
        longDescription: 'Grammarly是一款功能强大的AI写作助手，能够实时检查和纠正语法、拼写、标点错误，并提供写作风格建议。',
        category: 'writing',
        tags: [
            '语法检查',
            '写作助手',
            '英语',
            '润色'
        ],
        logo: '',
        website: 'https://www.grammarly.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础检查，Premium版$12/月',
        features: [
            '语法检查',
            '拼写纠正',
            '风格建议',
            '抄袭检测',
            'AI改写建议'
        ],
        pros: [
            '准确度高',
            '集成广泛',
            '实时检查'
        ],
        cons: [
            '主要针对英语',
            'Premium较贵'
        ],
        tutorial: '安装浏览器插件或桌面应用，在任何输入框中写作即可获得实时建议。',
        rating: 4.6,
        views: 55000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-05-10',
        updatedAt: '2024-01-06'
    },
    {
        id: 'jasper',
        name: 'Jasper',
        slug: 'jasper',
        description: '企业级AI写作平台，支持营销内容创作',
        longDescription: 'Jasper是一款面向企业的AI写作平台，专注于营销内容创作，支持广告文案、博客文章、社交媒体帖子等多种内容类型。',
        category: 'writing',
        tags: [
            '营销文案',
            '企业',
            'AI写作',
            '内容营销'
        ],
        logo: '',
        website: 'https://www.jasper.ai',
        pricing: 'paid',
        pricingDetails: 'Creator版$49/月，Teams版$125/月',
        features: [
            '营销文案',
            '品牌声音',
            '模板库',
            '团队协作',
            'SEO优化'
        ],
        pros: [
            '营销专业',
            '模板丰富',
            '品牌一致性'
        ],
        cons: [
            '价格较高',
            '个人用户不划算'
        ],
        tutorial: '选择内容类型和模板，输入简要描述，生成营销文案。',
        rating: 4.4,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'copy-ai',
        name: 'Copy.ai',
        slug: 'copy-ai',
        description: 'AI文案生成工具，快速创作营销内容',
        longDescription: 'Copy.ai是一款AI文案生成工具，提供多种模板帮助用户快速创作广告文案、产品描述、邮件等营销内容。',
        category: 'writing',
        tags: [
            '文案',
            '营销',
            'AI写作',
            '模板'
        ],
        logo: '',
        website: 'https://www.copy.ai',
        pricing: 'freemium',
        pricingDetails: '免费版2000字/月，Pro版$49/月',
        features: [
            '90+模板',
            '多语言',
            '品牌声音',
            '团队协作'
        ],
        pros: [
            '模板丰富',
            '上手简单',
            '免费可用'
        ],
        cons: [
            '免费额度少',
            '中文质量一般'
        ],
        tutorial: '选择模板，输入产品或品牌信息，生成文案。',
        rating: 4.3,
        views: 32000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-10-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'rytr',
        name: 'Rytr',
        slug: 'rytr',
        description: 'AI写作助手，支持多种内容类型',
        longDescription: 'Rytr是一款AI写作助手，支持博客文章、邮件、广告文案等多种内容类型，提供多种语言和写作风格选项。',
        category: 'writing',
        tags: [
            'AI写作',
            '多语言',
            '文案',
            '博客'
        ],
        logo: '',
        website: 'https://rytr.me',
        pricing: 'freemium',
        pricingDetails: '免费版10K字符/月，Pro版$9/月',
        features: [
            '40+用例',
            '30+语言',
            '多种语气',
            'SEO工具'
        ],
        pros: [
            '价格实惠',
            '语言丰富',
            '易于使用'
        ],
        cons: [
            '内容质量一般',
            '高级功能有限'
        ],
        tutorial: '选择用例和语言，输入简要描述，生成内容。',
        rating: 4.2,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-04-01',
        updatedAt: '2024-01-04'
    },
    {
        id: 'sudowrite',
        name: 'Sudowrite',
        slug: 'sudowrite',
        description: '专为小说创作设计的AI写作工具',
        longDescription: 'Sudowrite是一款专为小说和创意写作设计的AI工具，可以帮助作家突破写作瓶颈，提供情节建议、人物描写等功能。',
        category: 'writing',
        tags: [
            '小说',
            '创意写作',
            'AI助手',
            '故事'
        ],
        logo: '',
        website: 'https://www.sudowrite.com',
        pricing: 'paid',
        pricingDetails: 'Hobby版$10/月，Pro版$25/月',
        features: [
            '续写功能',
            '情节建议',
            '人物描写',
            '对话生成',
            '风格模仿'
        ],
        pros: [
            '创意写作专业',
            '功能针对性强',
            '界面友好'
        ],
        cons: [
            '仅限英文',
            '价格不低'
        ],
        tutorial: '输入故事开头，使用各种工具扩展情节和描写。',
        rating: 4.4,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-06-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'quillbot',
        name: 'QuillBot',
        slug: 'quillbot',
        description: 'AI改写和润色工具，提升写作质量',
        longDescription: 'QuillBot是一款AI改写工具，可以帮助用户改善文章表达，提供多种改写模式和语法检查功能。',
        category: 'writing',
        tags: [
            '改写',
            '润色',
            '语法检查',
            '学术'
        ],
        logo: '',
        website: 'https://quillbot.com',
        pricing: 'freemium',
        pricingDetails: '免费版125字改写，Premium版$10/月',
        features: [
            '多种改写模式',
            '语法检查',
            '总结功能',
            '引用生成'
        ],
        pros: [
            '改写效果好',
            '模式丰富',
            '学术适用'
        ],
        cons: [
            '免费版限制多',
            '主要针对英文'
        ],
        tutorial: '粘贴文本，选择改写模式，一键改善表达。',
        rating: 4.4,
        views: 42000,
        isFeatured: false,
        isNew: false,
        createdAt: '2017-01-01',
        updatedAt: '2024-01-05'
    },
    // ===== 研究工具 =====
    {
        id: 'perplexity',
        name: 'Perplexity AI',
        slug: 'perplexity',
        description: 'AI搜索引擎，提供带引用来源的智能问答',
        longDescription: 'Perplexity AI是一款创新的AI搜索引擎，结合了大语言模型和实时网络搜索能力。它能够回答问题并提供引用来源。',
        category: 'research',
        tags: [
            'AI搜索',
            '问答',
            '研究工具',
            '引用来源'
        ],
        logo: '',
        website: 'https://www.perplexity.ai',
        pricing: 'freemium',
        pricingDetails: '免费版功能完整，Pro版$20/月',
        features: [
            '实时网络搜索',
            '引用来源标注',
            '多轮对话追问',
            '专业搜索模式',
            '上传文件分析'
        ],
        pros: [
            '信息准确',
            '来源可查',
            '免费可用'
        ],
        cons: [
            'Pro功能贵',
            '中文支持一般'
        ],
        tutorial: '访问perplexity.ai，直接输入问题即可获得带引用的回答。',
        rating: 4.6,
        views: 41000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-08-01',
        updatedAt: '2024-01-09'
    },
    {
        id: 'consensus',
        name: 'Consensus',
        slug: 'consensus',
        description: 'AI学术搜索引擎，从科研论文中获取答案',
        longDescription: 'Consensus是一款专注于学术研究的AI搜索引擎，直接从科研论文中提取答案。它使用AI分析数百万篇学术论文。',
        category: 'research',
        tags: [
            '学术搜索',
            '论文',
            '科研',
            '证据'
        ],
        logo: '',
        website: 'https://consensus.app',
        pricing: 'freemium',
        pricingDetails: '免费版每月20次搜索，Premium版$10/月',
        features: [
            'AI论文搜索',
            '证据总结',
            '引用导出',
            '研究综述',
            '共识分析'
        ],
        pros: [
            '学术专业',
            '来源可靠',
            '总结清晰'
        ],
        cons: [
            '免费次数少',
            '仅限英文论文'
        ],
        tutorial: '输入研究问题，AI会从相关论文中提取答案并标注来源。',
        rating: 4.5,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-06-20',
        updatedAt: '2024-01-08'
    },
    {
        id: 'elicit',
        name: 'Elicit',
        slug: 'elicit',
        description: 'AI研究助手，帮助查找和分析学术论文',
        longDescription: 'Elicit是一款AI研究助手，专门帮助研究人员查找、阅读和分析学术论文，自动提取关键信息和研究发现。',
        category: 'research',
        tags: [
            '学术',
            '论文分析',
            '研究助手',
            '文献综述'
        ],
        logo: '',
        website: 'https://elicit.com',
        pricing: 'freemium',
        pricingDetails: '免费版功能有限，Plus版$10/月',
        features: [
            '论文搜索',
            '信息提取',
            '对比分析',
            '文献综述'
        ],
        pros: [
            '学术专业',
            '提取准确',
            '节省时间'
        ],
        cons: [
            '仅限学术领域',
            '高级功能需付费'
        ],
        tutorial: '输入研究问题，Elicit自动查找相关论文并提取关键信息。',
        rating: 4.4,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'semantic-scholar',
        name: 'Semantic Scholar',
        slug: 'semantic-scholar',
        description: 'AI驱动的学术搜索引擎，由Allen AI开发',
        longDescription: 'Semantic Scholar是由Allen Institute for AI开发的免费学术搜索引擎，使用AI理解论文内容，提供智能推荐和引用分析。',
        category: 'research',
        tags: [
            '学术搜索',
            '论文',
            '免费',
            'Allen AI'
        ],
        logo: '',
        website: 'https://www.semanticscholar.org',
        pricing: 'free',
        pricingDetails: '完全免费使用',
        features: [
            '智能搜索',
            '引用分析',
            '作者追踪',
            '相关论文推荐'
        ],
        pros: [
            '完全免费',
            '覆盖面广',
            'API可用'
        ],
        cons: [
            'AI功能相对基础',
            '界面较传统'
        ],
        tutorial: '访问网站直接搜索论文，查看引用关系和相关研究。',
        rating: 4.3,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2015-11-01',
        updatedAt: '2024-01-04'
    },
    {
        id: 'notebooklm',
        name: 'NotebookLM',
        slug: 'notebooklm',
        description: 'Google的AI笔记工具，可生成音频总结',
        longDescription: 'NotebookLM是Google推出的AI笔记工具，可以上传文档并与之对话，最近新增的Audio Overview功能可以将笔记转换为播客风格的音频总结。',
        category: 'research',
        tags: [
            '笔记',
            'Google',
            '文档分析',
            '音频总结'
        ],
        logo: '',
        website: 'https://notebooklm.google',
        pricing: 'free',
        pricingDetails: '完全免费使用',
        features: [
            '文档上传',
            '智能问答',
            '音频总结',
            '引用追踪'
        ],
        pros: [
            '完全免费',
            '音频功能新颖',
            'Google生态'
        ],
        cons: [
            '源文档数量有限',
            '需Google账号'
        ],
        tutorial: '上传文档，与NotebookLM对话获取信息，或生成音频总结。',
        rating: 4.5,
        views: 48000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-09-01',
        updatedAt: '2024-01-12'
    },
    // ===== 商业办公 =====
    {
        id: 'gamma',
        name: 'Gamma',
        slug: 'gamma',
        description: 'AI演示文稿生成工具，一键创建精美PPT',
        longDescription: 'Gamma是一款AI驱动的演示文稿工具，只需输入主题或大纲，即可自动生成精美的演示文稿。支持多种模板和样式。',
        category: 'business',
        tags: [
            'PPT',
            '演示文稿',
            '办公',
            '自动生成'
        ],
        logo: '',
        website: 'https://gamma.app',
        pricing: 'freemium',
        pricingDetails: '免费版有限生成次数，Plus版$10/月',
        features: [
            'AI生成PPT',
            '精美模板',
            '自动排版',
            '团队协作',
            '在线演示'
        ],
        pros: [
            '生成速度快',
            '设计精美',
            '操作简单'
        ],
        cons: [
            '免费限制多',
            '自定义有限'
        ],
        tutorial: '输入演示主题或粘贴大纲，选择风格后AI自动生成完整PPT。',
        rating: 4.4,
        views: 47000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-04-12',
        updatedAt: '2024-01-10'
    },
    {
        id: 'beautiful-ai',
        name: 'Beautiful.ai',
        slug: 'beautiful-ai',
        description: 'AI驱动的演示文稿设计工具',
        longDescription: 'Beautiful.ai是一款AI驱动的演示文稿工具，自动应用设计原则，确保每张幻灯片都美观专业。',
        category: 'business',
        tags: [
            'PPT',
            '设计',
            '演示文稿',
            'AI排版'
        ],
        logo: '',
        website: 'https://www.beautiful.ai',
        pricing: 'paid',
        pricingDetails: 'Pro版$12/月，Team版$50/月',
        features: [
            '智能设计',
            '自动排版',
            '模板库',
            '团队协作'
        ],
        pros: [
            '设计质量高',
            '自动排版',
            '专业模板'
        ],
        cons: [
            '无免费版',
            '自定义有限'
        ],
        tutorial: '选择模板，输入内容，AI自动优化设计。',
        rating: 4.3,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'tome',
        name: 'Tome',
        slug: 'tome',
        description: 'AI驱动的故事讲述和演示平台',
        longDescription: 'Tome是一款AI驱动的演示和故事讲述平台，可以从简单的提示生成完整的演示文稿，包括文字和图像。',
        category: 'business',
        tags: [
            '演示',
            '故事讲述',
            'AI生成',
            '创意'
        ],
        logo: '',
        website: 'https://tome.app',
        pricing: 'freemium',
        pricingDetails: '免费版500 credits，Pro版$10/月',
        features: [
            'AI生成演示',
            '图文并茂',
            '嵌入内容',
            '协作分享'
        ],
        pros: [
            '创意性强',
            '图像自动生成',
            '现代设计'
        ],
        cons: [
            '不适合传统PPT',
            '学习曲线'
        ],
        tutorial: '输入主题，Tome自动生成包含图文的演示。',
        rating: 4.2,
        views: 32000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-09-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'reclaim',
        name: 'Reclaim.ai',
        slug: 'reclaim',
        description: 'AI日程管理工具，自动优化时间安排',
        longDescription: 'Reclaim.ai是一款AI驱动的日程管理工具，可以自动安排任务、习惯和会议，保护专注时间，优化工作效率。',
        category: 'business',
        tags: [
            '日程管理',
            '时间优化',
            '效率',
            'Google日历'
        ],
        logo: '',
        website: 'https://reclaim.ai',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Pro版$10/月',
        features: [
            '智能排程',
            '习惯追踪',
            '会议优化',
            '专注时间保护'
        ],
        pros: [
            '自动优化',
            '与日历集成',
            '节省时间'
        ],
        cons: [
            '需要适应',
            '高级功能收费'
        ],
        tutorial: '连接Google日历，设置任务和习惯，AI自动安排时间。',
        rating: 4.4,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'otter',
        name: 'Otter.ai',
        slug: 'otter',
        description: 'AI会议转录和笔记工具',
        longDescription: 'Otter.ai是一款AI驱动的会议转录工具，可以实时转录会议内容，自动识别说话人，生成会议摘要和行动项。',
        category: 'business',
        tags: [
            '会议转录',
            '语音转文字',
            '笔记',
            '协作'
        ],
        logo: '',
        website: 'https://otter.ai',
        pricing: 'freemium',
        pricingDetails: '免费版600分钟/月，Pro版$17/月',
        features: [
            '实时转录',
            '说话人识别',
            '会议摘要',
            '搜索功能'
        ],
        pros: [
            '转录准确',
            '集成会议软件',
            '搜索便捷'
        ],
        cons: [
            '中文支持一般',
            'Pro版较贵'
        ],
        tutorial: '加入会议时启动Otter，自动转录并生成笔记。',
        rating: 4.4,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'fathom',
        name: 'Fathom',
        slug: 'fathom',
        description: '免费的AI会议助手，自动记录和总结',
        longDescription: 'Fathom是一款免费的AI会议助手，支持Zoom和Teams，可以自动录制、转录会议，并生成AI摘要和行动项。',
        category: 'business',
        tags: [
            '会议助手',
            '转录',
            '免费',
            'Zoom'
        ],
        logo: '',
        website: 'https://fathom.video',
        pricing: 'free',
        pricingDetails: '个人版免费，团队版按需定价',
        features: [
            '会议录制',
            '自动转录',
            'AI摘要',
            '行动项提取'
        ],
        pros: [
            '完全免费',
            '使用简单',
            '摘要准确'
        ],
        cons: [
            '团队功能需付费',
            '平台支持有限'
        ],
        tutorial: '安装插件，加入会议时Fathom自动工作。',
        rating: 4.5,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'motion',
        name: 'Motion',
        slug: 'motion',
        description: 'AI驱动的日程和任务管理工具',
        longDescription: 'Motion是一款AI驱动的日程和任务管理工具，可以自动安排任务到日历中，根据优先级和截止日期优化时间分配。',
        category: 'business',
        tags: [
            '任务管理',
            '日程',
            'AI规划',
            '效率'
        ],
        logo: '',
        website: 'https://www.usemotion.com',
        pricing: 'paid',
        pricingDetails: '个人版$19/月，团队版$12/用户/月',
        features: [
            'AI任务安排',
            '日历整合',
            '优先级管理',
            '团队协作'
        ],
        pros: [
            '自动规划',
            '节省决策时间',
            '功能全面'
        ],
        cons: [
            '价格较高',
            '需要适应期'
        ],
        tutorial: '添加任务和截止日期，Motion自动安排到最佳时间。',
        rating: 4.3,
        views: 20000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'n8n',
        name: 'n8n',
        slug: 'n8n',
        description: '开源的工作流自动化工具，支持AI集成',
        longDescription: 'n8n是一款开源的工作流自动化工具，可以连接各种应用和服务，支持AI节点，实现复杂的自动化流程。',
        category: 'business',
        tags: [
            '自动化',
            '工作流',
            '开源',
            '集成'
        ],
        logo: '',
        website: 'https://n8n.io',
        pricing: 'freemium',
        pricingDetails: '自托管免费，Cloud版$20/月起',
        features: [
            '可视化工作流',
            '400+集成',
            'AI节点',
            '自托管可选'
        ],
        pros: [
            '开源免费',
            '集成丰富',
            '高度可定制'
        ],
        cons: [
            '学习曲线',
            '需技术基础'
        ],
        tutorial: '拖拽创建工作流，连接不同应用实现自动化。',
        rating: 4.5,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-09'
    },
    // ===== 教育学习 =====
    {
        id: 'duolingo',
        name: 'Duolingo',
        slug: 'duolingo',
        description: 'AI驱动的语言学习应用',
        longDescription: 'Duolingo是全球最受欢迎的语言学习应用，使用AI技术个性化学习路径，游戏化设计让学习更有趣。',
        category: 'education',
        tags: [
            '语言学习',
            '教育',
            'AI个性化',
            '游戏化'
        ],
        logo: '',
        website: 'https://www.duolingo.com',
        pricing: 'freemium',
        pricingDetails: '免费版完整功能，Super版$7/月',
        features: [
            '个性化学习',
            '游戏化设计',
            'AI对话练习',
            '40+语言'
        ],
        pros: [
            '免费可用',
            '趣味性强',
            '坚持容易'
        ],
        cons: [
            '深度学习有限',
            'Super版才无广告'
        ],
        tutorial: '下载App，选择目标语言，每天完成课程。',
        rating: 4.6,
        views: 85000,
        isFeatured: true,
        isNew: false,
        createdAt: '2012-06-19',
        updatedAt: '2024-01-10'
    },
    {
        id: 'khan-academy',
        name: 'Khan Academy',
        slug: 'khan-academy',
        description: '免费在线教育平台，新增AI导师Khanmigo',
        longDescription: 'Khan Academy是全球知名的免费在线教育平台，最近推出了AI导师Khanmigo，可以为学生提供个性化辅导。',
        category: 'education',
        tags: [
            '在线教育',
            '免费',
            'AI导师',
            'K-12'
        ],
        logo: '',
        website: 'https://www.khanacademy.org',
        pricing: 'freemium',
        pricingDetails: '基础功能免费，Khanmigo $9/月',
        features: [
            '免费课程',
            'AI导师',
            '个性化学习',
            '进度追踪'
        ],
        pros: [
            '课程免费',
            'AI导师创新',
            '覆盖面广'
        ],
        cons: [
            'Khanmigo需付费',
            '主要英文内容'
        ],
        tutorial: '访问网站或App，选择课程开始学习，使用Khanmigo获取辅导。',
        rating: 4.7,
        views: 62000,
        isFeatured: false,
        isNew: false,
        createdAt: '2008-09-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'quizlet',
        name: 'Quizlet',
        slug: 'quizlet',
        description: 'AI驱动的学习卡片和测验平台',
        longDescription: 'Quizlet是一款流行的学习工具，使用AI生成学习卡片和测验，帮助学生更高效地记忆和学习。',
        category: 'education',
        tags: [
            '闪卡',
            '记忆',
            '学习工具',
            'AI生成'
        ],
        logo: '',
        website: 'https://quizlet.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Plus版$8/月',
        features: [
            'AI生成卡片',
            '多种学习模式',
            '进度追踪',
            '社区内容'
        ],
        pros: [
            '内容丰富',
            '学习模式多样',
            '社区活跃'
        ],
        cons: [
            '广告较多',
            '高级功能需付费'
        ],
        tutorial: '创建或搜索学习集，使用不同模式练习。',
        rating: 4.4,
        views: 48000,
        isFeatured: false,
        isNew: false,
        createdAt: '2005-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'speak',
        name: 'Speak',
        slug: 'speak',
        description: 'AI口语练习应用，无需真人老师',
        longDescription: 'Speak是一款AI驱动的口语练习应用，用户可以与AI进行真实对话练习，获得即时反馈，无需预约真人老师。',
        category: 'education',
        tags: [
            '口语练习',
            '英语学习',
            'AI对话',
            '语言'
        ],
        logo: '',
        website: 'https://www.speak.com',
        pricing: 'paid',
        pricingDetails: '订阅版约$14/月',
        features: [
            'AI对话练习',
            '即时反馈',
            '场景模拟',
            '发音评估'
        ],
        pros: [
            '随时练习',
            '无社交压力',
            '反馈即时'
        ],
        cons: [
            '需付费',
            '仅限口语'
        ],
        tutorial: '选择场景，与AI进行对话练习，获取反馈。',
        rating: 4.5,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'photomath',
        name: 'Photomath',
        slug: 'photomath',
        description: 'AI数学解题应用，拍照即可获得解答',
        longDescription: 'Photomath是一款AI数学解题应用，用户只需拍照数学题目，即可获得详细的解题步骤和答案。',
        category: 'education',
        tags: [
            '数学',
            '解题',
            'AI识别',
            '学习'
        ],
        logo: '',
        website: 'https://photomath.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Plus版$10/月',
        features: [
            '拍照识别',
            '详细步骤',
            '动画讲解',
            '多种方法'
        ],
        pros: [
            '识别准确',
            '步骤清晰',
            '覆盖广泛'
        ],
        cons: [
            '复杂题目有限',
            '依赖拍照'
        ],
        tutorial: '拍照数学题目，查看解题步骤和答案。',
        rating: 4.5,
        views: 52000,
        isFeatured: false,
        isNew: false,
        createdAt: '2014-10-01',
        updatedAt: '2024-01-05'
    },
    // ===== 更多工具 =====
    {
        id: 'chatpdf',
        name: 'ChatPDF',
        slug: 'chatpdf',
        description: 'AI PDF阅读助手，与文档对话获取信息',
        longDescription: 'ChatPDF允许用户上传PDF文档，然后通过对话的方式提问和获取文档中的信息，非常适合阅读论文和长文档。',
        category: 'research',
        tags: [
            'PDF',
            '文档阅读',
            'AI问答',
            '研究'
        ],
        logo: '',
        website: 'https://www.chatpdf.com',
        pricing: 'freemium',
        pricingDetails: '免费版3个PDF/天，Plus版$5/月',
        features: [
            'PDF上传',
            '智能问答',
            '引用定位',
            '多文档'
        ],
        pros: [
            '使用简单',
            '回答准确',
            '价格实惠'
        ],
        cons: [
            '免费版限制',
            '大文件处理慢'
        ],
        tutorial: '上传PDF，输入问题，获取基于文档的回答。',
        rating: 4.4,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-02-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'ai-lawyer',
        name: 'AI Lawyer',
        slug: 'ai-lawyer',
        description: 'AI法律助手，提供法律文书和咨询',
        longDescription: 'AI Lawyer是一款AI法律助手，可以帮助用户起草法律文书、分析合同、回答法律问题。',
        category: 'business',
        tags: [
            '法律',
            'AI助手',
            '合同',
            '文书'
        ],
        logo: '',
        website: 'https://ailawyer.pro',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Pro版$10/月',
        features: [
            '法律文书',
            '合同分析',
            '法律问答',
            '多语言'
        ],
        pros: [
            '节省律师费',
            '24/7可用',
            '快速响应'
        ],
        cons: [
            '不能替代律师',
            '复杂案件有限'
        ],
        tutorial: '描述法律问题或上传合同，获取AI分析和建议。',
        rating: 4.2,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-06-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'tldv',
        name: 'tl;dv',
        slug: 'tldv',
        description: 'AI会议录制和笔记工具，快速回顾会议',
        longDescription: 'tl;dv是一款AI会议录制工具，可以自动录制Zoom和Google Meet会议，生成转录和AI摘要，方便快速回顾。',
        category: 'business',
        tags: [
            '会议录制',
            '转录',
            'AI摘要',
            '协作'
        ],
        logo: '',
        website: 'https://tldv.io',
        pricing: 'freemium',
        pricingDetails: '免费版无限录制，Pro版$25/月',
        features: [
            '无限录制',
            '自动转录',
            'AI摘要',
            '时间戳标记'
        ],
        pros: [
            '免费版强大',
            '使用简单',
            '分享方便'
        ],
        cons: [
            'Pro版较贵',
            '需安装插件'
        ],
        tutorial: '安装浏览器插件，加入会议时自动录制。',
        rating: 4.4,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'mixo',
        name: 'Mixo',
        slug: 'mixo',
        description: 'AI网站生成器，秒速创建落地页',
        longDescription: 'Mixo是一款AI网站生成器，只需输入简单描述，即可在几秒内生成完整的落地页，适合快速验证想法。',
        category: 'business',
        tags: [
            '网站生成',
            '落地页',
            'AI建站',
            '创业'
        ],
        logo: '',
        website: 'https://mixo.io',
        pricing: 'freemium',
        pricingDetails: '免费版1个站点，Pro版$9/月',
        features: [
            'AI生成网站',
            '邮件收集',
            '自定义域名',
            '分析统计'
        ],
        pros: [
            '生成快速',
            '设计专业',
            '适合验证'
        ],
        cons: [
            '自定义有限',
            '高级功能需付费'
        ],
        tutorial: '输入产品描述，Mixo自动生成落地页。',
        rating: 4.3,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-03-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'krisp',
        name: 'Krisp',
        slug: 'krisp',
        description: 'AI降噪工具，消除通话中的背景噪音',
        longDescription: 'Krisp是一款AI降噪工具，可以实时消除视频通话和录音中的背景噪音，让声音更清晰。',
        category: 'audio',
        tags: [
            '降噪',
            '通话',
            'AI处理',
            '远程办公'
        ],
        logo: '',
        website: 'https://krisp.ai',
        pricing: 'freemium',
        pricingDetails: '免费版60分钟/天，Pro版$8/月',
        features: [
            '实时降噪',
            '回声消除',
            '所有应用可用',
            '会议转录'
        ],
        pros: [
            '效果显著',
            '使用简单',
            '通用性强'
        ],
        cons: [
            '免费版有限',
            '消耗资源'
        ],
        tutorial: '安装应用，选择Krisp作为麦克风和扬声器。',
        rating: 4.5,
        views: 32000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'loom',
        name: 'Loom',
        slug: 'loom',
        description: '视频录制和分享工具，支持AI摘要',
        longDescription: 'Loom是一款视频录制和分享工具，可以快速录制屏幕和摄像头，新增AI功能可以自动生成视频摘要和章节。',
        category: 'video',
        tags: [
            '屏幕录制',
            '视频分享',
            'AI摘要',
            '协作'
        ],
        logo: '',
        website: 'https://www.loom.com',
        pricing: 'freemium',
        pricingDetails: '免费版25个视频，Business版$15/月',
        features: [
            '屏幕录制',
            'AI摘要',
            '自动字幕',
            '观看分析'
        ],
        pros: [
            '录制简单',
            '分享方便',
            'AI功能实用'
        ],
        cons: [
            '免费版限制',
            '视频存储有限'
        ],
        tutorial: '安装插件或App，点击录制，分享链接。',
        rating: 4.5,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'zapier',
        name: 'Zapier',
        slug: 'zapier',
        description: '工作流自动化平台，支持AI集成',
        longDescription: 'Zapier是最流行的工作流自动化平台之一，可以连接7000+应用，新增AI功能可以使用自然语言创建自动化。',
        category: 'business',
        tags: [
            '自动化',
            '集成',
            '工作流',
            'AI'
        ],
        logo: '',
        website: 'https://zapier.com',
        pricing: 'freemium',
        pricingDetails: '免费版100任务/月，Starter版$20/月',
        features: [
            '7000+应用集成',
            'AI创建工作流',
            '多步骤自动化',
            '条件逻辑'
        ],
        pros: [
            '集成最多',
            '易于使用',
            'AI功能新'
        ],
        cons: [
            '价格较高',
            '复杂流程受限'
        ],
        tutorial: '选择触发应用和动作，连接创建自动化。',
        rating: 4.5,
        views: 55000,
        isFeatured: false,
        isNew: false,
        createdAt: '2012-01-01',
        updatedAt: '2024-01-09'
    },
    {
        id: 'fireflies',
        name: 'Fireflies.ai',
        slug: 'fireflies',
        description: 'AI会议助手，自动转录和分析会议',
        longDescription: 'Fireflies.ai是一款AI会议助手，可以自动加入会议进行录制、转录，并提供智能搜索和分析功能。',
        category: 'business',
        tags: [
            '会议转录',
            'AI分析',
            '搜索',
            '协作'
        ],
        logo: '',
        website: 'https://fireflies.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限存储，Pro版$10/月',
        features: [
            '自动加入会议',
            '实时转录',
            'AI搜索',
            'CRM集成'
        ],
        pros: [
            '自动化程度高',
            '搜索强大',
            '集成丰富'
        ],
        cons: [
            '免费存储有限',
            '需适应AI加入'
        ],
        tutorial: '连接日历，Fireflies自动加入并录制会议。',
        rating: 4.4,
        views: 30000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-07'
    },
    // ===== 更多AI工具 - 设计类 =====
    {
        id: 'figma-ai',
        name: 'Figma AI',
        slug: 'figma-ai',
        description: 'Figma内置的AI设计助手，自动生成设计稿',
        longDescription: 'Figma AI是Figma推出的AI设计功能，可以根据文字描述生成UI设计、自动填充内容、智能选择图层等。',
        category: 'image',
        tags: [
            '设计',
            'UI/UX',
            'Figma',
            '自动化'
        ],
        logo: '',
        website: 'https://www.figma.com/ai',
        pricing: 'freemium',
        pricingDetails: '包含在Figma订阅中',
        features: [
            'AI生成设计',
            '智能填充',
            '图层选择',
            '设计建议'
        ],
        pros: [
            '与Figma无缝集成',
            '提升设计效率',
            '易于使用'
        ],
        cons: [
            '需Figma订阅',
            '功能仍在完善'
        ],
        tutorial: '在Figma中使用AI功能生成和编辑设计。',
        rating: 4.3,
        views: 42000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-06-26',
        updatedAt: '2024-01-10'
    },
    {
        id: 'recraft',
        name: 'Recraft',
        slug: 'recraft',
        description: 'AI矢量图形生成工具，专注于设计素材',
        longDescription: 'Recraft是一款AI矢量图形生成工具，可以生成图标、插画、3D图形等设计素材，支持多种风格。',
        category: 'image',
        tags: [
            '矢量图',
            '图标',
            '插画',
            '设计素材'
        ],
        logo: '',
        website: 'https://www.recraft.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$20/月',
        features: [
            '矢量图生成',
            '图标设计',
            '风格控制',
            '批量生成'
        ],
        pros: [
            '矢量输出',
            '风格多样',
            '设计专业'
        ],
        cons: [
            '免费额度少',
            '复杂图形有限'
        ],
        tutorial: '输入描述，选择风格，生成矢量素材。',
        rating: 4.4,
        views: 28000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-02-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'krea',
        name: 'Krea AI',
        slug: 'krea',
        description: 'AI创意设计平台，支持实时生成和编辑',
        longDescription: 'Krea AI是一款创意设计平台，支持实时AI图像生成、视频生成、图像增强等功能，适合创意专业人士。',
        category: 'image',
        tags: [
            '创意设计',
            '实时生成',
            '图像增强',
            'AI创作'
        ],
        logo: '',
        website: 'https://www.krea.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$30/月',
        features: [
            '实时生成',
            '视频生成',
            '图像增强',
            '训练模型'
        ],
        pros: [
            '实时预览',
            '功能全面',
            '创意友好'
        ],
        cons: [
            '价格较高',
            '学习曲线'
        ],
        tutorial: '上传参考图或输入描述，实时调整生成效果。',
        rating: 4.5,
        views: 35000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-01-15',
        updatedAt: '2024-01-12'
    },
    {
        id: 'magnific',
        name: 'Magnific AI',
        slug: 'magnific',
        description: 'AI图像放大和增强工具，效果惊人',
        longDescription: 'Magnific AI是一款AI图像放大工具，可以将低分辨率图像放大并增强细节，效果远超传统放大。',
        category: 'image',
        tags: [
            '图像放大',
            '增强',
            '超分辨率',
            'AI处理'
        ],
        logo: '',
        website: 'https://magnific.ai',
        pricing: 'paid',
        pricingDetails: 'Pro版$39/月，Premium版$99/月',
        features: [
            '智能放大',
            '细节增强',
            '多种模式',
            '高分辨率'
        ],
        pros: [
            '效果惊人',
            '细节丰富',
            '使用简单'
        ],
        cons: [
            '价格较高',
            '处理时间长'
        ],
        tutorial: '上传图像，选择放大倍数和模式，AI增强细节。',
        rating: 4.7,
        views: 52000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-11-01',
        updatedAt: '2024-01-10'
    },
    {
        id: 'clipdrop',
        name: 'Clipdrop',
        slug: 'clipdrop',
        description: 'AI图像处理工具套件，由Stability AI收购',
        longDescription: 'Clipdrop是一套AI图像处理工具，包括背景移除、图像放大、重新打光、文字移除等功能，被Stability AI收购。',
        category: 'image',
        tags: [
            '图像处理',
            '背景移除',
            'Stability AI',
            '工具套件'
        ],
        logo: '',
        website: 'https://clipdrop.co',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Pro版$9/月',
        features: [
            '背景移除',
            '图像放大',
            '重新打光',
            '物体移除'
        ],
        pros: [
            '工具丰富',
            '价格实惠',
            '效果好'
        ],
        cons: [
            '高级功能需付费',
            'API需另付费'
        ],
        tutorial: '选择工具，上传图像，一键处理。',
        rating: 4.4,
        views: 48000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-06'
    },
    // ===== 更多AI工具 - 3D和视觉 =====
    {
        id: 'meshy',
        name: 'Meshy',
        slug: 'meshy',
        description: 'AI 3D模型生成工具，从文字或图像创建3D',
        longDescription: 'Meshy是一款AI 3D模型生成工具，可以从文字描述或图像生成3D模型，支持多种格式导出。',
        category: 'image',
        tags: [
            '3D建模',
            'AI生成',
            '游戏资产',
            '文字生成'
        ],
        logo: '',
        website: 'https://www.meshy.ai',
        pricing: 'freemium',
        pricingDetails: '免费版200 credits/月，Pro版$20/月',
        features: [
            '文字生成3D',
            '图像生成3D',
            '纹理生成',
            '多格式导出'
        ],
        pros: [
            '生成快速',
            '质量不错',
            '易于使用'
        ],
        cons: [
            '复杂模型有限',
            '纹理需优化'
        ],
        tutorial: '输入描述或上传图像，生成3D模型并导出。',
        rating: 4.3,
        views: 32000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-03-01',
        updatedAt: '2024-01-11'
    },
    {
        id: 'tripo',
        name: 'Tripo AI',
        slug: 'tripo',
        description: 'AI 3D模型生成，支持动画和纹理',
        longDescription: 'Tripo AI是一款AI 3D生成工具，可以快速生成高质量3D模型，支持自动绑骨和动画。',
        category: 'image',
        tags: [
            '3D',
            'AI生成',
            '动画',
            '绑骨'
        ],
        logo: '',
        website: 'https://www.tripo3d.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$30/月',
        features: [
            '高质量3D',
            '自动绑骨',
            '动画生成',
            '纹理优化'
        ],
        pros: [
            '质量高',
            '动画支持',
            '速度快'
        ],
        cons: [
            'Pro版较贵',
            '风格有限'
        ],
        tutorial: '上传图像或输入描述，生成3D模型和动画。',
        rating: 4.4,
        views: 25000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-05-01',
        updatedAt: '2024-01-10'
    },
    {
        id: 'luma-genie',
        name: 'Luma Genie',
        slug: 'luma-genie',
        description: 'AI 3D模型生成，专注于逼真效果',
        longDescription: 'Luma Genie是Luma AI推出的3D生成工具，可以从文字生成高质量3D模型，效果逼真。',
        category: 'image',
        tags: [
            '3D',
            'Luma',
            'AI生成',
            '逼真'
        ],
        logo: '',
        website: 'https://lumalabs.ai/genie',
        pricing: 'freemium',
        pricingDetails: '免费试用，API按量付费',
        features: [
            '高质量3D',
            '逼真材质',
            'API接口',
            '快速生成'
        ],
        pros: [
            '效果逼真',
            '速度快',
            'API可用'
        ],
        cons: [
            '风格有限',
            '高级用法需API'
        ],
        tutorial: '访问Genie，输入描述生成3D模型。',
        rating: 4.5,
        views: 28000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-06-01',
        updatedAt: '2024-01-12'
    },
    // ===== 更多AI工具 - 语音和对话 =====
    {
        id: 'hume',
        name: 'Hume AI',
        slug: 'hume',
        description: 'AI情感识别和语音交互平台',
        longDescription: 'Hume AI专注于情感AI，提供语音情感识别、表情分析、情感TTS等功能，让AI交互更有人情味。',
        category: 'audio',
        tags: [
            '情感AI',
            '语音',
            '表情识别',
            'API'
        ],
        logo: '',
        website: 'https://www.hume.ai',
        pricing: 'freemium',
        pricingDetails: '免费试用，按API调用付费',
        features: [
            '情感识别',
            '语音分析',
            '表情分析',
            '情感TTS'
        ],
        pros: [
            '情感技术领先',
            'API丰富',
            '应用广泛'
        ],
        cons: [
            '需要开发集成',
            '定价复杂'
        ],
        tutorial: '注册获取API，集成到应用中分析情感。',
        rating: 4.3,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-09-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'resemble',
        name: 'Resemble AI',
        slug: 'resemble',
        description: 'AI语音克隆和合成平台',
        longDescription: 'Resemble AI是一款AI语音克隆平台，可以从几分钟录音创建逼真的语音克隆，支持多语言和情感控制。',
        category: 'audio',
        tags: [
            '语音克隆',
            'TTS',
            'API',
            '多语言'
        ],
        logo: '',
        website: 'https://www.resemble.ai',
        pricing: 'paid',
        pricingDetails: '按字符计费，企业版按需定价',
        features: [
            '语音克隆',
            '情感控制',
            '多语言',
            'API接口'
        ],
        pros: [
            '克隆质量高',
            '情感丰富',
            '企业级'
        ],
        cons: [
            '价格较高',
            '需要录音样本'
        ],
        tutorial: '上传语音样本，创建克隆，通过API使用。',
        rating: 4.4,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'wellsaid',
        name: 'WellSaid Labs',
        slug: 'wellsaid',
        description: '企业级AI语音生成平台',
        longDescription: 'WellSaid Labs是一款企业级AI语音生成平台，提供高质量的AI配音服务，适合企业培训、广告等场景。',
        category: 'audio',
        tags: [
            '语音合成',
            '企业',
            '配音',
            '培训'
        ],
        logo: '',
        website: 'https://wellsaidlabs.com',
        pricing: 'paid',
        pricingDetails: '团队版$49/月起，企业版按需定价',
        features: [
            '高质量语音',
            '品牌声音',
            '团队协作',
            'API接口'
        ],
        pros: [
            '音质专业',
            '企业适用',
            '合规安全'
        ],
        cons: [
            '价格较高',
            '个人用户不适合'
        ],
        tutorial: '选择声音，输入文本，生成专业配音。',
        rating: 4.3,
        views: 15000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'speechify',
        name: 'Speechify',
        slug: 'speechify',
        description: 'AI文字转语音应用，支持多种场景',
        longDescription: 'Speechify是一款AI文字转语音应用，可以将文档、网页、电子书等转为语音，支持多种声音和速度调节。',
        category: 'audio',
        tags: [
            'TTS',
            '阅读',
            '学习',
            '无障碍'
        ],
        logo: '',
        website: 'https://speechify.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Premium版$139/年',
        features: [
            '文档转语音',
            '网页阅读',
            '多种声音',
            '速度调节'
        ],
        pros: [
            '使用便捷',
            '场景丰富',
            '学习适用'
        ],
        cons: [
            '高级功能贵',
            '免费版限制'
        ],
        tutorial: '安装扩展或App，选择文本即可朗读。',
        rating: 4.4,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2017-01-01',
        updatedAt: '2024-01-07'
    },
    // ===== 更多AI工具 - 开发和API =====
    {
        id: 'replicate',
        name: 'Replicate',
        slug: 'replicate',
        description: 'AI模型托管和API平台，一键部署开源模型',
        longDescription: 'Replicate是一个AI模型托管平台，提供数千个开源AI模型的API接口，开发者可以轻松调用各种AI能力。',
        category: 'code',
        tags: [
            'API',
            '模型托管',
            '开源',
            '开发者'
        ],
        logo: '',
        website: 'https://replicate.com',
        pricing: 'freemium',
        pricingDetails: '按使用量付费，有免费额度',
        features: [
            '数千模型',
            '简单API',
            '自动扩展',
            '版本控制'
        ],
        pros: [
            '模型丰富',
            '使用简单',
            '按量付费'
        ],
        cons: [
            '冷启动慢',
            '费用可能高'
        ],
        tutorial: '注册获取API key，调用模型API。',
        rating: 4.5,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-01-01',
        updatedAt: '2024-01-09'
    },
    {
        id: 'huggingface',
        name: 'Hugging Face',
        slug: 'huggingface',
        description: 'AI模型和数据集社区平台',
        longDescription: 'Hugging Face是最大的AI模型社区，托管了数十万个开源模型和数据集，提供训练、部署、推理等全套服务。',
        category: 'code',
        tags: [
            '开源',
            '社区',
            '模型',
            '数据集'
        ],
        logo: '',
        website: 'https://huggingface.co',
        pricing: 'freemium',
        pricingDetails: '基础功能免费，Pro版$9/月，企业版按需',
        features: [
            '模型托管',
            '数据集',
            'Spaces应用',
            'API推理'
        ],
        pros: [
            '社区活跃',
            '资源丰富',
            '开源友好'
        ],
        cons: [
            '需技术基础',
            '高级功能付费'
        ],
        tutorial: '浏览模型库，选择模型使用或部署。',
        rating: 4.7,
        views: 82000,
        isFeatured: true,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-12'
    },
    {
        id: 'together',
        name: 'Together AI',
        slug: 'together',
        description: '开源模型推理和训练平台',
        longDescription: 'Together AI是一个专注于开源大模型的平台，提供Llama、Mistral等模型的API推理服务，性价比高。',
        category: 'code',
        tags: [
            'API',
            '开源模型',
            'Llama',
            '推理'
        ],
        logo: '',
        website: 'https://www.together.ai',
        pricing: 'freemium',
        pricingDetails: '按token计费，有免费额度',
        features: [
            '开源模型',
            '快速推理',
            '微调服务',
            '企业部署'
        ],
        pros: [
            '性价比高',
            '模型多样',
            '速度快'
        ],
        cons: [
            '界面较简单',
            '文档待完善'
        ],
        tutorial: '获取API key，调用开源模型API。',
        rating: 4.4,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'groq',
        name: 'Groq',
        slug: 'groq',
        description: '超快AI推理平台，速度惊人',
        longDescription: 'Groq是一个AI推理平台，使用自研LPU芯片，提供极快的大模型推理速度，支持Llama、Mistral等开源模型。',
        category: 'code',
        tags: [
            '推理',
            '高速',
            'LPU',
            'API'
        ],
        logo: '',
        website: 'https://groq.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，按量付费',
        features: [
            '超快推理',
            '开源模型',
            'API接口',
            '低延迟'
        ],
        pros: [
            '速度极快',
            '免费额度',
            '易于集成'
        ],
        cons: [
            '模型选择有限',
            '功能较基础'
        ],
        tutorial: '注册获取API key，体验极速推理。',
        rating: 4.6,
        views: 35000,
        isFeatured: true,
        isNew: true,
        createdAt: '2024-02-01',
        updatedAt: '2024-01-14'
    },
    {
        id: 'openrouter',
        name: 'OpenRouter',
        slug: 'openrouter',
        description: 'AI模型聚合API，统一接口调用多个模型',
        longDescription: 'OpenRouter是一个AI模型聚合平台，提供统一API接口访问GPT-4、Claude、Llama等多个模型，自动路由最优选择。',
        category: 'code',
        tags: [
            'API聚合',
            '多模型',
            '路由',
            '开发者'
        ],
        logo: '',
        website: 'https://openrouter.ai',
        pricing: 'freemium',
        pricingDetails: '按模型使用量付费，有免费模型',
        features: [
            '统一API',
            '多模型',
            '自动路由',
            '价格透明'
        ],
        pros: [
            '接口统一',
            '模型丰富',
            '灵活切换'
        ],
        cons: [
            '中间层增加延迟',
            '依赖上游'
        ],
        tutorial: '获取API key，使用统一接口调用各模型。',
        rating: 4.4,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-06-01',
        updatedAt: '2024-01-10'
    },
    {
        id: 'langchain',
        name: 'LangChain',
        slug: 'langchain',
        description: 'LLM应用开发框架，构建AI Agent',
        longDescription: 'LangChain是一个LLM应用开发框架，提供链式调用、Agent、RAG等能力，帮助开发者构建复杂的AI应用。',
        category: 'code',
        tags: [
            '框架',
            'Agent',
            'RAG',
            '开发'
        ],
        logo: '',
        website: 'https://www.langchain.com',
        pricing: 'free',
        pricingDetails: '开源免费，LangSmith平台有付费版',
        features: [
            '链式调用',
            'Agent框架',
            'RAG支持',
            '多模型'
        ],
        pros: [
            '功能强大',
            '社区活跃',
            '更新频繁'
        ],
        cons: [
            '学习曲线陡',
            '抽象较多'
        ],
        tutorial: '安装LangChain，构建Chain或Agent应用。',
        rating: 4.5,
        views: 55000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-10-01',
        updatedAt: '2024-01-11'
    },
    {
        id: 'llamaindex',
        name: 'LlamaIndex',
        slug: 'llamaindex',
        description: 'LLM数据框架，专注于RAG应用',
        longDescription: 'LlamaIndex是一个LLM数据框架，专注于帮助开发者构建RAG（检索增强生成）应用，连接私有数据与LLM。',
        category: 'code',
        tags: [
            'RAG',
            '数据',
            '框架',
            '检索'
        ],
        logo: '',
        website: 'https://www.llamaindex.ai',
        pricing: 'free',
        pricingDetails: '开源免费，LlamaCloud有付费版',
        features: [
            '数据连接',
            'RAG管道',
            '索引优化',
            '多数据源'
        ],
        pros: [
            'RAG专业',
            '数据处理强',
            '文档丰富'
        ],
        cons: [
            '范围较窄',
            '需配合其他工具'
        ],
        tutorial: '安装LlamaIndex，构建数据索引和RAG应用。',
        rating: 4.4,
        views: 42000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-11-01',
        updatedAt: '2024-01-10'
    },
    // ===== 更多AI工具 - 生产力 =====
    {
        id: 'mem',
        name: 'Mem',
        slug: 'mem',
        description: 'AI驱动的笔记和知识管理工具',
        longDescription: 'Mem是一款AI驱动的笔记工具，可以自动组织笔记、智能搜索、生成摘要，让知识管理更高效。',
        category: 'business',
        tags: [
            '笔记',
            '知识管理',
            'AI组织',
            '搜索'
        ],
        logo: '',
        website: 'https://mem.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Pro版$15/月',
        features: [
            'AI组织',
            '智能搜索',
            '自动关联',
            '摘要生成'
        ],
        pros: [
            '组织智能',
            '搜索强大',
            '界面简洁'
        ],
        cons: [
            '免费版限制',
            '导入有限'
        ],
        tutorial: '创建笔记，让AI自动组织和关联。',
        rating: 4.3,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'reflect',
        name: 'Reflect',
        slug: 'reflect',
        description: 'AI笔记应用，支持端到端加密',
        longDescription: 'Reflect是一款注重隐私的AI笔记应用，提供端到端加密，同时集成AI功能帮助组织和检索笔记。',
        category: 'business',
        tags: [
            '笔记',
            '隐私',
            '加密',
            'AI助手'
        ],
        logo: '',
        website: 'https://reflect.app',
        pricing: 'paid',
        pricingDetails: '$10/月或$120/年',
        features: [
            '端到端加密',
            'AI助手',
            '双向链接',
            '日历集成'
        ],
        pros: [
            '隐私安全',
            'AI功能好',
            '界面美观'
        ],
        cons: [
            '无免费版',
            '功能相对少'
        ],
        tutorial: '创建笔记，使用AI助手整理和检索。',
        rating: 4.4,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'taskade',
        name: 'Taskade',
        slug: 'taskade',
        description: 'AI协作工作空间，支持任务和项目管理',
        longDescription: 'Taskade是一款AI驱动的协作工具，结合任务管理、文档协作、AI生成等功能，适合团队协作。',
        category: 'business',
        tags: [
            '协作',
            '任务管理',
            'AI',
            '团队'
        ],
        logo: '',
        website: 'https://www.taskade.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Pro版$8/月',
        features: [
            'AI任务生成',
            '团队协作',
            '思维导图',
            '实时编辑'
        ],
        pros: [
            '功能全面',
            '价格实惠',
            'AI集成好'
        ],
        cons: [
            '界面略复杂',
            '移动端体验一般'
        ],
        tutorial: '创建工作空间，使用AI生成任务和内容。',
        rating: 4.3,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'clickup-ai',
        name: 'ClickUp AI',
        slug: 'clickup-ai',
        description: 'ClickUp内置AI助手，提升项目管理效率',
        longDescription: 'ClickUp AI是ClickUp项目管理工具内置的AI功能，可以自动生成任务、总结文档、写作辅助等。',
        category: 'business',
        tags: [
            '项目管理',
            'AI助手',
            'ClickUp',
            '效率'
        ],
        logo: '',
        website: 'https://clickup.com/ai',
        pricing: 'paid',
        pricingDetails: 'AI功能需ClickUp订阅+$5/用户/月',
        features: [
            '任务生成',
            '文档总结',
            '写作助手',
            '自动化'
        ],
        pros: [
            '与ClickUp集成',
            '功能实用',
            '团队适用'
        ],
        cons: [
            '需额外付费',
            '依赖ClickUp'
        ],
        tutorial: '在ClickUp中使用AI功能生成和管理内容。',
        rating: 4.2,
        views: 20000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-06-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'linear-ai',
        name: 'Linear AI',
        slug: 'linear-ai',
        description: 'Linear内置AI，提升软件开发项目管理',
        longDescription: 'Linear是一款现代化的项目管理工具，内置AI功能可以自动生成issue描述、预测项目进度等。',
        category: 'business',
        tags: [
            '项目管理',
            '开发',
            'AI',
            'Issue追踪'
        ],
        logo: '',
        website: 'https://linear.app',
        pricing: 'freemium',
        pricingDetails: '免费版250个issue，Plus版$8/用户/月',
        features: [
            'AI生成描述',
            '进度预测',
            '自动分类',
            '快捷键'
        ],
        pros: [
            '界面优雅',
            '速度极快',
            '开发者友好'
        ],
        cons: [
            '功能相对专一',
            '企业功能需付费'
        ],
        tutorial: '创建项目，使用AI辅助管理issue。',
        rating: 4.6,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-08'
    },
    // ===== 更多AI工具 - 营销和SEO =====
    {
        id: 'surfer-seo',
        name: 'Surfer SEO',
        slug: 'surfer-seo',
        description: 'AI SEO优化工具，提升内容搜索排名',
        longDescription: 'Surfer SEO是一款AI驱动的SEO工具，分析竞争对手内容，提供优化建议，帮助内容在搜索引擎中获得更好排名。',
        category: 'writing',
        tags: [
            'SEO',
            '内容优化',
            '关键词',
            '排名'
        ],
        logo: '',
        website: 'https://surferseo.com',
        pricing: 'paid',
        pricingDetails: 'Essential版$69/月，Scale版$149/月',
        features: [
            '内容编辑器',
            'SERP分析',
            '关键词研究',
            'AI写作'
        ],
        pros: [
            '数据驱动',
            '建议详细',
            '效果可见'
        ],
        cons: [
            '价格较高',
            '学习曲线'
        ],
        tutorial: '输入关键词，获取优化建议，编辑内容。',
        rating: 4.5,
        views: 32000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'clearscope',
        name: 'Clearscope',
        slug: 'clearscope',
        description: 'AI内容优化平台，提升SEO效果',
        longDescription: 'Clearscope是一款AI内容优化工具，分析高排名内容，为你的文章提供关键词和结构建议。',
        category: 'writing',
        tags: [
            'SEO',
            '内容',
            '优化',
            '关键词'
        ],
        logo: '',
        website: 'https://www.clearscope.io',
        pricing: 'paid',
        pricingDetails: 'Essentials版$170/月',
        features: [
            '内容评分',
            '关键词建议',
            '竞品分析',
            '集成编辑器'
        ],
        pros: [
            '分析深入',
            '建议实用',
            '使用简单'
        ],
        cons: [
            '价格很高',
            '功能较专一'
        ],
        tutorial: '输入主题，获取关键词和内容建议。',
        rating: 4.4,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'frase',
        name: 'Frase',
        slug: 'frase',
        description: 'AI内容研究和写作工具',
        longDescription: 'Frase是一款AI内容工具，帮助研究主题、生成大纲、写作内容，并优化SEO效果。',
        category: 'writing',
        tags: [
            '内容',
            'SEO',
            '研究',
            'AI写作'
        ],
        logo: '',
        website: 'https://www.frase.io',
        pricing: 'freemium',
        pricingDetails: 'Solo版$15/月，Team版$115/月',
        features: [
            '主题研究',
            'AI写作',
            'SEO优化',
            '问答生成'
        ],
        pros: [
            '价格适中',
            '功能全面',
            '研究深入'
        ],
        cons: [
            'AI写作一般',
            '界面略旧'
        ],
        tutorial: '输入主题，研究竞品，生成优化内容。',
        rating: 4.3,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'writesonic',
        name: 'Writesonic',
        slug: 'writesonic',
        description: 'AI写作和营销内容生成平台',
        longDescription: 'Writesonic是一款AI写作平台，支持博客文章、广告文案、产品描述等多种内容类型的生成。',
        category: 'writing',
        tags: [
            'AI写作',
            '营销',
            '文案',
            '博客'
        ],
        logo: '',
        website: 'https://writesonic.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Pro版$20/月',
        features: [
            '多种内容类型',
            'GPT-4支持',
            'Chatsonic聊天',
            '图像生成'
        ],
        pros: [
            '模板丰富',
            '使用简单',
            '价格适中'
        ],
        cons: [
            '质量不稳定',
            '高级需付费'
        ],
        tutorial: '选择内容类型，输入信息，生成内容。',
        rating: 4.2,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'hypotenuse',
        name: 'Hypotenuse AI',
        slug: 'hypotenuse',
        description: 'AI内容生成平台，专注电商和营销',
        longDescription: 'Hypotenuse AI是一款AI内容生成工具，专注于电商产品描述、营销文案、博客文章等内容类型。',
        category: 'writing',
        tags: [
            '电商',
            '产品描述',
            'AI写作',
            '营销'
        ],
        logo: '',
        website: 'https://www.hypotenuse.ai',
        pricing: 'freemium',
        pricingDetails: '免费试用，Starter版$29/月',
        features: [
            '产品描述',
            '批量生成',
            '品牌声音',
            'SEO优化'
        ],
        pros: [
            '电商专业',
            '批量高效',
            '品牌一致'
        ],
        cons: [
            '非电商用途有限',
            '需要调整'
        ],
        tutorial: '导入产品信息，批量生成产品描述。',
        rating: 4.3,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-05'
    },
    // ===== 更多AI工具 - 数据和分析 =====
    {
        id: 'julius',
        name: 'Julius AI',
        slug: 'julius',
        description: 'AI数据分析助手，自然语言查询数据',
        longDescription: 'Julius AI是一款AI数据分析工具，可以用自然语言查询数据、生成图表、创建报告。',
        category: 'research',
        tags: [
            '数据分析',
            '可视化',
            '自然语言',
            '报告'
        ],
        logo: '',
        website: 'https://julius.ai',
        pricing: 'freemium',
        pricingDetails: '免费版有限查询，Pro版$20/月',
        features: [
            '自然语言查询',
            '图表生成',
            '数据清洗',
            'Python代码'
        ],
        pros: [
            '使用简单',
            '可视化好',
            '支持多数据源'
        ],
        cons: [
            '复杂分析有限',
            '免费额度少'
        ],
        tutorial: '上传数据，用自然语言提问分析。',
        rating: 4.4,
        views: 28000,
        isFeatured: false,
        isNew: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-10'
    },
    {
        id: 'akkio',
        name: 'Akkio',
        slug: 'akkio',
        description: '无代码AI分析和预测平台',
        longDescription: 'Akkio是一款无代码AI平台，让非技术用户也能构建预测模型、分析数据、生成洞察。',
        category: 'research',
        tags: [
            '无代码',
            'AI预测',
            '数据分析',
            '机器学习'
        ],
        logo: '',
        website: 'https://www.akkio.com',
        pricing: 'freemium',
        pricingDetails: '免费试用，Starter版$50/月',
        features: [
            '预测模型',
            '数据分析',
            '无代码',
            'API部署'
        ],
        pros: [
            '无需编程',
            '模型自动化',
            '部署简单'
        ],
        cons: [
            '复杂场景有限',
            '价格不低'
        ],
        tutorial: '上传数据，选择目标，自动训练模型。',
        rating: 4.2,
        views: 15000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'rows',
        name: 'Rows',
        slug: 'rows',
        description: 'AI增强的在线表格工具',
        longDescription: 'Rows是一款在线表格工具，集成AI功能可以自动分析数据、生成公式、创建图表。',
        category: 'business',
        tags: [
            '表格',
            '数据',
            'AI分析',
            '协作'
        ],
        logo: '',
        website: 'https://rows.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限功能，Pro版$9/月',
        features: [
            'AI分析',
            '公式生成',
            '数据连接',
            '协作共享'
        ],
        pros: [
            '使用简单',
            '集成丰富',
            '价格适中'
        ],
        cons: [
            '功能不如Excel',
            '大数据有限'
        ],
        tutorial: '创建表格，使用AI分析和生成内容。',
        rating: 4.3,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2020-01-01',
        updatedAt: '2024-01-07'
    },
    // ===== 更多AI工具 - 客服和销售 =====
    {
        id: 'intercom-fin',
        name: 'Intercom Fin',
        slug: 'intercom-fin',
        description: 'AI客服机器人，自动回答客户问题',
        longDescription: 'Intercom Fin是Intercom推出的AI客服机器人，可以基于知识库自动回答客户问题，减少人工客服压力。',
        category: 'business',
        tags: [
            '客服',
            'AI聊天',
            '自动回复',
            'SaaS'
        ],
        logo: '',
        website: 'https://www.intercom.com/fin',
        pricing: 'paid',
        pricingDetails: '按解决数量计费，$0.99/次',
        features: [
            '自动回答',
            '知识库集成',
            '无缝转人工',
            '多语言'
        ],
        pros: [
            '回答准确',
            '集成简单',
            '减少工单'
        ],
        cons: [
            '按次收费',
            '需Intercom'
        ],
        tutorial: '连接知识库，部署Fin开始自动客服。',
        rating: 4.4,
        views: 25000,
        isFeatured: false,
        isNew: false,
        createdAt: '2023-03-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'drift',
        name: 'Drift',
        slug: 'drift',
        description: 'AI对话式营销和销售平台',
        longDescription: 'Drift是一款AI驱动的对话式营销平台，通过聊天机器人吸引网站访客、筛选线索、预约会议。',
        category: 'business',
        tags: [
            '营销',
            '销售',
            '聊天机器人',
            '线索'
        ],
        logo: '',
        website: 'https://www.drift.com',
        pricing: 'paid',
        pricingDetails: '按需定价，联系销售',
        features: [
            'AI聊天',
            '线索筛选',
            '会议预约',
            'CRM集成'
        ],
        pros: [
            '营销专业',
            '线索质量高',
            '自动化强'
        ],
        cons: [
            '价格较高',
            '小企业不适合'
        ],
        tutorial: '部署聊天机器人，自动与访客互动。',
        rating: 4.3,
        views: 20000,
        isFeatured: false,
        isNew: false,
        createdAt: '2015-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'tidio',
        name: 'Tidio',
        slug: 'tidio',
        description: 'AI客服和聊天机器人平台',
        longDescription: 'Tidio是一款结合实时聊天和AI聊天机器人的客服平台，帮助电商和小企业提供24/7客户支持。',
        category: 'business',
        tags: [
            '客服',
            '聊天机器人',
            '电商',
            '小企业'
        ],
        logo: '',
        website: 'https://www.tidio.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Plus版$29/月',
        features: [
            'AI机器人',
            '实时聊天',
            '邮件集成',
            '访客追踪'
        ],
        pros: [
            '价格实惠',
            '易于设置',
            '多渠道'
        ],
        cons: [
            'AI功能基础',
            '高级需付费'
        ],
        tutorial: '安装Tidio，配置机器人流程。',
        rating: 4.4,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2014-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'gong',
        name: 'Gong',
        slug: 'gong',
        description: 'AI销售智能平台，分析销售对话',
        longDescription: 'Gong是一款AI销售智能平台，自动记录和分析销售通话，提供洞察帮助销售团队提升业绩。',
        category: 'business',
        tags: [
            '销售',
            'AI分析',
            '通话录音',
            '洞察'
        ],
        logo: '',
        website: 'https://www.gong.io',
        pricing: 'paid',
        pricingDetails: '企业定价，联系销售',
        features: [
            '通话录音',
            'AI分析',
            '交易洞察',
            '团队培训'
        ],
        pros: [
            '分析深入',
            '洞察有价值',
            '团队提升'
        ],
        cons: [
            '价格很高',
            '大企业适用'
        ],
        tutorial: '集成通话系统，Gong自动记录分析。',
        rating: 4.5,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2015-01-01',
        updatedAt: '2024-01-08'
    },
    // ===== 更多AI工具 - 医疗健康 =====
    {
        id: 'ada-health',
        name: 'Ada Health',
        slug: 'ada-health',
        description: 'AI健康评估应用，症状检查助手',
        longDescription: 'Ada Health是一款AI健康评估应用，通过问答了解症状，提供可能的健康状况建议和下一步行动指导。',
        category: 'education',
        tags: [
            '健康',
            '症状检查',
            'AI诊断',
            '医疗'
        ],
        logo: '',
        website: 'https://ada.com',
        pricing: 'free',
        pricingDetails: '个人用户免费，企业版按需',
        features: [
            '症状评估',
            'AI问诊',
            '健康建议',
            '多语言'
        ],
        pros: [
            '免费使用',
            '覆盖广泛',
            '建议合理'
        ],
        cons: [
            '不能替代医生',
            '复杂症状有限'
        ],
        tutorial: '描述症状，回答问题，获取健康建议。',
        rating: 4.3,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'babylon',
        name: 'Babylon Health',
        slug: 'babylon',
        description: 'AI健康服务平台，在线问诊',
        longDescription: 'Babylon Health是一款AI健康服务平台，提供症状检查、在线问诊、健康监测等服务。',
        category: 'education',
        tags: [
            '健康',
            '在线问诊',
            'AI',
            '医疗服务'
        ],
        logo: '',
        website: 'https://www.babylonhealth.com',
        pricing: 'freemium',
        pricingDetails: 'AI功能免费，问诊服务付费',
        features: [
            '症状检查',
            '在线问诊',
            '健康追踪',
            'AI助手'
        ],
        pros: [
            '服务全面',
            '专业医生',
            '便捷'
        ],
        cons: [
            '部分地区不可用',
            '问诊需付费'
        ],
        tutorial: '下载App，使用AI检查或预约问诊。',
        rating: 4.2,
        views: 28000,
        isFeatured: false,
        isNew: false,
        createdAt: '2013-01-01',
        updatedAt: '2024-01-06'
    },
    // ===== 更多AI工具 - 翻译和语言 =====
    {
        id: 'deepl',
        name: 'DeepL',
        slug: 'deepl',
        description: '最准确的AI翻译工具',
        longDescription: 'DeepL是公认最准确的AI翻译工具，支持多种语言，翻译质量超越Google翻译，尤其适合专业文档翻译。',
        category: 'writing',
        tags: [
            '翻译',
            'AI',
            '多语言',
            '文档'
        ],
        logo: '',
        website: 'https://www.deepl.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限制，Pro版€25/月起',
        features: [
            '高质量翻译',
            '文档翻译',
            '术语表',
            'API接口'
        ],
        pros: [
            '翻译准确',
            '语言自然',
            '专业适用'
        ],
        cons: [
            '免费版限制',
            '语言数量有限'
        ],
        tutorial: '粘贴文本或上传文档，选择语言翻译。',
        rating: 4.8,
        views: 95000,
        isFeatured: true,
        isNew: false,
        createdAt: '2017-08-01',
        updatedAt: '2024-01-10'
    },
    {
        id: 'papago',
        name: 'Papago',
        slug: 'papago',
        description: 'Naver推出的AI翻译工具，亚洲语言强',
        longDescription: 'Papago是韩国Naver推出的AI翻译工具，在亚洲语言翻译方面表现出色，尤其是韩语、日语、中文。',
        category: 'writing',
        tags: [
            '翻译',
            '韩语',
            '日语',
            '亚洲语言'
        ],
        logo: '',
        website: 'https://papago.naver.com',
        pricing: 'free',
        pricingDetails: '免费使用',
        features: [
            '文本翻译',
            '图片翻译',
            '语音翻译',
            '对话翻译'
        ],
        pros: [
            '亚洲语言强',
            '完全免费',
            '功能丰富'
        ],
        cons: [
            '欧洲语言一般',
            '知名度较低'
        ],
        tutorial: '输入文本或拍照，选择语言翻译。',
        rating: 4.4,
        views: 45000,
        isFeatured: false,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'immersive-translate',
        name: '沉浸式翻译',
        slug: 'immersive-translate',
        description: '浏览器双语翻译扩展，阅读外文网页',
        longDescription: '沉浸式翻译是一款浏览器翻译扩展，支持智能识别网页内容进行双语对照翻译，阅读外文内容更轻松。',
        category: 'writing',
        tags: [
            '翻译',
            '浏览器',
            '双语',
            '阅读'
        ],
        logo: '',
        website: 'https://immersivetranslate.com',
        pricing: 'freemium',
        pricingDetails: '免费版功能完整，Pro版增强功能',
        features: [
            '双语对照',
            '智能识别',
            '多翻译源',
            '自定义'
        ],
        pros: [
            '使用便捷',
            '效果好',
            '免费可用'
        ],
        cons: [
            '需浏览器',
            '部分网站不兼容'
        ],
        tutorial: '安装扩展，访问外文网页自动翻译。',
        rating: 4.7,
        views: 65000,
        isFeatured: true,
        isNew: false,
        createdAt: '2023-01-01',
        updatedAt: '2024-01-12'
    },
    // ===== 更多AI工具 - 创意和娱乐 =====
    {
        id: 'character-ai',
        name: 'Character.AI',
        slug: 'character-ai',
        description: 'AI角色对话平台，与虚拟人物聊天',
        longDescription: 'Character.AI是一款AI角色对话平台，用户可以创建或与各种AI角色聊天，包括虚拟人物、名人、游戏角色等。',
        category: 'text',
        tags: [
            '角色扮演',
            '对话',
            '娱乐',
            'AI人物'
        ],
        logo: '',
        website: 'https://character.ai',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，c.ai+版$10/月',
        features: [
            '角色创建',
            '对话互动',
            '群聊',
            '个性化'
        ],
        pros: [
            '角色丰富',
            '娱乐性强',
            '社区活跃'
        ],
        cons: [
            '可能不适合工作',
            '回复有时不准'
        ],
        tutorial: '选择或创建角色，开始对话互动。',
        rating: 4.5,
        views: 78000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-09-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'replika',
        name: 'Replika',
        slug: 'replika',
        description: 'AI虚拟伴侣应用，情感陪伴',
        longDescription: 'Replika是一款AI虚拟伴侣应用，用户可以创建自己的AI朋友进行日常对话、情感交流、心理支持等。',
        category: 'text',
        tags: [
            '虚拟伴侣',
            '情感',
            '对话',
            '陪伴'
        ],
        logo: '',
        website: 'https://replika.com',
        pricing: 'freemium',
        pricingDetails: '免费版基础功能，Pro版$20/月',
        features: [
            '个性化AI',
            '情感交流',
            '日记功能',
            '语音通话'
        ],
        pros: [
            '情感支持',
            '个性化强',
            '持续学习'
        ],
        cons: [
            '有争议',
            '高级功能贵'
        ],
        tutorial: '创建AI伴侣，开始日常对话。',
        rating: 4.2,
        views: 55000,
        isFeatured: false,
        isNew: false,
        createdAt: '2017-01-01',
        updatedAt: '2024-01-06'
    },
    {
        id: 'novelai',
        name: 'NovelAI',
        slug: 'novelai',
        description: 'AI故事和图像生成平台',
        longDescription: 'NovelAI是一款AI创作平台，提供故事续写、角色创建、图像生成等功能，适合创意写作和二次元爱好者。',
        category: 'writing',
        tags: [
            '故事',
            '创意写作',
            '二次元',
            '图像'
        ],
        logo: '',
        website: 'https://novelai.net',
        pricing: 'paid',
        pricingDetails: 'Tablet版$10/月，Opus版$25/月',
        features: [
            '故事续写',
            '角色创建',
            '图像生成',
            '自定义模型'
        ],
        pros: [
            '创意自由',
            '隐私保护',
            '二次元强'
        ],
        cons: [
            '无免费版',
            '学习曲线'
        ],
        tutorial: '订阅后开始写作或生成图像。',
        rating: 4.4,
        views: 42000,
        isFeatured: false,
        isNew: false,
        createdAt: '2021-06-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'artbreeder',
        name: 'Artbreeder',
        slug: 'artbreeder',
        description: 'AI图像混合和创作平台',
        longDescription: 'Artbreeder是一款AI图像创作平台，可以混合、变形图像，创建独特的肖像、风景、动漫角色等。',
        category: 'image',
        tags: [
            '图像混合',
            '创作',
            '肖像',
            '艺术'
        ],
        logo: '',
        website: 'https://www.artbreeder.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限额度，Starter版$9/月',
        features: [
            '图像混合',
            '基因编辑',
            '动画生成',
            '社区分享'
        ],
        pros: [
            '创意独特',
            '易于使用',
            '社区活跃'
        ],
        cons: [
            '风格有限',
            '精细控制难'
        ],
        tutorial: '选择图像混合或从零创建。',
        rating: 4.3,
        views: 38000,
        isFeatured: false,
        isNew: false,
        createdAt: '2018-01-01',
        updatedAt: '2024-01-05'
    },
    // ===== 更多AI工具 - 法律和合规 =====
    {
        id: 'harvey',
        name: 'Harvey AI',
        slug: 'harvey',
        description: 'AI法律助手，面向律师事务所',
        longDescription: 'Harvey AI是一款面向律师事务所的AI工具，帮助法律专业人员进行法律研究、文件审查、合同分析等工作。',
        category: 'business',
        tags: [
            '法律',
            'AI助手',
            '合同',
            '律所'
        ],
        logo: '',
        website: 'https://www.harvey.ai',
        pricing: 'paid',
        pricingDetails: '企业定价，联系销售',
        features: [
            '法律研究',
            '文件审查',
            '合同分析',
            '案例搜索'
        ],
        pros: [
            '专业深度',
            '安全合规',
            '效率提升'
        ],
        cons: [
            '价格高昂',
            '仅限企业'
        ],
        tutorial: '企业部署后使用AI辅助法律工作。',
        rating: 4.5,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2022-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'casetext',
        name: 'Casetext',
        slug: 'casetext',
        description: 'AI法律研究平台，已被Thomson Reuters收购',
        longDescription: 'Casetext是一款AI法律研究平台，其CoCounsel功能利用GPT-4帮助律师进行法律研究、文件分析等工作。',
        category: 'business',
        tags: [
            '法律研究',
            'AI',
            '案例',
            'GPT-4'
        ],
        logo: '',
        website: 'https://casetext.com',
        pricing: 'paid',
        pricingDetails: '订阅定价，联系销售',
        features: [
            '法律搜索',
            'AI分析',
            '文件审查',
            '简报辅助'
        ],
        pros: [
            '搜索准确',
            'AI强大',
            '界面友好'
        ],
        cons: [
            '价格不低',
            '学习曲线'
        ],
        tutorial: '订阅后使用AI进行法律研究。',
        rating: 4.4,
        views: 15000,
        isFeatured: false,
        isNew: false,
        createdAt: '2013-01-01',
        updatedAt: '2024-01-06'
    },
    // ===== 更多AI工具 - 招聘和HR =====
    {
        id: 'hirevue',
        name: 'HireVue',
        slug: 'hirevue',
        description: 'AI招聘面试平台，视频面试分析',
        longDescription: 'HireVue是一款AI招聘平台，提供视频面试、AI评估、技能测试等功能，帮助企业更高效地筛选人才。',
        category: 'business',
        tags: [
            '招聘',
            'AI面试',
            '人才评估',
            'HR'
        ],
        logo: '',
        website: 'https://www.hirevue.com',
        pricing: 'paid',
        pricingDetails: '企业定价，联系销售',
        features: [
            '视频面试',
            'AI评估',
            '技能测试',
            '数据分析'
        ],
        pros: [
            '效率高',
            '减少偏见',
            '标准化'
        ],
        cons: [
            '有争议',
            '企业适用'
        ],
        tutorial: '企业部署，候选人完成视频面试。',
        rating: 4.1,
        views: 20000,
        isFeatured: false,
        isNew: false,
        createdAt: '2004-01-01',
        updatedAt: '2024-01-05'
    },
    {
        id: 'fetcher',
        name: 'Fetcher',
        slug: 'fetcher',
        description: 'AI招聘自动化平台，人才搜索',
        longDescription: 'Fetcher是一款AI招聘自动化工具，帮助招聘人员自动搜索和联系潜在候选人，提高招聘效率。',
        category: 'business',
        tags: [
            '招聘',
            '自动化',
            '人才搜索',
            'AI'
        ],
        logo: '',
        website: 'https://fetcher.ai',
        pricing: 'paid',
        pricingDetails: '按需定价，联系销售',
        features: [
            '人才搜索',
            '自动联系',
            '个性化邮件',
            '分析追踪'
        ],
        pros: [
            '节省时间',
            '质量好',
            '自动化'
        ],
        cons: [
            '成本较高',
            '需要调教'
        ],
        tutorial: '设置搜索条件，Fetcher自动找人联系。',
        rating: 4.3,
        views: 12000,
        isFeatured: false,
        isNew: false,
        createdAt: '2016-01-01',
        updatedAt: '2024-01-06'
    },
    // ===== 更多AI工具 - 电商和零售 =====
    {
        id: 'algolia',
        name: 'Algolia',
        slug: 'algolia',
        description: 'AI搜索和发现平台，提升用户体验',
        longDescription: 'Algolia是一款AI驱动的搜索平台，为电商和内容网站提供快速、相关的搜索结果，提升用户体验和转化。',
        category: 'business',
        tags: [
            '搜索',
            'AI',
            '电商',
            '用户体验'
        ],
        logo: '',
        website: 'https://www.algolia.com',
        pricing: 'freemium',
        pricingDetails: '免费版有限请求，按搜索量付费',
        features: [
            '快速搜索',
            'AI排序',
            '个性化',
            '分析洞察'
        ],
        pros: [
            '速度极快',
            '相关性强',
            '易于集成'
        ],
        cons: [
            '流量大时贵',
            '需要配置'
        ],
        tutorial: '集成Algolia，配置搜索索引。',
        rating: 4.6,
        views: 35000,
        isFeatured: false,
        isNew: false,
        createdAt: '2012-01-01',
        updatedAt: '2024-01-08'
    },
    {
        id: 'nosto',
        name: 'Nosto',
        slug: 'nosto',
        description: 'AI电商个性化平台',
        longDescription: 'Nosto是一款电商个性化平台，使用AI为每位访客提供个性化的产品推荐、内容和搜索结果。',
        category: 'business',
        tags: [
            '电商',
            '个性化',
            '推荐',
            'AI'
        ],
        logo: '',
        website: 'https://www.nosto.com',
        pricing: 'paid',
        pricingDetails: '按GMV计费，联系销售',
        features: [
            '产品推荐',
            '个性化内容',
            'A/B测试',
            '分析'
        ],
        pros: [
            '提升转化',
            '集成简单',
            '数据驱动'
        ],
        cons: [
            '中小商家贵',
            '需要数据'
        ],
        tutorial: '集成Nosto，配置个性化策略。',
        rating: 4.3,
        views: 18000,
        isFeatured: false,
        isNew: false,
        createdAt: '2011-01-01',
        updatedAt: '2024-01-06'
    },
    // ===== 更多AI工具 - 安全和隐私 =====
    {
        id: 'darktrace',
        name: 'Darktrace',
        slug: 'darktrace',
        description: 'AI网络安全平台，威胁检测',
        longDescription: 'Darktrace是一款AI网络安全平台，使用机器学习技术实时检测和响应网络威胁和异常行为。',
        category: 'business',
        tags: [
            '安全',
            'AI',
            '威胁检测',
            '网络'
        ],
        logo: '',
        website: 'https://www.darktrace.com',
        pricing: 'paid',
        pricingDetails: '企业定价，联系销售',
        features: [
            '威胁检测',
            '自动响应',
            '网络可视化',
            'AI分析'
        ],
        pros: [
            '检测准确',
            '自动化响应',
            '实时保护'
        ],
        cons: [
            '价格高昂',
            '需要专业人员'
        ],
        tutorial: '企业部署，AI自动监控保护网络。',
        rating: 4.4,
        views: 22000,
        isFeatured: false,
        isNew: false,
        createdAt: '2013-01-01',
        updatedAt: '2024-01-07'
    },
    {
        id: 'private-ai',
        name: 'Private AI',
        slug: 'private-ai',
        description: 'AI数据脱敏和隐私保护工具',
        longDescription: 'Private AI是一款数据隐私工具，使用AI自动检测和脱敏个人信息，帮助企业合规使用数据。',
        category: 'business',
        tags: [
            '隐私',
            '脱敏',
            'GDPR',
            '合规'
        ],
        logo: '',
        website: 'https://www.private-ai.com',
        pricing: 'paid',
        pricingDetails: '按数据量付费，联系销售',
        features: [
            '自动脱敏',
            'PII检测',
            '多语言',
            'API接口'
        ],
        pros: [
            '准确率高',
            '支持多格式',
            '合规帮助'
        ],
        cons: [
            '企业级产品',
            '需要集成'
        ],
        tutorial: '集成API，自动脱敏敏感数据。',
        rating: 4.3,
        views: 12000,
        isFeatured: false,
        isNew: false,
        createdAt: '2019-01-01',
        updatedAt: '2024-01-05'
    }
];
const articles = [
    {
        id: 'article-1',
        title: '2024年最值得使用的10款AI绘画工具深度评测',
        slug: '2024-best-ai-art-tools-review',
        excerpt: '从Midjourney到Stable Diffusion，我们深度测试了10款主流AI绘画工具，为你揭示各自的优缺点和最佳使用场景。',
        content: '# 2024年AI绘画工具横向评测\n\n随着AI技术的飞速发展，AI绘画工具已经成为设计师和创作者的得力助手。本文将深度评测2024年最热门的10款AI绘画工具...',
        coverImage: '/articles/ai-art-review.jpg',
        author: authors[0],
        relatedTools: [
            'midjourney',
            'stable-diffusion',
            'dall-e',
            'leonardo'
        ],
        category: 'review',
        tags: [
            'AI绘画',
            '评测',
            'Midjourney',
            'Stable Diffusion'
        ],
        views: 12500,
        likes: 890,
        publishedAt: '2024-01-10',
        updatedAt: '2024-01-10'
    },
    {
        id: 'article-2',
        title: 'ChatGPT完全使用指南：从入门到精通',
        slug: 'chatgpt-complete-guide',
        excerpt: '一篇文章带你全面了解ChatGPT，包括注册方法、提示词技巧、实用场景和高级玩法。',
        content: '# ChatGPT完全使用指南\n\nChatGPT是目前最强大的AI对话工具之一，本指南将帮助你充分发挥它的潜力...',
        coverImage: '/articles/chatgpt-guide.jpg',
        author: authors[1],
        relatedTools: [
            'chatgpt'
        ],
        category: 'tutorial',
        tags: [
            'ChatGPT',
            '教程',
            '提示词',
            'AI对话'
        ],
        views: 25600,
        likes: 2100,
        publishedAt: '2024-01-05',
        updatedAt: '2024-01-08'
    },
    {
        id: 'article-3',
        title: '2024年AI行业发展趋势分析：多模态与AGI之路',
        slug: '2024-ai-industry-trends',
        excerpt: '深入分析2024年AI行业的重大趋势，包括多模态模型、开源生态、AI Agent等热点话题。',
        content: '# 2024年AI行业发展趋势分析\n\n2024年将是AI发展的关键一年，多项技术突破即将改变行业格局...',
        coverImage: '/articles/ai-trends.jpg',
        author: authors[0],
        relatedTools: [
            'chatgpt',
            'claude',
            'gemini'
        ],
        category: 'analysis',
        tags: [
            '行业分析',
            'AI趋势',
            '多模态',
            'AGI'
        ],
        views: 8900,
        likes: 560,
        publishedAt: '2024-01-12',
        updatedAt: '2024-01-12'
    },
    {
        id: 'article-4',
        title: 'Cursor vs GitHub Copilot：AI编程助手终极对决',
        slug: 'cursor-vs-copilot-comparison',
        excerpt: '两款最热门的AI编程工具究竟谁更胜一筹？我们从多个维度进行了详细对比。',
        content: '# AI编程助手对比：Cursor vs GitHub Copilot\n\n作为开发者，选择合适的AI编程工具可以大幅提升效率...',
        coverImage: '/articles/cursor-vs-copilot.jpg',
        author: authors[1],
        relatedTools: [
            'cursor',
            'github-copilot'
        ],
        category: 'comparison',
        tags: [
            'AI编程',
            '对比评测',
            'Cursor',
            'Copilot'
        ],
        views: 15200,
        likes: 1200,
        publishedAt: '2024-01-08',
        updatedAt: '2024-01-08'
    },
    {
        id: 'article-5',
        title: 'Suno AI vs Udio：AI音乐生成工具全面对比',
        slug: 'suno-vs-udio-comparison',
        excerpt: '两款最火的AI音乐生成工具，到底哪个更适合你？本文从音质、操作、价格等多个维度进行对比。',
        content: '# AI音乐生成工具对比：Suno vs Udio\n\n2024年是AI音乐的爆发之年，Suno和Udio成为最受欢迎的两款工具...',
        coverImage: '/articles/suno-vs-udio.jpg',
        author: authors[0],
        relatedTools: [
            'suno',
            'udio'
        ],
        category: 'comparison',
        tags: [
            'AI音乐',
            'Suno',
            'Udio',
            '对比评测'
        ],
        views: 9800,
        likes: 720,
        publishedAt: '2024-01-14',
        updatedAt: '2024-01-14'
    }
];
function getSiteStats() {
    return {
        totalTools: aiTools.length,
        totalArticles: articles.length,
        totalViews: aiTools.reduce((sum, tool)=>sum + tool.views, 0) + articles.reduce((sum, article)=>sum + article.views, 0),
        totalCategories: 9
    };
}
function getCategoryStats() {
    const stats = {};
    aiTools.forEach((tool)=>{
        stats[tool.category] = (stats[tool.category] || 0) + 1;
    });
    return stats;
}
function getFeaturedTools() {
    return aiTools.filter((tool)=>tool.isFeatured);
}
function getNewTools() {
    return aiTools.filter((tool)=>tool.isNew);
}
function getPopularTools(limit = 10) {
    return [
        ...aiTools
    ].sort((a, b)=>b.views - a.views).slice(0, limit);
}
function getToolsByCategory(category) {
    return aiTools.filter((tool)=>tool.category === category);
}
function searchTools(query) {
    const lowerQuery = query.toLowerCase();
    return aiTools.filter((tool)=>tool.name.toLowerCase().includes(lowerQuery) || tool.description.toLowerCase().includes(lowerQuery) || tool.tags.some((tag)=>tag.toLowerCase().includes(lowerQuery)));
}
function getToolById(id) {
    return aiTools.find((tool)=>tool.id === id);
}
function getArticleById(id) {
    return articles.find((article)=>article.id === id);
}
function getRelatedArticles(toolId) {
    return articles.filter((article)=>article.relatedTools.includes(toolId));
}
}),
"[project]/components/tool-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToolCard",
    ()=>ToolCard,
    "ToolDetail",
    ()=>ToolDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.js [app-ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/music.js [app-ssr] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/code.js [app-ssr] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-tool.js [app-ssr] (ecmascript) <export default as PenTool>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-ssr] (ecmascript) <export default as Globe>");
"use client";
;
;
;
;
;
;
;
;
;
// Icon mapping
const iconMap = {
    MessageSquare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
    Image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"],
    Music: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"],
    Video: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"],
    Code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"],
    GraduationCap: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
    Briefcase: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"],
    PenTool: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__["PenTool"],
    Search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"]
};
// Favicon component with fallback
function ToolFavicon({ website, name, className }) {
    const [hasError, setHasError] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState(false);
    const faviconUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFaviconUrl"])(website);
    if (hasError) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center justify-center bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg", className),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                className: "w-1/2 h-1/2 text-primary"
            }, void 0, false, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 50,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/tool-card.tsx",
            lineNumber: 49,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: faviconUrl,
        alt: `${name} logo`,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-lg object-contain bg-card p-1", className),
        onError: ()=>setHasError(true)
    }, void 0, false, {
        fileName: "[project]/components/tool-card.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
function ToolCard({ tool, onClick }) {
    const pricingInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pricingTypes"].find((p)=>p.id === tool.pricing);
    const categoryInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].find((c)=>c.id === tool.category);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("group cursor-pointer card-hover gradient-border overflow-hidden", tool.isFeatured && "ring-1 ring-primary/30"),
        onClick: onClick,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "p-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative flex-shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolFavicon, {
                                    website: tool.website,
                                    name: tool.name,
                                    className: "w-14 h-14"
                                }, void 0, false, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                tool.isNew && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute -top-1 -right-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "premium",
                                        className: "text-[10px] px-1.5 py-0",
                                        children: "NEW"
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 93,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 92,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/tool-card.tsx",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 mb-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-foreground truncate group-hover:text-primary transition-colors",
                                            children: tool.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 101,
                                            columnNumber: 15
                                        }, this),
                                        tool.isFeatured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                            className: "w-4 h-4 text-primary flex-shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground line-clamp-2 mb-3",
                                    children: tool.description
                                }, void 0, false, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 flex-wrap",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "outline",
                                            className: "text-xs",
                                            children: categoryInfo?.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xs", pricingInfo?.color),
                                            children: pricingInfo?.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 117,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/tool-card.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/tool-card.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between mt-4 pt-4 border-t border-border/50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4 text-xs text-muted-foreground",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                            className: "w-3.5 h-3.5 text-yellow-500 fill-yellow-500"
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this),
                                        tool.rating
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 132,
                                            columnNumber: 15
                                        }, this),
                                        (tool.views / 1000).toFixed(1),
                                        "k"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/tool-card.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "ghost",
                            size: "sm",
                            className: "text-xs opacity-0 group-hover:opacity-100 transition-opacity",
                            onClick: (e)=>{
                                e.stopPropagation();
                                window.open(tool.website, '_blank');
                            },
                            children: [
                                "访问官网 ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                    className: "w-3 h-3 ml-1"
                                }, void 0, false, {
                                    fileName: "[project]/components/tool-card.tsx",
                                    lineNumber: 145,
                                    columnNumber: 18
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/tool-card.tsx",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/tool-card.tsx",
                    lineNumber: 125,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/tool-card.tsx",
            lineNumber: 82,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/tool-card.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
function ToolDetail({ tool, onClose }) {
    const pricingInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pricingTypes"].find((p)=>p.id === tool.pricing);
    const categoryInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].find((c)=>c.id === tool.category);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-6 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolFavicon, {
                        website: tool.website,
                        name: tool.name,
                        className: "w-16 h-16"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold",
                                        children: tool.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this),
                                    tool.isFeatured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        className: "w-5 h-5 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 174,
                                        columnNumber: 33
                                    }, this),
                                    tool.isNew && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "premium",
                                        children: "NEW"
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 175,
                                        columnNumber: 28
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground mt-1",
                                children: tool.description
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mt-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "outline",
                                        children: categoryInfo?.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                        className: pricingInfo?.color,
                                        children: pricingInfo?.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 180,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1 text-sm text-muted-foreground ml-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                className: "w-4 h-4 text-yellow-500 fill-yellow-500"
                                            }, void 0, false, {
                                                fileName: "[project]/components/tool-card.tsx",
                                                lineNumber: 182,
                                                columnNumber: 15
                                            }, this),
                                            tool.rating
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 181,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1 text-sm text-muted-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/tool-card.tsx",
                                                lineNumber: 186,
                                                columnNumber: 15
                                            }, this),
                                            tool.views.toLocaleString()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 171,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-2",
                        children: "工具介绍"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground text-sm leading-relaxed",
                        children: tool.longDescription
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-3",
                        children: "主要功能"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-2",
                        children: tool.features.map((feature, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-center gap-2 text-sm text-muted-foreground",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "w-3 h-3 text-primary"
                                        }, void 0, false, {
                                            fileName: "[project]/components/tool-card.tsx",
                                            lineNumber: 206,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 205,
                                        columnNumber: 15
                                    }, this),
                                    feature
                                ]
                            }, index, true, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold mb-3 text-green-400",
                                children: "优点"
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: tool.pros.map((pro, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-start gap-2 text-sm text-muted-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
                                            }, void 0, false, {
                                                fileName: "[project]/components/tool-card.tsx",
                                                lineNumber: 221,
                                                columnNumber: 17
                                            }, this),
                                            pro
                                        ]
                                    }, index, true, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 220,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold mb-3 text-red-400",
                                children: "缺点"
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: tool.cons.map((con, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-start gap-2 text-sm text-muted-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "w-4 h-4 text-red-500 flex-shrink-0 mt-0.5"
                                            }, void 0, false, {
                                                fileName: "[project]/components/tool-card.tsx",
                                                lineNumber: 232,
                                                columnNumber: 17
                                            }, this),
                                            con
                                        ]
                                    }, index, true, {
                                        fileName: "[project]/components/tool-card.tsx",
                                        lineNumber: 231,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-2",
                        children: "价格信息"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 242,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground text-sm",
                        children: tool.pricingDetails
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-2",
                        children: "使用方法"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground text-sm",
                        children: tool.tutorial
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-2",
                        children: "标签"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: tool.tags.map((tag, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: "ghost",
                                children: tag
                            }, index, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 257,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 255,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 pt-4 border-t border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "gradient",
                        className: "flex-1",
                        onClick: ()=>window.open(tool.website, '_blank'),
                        children: [
                            "访问官网 ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                className: "w-4 h-4 ml-2"
                            }, void 0, false, {
                                fileName: "[project]/components/tool-card.tsx",
                                lineNumber: 269,
                                columnNumber: 16
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 264,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "outline",
                        onClick: onClose,
                        children: "关闭"
                    }, void 0, false, {
                        fileName: "[project]/components/tool-card.tsx",
                        lineNumber: 271,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/tool-card.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/tool-card.tsx",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/article-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArticleCard",
    ()=>ArticleCard,
    "ArticleDetail",
    ()=>ArticleDetail,
    "ArticleList",
    ()=>ArticleList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
"use client";
;
;
;
;
;
function ArticleCard({ article, onClick, variant = 'default' }) {
    const categoryInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articleCategories"].find((c)=>c.id === article.category);
    if (variant === 'featured') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "group cursor-pointer card-hover gradient-border overflow-hidden",
            onClick: onClick,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-6xl opacity-30",
                            children: "📝"
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute top-3 left-3",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: "premium",
                                children: categoryInfo?.name
                            }, void 0, false, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/article-card.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors",
                            children: article.title
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground line-clamp-2 mb-4",
                            children: article.excerpt
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground",
                                            children: article.author.name.charAt(0)
                                        }, void 0, false, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 41,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-medium",
                                                    children: article.author.name
                                                }, void 0, false, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 45,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground flex items-center gap-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                            className: "w-3 h-3"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/article-card.tsx",
                                                            lineNumber: 47,
                                                            columnNumber: 19
                                                        }, this),
                                                        article.publishedAt
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 46,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 44,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/article-card.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 text-xs text-muted-foreground",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 17
                                                }, this),
                                                article.views
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 53,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 58,
                                                    columnNumber: 17
                                                }, this),
                                                article.likes
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/article-card.tsx",
                                    lineNumber: 52,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/article-card.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/article-card.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "group cursor-pointer card-hover gradient-border overflow-hidden",
        onClick: onClick,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "p-5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 mb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: "outline",
                                className: "text-xs",
                                children: categoryInfo?.name
                            }, void 0, false, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 77,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors",
                            children: article.title
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground line-clamp-2 mb-3",
                            children: article.excerpt
                        }, void 0, false, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 82,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-primary-foreground",
                                            children: article.author.name.charAt(0)
                                        }, void 0, false, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 88,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-muted-foreground",
                                            children: article.author.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 91,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-muted-foreground",
                                            children: "·"
                                        }, void 0, false, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 92,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-muted-foreground",
                                            children: article.publishedAt
                                        }, void 0, false, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 93,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/article-card.tsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 text-xs text-muted-foreground",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 97,
                                                    columnNumber: 19
                                                }, this),
                                                article.views
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 96,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/article-card.tsx",
                                                    lineNumber: 101,
                                                    columnNumber: 19
                                                }, this),
                                                article.likes
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/article-card.tsx",
                                            lineNumber: 100,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/article-card.tsx",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/article-card.tsx",
                            lineNumber: 86,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/article-card.tsx",
                    lineNumber: 75,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/article-card.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/article-card.tsx",
            lineNumber: 73,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/article-card.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
function ArticleList({ articles, onArticleClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: articles.map((article)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ArticleCard, {
                article: article,
                onClick: ()=>onArticleClick?.(article)
            }, article.id, false, {
                fileName: "[project]/components/article-card.tsx",
                lineNumber: 122,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/article-card.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
function ArticleDetail({ article, onClose }) {
    const categoryInfo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articleCategories"].find((c)=>c.id === article.category);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-6 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: "premium",
                                children: categoryInfo?.name
                            }, void 0, false, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            article.tags.slice(0, 3).map((tag, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                    variant: "ghost",
                                    children: tag
                                }, index, false, {
                                    fileName: "[project]/components/article-card.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/article-card.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold mb-4",
                        children: article.title
                    }, void 0, false, {
                        fileName: "[project]/components/article-card.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground",
                                        children: article.author.name.charAt(0)
                                    }, void 0, false, {
                                        fileName: "[project]/components/article-card.tsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-medium",
                                                children: article.author.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/article-card.tsx",
                                                lineNumber: 158,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: article.author.bio
                                            }, void 0, false, {
                                                fileName: "[project]/components/article-card.tsx",
                                                lineNumber: 159,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/article-card.tsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 153,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4 text-sm text-muted-foreground",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/article-card.tsx",
                                                lineNumber: 164,
                                                columnNumber: 15
                                            }, this),
                                            article.publishedAt
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/article-card.tsx",
                                        lineNumber: 163,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/article-card.tsx",
                                                lineNumber: 168,
                                                columnNumber: 15
                                            }, this),
                                            article.views
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/article-card.tsx",
                                        lineNumber: 167,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/article-card.tsx",
                                                lineNumber: 172,
                                                columnNumber: 15
                                            }, this),
                                            article.likes
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/article-card.tsx",
                                        lineNumber: 171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 162,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/article-card.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/article-card.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "prose prose-invert prose-sm max-w-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground leading-relaxed whitespace-pre-line",
                    children: article.content
                }, void 0, false, {
                    fileName: "[project]/components/article-card.tsx",
                    lineNumber: 181,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/article-card.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            article.relatedTools.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-4 border-t border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold mb-2",
                        children: "相关工具"
                    }, void 0, false, {
                        fileName: "[project]/components/article-card.tsx",
                        lineNumber: 189,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: article.relatedTools.map((toolId)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: "outline",
                                className: "cursor-pointer hover:bg-primary/20",
                                children: toolId
                            }, toolId, false, {
                                fileName: "[project]/components/article-card.tsx",
                                lineNumber: 192,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/article-card.tsx",
                        lineNumber: 190,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/article-card.tsx",
                lineNumber: 188,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/article-card.tsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/tabs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$tool$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/tool-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$article$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/article-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.js [app-ssr] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.js [app-ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/music.js [app-ssr] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/code.js [app-ssr] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-tool.js [app-ssr] (ecmascript) <export default as PenTool>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
// Icon mapping
const iconMap = {
    MessageSquare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
    Image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"],
    Music: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"],
    Video: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"],
    Code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"],
    GraduationCap: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
    Briefcase: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"],
    PenTool: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__["PenTool"],
    Search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"]
};
function HomePage() {
    const [searchQuery, setSearchQuery] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState('');
    const [selectedCategory, setSelectedCategory] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState('all');
    const [selectedPricing, setSelectedPricing] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState('all');
    const [selectedTool, setSelectedTool] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState(null);
    const [selectedArticle, setSelectedArticle] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState(null);
    const [showFilters, setShowFilters] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState(false);
    const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSiteStats"])();
    const categoryStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCategoryStats"])();
    const featuredTools = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFeaturedTools"])();
    const popularTools = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPopularTools"])(6);
    // Filter tools based on search and filters
    const filteredTools = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useMemo(()=>{
        let result = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["aiTools"];
        if (searchQuery) {
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchTools"])(searchQuery);
        }
        if (selectedCategory !== 'all') {
            result = result.filter((tool)=>tool.category === selectedCategory);
        }
        if (selectedPricing !== 'all') {
            result = result.filter((tool)=>tool.pricing === selectedPricing);
        }
        return result;
    }, [
        searchQuery,
        selectedCategory,
        selectedPricing
    ]);
    const clearFilters = ()=>{
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedPricing('all');
    };
    const hasFilters = searchQuery || selectedCategory !== 'all' || selectedPricing !== 'all';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "relative py-20 md:py-28 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute bottom-10 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "container relative",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-3xl mx-auto text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "premium",
                                            className: "mb-4 animate-pulse-glow",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    className: "w-3 h-3 mr-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 17
                                                }, this),
                                                "收录 ",
                                                stats.totalTools,
                                                "+ 款AI工具"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-4xl md:text-6xl font-bold mb-6 text-balance",
                                            children: [
                                                "发现最好用的",
                                                ' ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "gradient-text",
                                                    children: "AI工具"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 119,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-lg md:text-xl text-muted-foreground mb-8 text-balance",
                                            children: [
                                                "全网最全AI工具导航，涵盖文本、图像、音频、视频、编程等多个领域。",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                    className: "hidden md:block"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 17
                                                }, this),
                                                "帮助你快速找到提升效率的最佳AI助手。"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 124,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "max-w-xl mx-auto",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SearchInput"], {
                                                placeholder: "搜索AI工具名称、功能或标签...",
                                                value: searchQuery,
                                                onChange: (e)=>setSearchQuery(e.target.value),
                                                onClear: ()=>setSearchQuery(''),
                                                className: "h-14 text-base bg-card border-border/50 focus:border-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 132,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 md:grid-cols-4 gap-4 mt-12",
                                            children: [
                                                {
                                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
                                                    label: '工具总数',
                                                    value: stats.totalTools
                                                },
                                                {
                                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"],
                                                    label: '分类数量',
                                                    value: stats.totalCategories
                                                },
                                                {
                                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"],
                                                    label: '总浏览量',
                                                    value: `${(stats.totalViews / 1000).toFixed(0)}k`
                                                },
                                                {
                                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
                                                    label: '文章数量',
                                                    value: stats.totalArticles
                                                }
                                            ].map((stat, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "glass rounded-xl p-4 text-center animate-fade-up",
                                                    style: {
                                                        animationDelay: `${index * 100}ms`
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(stat.icon, {
                                                            className: "w-5 h-5 text-primary mx-auto mb-2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-2xl font-bold",
                                                            children: stat.value
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: stat.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 156,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, index, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 149,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 112,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-12 border-t border-border/50",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-6",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-semibold flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                className: "w-5 h-5 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 169,
                                                columnNumber: 17
                                            }, this),
                                            "工具分类"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((category, index)=>{
                                        const Icon = iconMap[category.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"];
                                        const count = categoryStats[category.id] || 0;
                                        const isSelected = selectedCategory === category.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setSelectedCategory(isSelected ? 'all' : category.id),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("group relative p-4 rounded-xl border transition-all duration-300 text-left", isSelected ? "border-primary bg-primary/10 glow-sm" : "border-border bg-card hover:border-primary/50 hover:bg-card/80"),
                                            style: {
                                                animationDelay: `${index * 50}ms`
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors", isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 192,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-medium text-sm mb-1",
                                                    children: category.name
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: [
                                                        count,
                                                        " 款工具"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 201,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, category.id, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 181,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    !hasFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-12 border-t border-border/50",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-semibold flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                    className: "w-5 h-5 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 215,
                                                    columnNumber: 19
                                                }, this),
                                                "精选推荐"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 214,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>setSelectedCategory('all'),
                                            children: [
                                                "查看全部 ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 ml-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 24
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 218,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                                    children: featuredTools.slice(0, 6).map((tool, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-fade-up",
                                            style: {
                                                animationDelay: `${index * 100}ms`
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$tool$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToolCard"], {
                                                tool: tool,
                                                onClick: ()=>setSelectedTool(tool)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 230,
                                                columnNumber: 21
                                            }, this)
                                        }, tool.id, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 225,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-12 border-t border-border/50",
                        id: "tools",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-xl font-semibold flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                            className: "w-5 h-5 text-primary"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 247,
                                                            columnNumber: 19
                                                        }, this),
                                                        hasFilters ? '搜索结果' : '全部工具',
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "ghost",
                                                            className: "ml-2",
                                                            children: filteredTools.length
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 249,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 246,
                                                    columnNumber: 17
                                                }, this),
                                                hasFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 mt-2 flex-wrap",
                                                    children: [
                                                        searchQuery && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "secondary",
                                                            removable: true,
                                                            onRemove: ()=>setSearchQuery(''),
                                                            children: [
                                                                "搜索: ",
                                                                searchQuery
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 254,
                                                            columnNumber: 23
                                                        }, this),
                                                        selectedCategory !== 'all' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "secondary",
                                                            removable: true,
                                                            onRemove: ()=>setSelectedCategory('all'),
                                                            children: [
                                                                "分类: ",
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].find((c)=>c.id === selectedCategory)?.name
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 259,
                                                            columnNumber: 23
                                                        }, this),
                                                        selectedPricing !== 'all' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "secondary",
                                                            removable: true,
                                                            onRemove: ()=>setSelectedPricing('all'),
                                                            children: [
                                                                "价格: ",
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pricingTypes"].find((p)=>p.id === selectedPricing)?.name
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 264,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: clearFilters,
                                                            className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                    className: "w-3 h-3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 272,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " 清除筛选"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 268,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 245,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: ()=>setShowFilters(!showFilters),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                                        className: "w-4 h-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 284,
                                                        columnNumber: 19
                                                    }, this),
                                                    "筛选"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 279,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 278,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this),
                                showFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "mb-6 animate-fade-in",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                        className: "p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-sm font-medium mb-2 block",
                                                        children: "价格类型"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 296,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>setSelectedPricing('all'),
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("px-3 py-1.5 rounded-lg text-sm transition-colors", selectedPricing === 'all' ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"),
                                                                children: "全部"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 298,
                                                                columnNumber: 25
                                                            }, this),
                                                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pricingTypes"].map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>setSelectedPricing(type.id),
                                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("px-3 py-1.5 rounded-lg text-sm transition-colors", selectedPricing === type.id ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"),
                                                                    children: type.name
                                                                }, type.id, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 310,
                                                                    columnNumber: 27
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 297,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 295,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 294,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 293,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 292,
                                    columnNumber: 15
                                }, this),
                                filteredTools.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                                    children: filteredTools.map((tool, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-fade-up",
                                            style: {
                                                animationDelay: `${index * 50}ms`
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$tool$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToolCard"], {
                                                tool: tool,
                                                onClick: ()=>setSelectedTool(tool)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 339,
                                                columnNumber: 21
                                            }, this)
                                        }, tool.id, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 332,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center py-16",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                className: "w-8 h-8 text-muted-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 349,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 348,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold mb-2",
                                            children: "未找到相关工具"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 351,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground mb-4",
                                            children: "尝试修改搜索条件或清除筛选"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: clearFilters,
                                            children: "清除筛选"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 355,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 347,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 242,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-12 border-t border-border/50 bg-card/30",
                        id: "articles",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-semibold flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                    className: "w-5 h-5 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 368,
                                                    columnNumber: 17
                                                }, this),
                                                "博主文章"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 367,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            children: [
                                                "查看全部 ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 ml-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 372,
                                                    columnNumber: 22
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 371,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 366,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tabs"], {
                                    defaultValue: "all",
                                    variant: "pills",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TabsList"], {
                                            className: "mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                    value: "all",
                                                    children: "全部"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 378,
                                                    columnNumber: 17
                                                }, this),
                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articleCategories"].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                        value: cat.id,
                                                        children: cat.name
                                                    }, cat.id, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 380,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 377,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TabsContent"], {
                                            value: "all",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articles"].map((article, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "animate-fade-up",
                                                        style: {
                                                            animationDelay: `${index * 100}ms`
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$article$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArticleCard"], {
                                                            article: article,
                                                            variant: index === 0 ? 'featured' : 'default',
                                                            onClick: ()=>setSelectedArticle(article)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 392,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, article.id, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 387,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 385,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 384,
                                            columnNumber: 15
                                        }, this),
                                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articleCategories"].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TabsContent"], {
                                                value: cat.id,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["articles"].filter((a)=>a.category === cat.id).map((article, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "animate-fade-up",
                                                            style: {
                                                                animationDelay: `${index * 100}ms`
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$article$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArticleCard"], {
                                                                article: article,
                                                                onClick: ()=>setSelectedArticle(article)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 413,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, article.id, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 408,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 404,
                                                    columnNumber: 19
                                                }, this)
                                            }, cat.id, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 403,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 376,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 365,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 364,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 427,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                open: !!selectedTool,
                onOpenChange: ()=>setSelectedTool(null),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                    className: "max-w-3xl max-h-[90vh] overflow-y-auto",
                    children: selectedTool && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$tool$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToolDetail"], {
                        tool: selectedTool,
                        onClose: ()=>setSelectedTool(null)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 433,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 431,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 430,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                open: !!selectedArticle,
                onOpenChange: ()=>setSelectedArticle(null),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                    className: "max-w-3xl max-h-[90vh] overflow-y-auto",
                    children: selectedArticle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$article$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArticleDetail"], {
                        article: selectedArticle,
                        onClose: ()=>setSelectedArticle(null)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 445,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 443,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 442,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 102,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_654ecf00._.js.map