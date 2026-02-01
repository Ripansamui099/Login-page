(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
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
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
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
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clamp",
    ()=>clamp
]);
const clamp = (min, max, v)=>{
    if (v > max) return max;
    if (v < min) return min;
    return v;
};
;
 //# sourceMappingURL=clamp.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/format-error-message.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatErrorMessage",
    ()=>formatErrorMessage
]);
function formatErrorMessage(message, errorCode) {
    return errorCode ? `${message}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${errorCode}` : message;
}
;
 //# sourceMappingURL=format-error-message.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "invariant",
    ()=>invariant,
    "warning",
    ()=>warning
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$format$2d$error$2d$message$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/format-error-message.mjs [app-client] (ecmascript)");
;
let warning = ()=>{};
let invariant = ()=>{};
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] !== "undefined" && ("TURBOPACK compile-time value", "development") !== "production") {
    warning = (check, message, errorCode)=>{
        if (!check && typeof console !== "undefined") {
            console.warn((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$format$2d$error$2d$message$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatErrorMessage"])(message, errorCode));
        }
    };
    invariant = (check, message, errorCode)=>{
        if (!check) {
            throw new Error((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$format$2d$error$2d$message$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatErrorMessage"])(message, errorCode));
        }
    };
}
;
 //# sourceMappingURL=errors.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/is-numerical-string.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isNumericalString",
    ()=>isNumericalString
]);
/**
 * Check if value is a numerical string, ie a string that is purely a number eg "100" or "-100.1"
 */ const isNumericalString = (v)=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(v);
;
 //# sourceMappingURL=is-numerical-string.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/noop.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "noop",
    ()=>noop
]);
/*#__NO_SIDE_EFFECTS__*/ const noop = (any)=>any;
;
 //# sourceMappingURL=noop.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MotionGlobalConfig",
    ()=>MotionGlobalConfig
]);
const MotionGlobalConfig = {};
;
 //# sourceMappingURL=global-config.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/is-zero-value-string.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isZeroValueString",
    ()=>isZeroValueString
]);
/**
 * Check if the value is a zero value string like "0px" or "0%"
 */ const isZeroValueString = (v)=>/^0[^.\s]+$/u.test(v);
;
 //# sourceMappingURL=is-zero-value-string.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/warn-once.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasWarned",
    ()=>hasWarned,
    "warnOnce",
    ()=>warnOnce
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$format$2d$error$2d$message$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/format-error-message.mjs [app-client] (ecmascript)");
;
const warned = new Set();
function hasWarned(message) {
    return warned.has(message);
}
function warnOnce(condition, message, errorCode) {
    if (condition || warned.has(message)) return;
    console.warn((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$format$2d$error$2d$message$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatErrorMessage"])(message, errorCode));
    warned.add(message);
}
;
 //# sourceMappingURL=warn-once.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/array.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addUniqueItem",
    ()=>addUniqueItem,
    "moveItem",
    ()=>moveItem,
    "removeItem",
    ()=>removeItem
]);
function addUniqueItem(arr, item) {
    if (arr.indexOf(item) === -1) arr.push(item);
}
function removeItem(arr, item) {
    const index = arr.indexOf(item);
    if (index > -1) arr.splice(index, 1);
}
// Adapted from array-move
function moveItem([...arr], fromIndex, toIndex) {
    const startIndex = fromIndex < 0 ? arr.length + fromIndex : fromIndex;
    if (startIndex >= 0 && startIndex < arr.length) {
        const endIndex = toIndex < 0 ? arr.length + toIndex : toIndex;
        const [item] = arr.splice(fromIndex, 1);
        arr.splice(endIndex, 0, item);
    }
    return arr;
}
;
 //# sourceMappingURL=array.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/subscription-manager.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SubscriptionManager",
    ()=>SubscriptionManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/array.mjs [app-client] (ecmascript)");
;
class SubscriptionManager {
    constructor(){
        this.subscriptions = [];
    }
    add(handler) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addUniqueItem"])(this.subscriptions, handler);
        return ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$array$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeItem"])(this.subscriptions, handler);
    }
    notify(a, b, c) {
        const numSubscriptions = this.subscriptions.length;
        if (!numSubscriptions) return;
        if (numSubscriptions === 1) {
            /**
             * If there's only a single handler we can just call it without invoking a loop.
             */ this.subscriptions[0](a, b, c);
        } else {
            for(let i = 0; i < numSubscriptions; i++){
                /**
                 * Check whether the handler exists before firing as it's possible
                 * the subscriptions were modified during this loop running.
                 */ const handler = this.subscriptions[i];
                handler && handler(a, b, c);
            }
        }
    }
    getSize() {
        return this.subscriptions.length;
    }
    clear() {
        this.subscriptions.length = 0;
    }
}
;
 //# sourceMappingURL=subscription-manager.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/velocity-per-second.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "velocityPerSecond",
    ()=>velocityPerSecond
]);
/*
  Convert velocity into velocity per second

  @param [number]: Unit per frame
  @param [number]: Frame duration in ms
*/ function velocityPerSecond(velocity, frameDuration) {
    return frameDuration ? velocity * (1000 / frameDuration) : 0;
}
;
 //# sourceMappingURL=velocity-per-second.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "millisecondsToSeconds",
    ()=>millisecondsToSeconds,
    "secondsToMilliseconds",
    ()=>secondsToMilliseconds
]);
/**
 * Converts seconds to milliseconds
 *
 * @param seconds - Time in seconds.
 * @return milliseconds - Converted time in milliseconds.
 */ /*#__NO_SIDE_EFFECTS__*/ const secondsToMilliseconds = (seconds)=>seconds * 1000;
/*#__NO_SIDE_EFFECTS__*/ const millisecondsToSeconds = (milliseconds)=>milliseconds / 1000;
;
 //# sourceMappingURL=time-conversion.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/pipe.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pipe",
    ()=>pipe
]);
/**
 * Pipe
 * Compose other transformers to run linearily
 * pipe(min(20), max(40))
 * @param  {...functions} transformers
 * @return {function}
 */ const combineFunctions = (a, b)=>(v)=>b(a(v));
const pipe = (...transformers)=>transformers.reduce(combineFunctions);
;
 //# sourceMappingURL=pipe.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cubicBezier",
    ()=>cubicBezier
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/noop.mjs [app-client] (ecmascript)");
;
/*
  Bezier function generator
  This has been modified from Gaëtan Renaudeau's BezierEasing
  https://github.com/gre/bezier-easing/blob/master/src/index.js
  https://github.com/gre/bezier-easing/blob/master/LICENSE
  
  I've removed the newtonRaphsonIterate algo because in benchmarking it
  wasn't noticeably faster than binarySubdivision, indeed removing it
  usually improved times, depending on the curve.
  I also removed the lookup table, as for the added bundle size and loop we're
  only cutting ~4 or so subdivision iterations. I bumped the max iterations up
  to 12 to compensate and this still tended to be faster for no perceivable
  loss in accuracy.
  Usage
    const easeOut = cubicBezier(.17,.67,.83,.67);
    const x = easeOut(0.5); // returns 0.627...
*/ // Returns x(t) given t, x1, and x2, or y(t) given t, y1, and y2.
const calcBezier = (t, a1, a2)=>(((1.0 - 3.0 * a2 + 3.0 * a1) * t + (3.0 * a2 - 6.0 * a1)) * t + 3.0 * a1) * t;
const subdivisionPrecision = 0.0000001;
const subdivisionMaxIterations = 12;
function binarySubdivide(x, lowerBound, upperBound, mX1, mX2) {
    let currentX;
    let currentT;
    let i = 0;
    do {
        currentT = lowerBound + (upperBound - lowerBound) / 2.0;
        currentX = calcBezier(currentT, mX1, mX2) - x;
        if (currentX > 0.0) {
            upperBound = currentT;
        } else {
            lowerBound = currentT;
        }
    }while (Math.abs(currentX) > subdivisionPrecision && ++i < subdivisionMaxIterations)
    return currentT;
}
function cubicBezier(mX1, mY1, mX2, mY2) {
    // If this is a linear gradient, return linear easing
    if (mX1 === mY1 && mX2 === mY2) return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"];
    const getTForX = (aX)=>binarySubdivide(aX, 0, 1, mX1, mX2);
    // If animation is at start/end, return t without easing
    return (t)=>t === 0 || t === 1 ? t : calcBezier(getTForX(t), mY1, mY2);
}
;
 //# sourceMappingURL=cubic-bezier.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/ease.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "easeIn",
    ()=>easeIn,
    "easeInOut",
    ()=>easeInOut,
    "easeOut",
    ()=>easeOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs [app-client] (ecmascript)");
