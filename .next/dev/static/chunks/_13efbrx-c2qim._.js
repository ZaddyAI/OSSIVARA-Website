(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/src/app/docs/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DocsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/Header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$FooterSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/FooterSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$FloatingBackToTop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/FloatingBackToTop.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const CLI_COMMANDS = [
    {
        cmd: "python3 studio.py list",
        desc: "Show all packs and films in the studio."
    },
    {
        cmd: "python3 studio.py new FILM --skill S --style Y --prompter P[,P2] --format F",
        desc: "Create films/FILM/ with film.json and notes.md."
    },
    {
        cmd: "python3 studio.py context FILM",
        desc: "Build films/FILM/CONTEXT.md (STUDIO.md + chosen packs + credits + notes) for your AI agent."
    },
    {
        cmd: "python3 studio.py check FILM",
        desc: "Verify packs and list required credits."
    },
    {
        cmd: "python3 studio.py assemble FILM [--music none|auto|file.mp3]",
        desc: "Join clips + voice, burn captions and credits, mix audio, write renders/final.mp4 and caption.srt."
    },
    {
        cmd: "python3 studio.py newpack skill|style|prompter|format NAME",
        desc: "Copy a blank template pack."
    },
    {
        cmd: "python3 tools/check_video.py renders/final.mp4",
        desc: "Quality gate for a finished vertical Short."
    }
];
function DocsPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/src/app/docs/page.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-xl py-section flex flex-col gap-section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "flex flex-col gap-gutter-md border-b border-dark-outline-variant pb-gutter-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-label text-label-md text-dark-primary uppercase",
                                children: "OSSIVARA V2 · DOCUMENTATION"
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-display text-display-md text-dark-on-surface tracking-tight",
                                children: "Studio Documentation"
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-body text-body-lg text-dark-on-surface-variant max-w-prose",
                                children: "A universal studio for AI-made short videos. Choose four swappable parts (story skill, visual style, prompt writer, delivery format) and an AI agent runs the job from topic to final FFmpeg assembly."
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-gutter-md pt-gutter-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GITHUB"],
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change",
                                        children: "View OSSIVARA-V2 on GitHub"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/#how-it-works",
                                        className: "inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change",
                                        children: "Back to Overview"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/docs/page.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl border-b border-dark-outline-variant pb-gutter-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-gutter-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-headline text-headline-md text-dark-on-surface",
                                        children: "Requirements"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "list-disc pl-5 space-y-gutter-xs font-body text-body-md text-dark-on-surface-variant",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: "Python 3.9+"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 67,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: "FFmpeg and FFprobe (with libass for subtitles)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 68,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: "An AI agent that can read files (Claude Code, Codex, or chat with CONTEXT.md)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 69,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: "Your own tools for voiceover (e.g. ElevenLabs), image generation, and video generation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 70,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    "Optional: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                        className: "text-dark-primary",
                                                        children: "pip install faster-whisper"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/docs/page.tsx",
                                                        lineNumber: 71,
                                                        columnNumber: 29
                                                    }, this),
                                                    " for exact word timing"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 71,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-dark-surface-container-lowest border border-dark-outline-variant rounded-md overflow-hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-label text-label-md text-dark-on-surface",
                                                children: "Studio Structure"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 77,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-label text-label-sm text-dark-primary",
                                                children: "OSSIVARA-V2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 78,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                        className: "p-gutter-lg font-label text-label-sm text-dark-on-surface-variant overflow-x-auto leading-relaxed",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STUDIO_TREE"]
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 80,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/docs/page.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-headline text-headline-md text-dark-on-surface",
                                children: "The 8-Step Workflow"
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEPS"].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-label text-label-md text-dark-primary",
                                                children: step.n
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 92,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-title text-title-md text-dark-on-surface",
                                                children: step.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 93,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-body text-body-md text-dark-on-surface-variant",
                                                children: step.desc
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 94,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, step.n, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/docs/page.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-headline text-headline-md text-dark-on-surface",
                                children: "CLI Command Reference"
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-gutter-sm",
                                children: CLI_COMMANDS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                className: "font-label text-label-md text-dark-primary break-all",
                                                children: item.cmd
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 106,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-body text-body-md text-dark-on-surface-variant",
                                                children: item.desc
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 107,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.cmd, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 105,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/docs/page.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "flex flex-col gap-gutter-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-headline text-headline-md text-dark-on-surface",
                                children: "4 Swappable Parts & Built-in Packs"
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PARTS"].map((part)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-label text-label-sm text-dark-primary",
                                                children: part.meta
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 119,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-title text-title-md text-dark-on-surface",
                                                children: part.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 120,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-body text-body-md text-dark-on-surface-variant",
                                                children: part.desc
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 121,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, part.name, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-md",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PACKS"].map((pack)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-title text-title-md text-dark-on-surface",
                                                children: pack.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 128,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-label text-label-sm text-dark-primary",
                                                children: pack.slug
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 129,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-body text-body-md text-dark-on-surface-variant",
                                                children: pack.desc
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/docs/page.tsx",
                                                lineNumber: 130,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, pack.slug, true, {
                                        fileName: "[project]/src/app/docs/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/docs/page.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/docs/page.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/docs/page.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$FooterSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FooterSection"], {}, void 0, false, {
                fileName: "[project]/src/app/docs/page.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$FloatingBackToTop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FloatingBackToTop"], {}, void 0, false, {
                fileName: "[project]/src/app/docs/page.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/docs/page.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c = DocsPage;
var _c;
__turbopack_context__.k.register(_c, "DocsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/layout/FloatingBackToTop.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FloatingBackToTop",
    ()=>FloatingBackToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function FloatingBackToTop() {
    _s();
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingBackToTop.useEffect": ()=>{
            const hero = document.getElementById("hero");
            if (!hero) {
                const onScroll = {
                    "FloatingBackToTop.useEffect.onScroll": ()=>setVisible(window.scrollY > 450)
                }["FloatingBackToTop.useEffect.onScroll"];
                onScroll();
                window.addEventListener("scroll", onScroll, {
                    passive: true
                });
                return ({
                    "FloatingBackToTop.useEffect": ()=>window.removeEventListener("scroll", onScroll)
                })["FloatingBackToTop.useEffect"];
            }
            const observer = new IntersectionObserver({
                "FloatingBackToTop.useEffect": ([entry])=>{
                    setVisible(!entry.isIntersecting);
                }
            }["FloatingBackToTop.useEffect"], {
                threshold: 0.1
            });
            observer.observe(hero);
            return ({
                "FloatingBackToTop.useEffect": ()=>observer.disconnect()
            })["FloatingBackToTop.useEffect"];
        }
    }["FloatingBackToTop.useEffect"], []);
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        id: "floating-back-to-top",
        type: "button",
        onClick: scrollToTop,
        "aria-label": "Back to top",
        "aria-hidden": !visible,
        tabIndex: visible ? 0 : -1,
        className: `fixed bottom-6 right-6 z-40 bg-dark-primary text-dark-on-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-dark-primary-container transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            name: "arrow_upward",
            "aria-hidden": "true",
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FloatingBackToTop.tsx",
            lineNumber: 44,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FloatingBackToTop.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(FloatingBackToTop, "cz/DzCD06IMMsoBJ0A1IgCy1P5M=");
_c = FloatingBackToTop;
var _c;
__turbopack_context__.k.register(_c, "FloatingBackToTop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/layout/Header.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const NAV_LINKS = [
    {
        href: "/#demos",
        label: "Demos"
    },
    {
        href: "/#how-it-works",
        label: "How It Works"
    },
    {
        href: "/#parts",
        label: "Parts"
    },
    {
        href: "/#packs",
        label: "Packs"
    },
    {
        href: "/#faq",
        label: "FAQ"
    },
    {
        href: "/#changelog",
        label: "Changelog"
    },
    {
        href: "/docs",
        label: "Docs"
    }
];
function Header() {
    _s();
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "w-full border-b border-dark-outline-variant bg-dark-surface/95 backdrop-blur-sm sticky top-0 z-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md sm:gap-gutter-lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/#hero",
                            className: "flex items-center gap-gutter-sm shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-headline text-title-md text-dark-on-surface tracking-widest uppercase",
                                    children: "OSSIVARA"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 24,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "V2 · v0.1.0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 26,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Primary navigation",
                            className: "hidden md:flex items-center gap-gutter-lg",
                            children: NAV_LINKS.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: link.href,
                                    className: "font-headline text-label-lg uppercase tracking-wider text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change",
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 32,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-gutter-sm shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/#how-it-works",
                                    className: "hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary",
                                    children: "Get Started"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setMobileMenuOpen((prev)=>!prev),
                                    "aria-label": mobileMenuOpen ? "Close navigation menu" : "Open navigation menu",
                                    "aria-expanded": mobileMenuOpen,
                                    className: "md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: mobileMenuOpen ? "close" : "menu",
                                        size: "base"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 56,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden fixed inset-0 z-50 w-full h-full bg-dark-surface-container-lowest flex flex-col justify-between",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Mobile navigation",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-16 px-gutter-md border-b border-dark-outline-variant flex items-center justify-between shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-headline text-title-md text-dark-on-surface tracking-widest uppercase",
                                children: "OSSIVARA"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setMobileMenuOpen(false),
                                "aria-label": "Close navigation menu",
                                className: "inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "close",
                                    size: "base"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 80,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flex-1 overflow-y-auto px-gutter-md py-gutter-xl flex flex-col gap-gutter-md",
                        children: NAV_LINKS.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: link.href,
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "py-gutter-sm border-b border-dark-outline-variant font-headline text-title-md uppercase tracking-wider text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change",
                                children: link.label
                            }, link.href, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 86,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 84,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-gutter-md border-t border-dark-outline-variant shrink-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/#how-it-works",
                            onClick: ()=>setMobileMenuOpen(false),
                            className: "w-full inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change",
                            children: "Get Started"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 98,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 64,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(Header, "d7gXMF6mPDUhHBNUSEb8mLK4AII=");
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/sections/FooterSection.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FooterSection",
    ()=>FooterSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-client] (ecmascript)");
"use client";
;
;
function FooterSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "bg-dark-surface-container-lowest border-t border-dark-outline-variant",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-gutter-xl py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "md:col-span-5 flex flex-col gap-gutter-xs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-headline text-title-md text-dark-on-surface tracking-widest uppercase",
                            children: "OSSIVARA V2"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 10,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-body text-body-md text-dark-on-surface-variant max-w-sm",
                            children: "A universal studio for AI-made short videos. Four swappable packs, an 8-step agent workflow, and FFmpeg assembly under MIT."
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-label text-label-sm text-dark-on-surface-variant pt-gutter-sm",
                            children: "© 2026 OSSIVARA · MIT License"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 17,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/FooterSection.tsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "md:col-span-3 flex flex-col gap-gutter-xs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-label text-label-md text-dark-primary",
                            children: "EXPLORE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#demos",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "Demos"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#how-it-works",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "How to Generate"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#parts",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "4 Swappable Parts"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#packs",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "Studio Packs"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#faq",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "FAQ"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/FooterSection.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "md:col-span-4 flex flex-col gap-gutter-xs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-label text-label-md text-dark-primary",
                            children: "RESOURCES"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GITHUB"],
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "GitHub Repository (OSSIVARA-V2)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#how-it-works",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "CLI & Studio Structure"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#changelog",
                            className: "font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary",
                            children: "Changelog (v0.1.0)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FooterSection.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/FooterSection.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/FooterSection.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/FooterSection.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = FooterSection;
var _c;
__turbopack_context__.k.register(_c, "FooterSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Icon.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Icon({ name, size = "medium", fill = false, className = "" }) {
    const sizeClass = size === "small" ? "text-base" : size === "medium" ? "text-lg" : size === "large" ? "text-2xl" : size === "extra" ? "text-4xl" : "text-xl";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `material-symbols-outlined ${sizeClass} ${className}`,
        "aria-hidden": "true",
        style: fill ? {
            fontVariationSettings: "'FILL' 1"
        } : undefined,
        children: name
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Icon.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
_c = Icon;
var _c;
__turbopack_context__.k.register(_c, "Icon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/* Central editable data for the OSSIVARA website.
 * Edit titles, copy, links, pack lists and changelog entries here.
 */ __turbopack_context__.s([
    "CAPABILITIES",
    ()=>CAPABILITIES,
    "CHANGELOG",
    ()=>CHANGELOG,
    "CHANGELOG_FEATURED",
    ()=>CHANGELOG_FEATURED,
    "CHANGELOG_FILTERS",
    ()=>CHANGELOG_FILTERS,
    "CHANGELOG_ORDER",
    ()=>CHANGELOG_ORDER,
    "FAQS",
    ()=>FAQS,
    "GITHUB",
    ()=>GITHUB,
    "PACKS",
    ()=>PACKS,
    "PACKS_FEATURED",
    ()=>PACKS_FEATURED,
    "PARTS",
    ()=>PARTS,
    "REELS",
    ()=>REELS,
    "SECTIONS",
    ()=>SECTIONS,
    "STEPS",
    ()=>STEPS,
    "STUDIO_TREE",
    ()=>STUDIO_TREE
]);
const GITHUB = 'https://github.com/ZaddyAI/OSSIVARA-V2';
const SECTIONS = [
    {
        id: 'demos',
        label: 'Demos'
    },
    {
        id: 'how-it-works',
        label: 'How It Works'
    },
    {
        id: 'parts',
        label: '4 Parts'
    },
    {
        id: 'packs',
        label: 'Studio Packs'
    },
    {
        id: 'faq',
        label: 'FAQ'
    },
    {
        id: 'changelog',
        label: 'Changelog'
    }
];
const REELS = [
    {
        id: 'film',
        title: 'He Saved 669 Children And Kept It Secret',
        meta: '9:16 · 01:43 · MP4',
        img: '/images/film-my-film.jpg',
        videoSrc: '/films/He Saved 669 Children And Kept It Secret/He Saved 669 Children And Kept It Secret.mp4',
        srtSrc: '/films/He Saved 669 Children And Kept It Secret/caption.srt',
        desc: 'First complete vertical Short from OSSIVARA V2 (films/my-film): 13 eight-second clips, one voiceover, burned yellow captions and an auto ambient bed.',
        caption: 'September first, 1939. Two hundred fifty children crowd a Prague train station…',
        details: 'redpixel-story-shorts · redpixel-creative-style · image-then-animate · vertical-short-100s'
    },
    {
        id: 'redpixel',
        title: 'RedPixel Creative Style',
        meta: 'STYLE PACK · 2D',
        img: '/images/redpixel-desert.jpg',
        desc: 'Hand-drawn 2D look with thick wobbly ink and gouache grain — a reference frame from the Desert Mine Diver example.',
        caption: 'A thousand feet under the ground, the gold mine is full of water.',
        details: 'styles/redpixel-creative-style · breakdowns.md & reference contact sheets'
    },
    {
        id: 'dogpit',
        title: 'Dog Pit Advisor',
        meta: 'SKILL EXAMPLE · 2D',
        img: '/images/redpixel-dogpit.jpg',
        desc: 'One of four example scripts in redpixel-story-shorts, visualised in the RedPixel house style.',
        caption: 'The old advisor doesn’t beg. He asks for one thing.',
        details: 'skills/redpixel-story-shorts · example script + RedPixel style lock'
    },
    {
        id: 'grainpop',
        title: 'Grain Pop Look',
        meta: 'STYLE PACK · 2 VARIANTS',
        img: '/images/grain-pop.jpg',
        desc: 'Grain-pop style in two variants: blue puffer / orange and a clean pencil sketchbook look for 60-second Shorts.',
        caption: 'Variant A — blue puffer / orange · Variant B — pencil sketchbook',
        details: 'styles/grain-pop · formats/grain-pop-60s (7–8 scenes, 2.8 words/s)'
    }
];
const STEPS = [
    {
        n: '01',
        name: 'Setup',
        desc: 'Create the film folder and link four packs.'
    },
    {
        n: '02',
        name: 'Topic',
        desc: 'Pick a topic that passes the skill’s rules.'
    },
    {
        n: '03',
        name: 'Script',
        desc: 'Write, self-check and save script.txt.'
    },
    {
        n: '04',
        name: 'Voiceover',
        desc: 'Record the voice and capture word timestamps.'
    },
    {
        n: '05',
        name: 'Image prompts',
        desc: 'Character refs, then backgrounds, then start frames.'
    },
    {
        n: '06',
        name: 'Animation prompts',
        desc: 'One animation prompt per 8 s clip.'
    },
    {
        n: '07',
        name: 'Assemble',
        desc: 'Join clips, burn captions and mix audio.'
    },
    {
        n: '08',
        name: 'Publish',
        desc: 'Title, description and tags, ready to upload.'
    }
];
const CAPABILITIES = [
    {
        icon: 'radar',
        title: 'Runtime Pack Loading',
        desc: 'Skills, styles, prompters and formats are folders with pack.json — studio.py discovers them at runtime.'
    },
    {
        icon: 'power',
        title: 'Bring Your Own Tools',
        desc: 'Any voiceover, image or video generator works — ElevenLabs, Flow/Veo, Kling or your own stack.'
    },
    {
        icon: 'verified_user',
        title: 'Agent-Ready Context',
        desc: 'studio.py context builds one CONTEXT.md from STUDIO.md, the chosen packs, credits and notes.'
    },
    {
        icon: 'fact_check',
        title: 'Assemble & Quality Gate',
        desc: 'assemble.py joins clips, burns captions and mixes audio; check_video.py checks the final cut.'
    }
];
const PARTS = [
    {
        meta: 'STORY · SCRIPT ONLY',
        name: 'Story Skill',
        desc: 'Topic rules, title format, script craft, self check and example scripts. Never decides visuals.'
    },
    {
        meta: 'LOOK · VISUALS ONLY',
        name: 'Visual Style',
        desc: 'Style Lock paragraph, palette, character look, lighting and camera language. Never decides story or timing.'
    },
    {
        meta: 'PROMPTS · GENERATOR',
        name: 'Prompter',
        desc: 'How to write image and animation prompts for one generator. Pastes the active style lock, never its own look.'
    },
    {
        meta: 'NUMBERS · DELIVERY',
        name: 'Format',
        desc: 'Aspect, resolution, fps, length, caption look, audio targets and the quality gate. Numbers only.'
    }
];
const PACKS_FEATURED = 6;
const PACKS = [
    {
        name: 'RedPixel Story Shorts',
        slug: 'skills/redpixel-story-shorts',
        desc: 'Topic rules, title format, script craft, self check and 4 example scripts.'
    },
    {
        name: 'True Story Action',
        slug: 'skills/true-story-action',
        desc: 'Documented real events with visible action, tight pacing and verified facts.'
    },
    {
        name: 'Deadpan Story Tone',
        slug: 'skills/deadpan-story-tone',
        desc: 'Add-on tone rules for deadpan delivery, combinable with any main story skill.'
    },
    {
        name: 'RedPixel Creative Style',
        slug: 'styles/redpixel-creative-style',
        desc: 'Hand-drawn 2D: thick wobbly ink, gouache grain, pink/salmon skin, one palette per scene.'
    },
    {
        name: 'Grain Pop',
        slug: 'styles/grain-pop',
        desc: 'Grain-pop look in two variants: blue puffer / orange and clean pencil sketchbook.'
    },
    {
        name: 'Image Then Animate',
        slug: 'prompters/image-then-animate',
        desc: 'Three-stage image workflow — character refs, backgrounds, start frames — then 8 s animation prompts.'
    },
    {
        name: 'Multishot 8s',
        slug: 'prompters/multishot-8s',
        desc: 'Direct 8-second multi-shot text-to-video prompts for generators without image input.'
    },
    {
        name: 'Vertical Short 100s',
        slug: 'formats/vertical-short-100s',
        desc: '9:16, 24 fps, 90–105 s, yellow 2–4 word captions, audio mix rules.'
    },
    {
        name: 'Vertical Short 60s',
        slug: 'formats/vertical-short-60s',
        desc: '9:16, 30 fps, 56–64 s, 3-word yellow captions at 62% height, 2.6 words/s pace.'
    },
    {
        name: 'Grain Pop 60s',
        slug: 'formats/grain-pop-60s',
        desc: '60-second grain-pop short: 7–8 scenes, hard cuts, 135–190 words at 2.8 words/s.'
    }
];
const FAQS = [
    {
        q: 'What do I need to run OSSIVARA?',
        a: 'Python 3.9+, FFmpeg and FFprobe with libass, and an AI agent that can read files. Optional faster-whisper gives exact word timing.'
    },
    {
        q: 'Which AI models and video tools work?',
        a: 'Any tools you already use for voiceover, images and video — for example ElevenLabs for voice and Flow/Veo for the image-then-animate workflow. The studio writes prompts and assembles with FFmpeg.'
    },
    {
        q: 'Is it free and open source?',
        a: 'Yes. The studio, packs and tools are open source under the MIT license; you only pay for whichever generators and API providers you choose.'
    },
    {
        q: 'Can I add my own packs and use the output commercially?',
        a: 'Yes. Create packs with studio.py newpack, keep the rules in markdown and pack.json, and use your scripts and renders however you like — with licensed music.'
    }
];
const CHANGELOG_FILTERS = [
    {
        key: 'all',
        label: 'All'
    },
    {
        key: 'studio',
        label: 'Studio'
    },
    {
        key: 'packs',
        label: 'Packs'
    },
    {
        key: 'tools',
        label: 'Tooling'
    }
];
const CHANGELOG_FEATURED = 2;
const CHANGELOG = [
    {
        id: 'v010-launch',
        category: 'studio',
        badge: 'PATCH NOTES',
        meta: 'DEC 17, 2026 · v0.1.0',
        title: 'OSSIVARA Studio V2 Launches',
        desc: 'The first published snapshot: a universal pipeline, four swappable pack types, a Python CLI, FFmpeg assembly and a quality gate — all under MIT.',
        summary: 'OSSIVARA Studio V2 is published. The studio is a universal pipeline for AI-made short videos: choose a story skill, a visual style, a prompt writer and a delivery format, and an AI agent runs the job from topic to final render. This first snapshot includes the pipeline, the CLI, every pack, the tools and the docs under the MIT license.',
        sections: [
            {
                heading: 'STUDIO CORE',
                items: [
                    'README.md covers the studio, requirements, the 8-step workflow and the command reference',
                    'STUDIO.md defines the universal pipeline every agent follows, with stop-and-wait gates and no-invented-facts rules',
                    'studio.py CLI: list, new, context, check, assemble and newpack commands'
                ]
            },
            {
                heading: 'PIPELINE',
                items: [
                    'Eight steps: setup, topic, script, voiceover, image prompts, animation prompts, assemble and publish',
                    'studio.py context builds films/<film>/CONTEXT.md from STUDIO.md plus the chosen packs, credits and notes',
                    'studio.py assemble joins clips, burns captions and credits, mixes audio, and writes renders/final.mp4 and caption.srt'
                ]
            },
            {
                heading: 'RELEASE',
                items: [
                    'MIT license added to the project',
                    'CHANGELOG.md created 2026-12-17, dated with the first release v0.1.0',
                    '.gitignore excludes generated film media (audio, images, clips, renders) so clones stay small'
                ]
            }
        ]
    },
    {
        id: 'v010-packs',
        category: 'packs',
        badge: 'PACK RELEASE',
        meta: 'DEC 17, 2026 · v0.1.0',
        title: '10 Packs & the First Film',
        desc: 'Three story skills, two visual styles, two prompters and three delivery formats ship with films/my-film, the first 13-clip vertical Short.',
        summary: 'Ten mix-and-match packs ship in four folders, plus the first complete film built from them. Skills decide the story, styles decide the look, prompters write the generator prompts and formats set the numbers. films/my-film combines redpixel-story-shorts, redpixel-creative-style, image-then-animate and vertical-short-100s.',
        media: [
            {
                id: 'v010-first-film',
                title: 'He Saved 669 Children And Kept It Secret',
                src: '/films/He Saved 669 Children And Kept It Secret/He Saved 669 Children And Kept It Secret.mp4',
                type: 'video',
                poster: '/images/film-my-film.jpg',
                srtSrc: '/films/He Saved 669 Children And Kept It Secret/caption.srt',
                meta: '9:16 · 01:43 · MP4'
            }
        ],
        sections: [
            {
                heading: 'STORY SKILLS',
                items: [
                    'redpixel-story-shorts — topic rules, title format, script craft, self check and 4 example scripts',
                    'true-story-action — documented real events with visible action and tight pacing',
                    'deadpan-story-tone — add-on tone rules for deadpan delivery, combinable with any story skill'
                ]
            },
            {
                heading: 'STYLES, PROMPTERS & FORMATS',
                items: [
                    'redpixel-creative-style — hand-drawn 2D, wobbly ink, gouache grain, pink/salmon skin, one palette per scene',
                    'grain-pop — two reference variants (blue puffer / orange and pencil sketchbook)',
                    'image-then-animate and multishot-8s prompters',
                    'vertical-short-100s, vertical-short-60s and grain-pop-60s formats'
                ]
            },
            {
                heading: 'FIRST FILM',
                items: [
                    'films/my-film — 13 eight-second clips assembled at 720×1280, 24 fps, 103 s with burned yellow captions and an auto ambient bed',
                    'Tracked text artifacts: film.json, script.txt, sources.md, clip_plan.md, flow_prompts.md, flow_animation.md, caption.srt',
                    'pack.json in every pack records name, type, entry, include list, required_credit and assemble settings'
                ]
            }
        ]
    },
    {
        id: 'v010-tools',
        category: 'tools',
        badge: 'DEV UPDATE',
        meta: 'DEC 17, 2026 · v0.1.0',
        title: 'CLI, FFmpeg Assembler & Quality Gate',
        desc: 'studio.py scaffolds a film and builds agent context; assemble.py joins clips, burns captions and mixes audio; check_video.py gates the cut.',
        summary: 'The tooling layer runs the studio from the command line. studio.py creates film folders, composes CONTEXT.md from the universal pipeline and selected packs, validates packs and required credits, and launches assembly. tools/assemble.py handles the FFmpeg pipeline and tools/check_video.py checks the finished vertical Short.',
        sections: [
            {
                heading: 'STUDIO CLI',
                items: [
                    'python3 studio.py new FILM --skill --style --prompter --format scaffolds films/FILM',
                    'list, context, check and assemble cover the whole pack workflow',
                    'newpack copies a blank skill, style, prompter or format template pack'
                ]
            },
            {
                heading: 'ASSEMBLY & QA',
                items: [
                    'tools/assemble.py normalises clips to the same size, fps and stereo audio, then joins them in order',
                    'Builds 2–4 word yellow caption chunks from audio/words.json or script.txt and writes sidecar caption.srt',
                    'Music defaults to none; --music auto adds an ambient bed, or pass a licensed file',
                    'tools/check_video.py reports resolution, fps, duration, audio, shot count, shot lengths and low-motion shots; --strips writes a filmstrip per shot'
                ]
            }
        ]
    },
    {
        id: 'v010-docs',
        category: 'tools',
        badge: 'DOCS UPDATE',
        meta: 'DEC 17, 2026 · v0.1.0',
        title: 'Docs, Changelog & Repository Hygiene',
        desc: 'STUDIO.md, the pack format reference, prompt review and assembly notes — plus CHANGELOG.md and .gitignore for generated media.',
        summary: 'The documentation explains how packs are structured, why the studio rewrites weak spots from the original prompt pack, and how assembly works in detail. The repository keeps generated media out of git and documents every release in CHANGELOG.md.',
        sections: [
            {
                heading: 'DOCUMENTATION',
                items: [
                    'docs/PACK-FORMAT.md — pack.json schema and what each pack type holds and never holds',
                    'docs/PROMPT-REVIEW.md — ten weak spots in the original prompt pack and how the studio fixes each',
                    'docs/assembly-notes.md — clip inspection, word timing, join, captions, audio mix and quality gate'
                ]
            },
            {
                heading: 'REPOSITORY',
                items: [
                    'CHANGELOG.md documents the v0.1.0 snapshot dated 2026-12-17',
                    'prompts/00 to 10 give one copy-paste step per file, with stop points',
                    '.gitignore excludes generated film media (audio, images, clips, renders) so clones stay small'
                ]
            }
        ]
    }
];
const CHANGELOG_ORDER = CHANGELOG.map(_c = (entry)=>entry.id);
_c1 = CHANGELOG_ORDER;
const STUDIO_TREE = `OSSIVARA-V2/
├─ studio.py            CLI (list, new, context, check, assemble, newpack)
├─ STUDIO.md            universal pipeline every agent follows
├─ prompts/             01_setup.md ... 10_new_style_from_images.md
├─ skills/              story + script rules (no visuals)
├─ styles/              visual look + reference frames (no story)
├─ prompters/           image-then-animate, multishot-8s
├─ formats/             aspect, fps, duration, captions, audio targets
├─ tools/               assemble.py (FFmpeg) & check_video.py (QA)
└─ films/my-film/       film.json, CONTEXT.md, script.txt, clips/, renders/`;
var _c, _c1;
__turbopack_context__.k.register(_c, "CHANGELOG_ORDER$CHANGELOG.map");
__turbopack_context__.k.register(_c1, "CHANGELOG_ORDER");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_13efbrx-c2qim._.js.map