;
const easeIn = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezier"])(0.42, 0, 1, 1);
const easeOut = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezier"])(0, 0, 0.58, 1);
const easeInOut = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezier"])(0.42, 0, 0.58, 1);
;
 //# sourceMappingURL=ease.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isEasingArray",
    ()=>isEasingArray
]);
const isEasingArray = (ease)=>{
    return Array.isArray(ease) && typeof ease[0] !== "number";
};
;
 //# sourceMappingURL=is-easing-array.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mirrorEasing",
    ()=>mirrorEasing
]);
// Accepts an easing function and returns a new one that outputs mirrored values for
// the second half of the animation. Turns easeIn into easeInOut.
const mirrorEasing = (easing)=>(p)=>p <= 0.5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;
;
 //# sourceMappingURL=mirror.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reverseEasing",
    ()=>reverseEasing
]);
// Accepts an easing function and returns a new one that outputs reversed values.
// Turns easeIn into easeOut.
const reverseEasing = (easing)=>(p)=>1 - easing(1 - p);
;
 //# sourceMappingURL=reverse.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/back.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "backIn",
    ()=>backIn,
    "backInOut",
    ()=>backInOut,
    "backOut",
    ()=>backOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$mirror$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$reverse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs [app-client] (ecmascript)");
;
;
;
const backOut = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezier"])(0.33, 1.53, 0.69, 0.99);
const backIn = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$reverse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reverseEasing"])(backOut);
const backInOut = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$mirror$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mirrorEasing"])(backIn);
;
 //# sourceMappingURL=back.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/anticipate.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "anticipate",
    ()=>anticipate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/back.mjs [app-client] (ecmascript)");
;
const anticipate = (p)=>(p *= 2) < 1 ? 0.5 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backIn"])(p) : 0.5 * (2 - Math.pow(2, -10 * (p - 1)));
;
 //# sourceMappingURL=anticipate.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/circ.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "circIn",
    ()=>circIn,
    "circInOut",
    ()=>circInOut,
    "circOut",
    ()=>circOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$mirror$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$reverse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs [app-client] (ecmascript)");
;
;
const circIn = (p)=>1 - Math.sin(Math.acos(p));
const circOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$reverse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reverseEasing"])(circIn);
const circInOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$modifiers$2f$mirror$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mirrorEasing"])(circIn);
;
 //# sourceMappingURL=circ.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isBezierDefinition",
    ()=>isBezierDefinition
]);
const isBezierDefinition = (easing)=>Array.isArray(easing) && typeof easing[0] === "number";
;
 //# sourceMappingURL=is-bezier-definition.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/utils/map.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "easingDefinitionToFunction",
    ()=>easingDefinitionToFunction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/noop.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$anticipate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/anticipate.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/back.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$circ$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/circ.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/ease.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const easingLookup = {
    linear: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$noop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"],
    easeIn: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeIn"],
    easeInOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeInOut"],
    easeOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$ease$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeOut"],
    circIn: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$circ$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["circIn"],
    circInOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$circ$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["circInOut"],
    circOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$circ$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["circOut"],
    backIn: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backIn"],
    backInOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backInOut"],
    backOut: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$back$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backOut"],
    anticipate: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$anticipate$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["anticipate"]
};
const isValidEasing = (easing)=>{
    return typeof easing === "string";
};
const easingDefinitionToFunction = (definition)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$utils$2f$is$2d$bezier$2d$definition$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBezierDefinition"])(definition)) {
        // If cubic bezier definition, create bezier curve
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(definition.length === 4, `Cubic bezier arrays must contain four numerical values.`, "cubic-bezier-length");
        const [x1, y1, x2, y2] = definition;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$easing$2f$cubic$2d$bezier$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cubicBezier"])(x1, y1, x2, y2);
    } else if (isValidEasing(definition)) {
        // Else lookup from table
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$motion$2d$utils$2f$dist$2f$es$2f$errors$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])(easingLookup[definition] !== undefined, `Invalid easing type '${definition}'`, "invalid-easing-type");
        return easingLookup[definition];
    }
    return definition;
};
;
 //# sourceMappingURL=map.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/progress.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "progress",
    ()=>progress
]);
/*
  Progress within given range

  Given a lower limit and an upper limit, we return the progress
  (expressed as a number 0-1) represented by the given value, and
  limit that progress to within 0-1.

  @param [number]: Lower limit
  @param [number]: Upper limit
  @param [number]: Value to find progress within given range
  @return [number]: Progress of value within range as expressed 0-1
*/ /*#__NO_SIDE_EFFECTS__*/ const progress = (from, to, value)=>{
    const toFromDifference = to - from;
    return toFromDifference === 0 ? 1 : (value - from) / toFromDifference;
};
;
 //# sourceMappingURL=progress.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/memo.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "memo",
    ()=>memo
]);
/*#__NO_SIDE_EFFECTS__*/ function memo(callback) {
    let result;
    return ()=>{
        if (result === undefined) result = callback();
        return result;
    };
}
;
 //# sourceMappingURL=memo.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/motion-utils/dist/es/is-object.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isObject",
    ()=>isObject
]);
function isObject(value) {
    return typeof value === "object" && value !== null;
}
;
 //# sourceMappingURL=is-object.mjs.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mergeClasses",
    ()=>mergeClasses,
    "toKebabCase",
    ()=>toKebabCase
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]);
});
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])(iconName)}`, className),
            ...props
        }));
    Component.displayName = `${iconName}`;
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Eye
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Eye = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Eye", [
    [
        "path",
        {
            d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
            key: "1nclc0"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "3",
            key: "1v7zrd"
        }
    ]
]);
;
 //# sourceMappingURL=eye.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript) <export default as Eye>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Eye",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EyeOff
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const EyeOff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("EyeOff", [
    [
        "path",
        {
            d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
            key: "ct8e1f"
        }
    ],
    [
        "path",
        {
            d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
            key: "151rxh"
        }
    ],
    [
        "path",
        {
            d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
            key: "13bj9a"
        }
    ],
    [
        "path",
        {
            d: "m2 2 20 20",
            key: "1ooewy"
        }
    ]
]);
;
 //# sourceMappingURL=eye-off.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript) <export default as EyeOff>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EyeOff",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Check
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Check", [
    [
        "path",
        {
            d: "M20 6 9 17l-5-5",
            key: "1gmf2c"
        }
    ]
]);
;
 //# sourceMappingURL=check.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Check",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/rocket.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Rocket
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Rocket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Rocket", [
    [
        "path",
        {
            d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
            key: "m3kijz"
        }
    ],
    [
        "path",
        {
            d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
            key: "1fmvmk"
        }
    ],
    [
        "path",
        {
            d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
            key: "1f8sc4"
        }
    ],
    [
        "path",
        {
            d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
            key: "qeys4"
        }
    ]
]);
;
 //# sourceMappingURL=rocket.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/rocket.js [app-client] (ecmascript) <export default as Rocket>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Rocket",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rocket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rocket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/rocket.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/earth.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Earth
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Earth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Earth", [
    [
        "path",
        {
            d: "M21.54 15H17a2 2 0 0 0-2 2v4.54",
            key: "1djwo0"
        }
    ],
    [
        "path",
        {
            d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
            key: "1tzkfa"
        }
    ],
    [
        "path",
        {
            d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
            key: "14pb5j"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ]
]);
;
 //# sourceMappingURL=earth.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/earth.js [app-client] (ecmascript) <export default as Earth>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Earth",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/earth.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eclipse.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Eclipse
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Eclipse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Eclipse", [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "path",
        {
            d: "M12 2a7 7 0 1 0 10 10",
            key: "1yuj32"
        }
    ]
]);
;
 //# sourceMappingURL=eclipse.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eclipse.js [app-client] (ecmascript) <export default as Eclipse>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Eclipse",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eclipse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eclipse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/lucide-react/dist/esm/icons/eclipse.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/node_modules/scheduler/cjs/scheduler.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function performWorkUntilDeadline() {
        needsPaint = !1;
        if (isMessageLoopRunning) {
            var currentTime = exports.unstable_now();
            startTime = currentTime;
            var hasMoreWork = !0;
            try {
                a: {
                    isHostCallbackScheduled = !1;
                    isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
                    isPerformingWork = !0;
                    var previousPriorityLevel = currentPriorityLevel;
                    try {
                        b: {
                            advanceTimers(currentTime);
                            for(currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());){
                                var callback = currentTask.callback;
                                if ("function" === typeof callback) {
                                    currentTask.callback = null;
                                    currentPriorityLevel = currentTask.priorityLevel;
                                    var continuationCallback = callback(currentTask.expirationTime <= currentTime);
                                    currentTime = exports.unstable_now();
                                    if ("function" === typeof continuationCallback) {
                                        currentTask.callback = continuationCallback;
                                        advanceTimers(currentTime);
                                        hasMoreWork = !0;
                                        break b;
                                    }
                                    currentTask === peek(taskQueue) && pop(taskQueue);
                                    advanceTimers(currentTime);
                                } else pop(taskQueue);
                                currentTask = peek(taskQueue);
                            }
                            if (null !== currentTask) hasMoreWork = !0;
                            else {
                                var firstTimer = peek(timerQueue);
                                null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
                                hasMoreWork = !1;
                            }
                        }
                        break a;
                    } finally{
                        currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
                    }
                    hasMoreWork = void 0;
                }
            } finally{
                hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
            }
        }
    }
    function push(heap, node) {
        var index = heap.length;
        heap.push(node);
        a: for(; 0 < index;){
            var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
            if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
            else break a;
        }
    }
    function peek(heap) {
        return 0 === heap.length ? null : heap[0];
    }
    function pop(heap) {
        if (0 === heap.length) return null;
        var first = heap[0], last = heap.pop();
        if (last !== first) {
            heap[0] = last;
            a: for(var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;){
                var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
                if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
                else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
                else break a;
            }
        }
        return first;
    }
    function compare(a, b) {
        var diff = a.sortIndex - b.sortIndex;
        return 0 !== diff ? diff : a.id - b.id;
    }
    function advanceTimers(currentTime) {
        for(var timer = peek(timerQueue); null !== timer;){
            if (null === timer.callback) pop(timerQueue);
            else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
            else break;
            timer = peek(timerQueue);
        }
    }
    function handleTimeout(currentTime) {
        isHostTimeoutScheduled = !1;
        advanceTimers(currentTime);
        if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
        else {
            var firstTimer = peek(timerQueue);
            null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
        }
    }
    function shouldYieldToHost() {
        return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
    }
    function requestHostTimeout(callback, ms) {
        taskTimeoutID = localSetTimeout(function() {
            callback(exports.unstable_now());
        }, ms);
    }
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    exports.unstable_now = void 0;
    if ("object" === typeof performance && "function" === typeof performance.now) {
        var localPerformance = performance;
        exports.unstable_now = function() {
            return localPerformance.now();
        };
    } else {
        var localDate = Date, initialTime = localDate.now();
        exports.unstable_now = function() {
            return localDate.now() - initialTime;
        };
    }
    var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null, isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
    if ("function" === typeof localSetImmediate) var schedulePerformWorkUntilDeadline = function() {
        localSetImmediate(performWorkUntilDeadline);
    };
    else if ("undefined" !== typeof MessageChannel) {
        var channel = new MessageChannel(), port = channel.port2;
        channel.port1.onmessage = performWorkUntilDeadline;
        schedulePerformWorkUntilDeadline = function() {
            port.postMessage(null);
        };
    } else schedulePerformWorkUntilDeadline = function() {
        localSetTimeout(performWorkUntilDeadline, 0);
    };
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(task) {
        task.callback = null;
    };
    exports.unstable_forceFrameRate = function(fps) {
        0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
        return currentPriorityLevel;
    };
    exports.unstable_next = function(eventHandler) {
        switch(currentPriorityLevel){
            case 1:
            case 2:
            case 3:
                var priorityLevel = 3;
                break;
            default:
                priorityLevel = currentPriorityLevel;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
            return eventHandler();
        } finally{
            currentPriorityLevel = previousPriorityLevel;
        }
    };
    exports.unstable_requestPaint = function() {
        needsPaint = !0;
    };
    exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
        switch(priorityLevel){
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                priorityLevel = 3;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
            return eventHandler();
        } finally{
            currentPriorityLevel = previousPriorityLevel;
        }
    };
    exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
        var currentTime = exports.unstable_now();
        "object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
        switch(priorityLevel){
            case 1:
                var timeout = -1;
                break;
            case 2:
                timeout = 250;
                break;
            case 5:
                timeout = 1073741823;
                break;
            case 4:
                timeout = 1e4;
                break;
            default:
                timeout = 5e3;
        }
        timeout = options + timeout;
        priorityLevel = {
            id: taskIdCounter++,
            callback: callback,
            priorityLevel: priorityLevel,
            startTime: options,
            expirationTime: timeout,
            sortIndex: -1
        };
        options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
        return priorityLevel;
    };
    exports.unstable_shouldYield = shouldYieldToHost;
    exports.unstable_wrapCallback = function(callback) {
        var parentPriorityLevel = currentPriorityLevel;
        return function() {
            var previousPriorityLevel = currentPriorityLevel;
            currentPriorityLevel = parentPriorityLevel;
            try {
                return callback.apply(this, arguments);
            } finally{
                currentPriorityLevel = previousPriorityLevel;
            }
        };
    };
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/node_modules/scheduler/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/node_modules/scheduler/cjs/scheduler.development.js [app-client] (ecmascript)");
}
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/node_modules/scheduler/cjs/scheduler.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function performWorkUntilDeadline() {
        needsPaint = !1;
        if (isMessageLoopRunning) {
            var currentTime = exports.unstable_now();
            startTime = currentTime;
            var hasMoreWork = !0;
            try {
                a: {
                    isHostCallbackScheduled = !1;
                    isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
                    isPerformingWork = !0;
                    var previousPriorityLevel = currentPriorityLevel;
                    try {
                        b: {
                            advanceTimers(currentTime);
                            for(currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());){
                                var callback = currentTask.callback;
                                if ("function" === typeof callback) {
                                    currentTask.callback = null;
                                    currentPriorityLevel = currentTask.priorityLevel;
                                    var continuationCallback = callback(currentTask.expirationTime <= currentTime);
                                    currentTime = exports.unstable_now();
                                    if ("function" === typeof continuationCallback) {
                                        currentTask.callback = continuationCallback;
                                        advanceTimers(currentTime);
                                        hasMoreWork = !0;
                                        break b;
                                    }
                                    currentTask === peek(taskQueue) && pop(taskQueue);
                                    advanceTimers(currentTime);
                                } else pop(taskQueue);
                                currentTask = peek(taskQueue);
                            }
                            if (null !== currentTask) hasMoreWork = !0;
                            else {
                                var firstTimer = peek(timerQueue);
                                null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
                                hasMoreWork = !1;
                            }
                        }
                        break a;
                    } finally{
                        currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
                    }
                    hasMoreWork = void 0;
                }
            } finally{
                hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
            }
        }
    }
    function push(heap, node) {
        var index = heap.length;
        heap.push(node);
        a: for(; 0 < index;){
            var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
            if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
            else break a;
        }
    }
    function peek(heap) {
        return 0 === heap.length ? null : heap[0];
    }
    function pop(heap) {
        if (0 === heap.length) return null;
        var first = heap[0], last = heap.pop();
        if (last !== first) {
            heap[0] = last;
            a: for(var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;){
                var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
                if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
                else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
                else break a;
            }
        }
        return first;
    }
    function compare(a, b) {
        var diff = a.sortIndex - b.sortIndex;
        return 0 !== diff ? diff : a.id - b.id;
    }
    function advanceTimers(currentTime) {
        for(var timer = peek(timerQueue); null !== timer;){
            if (null === timer.callback) pop(timerQueue);
            else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
            else break;
            timer = peek(timerQueue);
        }
    }
    function handleTimeout(currentTime) {
        isHostTimeoutScheduled = !1;
        advanceTimers(currentTime);
        if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
        else {
            var firstTimer = peek(timerQueue);
            null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
        }
    }
    function shouldYieldToHost() {
        return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
    }
    function requestHostTimeout(callback, ms) {
        taskTimeoutID = localSetTimeout(function() {
            callback(exports.unstable_now());
        }, ms);
    }
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    exports.unstable_now = void 0;
    if ("object" === typeof performance && "function" === typeof performance.now) {
        var localPerformance = performance;
        exports.unstable_now = function() {
            return localPerformance.now();
        };
    } else {
        var localDate = Date, initialTime = localDate.now();
        exports.unstable_now = function() {
            return localDate.now() - initialTime;
        };
    }
    var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null, isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
    if ("function" === typeof localSetImmediate) var schedulePerformWorkUntilDeadline = function() {
        localSetImmediate(performWorkUntilDeadline);
    };
    else if ("undefined" !== typeof MessageChannel) {
        var channel = new MessageChannel(), port = channel.port2;
        channel.port1.onmessage = performWorkUntilDeadline;
        schedulePerformWorkUntilDeadline = function() {
            port.postMessage(null);
        };
    } else schedulePerformWorkUntilDeadline = function() {
        localSetTimeout(performWorkUntilDeadline, 0);
    };
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(task) {
        task.callback = null;
    };
    exports.unstable_forceFrameRate = function(fps) {
        0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
        return currentPriorityLevel;
    };
    exports.unstable_next = function(eventHandler) {
        switch(currentPriorityLevel){
            case 1:
            case 2:
            case 3:
                var priorityLevel = 3;
                break;
            default:
                priorityLevel = currentPriorityLevel;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
            return eventHandler();
        } finally{
            currentPriorityLevel = previousPriorityLevel;
        }
    };
    exports.unstable_requestPaint = function() {
        needsPaint = !0;
    };
    exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
        switch(priorityLevel){
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                priorityLevel = 3;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
            return eventHandler();
        } finally{
            currentPriorityLevel = previousPriorityLevel;
        }
    };
    exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
        var currentTime = exports.unstable_now();
        "object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
        switch(priorityLevel){
            case 1:
                var timeout = -1;
                break;
            case 2:
                timeout = 250;
                break;
            case 5:
                timeout = 1073741823;
                break;
            case 4:
                timeout = 1e4;
                break;
            default:
                timeout = 5e3;
        }
        timeout = options + timeout;
        priorityLevel = {
            id: taskIdCounter++,
            callback: callback,
            priorityLevel: priorityLevel,
            startTime: options,
            expirationTime: timeout,
            sortIndex: -1
        };
        options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
        return priorityLevel;
    };
    exports.unstable_shouldYield = shouldYieldToHost;
    exports.unstable_wrapCallback = function(callback) {
        var parentPriorityLevel = currentPriorityLevel;
        return function() {
            var previousPriorityLevel = currentPriorityLevel;
            currentPriorityLevel = parentPriorityLevel;
            try {
                return callback.apply(this, arguments);
            } finally{
                currentPriorityLevel = previousPriorityLevel;
            }
        };
    };
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/node_modules/scheduler/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/node_modules/scheduler/cjs/scheduler.development.js [app-client] (ecmascript)");
}
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/makeUpdates.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EVENTS_NAMESPACE",
    ()=>EVENTS_NAMESPACE,
    "applyNodeProps",
    ()=>applyNodeProps,
    "toggleStrictMode",
    ()=>toggleStrictMode,
    "updatePicture",
    ()=>updatePicture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Global$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/konva/lib/Global.js [app-client] (ecmascript)");
;
const propsToSkip = {
    children: true,
    ref: true,
    key: true,
    style: true,
    forwardedRef: true,
    unstable_applyCache: true,
    unstable_applyDrawHitFromCache: true
};
let zIndexWarningShowed = false;
let dragWarningShowed = false;
const EVENTS_NAMESPACE = '.react-konva-event';
let useStrictMode = false;
function toggleStrictMode(value) {
    useStrictMode = value;
}
const DRAGGABLE_WARNING = `ReactKonva: You have a Konva node with draggable = true and position defined but no onDragMove or onDragEnd events are handled.
Position of a node will be changed during drag&drop, so you should update state of the react app as well.
Consider to add onDragMove or onDragEnd events.
For more info see: https://github.com/konvajs/react-konva/issues/256
`;
const Z_INDEX_WARNING = `ReactKonva: You are using "zIndex" attribute for a Konva node.
react-konva may get confused with ordering. Just define correct order of elements in your render function of a component.
For more info see: https://github.com/konvajs/react-konva/issues/194
`;
const EMPTY_PROPS = {};
function applyNodeProps(instance, props, oldProps = EMPTY_PROPS) {
    // don't use zIndex in react-konva
    if (!zIndexWarningShowed && 'zIndex' in props) {
        console.warn(Z_INDEX_WARNING);
        zIndexWarningShowed = true;
    }
    // check correct draggable usage
    if (!dragWarningShowed && props.draggable) {
        var hasPosition = props.x !== undefined || props.y !== undefined;
        var hasEvents = props.onDragEnd || props.onDragMove;
        if (hasPosition && !hasEvents) {
            console.warn(DRAGGABLE_WARNING);
            dragWarningShowed = true;
        }
    }
    // check old props
    // we need to unset properties that are not in new props
    // and remove all events
    for(var key in oldProps){
        if (propsToSkip[key]) {
            continue;
        }
        var isEvent = key.slice(0, 2) === 'on';
        var propChanged = oldProps[key] !== props[key];
        // if that is a changed event, we need to remove it
        if (isEvent && propChanged) {
            var eventName = key.substr(2).toLowerCase();
            if (eventName.substr(0, 7) === 'content') {
                eventName = 'content' + eventName.substr(7, 1).toUpperCase() + eventName.substr(8);
            }
            instance.off(eventName, oldProps[key]);
        }
        var toRemove = !props.hasOwnProperty(key);
        if (toRemove) {
            instance.setAttr(key, undefined);
        }
    }
    var strictUpdate = useStrictMode || props._useStrictMode;
    var updatedProps = {};
    var hasUpdates = false;
    const newEvents = {};
    for(var key in props){
        if (propsToSkip[key]) {
            continue;
        }
        var isEvent = key.slice(0, 2) === 'on';
        var toAdd = oldProps[key] !== props[key];
        if (isEvent && toAdd) {
            var eventName = key.substr(2).toLowerCase();
            if (eventName.substr(0, 7) === 'content') {
                eventName = 'content' + eventName.substr(7, 1).toUpperCase() + eventName.substr(8);
            }
            // check that event is not undefined
            if (props[key]) {
                newEvents[eventName] = props[key];
            }
        }
        if (!isEvent && (props[key] !== oldProps[key] || strictUpdate && props[key] !== instance.getAttr(key))) {
            hasUpdates = true;
            updatedProps[key] = props[key];
        }
    }
    if (hasUpdates) {
        instance.setAttrs(updatedProps);
        updatePicture(instance);
    }
    // subscribe to events AFTER we set attrs
    // we need it to fix https://github.com/konvajs/react-konva/issues/471
    // settings attrs may add events. Like "draggable: true" will add "mousedown" listener
    for(var eventName in newEvents){
        // first clear any existing listeners, it is required for strict mode
        instance.off(eventName + EVENTS_NAMESPACE);
        // then attach new one
        instance.on(eventName + EVENTS_NAMESPACE, newEvents[eventName]);
    }
}
function updatePicture(node) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Global$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Konva"].autoDrawEnabled) {
        var drawingNode = node.getLayer() || node.getStage();
        drawingNode && drawingNode.batchDraw();
    }
}
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaHostConfig.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HostTransitionContext",
    ()=>HostTransitionContext,
    "NotPendingTransition",
    ()=>NotPendingTransition,
    "afterActiveInstanceBlur",
    ()=>afterActiveInstanceBlur,
    "appendChild",
    ()=>appendChild,
    "appendChildToContainer",
    ()=>appendChildToContainer,
    "appendInitialChild",
    ()=>appendInitialChild,
    "beforeActiveInstanceBlur",
    ()=>beforeActiveInstanceBlur,
    "cancelTimeout",
    ()=>cancelTimeout,
    "clearContainer",
    ()=>clearContainer,
    "commitMount",
    ()=>commitMount,
    "commitTextUpdate",
    ()=>commitTextUpdate,
    "commitUpdate",
    ()=>commitUpdate,
    "createInstance",
    ()=>createInstance,
    "createTextInstance",
    ()=>createTextInstance,
    "detachDeletedInstance",
    ()=>detachDeletedInstance,
    "finalizeInitialChildren",
    ()=>finalizeInitialChildren,
    "getChildHostContext",
    ()=>getChildHostContext,
    "getCurrentEventPriority",
    ()=>getCurrentEventPriority,
    "getCurrentUpdatePriority",
    ()=>getCurrentUpdatePriority,
    "getInstanceFromNode",
    ()=>getInstanceFromNode,
    "getInstanceFromScope",
    ()=>getInstanceFromScope,
    "getPublicInstance",
    ()=>getPublicInstance,
    "getRootHostContext",
    ()=>getRootHostContext,
    "hideInstance",
    ()=>hideInstance,
    "hideTextInstance",
    ()=>hideTextInstance,
    "insertBefore",
    ()=>insertBefore,
    "insertInContainerBefore",
    ()=>insertInContainerBefore,
    "isPrimaryRenderer",
    ()=>isPrimaryRenderer,
    "maySuspendCommit",
    ()=>maySuspendCommit,
    "noTimeout",
    ()=>noTimeout,
    "preloadInstance",
    ()=>preloadInstance,
    "prepareForCommit",
    ()=>prepareForCommit,
    "preparePortalMount",
    ()=>preparePortalMount,
    "prepareScopeUpdate",
    ()=>prepareScopeUpdate,
    "prepareUpdate",
    ()=>prepareUpdate,
    "removeChild",
    ()=>removeChild,
    "removeChildFromContainer",
    ()=>removeChildFromContainer,
    "requestPostPaintCallback",
    ()=>requestPostPaintCallback,
    "resetAfterCommit",
    ()=>resetAfterCommit,
    "resetFormInstance",
    ()=>resetFormInstance,
    "resetTextContent",
    ()=>resetTextContent,
    "resolveEventTimeStamp",
    ()=>resolveEventTimeStamp,
    "resolveEventType",
    ()=>resolveEventType,
    "resolveUpdatePriority",
    ()=>resolveUpdatePriority,
    "scheduleMicrotask",
    ()=>scheduleMicrotask,
    "scheduleTimeout",
    ()=>scheduleTimeout,
    "setCurrentUpdatePriority",
    ()=>setCurrentUpdatePriority,
    "shouldAttemptEagerTransition",
    ()=>shouldAttemptEagerTransition,
    "shouldDeprioritizeSubtree",
    ()=>shouldDeprioritizeSubtree,
    "shouldSetTextContent",
    ()=>shouldSetTextContent,
    "startSuspendingCommit",
    ()=>startSuspendingCommit,
    "supportsHydration",
    ()=>supportsHydration,
    "supportsMicrotasks",
    ()=>supportsMicrotasks,
    "supportsMutation",
    ()=>supportsMutation,
    "supportsPersistence",
    ()=>supportsPersistence,
    "suspendInstance",
    ()=>suspendInstance,
    "trackSchedulerEvent",
    ()=>trackSchedulerEvent,
    "unhideInstance",
    ()=>unhideInstance,
    "unhideTextInstance",
    ()=>unhideTextInstance,
    "waitForCommitToBeReady",
    ()=>waitForCommitToBeReady,
    "warnsIfNotActing",
    ()=>warnsIfNotActing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/konva/lib/Core.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/makeUpdates.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$node_modules$2f$scheduler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/node_modules/scheduler/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/constants.js [app-client] (ecmascript)");
;
;
;
;
;
const NO_CONTEXT = {};
const UPDATE_SIGNAL = {};
// for react-spring capability
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].Node.prototype._applyProps = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyNodeProps"];
// let currentUpdatePriority: number = NoEventPriority;
let currentUpdatePriority = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DefaultEventPriority"];
function appendInitialChild(parentInstance, child) {
    if (typeof child === 'string') {
        // Noop for string children of Text (eg <Text>foo</Text>)
        console.error(`Do not use plain text as child of Konva.Node. You are using text: ${child}`);
        return;
    }
    parentInstance.add(child);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function createInstance(type, props, internalInstanceHandle) {
    let NodeClass = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"][type];
    if (!NodeClass) {
        console.error(`Konva has no node with the type ${type}. Group will be used instead. If you use minimal version of react-konva, just import required nodes into Konva: "import "konva/lib/shapes/${type}"  If you want to render DOM elements as part of canvas tree take a look into this demo: https://konvajs.github.io/docs/react/DOM_Portal.html`);
        NodeClass = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].Group;
    }
    // we need to split props into events and non events
    // we we can pass non events into constructor directly
    // that way the performance should be better
    // we we apply change "applyNodeProps"
    // then it will trigger change events on first run
    // but we don't need them!
    const propsWithoutEvents = {};
    const propsWithOnlyEvents = {};
    for(var key in props){
        // ignore ref
        if (key === 'ref') {
            continue;
        }
        var isEvent = key.slice(0, 2) === 'on';
        if (isEvent) {
            propsWithOnlyEvents[key] = props[key];
        } else {
            propsWithoutEvents[key] = props[key];
        }
    }
    const instance = new NodeClass(propsWithoutEvents);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyNodeProps"])(instance, propsWithOnlyEvents);
    return instance;
}
function createTextInstance(text, rootContainerInstance, internalInstanceHandle) {
    console.error(`Text components are not supported for now in ReactKonva. Your text is: "${text}"`);
}
function finalizeInitialChildren(domElement, type, props) {
    return false;
}
function getPublicInstance(instance) {
    return instance;
}
function prepareForCommit() {
    return null;
}
function preparePortalMount() {
    return null;
}
function prepareUpdate(domElement, type, oldProps, newProps) {
    return UPDATE_SIGNAL;
}
function resetAfterCommit() {
// Noop
}
function resetTextContent(domElement) {
// Noop
}
function shouldDeprioritizeSubtree(type, props) {
    return false;
}
function getRootHostContext() {
    return NO_CONTEXT;
}
function getChildHostContext() {
    return NO_CONTEXT;
}
const scheduleTimeout = setTimeout;
const cancelTimeout = clearTimeout;
const supportsMicrotasks = true;
const scheduleMicrotask = (fn)=>{
    fn();
};
const noTimeout = -1;
function shouldSetTextContent(type, props) {
    return false;
}
const isPrimaryRenderer = false;
const warnsIfNotActing = false;
const supportsMutation = true;
const supportsPersistence = false;
const supportsHydration = false;
function appendChild(parentInstance, child) {
    if (child.parent === parentInstance) {
        child.moveToTop();
    } else {
        parentInstance.add(child);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function appendChildToContainer(parentInstance, child) {
    if (child.parent === parentInstance) {
        child.moveToTop();
    } else {
        parentInstance.add(child);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function insertBefore(parentInstance, child, beforeChild) {
    // child._remove() will not stop dragging
    // but child.remove() will stop it, but we don't need it
    // removing will reset zIndexes
    child._remove();
    parentInstance.add(child);
    child.setZIndex(beforeChild.getZIndex());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function insertInContainerBefore(parentInstance, child, beforeChild) {
    insertBefore(parentInstance, child, beforeChild);
}
function removeChild(parentInstance, child) {
    child.destroy();
    child.off(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVENTS_NAMESPACE"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function removeChildFromContainer(parentInstance, child) {
    child.destroy();
    child.off(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVENTS_NAMESPACE"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(parentInstance);
}
function commitTextUpdate(textInstance, oldText, newText) {
    console.error(`Text components are not yet supported in ReactKonva. You text is: "${newText}"`);
}
function commitMount(instance, type, newProps) {
// Noop
}
function commitUpdate(instance, type, oldProps, newProps) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyNodeProps"])(instance, newProps, oldProps);
}
function hideInstance(instance) {
    instance.hide();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePicture"])(instance);
}
function hideTextInstance(textInstance) {
// Noop
}
function unhideInstance(instance, props) {
    if (props.visible == null || props.visible) {
        instance.show();
    }
}
function unhideTextInstance(textInstance, text) {
// Noop
}
function clearContainer(container) {
// Noop
}
function detachDeletedInstance() {}
function getInstanceFromNode() {
    return null;
}
function beforeActiveInstanceBlur() {}
function afterActiveInstanceBlur() {}
function getCurrentEventPriority() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DefaultEventPriority"];
}
function prepareScopeUpdate() {}
function getInstanceFromScope() {
    return null;
}
function setCurrentUpdatePriority(newPriority) {
    currentUpdatePriority = newPriority;
}
function getCurrentUpdatePriority() {
    return currentUpdatePriority;
}
function resolveUpdatePriority() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DiscreteEventPriority"];
}
function shouldAttemptEagerTransition() {
    return false;
}
function trackSchedulerEvent() {}
function resolveEventType() {
    return null;
}
function resolveEventTimeStamp() {
    return -1.1;
}
function requestPostPaintCallback() {}
function maySuspendCommit() {
    return false;
}
function preloadInstance() {
    return true;
}
function startSuspendingCommit() {}
function suspendInstance() {}
function waitForCommitToBeReady() {
    return null;
}
const NotPendingTransition = null;
const HostTransitionContext = /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createContext(null);
function resetFormInstance() {}
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaHostConfig.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HostTransitionContext",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["HostTransitionContext"],
    "NotPendingTransition",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["NotPendingTransition"],
    "afterActiveInstanceBlur",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["afterActiveInstanceBlur"],
    "appendChild",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["appendChild"],
    "appendChildToContainer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["appendChildToContainer"],
    "appendInitialChild",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["appendInitialChild"],
    "beforeActiveInstanceBlur",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["beforeActiveInstanceBlur"],
    "cancelTimeout",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cancelTimeout"],
    "clearContainer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["clearContainer"],
    "commitMount",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["commitMount"],
    "commitTextUpdate",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["commitTextUpdate"],
    "commitUpdate",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["commitUpdate"],
    "createInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createInstance"],
    "createTextInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createTextInstance"],
    "detachDeletedInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["detachDeletedInstance"],
    "finalizeInitialChildren",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["finalizeInitialChildren"],
    "getChildHostContext",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getChildHostContext"],
    "getCurrentEventPriority",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCurrentEventPriority"],
    "getCurrentUpdatePriority",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCurrentUpdatePriority"],
    "getInstanceFromNode",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getInstanceFromNode"],
    "getInstanceFromScope",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getInstanceFromScope"],
    "getPublicInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getPublicInstance"],
    "getRootHostContext",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getRootHostContext"],
    "hideInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hideInstance"],
    "hideTextInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hideTextInstance"],
    "idlePriority",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$node_modules$2f$scheduler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unstable_IdlePriority"],
    "insertBefore",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["insertBefore"],
    "insertInContainerBefore",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["insertInContainerBefore"],
    "isPrimaryRenderer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isPrimaryRenderer"],
    "maySuspendCommit",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["maySuspendCommit"],
    "noTimeout",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["noTimeout"],
    "now",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$node_modules$2f$scheduler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unstable_now"],
    "preloadInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["preloadInstance"],
    "prepareForCommit",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["prepareForCommit"],
    "preparePortalMount",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["preparePortalMount"],
    "prepareScopeUpdate",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["prepareScopeUpdate"],
    "prepareUpdate",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["prepareUpdate"],
    "removeChild",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["removeChild"],
    "removeChildFromContainer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["removeChildFromContainer"],
    "requestPostPaintCallback",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["requestPostPaintCallback"],
    "resetAfterCommit",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resetAfterCommit"],
    "resetFormInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resetFormInstance"],
    "resetTextContent",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resetTextContent"],
    "resolveEventTimeStamp",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveEventTimeStamp"],
    "resolveEventType",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveEventType"],
    "resolveUpdatePriority",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveUpdatePriority"],
    "run",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$node_modules$2f$scheduler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unstable_runWithPriority"],
    "scheduleMicrotask",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["scheduleMicrotask"],
    "scheduleTimeout",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["scheduleTimeout"],
    "setCurrentUpdatePriority",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["setCurrentUpdatePriority"],
    "shouldAttemptEagerTransition",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["shouldAttemptEagerTransition"],
    "shouldDeprioritizeSubtree",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["shouldDeprioritizeSubtree"],
    "shouldSetTextContent",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["shouldSetTextContent"],
    "startSuspendingCommit",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["startSuspendingCommit"],
    "supportsHydration",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["supportsHydration"],
    "supportsMicrotasks",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["supportsMicrotasks"],
    "supportsMutation",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["supportsMutation"],
    "supportsPersistence",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["supportsPersistence"],
    "suspendInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["suspendInstance"],
    "trackSchedulerEvent",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["trackSchedulerEvent"],
    "unhideInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["unhideInstance"],
    "unhideTextInstance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["unhideTextInstance"],
    "waitForCommitToBeReady",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["waitForCommitToBeReady"],
    "warnsIfNotActing",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["warnsIfNotActing"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaHostConfig.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$node_modules$2f$scheduler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/node_modules/scheduler/index.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaCore.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Arc",
    ()=>Arc,
    "Arrow",
    ()=>Arrow,
    "Circle",
    ()=>Circle,
    "Ellipse",
    ()=>Ellipse,
    "FastLayer",
    ()=>FastLayer,
    "Group",
    ()=>Group,
    "Image",
    ()=>Image,
    "KonvaRenderer",
    ()=>KonvaRenderer,
    "Label",
    ()=>Label,
    "Layer",
    ()=>Layer,
    "Line",
    ()=>Line,
    "Path",
    ()=>Path,
    "Rect",
    ()=>Rect,
    "RegularPolygon",
    ()=>RegularPolygon,
    "Ring",
    ()=>Ring,
    "Shape",
    ()=>Shape,
    "Sprite",
    ()=>Sprite,
    "Stage",
    ()=>Stage,
    "Star",
    ()=>Star,
    "Tag",
    ()=>Tag,
    "Text",
    ()=>Text,
    "TextPath",
    ()=>TextPath,
    "Transformer",
    ()=>Transformer,
    "Wedge",
    ()=>Wedge,
    "useStrictMode",
    ()=>useStrictMode,
    "version",
    ()=>version
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/konva/lib/Core.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-reconciler/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaHostConfig.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaHostConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/makeUpdates.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$its$2d$fine$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/its-fine/dist/index.js [app-client] (ecmascript)");
/**
 * Based on ReactArt.js
 * Copyright (c) 2017-present Lavrenov Anton.
 * All rights reserved.
 *
 * MIT
 */ 'use strict';
;
if (__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].version.indexOf('19') === -1) {
    throw new Error('react-konva version 19 is only compatible with React 19. Make sure to have the last version of react-konva and react or downgrade react-konva to version 18.');
}
;
;
;
;
;
;
function usePrevious(value) {
    const ref = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef({});
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useLayoutEffect({
        "usePrevious.useLayoutEffect": ()=>{
            ref.current = value;
        }
    }["usePrevious.useLayoutEffect"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useLayoutEffect({
        "usePrevious.useLayoutEffect": ()=>{
            return ({
                "usePrevious.useLayoutEffect": ()=>{
                    // when using suspense it is possible that stage is unmounted
                    // but React still keep component ref
                    // in that case we need to manually flush props
                    // we have a special test for that
                    ref.current = {};
                }
            })["usePrevious.useLayoutEffect"];
        }
    }["usePrevious.useLayoutEffect"], []);
    return ref.current;
}
const useIsReactStrictMode = ()=>{
    const memoCount = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef(0);
    // in strict mode, memo will be called twice
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useMemo({
        "useIsReactStrictMode.useMemo": ()=>{
            memoCount.current++;
        }
    }["useIsReactStrictMode.useMemo"], []);
    return memoCount.current > 1;
};
const StageWrap = (props)=>{
    const container = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef(null);
    const stage = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef(null);
    const fiberRef = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef(null);
    const oldProps = usePrevious(props);
    const Bridge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$its$2d$fine$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContextBridge"])();
    const pendingDestroy = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useRef(null);
    const _setRef = (stage)=>{
        const { forwardedRef } = props;
        if (!forwardedRef) {
            return;
        }
        if (typeof forwardedRef === 'function') {
            forwardedRef(stage);
        } else {
            forwardedRef.current = stage;
        }
    };
    const isStrictMode = useIsReactStrictMode();
    const destroyStage = ()=>{
        _setRef(null);
        KonvaRenderer.updateContainer(null, fiberRef.current, null);
        stage.current?.destroy();
        stage.current = null;
    };
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useLayoutEffect({
        "StageWrap.useLayoutEffect": ()=>{
            // Cancel any pending destruction (happens during re-ordering in strict mode)
            if (pendingDestroy.current) {
                clearTimeout(pendingDestroy.current);
                pendingDestroy.current = null;
            }
            // If stage already exists (re-ordering scenario), reuse it
            if (stage.current) {
                _setRef(stage.current);
            } else {
                stage.current = new __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$Core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].Stage({
                    width: props.width,
                    height: props.height,
                    container: container.current
                });
                _setRef(stage.current);
                // @ts-ignore
                fiberRef.current = KonvaRenderer.createContainer(stage.current, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConcurrentRoot"], null, false, null, '', console.error, console.error, console.error, null);
                KonvaRenderer.updateContainer(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Bridge, {}, props.children), fiberRef.current, null, {
                    "StageWrap.useLayoutEffect": ()=>{}
                }["StageWrap.useLayoutEffect"]);
            }
            return ({
                "StageWrap.useLayoutEffect": ()=>{
                    if (isStrictMode) {
                        // Delay destruction to allow cancellation on remount
                        pendingDestroy.current = setTimeout(destroyStage, 0);
                    } else {
                        destroyStage();
                    }
                }
            })["StageWrap.useLayoutEffect"];
        }
    }["StageWrap.useLayoutEffect"], []);
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useLayoutEffect({
        "StageWrap.useLayoutEffect": ()=>{
            _setRef(stage.current);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyNodeProps"])(stage.current, props, oldProps);
            KonvaRenderer.updateContainer(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Bridge, {}, props.children), fiberRef.current, null);
        }
    }["StageWrap.useLayoutEffect"]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement('div', {
        ref: container,
        id: props.id,
        accessKey: props.accessKey,
        className: props.className,
        role: props.role,
        style: props.style,
        tabIndex: props.tabIndex,
        title: props.title
    });
};
const Layer = 'Layer';
const FastLayer = 'FastLayer';
const Group = 'Group';
const Label = 'Label';
const Rect = 'Rect';
const Circle = 'Circle';
const Ellipse = 'Ellipse';
const Wedge = 'Wedge';
const Line = 'Line';
const Sprite = 'Sprite';
const Image = 'Image';
const Text = 'Text';
const TextPath = 'TextPath';
const Star = 'Star';
const Ring = 'Ring';
const Arc = 'Arc';
const Tag = 'Tag';
const Path = 'Path';
const RegularPolygon = 'RegularPolygon';
const Arrow = 'Arrow';
const Shape = 'Shape';
const Transformer = 'Transformer';
const version = '19.2.1';
const KonvaRenderer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$reconciler$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaHostConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__);
const Stage = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].forwardRef((props, ref)=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$its$2d$fine$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiberProvider"], {}, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(StageWrap, {
        ...props,
        forwardedRef: ref
    }));
});
const useStrictMode = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$makeUpdates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleStrictMode"];
;
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonva.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$konva$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/konva/lib/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaCore.js [app-client] (ecmascript) <locals>");
/**
 * Based on ReactArt.js
 * Copyright (c) 2017-present Lavrenov Anton.
 * All rights reserved.
 *
 * MIT
 */ 'use strict';
;
;
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaCore.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Arc",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Arc"],
    "Arrow",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Arrow"],
    "Circle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Circle"],
    "Ellipse",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Ellipse"],
    "FastLayer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["FastLayer"],
    "Group",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Group"],
    "Image",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Image"],
    "KonvaRenderer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["KonvaRenderer"],
    "Label",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Label"],
    "Layer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Layer"],
    "Line",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Line"],
    "Path",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Path"],
    "Rect",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Rect"],
    "RegularPolygon",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RegularPolygon"],
    "Ring",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Ring"],
    "Shape",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Shape"],
    "Sprite",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Sprite"],
    "Stage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Stage"],
    "Star",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Star"],
    "Tag",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Tag"],
    "Text",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Text"],
    "TextPath",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TextPath"],
    "Transformer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Transformer"],
    "Wedge",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Wedge"],
    "useContextBridge",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$its$2d$fine$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContextBridge"],
    "useStrictMode",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useStrictMode"],
    "version",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["version"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$react$2d$konva$2f$es$2f$ReactKonvaCore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/react-konva/es/ReactKonvaCore.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$its$2d$fine$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/its-fine/dist/index.js [app-client] (ecmascript)");
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/its-fine/dist/index.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FiberProvider",
    ()=>m,
    "traverseFiber",
    ()=>i,
    "useContainer",
    ()=>w,
    "useContextBridge",
    ()=>x,
    "useContextMap",
    ()=>h,
    "useFiber",
    ()=>c,
    "useNearestChild",
    ()=>v,
    "useNearestParent",
    ()=>y
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
const f = /* @__PURE__ */ (()=>{
    var e, t;
    return typeof window != "undefined" && (((e = window.document) == null ? void 0 : e.createElement) || ((t = window.navigator) == null ? void 0 : t.product) === "ReactNative");
})() ? __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"];
function i(e, t, r) {
    if (!e) return;
    if (r(e) === !0) return e;
    let n = t ? e.return : e.child;
    for(; n;){
        const u = i(n, t, r);
        if (u) return u;
        n = t ? null : n.sibling;
    }
}
function l(e) {
    try {
        return Object.defineProperties(e, {
            _currentRenderer: {
                get () {
                    return null;
                },
                set () {}
            },
            _currentRenderer2: {
                get () {
                    return null;
                },
                set () {}
            }
        });
    } catch (t) {
        return e;
    }
}
const a = /* @__PURE__ */ l(/* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](null));
class m extends __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    render() {
        return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](a.Provider, {
            value: this._reactInternals
        }, this.props.children);
    }
}
function c() {
    const e = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](a);
    if (e === null) throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]();
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "c.useMemo": ()=>{
            for (const n of [
                e,
                e == null ? void 0 : e.alternate
            ]){
                if (!n) continue;
                const u = i(n, !1, {
                    "c.useMemo.u": (d)=>{
                        let s = d.memoizedState;
                        for(; s;){
                            if (s.memoizedState === t) return !0;
                            s = s.next;
                        }
                    }
                }["c.useMemo.u"]);
                if (u) return u;
            }
        }
    }["c.useMemo"], [
        e,
        t
    ]);
}
function w() {
    const e = c(), t = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "w.useMemo[t]": ()=>i(e, !0, {
                "w.useMemo[t]": (r)=>{
                    var n;
                    return ((n = r.stateNode) == null ? void 0 : n.containerInfo) != null;
                }
            }["w.useMemo[t]"])
    }["w.useMemo[t]"], [
        e
    ]);
    return t == null ? void 0 : t.stateNode.containerInfo;
}
function v(e) {
    const t = c(), r = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](void 0);
    return f(()=>{
        var n;
        r.current = (n = i(t, !1, (u)=>typeof u.type == "string" && (e === void 0 || u.type === e))) == null ? void 0 : n.stateNode;
    }, [
        t
    ]), r;
}
function y(e) {
    const t = c(), r = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](void 0);
    return f(()=>{
        var n;
        r.current = (n = i(t, !0, (u)=>typeof u.type == "string" && (e === void 0 || u.type === e))) == null ? void 0 : n.stateNode;
    }, [
        t
    ]), r;
}
const p = Symbol.for("react.context"), b = (e)=>e !== null && typeof e == "object" && "$$typeof" in e && e.$$typeof === p;
function h() {
    const e = c(), [t] = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "h.useState": ()=>/* @__PURE__ */ new Map()
    }["h.useState"]);
    t.clear();
    let r = e;
    for(; r;){
        const n = r.type;
        b(n) && n !== a && !t.has(n) && t.set(n, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"](l(n))), r = r.return;
    }
    return t;
}
function x() {
    const e = h();
    return __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "x.useMemo": ()=>Array.from(e.keys()).reduce({
                "x.useMemo": (t, r)=>({
                        "x.useMemo": (n)=>/* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](t, null, /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](r.Provider, {
                                ...n,
                                value: e.get(r)
                            }))
                    })["x.useMemo"]
            }["x.useMemo"], {
                "x.useMemo": (t)=>/* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Documents$2f$software$2d$project__work$2d2f$final__login__page$2f$cyber$2d$astronaut$2d$login$2d$main$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](m, {
                        ...t
                    })
            }["x.useMemo"])
    }["x.useMemo"], [
        e
    ]);
}
;
 //# sourceMappingURL=index.js.map
}),
"[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/use-image/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

var React = __turbopack_context__.r("[project]/OneDrive/Documents/software-project work-/final login page/cyber-astronaut-login-main/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
module.exports = function useImage(url, crossOrigin, referrerpolicy) {
    // lets use refs for image and status
    // so we can update them during render
    // to have instant update in status/image when new data comes in
    const statusRef = React.useRef('loading');
    const imageRef = React.useRef();
    // we are not going to use token
    // but we need to just to trigger state update
    const [_, setStateToken] = React.useState(0);
    // keep track of old props to trigger changes
    const oldUrl = React.useRef();
    const oldCrossOrigin = React.useRef();
    const oldReferrerPolicy = React.useRef();
    if (oldUrl.current !== url || oldCrossOrigin.current !== crossOrigin || oldReferrerPolicy.current !== referrerpolicy) {
        statusRef.current = 'loading';
        imageRef.current = undefined;
        oldUrl.current = url;
        oldCrossOrigin.current = crossOrigin;
        oldReferrerPolicy.current = referrerpolicy;
    }
    React.useLayoutEffect({
        "useImage.useLayoutEffect": function() {
            if (!url) return;
            var img = document.createElement('img');
            function onload() {
                img// in Polotno app I found a case when loaded image was not rendered correctly at the first attempt
                // I found that decoding it manually fixes the issue
                // also it may be good idea decode it that way, so the work is done in the background
                // and we don't block the main thread
                // in context of canvas rendering, large images is a common case
                .decode()// catch and ignore decode errors because decode may fail but still will render just fine with drawImage on canvas.
                // I got that case with very large image and chrome
                .catch({
                    "useImage.useLayoutEffect.onload": ()=>{
                    // Intentionally ignore decode errors - image can still render fine on canvas
                    }
                }["useImage.useLayoutEffect.onload"]).finally({
                    "useImage.useLayoutEffect.onload": ()=>{
                        statusRef.current = 'loaded';
                        imageRef.current = img;
                        setStateToken(Math.random());
                    }
                }["useImage.useLayoutEffect.onload"]);
            }
            function onerror() {
                statusRef.current = 'failed';
                imageRef.current = undefined;
                setStateToken(Math.random());
            }
            img.addEventListener('load', onload);
            img.addEventListener('error', onerror);
            crossOrigin && (img.crossOrigin = crossOrigin);
            referrerpolicy && (img.referrerPolicy = referrerpolicy);
            img.src = url;
            return function cleanup() {
                img.removeEventListener('load', onload);
                img.removeEventListener('error', onerror);
            };
        }
    }["useImage.useLayoutEffect"], [
        url,
        crossOrigin,
        referrerpolicy
    ]);
    // return array because it is better to use in case of several useImage hooks
    // const [background, backgroundStatus] = useImage(url1);
    // const [patter] = useImage(url2);
    return [
        imageRef.current,
        statusRef.current
    ];
};
}),
]);

//# sourceMappingURL=618a6_5dd2b88c._.js.map