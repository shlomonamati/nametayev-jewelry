// \0rolldown/runtime.js
var o = Object.create, c = Object.defineProperty, g = Object.getOwnPropertyDescriptor, _e = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of _e(t)) !a.call(e, i) && i !== n && (r = g(t, i), c(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, t = (e, t, n) => (n = e == null ? {} : o(i(e)), s(t || !e || !e.__esModule || !a.call(e, "default") ? c(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), 
// node_modules/react/cjs/react.production.js
l = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	function y() {}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function ee(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var E = /\/+/g;
	function D(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function ne(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ne(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + D(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(E, "$&/") + "/"), ne(o, r, i, "", function(e) {
			return e;
		})) : o != null && (te(o) && (o = function(e, t) {
			return ee(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(E, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + D(a, u), c += ne(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + D(a, u++), c += ne(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ne(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function O(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ne(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function re(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var k = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ie(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, k);
		} catch (e) {
			k(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function ae(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ie(ae.bind(null, e));
	}
	var oe = {
		map: O,
		forEach: function(e, t, n) {
			O(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return O(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return O(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!te(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = oe, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = ae, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ee(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return ee(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = te, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: re
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ie, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), 
// node_modules/react/index.js
u = /* @__PURE__ */ e(((e, t) => {
	t.exports = l();
})), 
// node_modules/scheduler/cjs/scheduler.production.js
d = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, E());
			else {
				var t = n(l);
				t !== null && O(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function ee() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function te() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ee());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && O(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? E() : S = !1;
			}
		}
	}
	var E;
	if (typeof y == "function") E = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var D = new MessageChannel(), ne = D.port2;
		D.port1.onmessage = te, E = function() {
			ne.postMessage(null);
		};
	} else E = function() {
		_(te, 0);
	};
	function O(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, O(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, E()))), r;
	}, e.unstable_shouldYield = ee, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
f = /* @__PURE__ */ e(((e, t) => {
	t.exports = d();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
p = /* @__PURE__ */ e(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
m = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
h = /* @__PURE__ */ e(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = l(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function d(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && d(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function h(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function g(e) {
		var t = [null, null], n = p(e);
		return n === null || _(t, e, n.child, { foundSelf: !1 }), t;
	}
	function _(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && _(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function v(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var y = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (y = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (y = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function w(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var T = Object.assign, ee = Symbol.for("react.element"), te = Symbol.for("react.transitional.element"), E = Symbol.for("react.portal"), D = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), re = Symbol.for("react.consumer"), k = Symbol.for("react.context"), ie = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), oe = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), ce = Symbol.for("react.lazy"), le = Symbol.for("react.activity"), ue = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), fe = Symbol.for("react.view_transition"), pe = Symbol.for("react.recoverable"), me = Symbol.iterator;
	function A(e) {
		return typeof e != "object" || !e ? null : typeof (e = me && e[me] || e["@@iterator"]) == "function" ? e : null;
	}
	var he = Symbol.for("react.client.reference");
	function ge(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === he ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case D: return "Fragment";
			case O: return "Profiler";
			case ne: return "StrictMode";
			case ae: return "Suspense";
			case oe: return "SuspenseList";
			case le: return "Activity";
			case fe: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case E: return "Portal";
			case k: return e.displayName || "Context";
			case re: return (e._context.displayName || "Context") + ".Consumer";
			case ie:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case se: return (t = e.displayName || null) === null ? ge(e.type) || "Memo" : t;
			case ce:
				t = e._payload, e = e._init;
				try {
					return ge(e(t));
				} catch {}
		}
		return null;
	}
	var _e = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ye = [], be = -1;
	function xe(e) {
		return { current: e };
	}
	function N(e) {
		0 > be || (e.current = ye[be], ye[be] = null, be--);
	}
	function P(e, t) {
		be++, ye[be] = e.current, e.current = t;
	}
	var Se = xe(null), Ce = xe(null), we = xe(null), Te = xe(null);
	function Ee(e, t) {
		switch (P(we, t), P(Ce, e), P(Se, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		N(Se), P(Se, e);
	}
	function et() {
		N(Se), N(Ce), N(we);
	}
	function tt(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, P(Te, e)), t = Se.current;
		var n = _6(t, e.type);
		t !== n && (P(Ce, e), P(Se, n));
	}
	function nt(e) {
		Ce.current === e && (N(Se), N(Ce)), Te.current === e && (N(Te), Cx._currentValue = ve);
	}
	var rt, it;
	function F(e) {
		if (rt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			rt = t && t[1] || "", it = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + rt + e + it;
	}
	var at = !1;
	function ot(e, t) {
		if (!e || at) return "";
		at = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			at = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? F(n) : "";
	}
	function I(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return F(e.type);
			case 16: return F("Lazy");
			case 13: return e.child !== t && t !== null ? F("Suspense Fallback") : F("Suspense");
			case 19: return F("SuspenseList");
			case 0:
			case 15: return ot(e.type, !1);
			case 11: return ot(e.type.render, !1);
			case 1: return ot(e.type, !0);
			case 31: return F("Activity");
			case 30: return F("ViewTransition");
			default: return "";
		}
	}
	function st(e) {
		try {
			var t = "", n = null;
			do
				t += I(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ct = Object.prototype.hasOwnProperty, lt = t.unstable_scheduleCallback, ut = t.unstable_cancelCallback, dt = t.unstable_shouldYield, ft = t.unstable_requestPaint, pt = t.unstable_now, mt = t.unstable_getCurrentPriorityLevel, ht = t.unstable_ImmediatePriority, gt = t.unstable_UserBlockingPriority, _t = t.unstable_NormalPriority, vt = t.unstable_LowPriority, yt = t.unstable_IdlePriority, bt = t.log, xt = t.unstable_setDisableYieldValue, St = null, L = null;
	function R(e) {
		if (typeof bt == "function" && xt(e), L && typeof L.setStrictMode == "function") try {
			L.setStrictMode(St, e);
		} catch {}
	}
	var Ct = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (wt(e) / Tt | 0) | 0;
	}, wt = Math.log, Tt = Math.LN2, Et = 256, en = 262144, tn = 4194304;
	function nn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function rn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = nn(n)) : i = nn(o) : i = nn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = nn(n)) : i = nn(o) : i = nn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function an(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function on(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function sn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function cn() {
		var e = tn;
		return !((tn <<= 1) & 62914560) && (tn = 4194304), e;
	}
	function ln(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function un(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function dn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function fn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function pn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : mn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function mn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function hn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function gn() {
		var e = M.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function _n(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var vn = Math.random().toString(36).slice(2), yn = "__reactFiber$" + vn, bn = "__reactProps$" + vn, xn = "__reactContainer$" + vn, Sn = "__reactEvents$" + vn, Cn = "__reactListeners$" + vn, wn = "__reactHandles$" + vn, Tn = "__reactResources$" + vn, En = "__reactMarker$" + vn, z = "__reactLoad$" + vn;
	function er(e) {
		delete e[yn], delete e[bn], delete e[Cn], delete e[wn];
	}
	function tr(e) {
		var t;
		if (t = e[yn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[xn] || n[yn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[yn]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function nr(e) {
		if (e = e[yn] || e[xn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function rr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function ir(e) {
		var t = e[Tn];
		return t ||= e[Tn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function ar(e) {
		e[En] = !0;
	}
	function or(e) {
		e[z] = void 0;
	}
	var sr = /* @__PURE__ */ new Set(), cr = {};
	function lr(e, t) {
		ur(e, t), ur(e + "Capture", t);
	}
	function ur(e, t) {
		for (cr[e] = t, e = 0; e < t.length; e++) sr.add(t[e]);
	}
	var dr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), fr = {}, pr = {}, B = !1;
	function mr() {
		var e = B;
		return B = !1, e;
	}
	function hr(e, t, n) {
		if (ct.call(pr, t) || !ct.call(fr, t) && (dr.test(t) ? pr[t] = !0 : (fr[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function gr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function _r(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function vr(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function yr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function br(e) {
		if (!e._valueTracker) {
			var t = yr(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function xr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = yr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var Sr = /[\n"\\]/g;
	function Cr(e) {
		return e.replace(Sr, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function wr(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + vr(t)) : e.value !== "" + vr(t) && (e.value = "" + vr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Er(e, vr(n)) : o === "number" && e.value == t ? Er(e, vr(e.value)) : Er(e, vr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + vr(s) : e.removeAttribute("name");
	}
	function Tr(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				br(e);
				return;
			}
			n = n == null ? "" : "" + vr(n), t = t == null ? n : "" + vr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), br(e);
	}
	function Er(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ei(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + vr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ti(e, t, n) {
		t != null && ((t = "" + vr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + vr(n);
	}
	function ni(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (_e(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = vr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), br(e);
	}
	function ri(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ii = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ai(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ii.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function oi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", B = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ai(e, a, r), B = !0);
		} else for (var o in t) t.hasOwnProperty(o) && ai(e, o, t[o]);
	}
	function si(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ci = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), li = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ui(e) {
		return li.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function di() {}
	var fi = null;
	function pi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var mi = null, hi = null;
	function gi(e) {
		var t = nr(e);
		if (t && (e = t.stateNode)) {
			var n = e[bn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (wr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Cr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[bn] || null;
								if (!a) throw Error(i(90));
								wr(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && xr(r);
					}
					break;
				case "textarea":
					ti(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ei(e, !!n.multiple, t, !1);
			}
		}
	}
	var _i = !1;
	function vi(e, t, n) {
		if (_i) return e(t, n);
		_i = !0;
		try {
			return e(t);
		} finally {
			if (_i = !1, (mi !== null || hi !== null) && (T2(), mi && (t = mi, e = hi, hi = mi = null, gi(t), e))) for (t = 0; t < e.length; t++) gi(e[t]);
		}
	}
	function yi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[bn] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var bi = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, xi = !1;
	if (bi) try {
		var Si = {};
		Object.defineProperty(Si, "passive", { get: function() {
			xi = !0;
		} }), window.addEventListener("test", Si, Si), window.removeEventListener("test", Si, Si);
	} catch {
		xi = !1;
	}
	var Ci = null, wi = null, Ti = null;
	function Ei() {
		if (Ti) return Ti;
		var e, t = wi, n = t.length, r, i = "value" in Ci ? Ci.value : Ci.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Ti = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ea(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ta() {
		return !0;
	}
	function na() {
		return !1;
	}
	function ra(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ta : na, this.isPropagationStopped = na, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ta);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ta);
			},
			persist: function() {},
			isPersistent: ta
		}), t;
	}
	var ia = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, aa = ra(ia), oa = T({}, ia, {
		view: 0,
		detail: 0
	}), sa = ra(oa), ca, la, ua, da = T({}, oa, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Sa,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ua && (ua && e.type === "mousemove" ? (ca = e.screenX - ua.screenX, la = e.screenY - ua.screenY) : la = ca = 0, ua = e), ca);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : la;
		}
	}), fa = ra(da), pa = ra(T({}, da, { dataTransfer: 0 })), ma = ra(T({}, oa, { relatedTarget: 0 })), ha = ra(T({}, ia, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ga = ra(T({}, ia, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), _a = ra(T({}, ia, { data: 0 })), va = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, ya = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, ba = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function xa(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ba[e]) ? !!t[e] : !1;
	}
	function Sa() {
		return xa;
	}
	var Ca = ra(T({}, oa, {
		key: function(e) {
			if (e.key) {
				var t = va[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ea(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? ya[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Sa,
		charCode: function(e) {
			return e.type === "keypress" ? ea(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ea(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), wa = ra(T({}, da, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Ta = ra(T({}, ia, { submitter: 0 })), Ea = ra(T({}, oa, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Sa
	})), eo = ra(T({}, ia, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), to = ra(T({}, da, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), no = ra(T({}, ia, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ro = [
		9,
		13,
		27,
		32
	], io = bi && "CompositionEvent" in window, ao = null;
	bi && "documentMode" in document && (ao = document.documentMode);
	var oo = bi && "TextEvent" in window && !ao, so = bi && (!io || ao && 8 < ao && 11 >= ao), co = " ", lo = !1;
	function uo(e, t) {
		switch (e) {
			case "keyup": return ro.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function fo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var po = !1, mo = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function ho(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!mo[e.type] : t === "textarea";
	}
	function go(e, t, n, r) {
		mi ? hi ? hi.push(r) : hi = [r] : mi = r, t = t6(t, "onChange"), 0 < t.length && (n = new aa("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var _o = null, vo = null;
	function yo(e) {
		x3(e, 0);
	}
	function bo(e) {
		if (xr(rr(e))) return e;
	}
	function xo(e, t) {
		if (e === "change") return t;
	}
	var So = !1;
	if (bi) {
		var Co;
		if (bi) {
			var wo = "oninput" in document;
			if (!wo) {
				var To = document.createElement("div");
				To.setAttribute("oninput", "return;"), wo = typeof To.oninput == "function";
			}
			Co = wo;
		} else Co = !1;
		So = Co && (!document.documentMode || 9 < document.documentMode);
	}
	function Eo() {
		_o && (_o.detachEvent("onpropertychange", es), vo = _o = null);
	}
	function es(e) {
		if (e.propertyName === "value" && bo(vo)) {
			var t = [];
			go(t, vo, e, pi(e)), vi(yo, t);
		}
	}
	function ts(e, t, n) {
		e === "focusin" ? (Eo(), _o = t, vo = n, _o.attachEvent("onpropertychange", es)) : e === "focusout" && Eo();
	}
	function ns(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return bo(vo);
	}
	function rs(e, t) {
		if (e === "click") return bo(t);
	}
	function is(e, t) {
		if (e === "input" || e === "change") return bo(t);
	}
	var as = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function os(e, t) {
		if (as(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ct.call(t, i) || !as(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ss(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function cs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ls(e, t) {
		var n = cs(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = cs(n);
		}
	}
	function us(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? us(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ds(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ss(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ss(e.document);
		}
		return t;
	}
	function fs(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var ps = bi && "documentMode" in document && 11 >= document.documentMode, ms = null, hs = null, gs = null, _s = !1;
	function vs(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		_s || ms == null || ms !== ss(r) || (r = ms, "selectionStart" in r && fs(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), gs && os(gs, r) || (gs = r, r = t6(hs, "onSelect"), 0 < r.length && (t = new aa("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ms)));
	}
	function ys(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var bs = {
		animationend: ys("Animation", "AnimationEnd"),
		animationiteration: ys("Animation", "AnimationIteration"),
		animationstart: ys("Animation", "AnimationStart"),
		transitionrun: ys("Transition", "TransitionRun"),
		transitionstart: ys("Transition", "TransitionStart"),
		transitioncancel: ys("Transition", "TransitionCancel"),
		transitionend: ys("Transition", "TransitionEnd")
	}, xs = {}, Ss = {};
	bi && (Ss = document.createElement("div").style, "AnimationEvent" in window || (delete bs.animationend.animation, delete bs.animationiteration.animation, delete bs.animationstart.animation), "TransitionEvent" in window || delete bs.transitionend.transition);
	function Cs(e) {
		if (xs[e]) return xs[e];
		if (!bs[e]) return e;
		var t = bs[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Ss) return xs[e] = t[n];
		return e;
	}
	var ws = Cs("animationend"), Ts = Cs("animationiteration"), Es = Cs("animationstart"), ec = Cs("transitionrun"), tc = Cs("transitionstart"), nc = Cs("transitioncancel"), rc = Cs("transitionend"), ic = /* @__PURE__ */ new Map(), ac = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ac.push("scrollEnd");
	function oc(e, t) {
		ic.set(e, t), lr(t, [e]);
	}
	var sc = 0;
	function cc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = o2.identifierPrefix;
		var n = sc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function lc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = m2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function uc(e, t) {
		return e = lc(e), (t = lc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var dc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, fc = [], pc = 0, mc = 0;
	function hc() {
		for (var e = pc, t = mc = pc = 0; t < e;) {
			var n = fc[t];
			fc[t++] = null;
			var r = fc[t];
			fc[t++] = null;
			var i = fc[t];
			fc[t++] = null;
			var a = fc[t];
			if (fc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && yc(n, i, a);
		}
	}
	function gc(e, t, n, r) {
		fc[pc++] = e, fc[pc++] = t, fc[pc++] = n, fc[pc++] = r, mc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function _c(e, t, n, r) {
		return gc(e, t, n, r), bc(e);
	}
	function vc(e, t) {
		return gc(e, null, null, t), bc(e);
	}
	function yc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ct(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function bc(e) {
		if (50 < h2) throw h2 = 0, g2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var xc = {};
	function Sc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Cc(e, t, n, r) {
		return new Sc(e, t, n, r);
	}
	function wc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function Tc(e, t) {
		var n = e.alternate;
		return n === null ? (n = Cc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ec(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function el(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") wc(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, Se.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case le: return e = Cc(31, n, t, a), e.elementType = le, e.lanes = o, e;
			case D: return tl(n.children, a, o, t);
			case ne:
				s = 8, a |= 24;
				break;
			case O: return e = Cc(12, n, t, a | 2), e.elementType = O, e.lanes = o, e;
			case ae: return e = Cc(13, n, t, a), e.elementType = ae, e.lanes = o, e;
			case oe: return e = Cc(19, n, t, a), e.elementType = oe, e.lanes = o, e;
			case ue:
			case fe: return e = a | 32, e = Cc(30, n, t, e), e.elementType = fe, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case k:
						s = 10;
						break e;
					case re:
						s = 9;
						break e;
					case ie:
						s = 11;
						break e;
					case se:
						s = 14;
						break e;
					case ce:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Cc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function tl(e, t, n, r) {
		return e = Cc(7, e, r, t), e.lanes = n, e;
	}
	function nl(e, t, n) {
		return e = Cc(6, e, null, t), e.lanes = n, e;
	}
	function rl(e) {
		var t = Cc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function il(e, t, n) {
		return t = Cc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var al = /* @__PURE__ */ new WeakMap();
	function ol(e, t) {
		if (typeof e == "object" && e) {
			var n = al.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: st(t)
			}, al.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: st(t)
		};
	}
	var sl = [], cl = 0, ll = null, ul = 0, dl = [], fl = 0, pl = null, ml = 1, hl = "";
	function gl(e, t) {
		sl[cl++] = ul, sl[cl++] = ll, ll = e, ul = t;
	}
	function _l(e, t, n) {
		dl[fl++] = ml, dl[fl++] = hl, dl[fl++] = pl, pl = e;
		var r = ml;
		e = hl;
		var i = 32 - Ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ml = 1 << 32 - Ct(t) + i | n << i | r, hl = a + e;
		} else ml = 1 << a | n << i | r, hl = e;
	}
	function vl(e) {
		e.return !== null && (gl(e, 1), _l(e, 1, 0));
	}
	function yl(e) {
		for (; e === ll;) ll = sl[--cl], sl[cl] = null, ul = sl[--cl], sl[cl] = null;
		for (; e === pl;) pl = dl[--fl], dl[fl] = null, hl = dl[--fl], dl[fl] = null, ml = dl[--fl], dl[fl] = null;
	}
	function bl(e, t) {
		dl[fl++] = ml, dl[fl++] = hl, dl[fl++] = pl, ml = t.id, hl = t.overflow, pl = e;
	}
	var xl = null, V = null, H = !1, Sl = null, Cl = !1, wl = Error(i(519));
	function Tl(e) {
		throw iu(ol(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), wl;
	}
	function El(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[yn] = e, t[bn] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < y3.length; n++) Q(y3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), Tr(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ni(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || s6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = di), t = !0) : t = !1, t || Tl(e, !0);
	}
	function eu(e) {
		for (xl = e.return; xl;) switch (xl.tag) {
			case 5:
			case 31:
			case 13:
				Cl = !1;
				return;
			case 27:
			case 3:
				Cl = !0;
				return;
			default: xl = xl.return;
		}
	}
	function tu(e) {
		if (e !== xl) return !1;
		if (!H) return eu(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && V && Tl(e), eu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = p8(e);
		} else t === 27 ? (t = V, eb(e.type) ? (e = f8, f8 = null, V = e) : V = t) : V = xl ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function nu() {
		V = xl = null, H = !1;
	}
	function ru() {
		var e = Sl;
		return e !== null && (Ty === null ? Ty = e : Ty.push.apply(Ty, e), Sl = null), e;
	}
	function iu(e) {
		Sl === null ? Sl = [e] : Sl.push(e);
	}
	var au = xe(null), ou = null, su = null;
	function cu(e, t, n) {
		P(au, t._currentValue), t._currentValue = n;
	}
	function lu(e) {
		e._currentValue = au.current, N(au);
	}
	function uu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function du(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), uu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), uu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), uu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function fu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					as(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Te.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			a = a.return;
		}
		return e !== null && du(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function pu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!as(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function mu(e) {
		ou = e, su = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function hu(e) {
		return _u(ou, e);
	}
	function gu(e, t) {
		return ou === null && mu(e), _u(e, t);
	}
	function _u(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, su === null) {
			if (e === null) throw Error(i(308));
			su = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else su = su.next = t;
		return n;
	}
	var vu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, yu = t.unstable_scheduleCallback, bu = t.unstable_NormalPriority, xu = {
		$$typeof: k,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Su() {
		return {
			controller: new vu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Cu(e) {
		e.refCount--, e.refCount === 0 && yu(bu, function() {
			e.controller.abort();
		});
	}
	function wu(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Tu = null, Eu = null, ed = 0, td = 0, nd = null;
	function rd() {
		if (--ed === 0 && (Tu = null, Eu !== null)) {
			nd !== null && (nd.status = "fulfilled");
			var e = Eu;
			Eu = null, td = 0, nd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function id(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ad = j.S;
	j.S = function(e, t) {
		if (t2 = pt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (Eu === null) {
				var n = Eu = [];
				ed = 0, td = h3(), nd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return ed++, t.then(rd, rd), t;
		}(e, t), Tu !== null) for (var n = n3; n !== null;) wu(n, Tu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = n3; r !== null;) wu(r, n), r = r.next;
			if (td !== 0) {
				(r = Tu) === null && (r = Tu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		ad !== null && ad(e, t);
	};
	var od = xe(null);
	function sd() {
		var e = od.current;
		return e === null ? q.pooledCache : e;
	}
	function cd(e, t) {
		t === null ? P(od, od.current) : P(od, t.pool);
	}
	function ld() {
		var e = sd();
		return e === null ? null : {
			parent: xu._currentValue,
			pool: e
		};
	}
	var ud = Error(i(460)), dd = Error(i(474)), fd = Error(i(542)), pd = { then: function() {} };
	function md(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function hd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(di, di), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, yd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(di, di);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, yd(e), e;
				}
				throw _d = t, ud;
		}
	}
	function gd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (_d = e, ud) : e;
		}
	}
	var _d = null;
	function vd() {
		if (_d === null) throw Error(i(459));
		var e = _d;
		return _d = null, e;
	}
	function yd(e) {
		if (e === ud || e === fd) throw Error(i(483));
	}
	var bd = null, xd = 0;
	function Sd(e) {
		var t = xd;
		return xd += 1, bd === null && (bd = []), hd(bd, e, t);
	}
	function Cd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function wd(e, t) {
		throw t.$$typeof === ee ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Td(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Tc(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? nl(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === D ? (e = d(e, t, n.props.children, r, n.key), Cd(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ce && gd(i) === t.type) ? a(t, n.props) : el(n.type, n.key, n.props, null, e.mode, r), Cd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? il(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? tl(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = nl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case te: return n = el(t.type, t.key, t.props, null, e.mode, n), Cd(n, t), n.return = e, n;
					case E: return t = il(t, e.mode, n), t.return = e, t;
					case ce: return t = gd(t), f(e, t, n);
				}
				if (_e(t) || A(t)) return t = tl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Sd(t), n);
				if (t.$$typeof === k) return f(e, gu(e, t), n);
				wd(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case te: return n.key === i ? l(e, t, n, r) : null;
					case E: return n.key === i ? u(e, t, n, r) : null;
					case ce: return n = gd(n), p(e, t, n, r);
				}
				if (_e(n) || A(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Sd(n), r);
				if (n.$$typeof === k) return p(e, t, gu(e, n), r);
				wd(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case te: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case E: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ce: return r = gd(r), m(e, t, n, r, i);
				}
				if (_e(r) || A(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Sd(r), i);
				if (r.$$typeof === k) return m(e, t, n, gu(t, r), i);
				wd(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === D && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case te:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === D) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), Cd(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === ce && gd(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), Cd(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === D ? tl(u.props.children, c.mode, d, u.key) : el(u.type, u.key, u.props, null, c.mode, d), Cd(d, u), d.return = c, c = d;
						}
						return s(c);
					case E:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = il(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case ce: return u = gd(u), h(c, l, u, d);
				}
				if (_e(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), H && gl(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return H && gl(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), H && gl(i, h), l;
				}(c, l, u, d);
				if (A(u)) {
					if (typeof (g = A(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), H && gl(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return H && gl(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), H && gl(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, Sd(u), d);
				if (u.$$typeof === k) return h(c, l, gu(c, u), d);
				wd(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = nl(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				xd = 0;
				var i = h(e, t, n, r);
				return bd = null, i;
			} catch (t) {
				if (t === ud || t === fd) throw t;
				var a = Cc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ed = Td(!0), ef = Td(!1), tf = !1;
	function nf(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function rf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function af(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function of(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = bc(e), yc(e, null, n), t;
		}
		return gc(e, r, t, n), bc(e);
	}
	function sf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, fn(e, n);
		}
	}
	function cf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var lf = !1;
	function uf() {
		if (lf) {
			var e = nd;
			if (e !== null) throw e;
		}
	}
	function df(e, t, n, r) {
		lf = !1;
		var i = e.updateQueue;
		tf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === td && (lf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = T({}, d, f);
								break e;
							case 2: tf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), yy |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function ff(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function pf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ff(n[e], t);
	}
	var mf = xe(null), hf = xe(0);
	function gf(e, t) {
		e = _y, P(hf, e), P(mf, t), _y = e | t.baseLanes;
	}
	function _f() {
		P(hf, _y), P(mf, mf.current);
	}
	function vf() {
		_y = hf.current, N(mf), N(hf);
	}
	var yf = xe(null), bf = null;
	function xf(e) {
		var t = e.alternate;
		P(Ef, Ef.current & 1), P(yf, e), bf === null && (t === null || mf.current !== null || t.memoizedState !== null) && (bf = e);
	}
	function Sf(e) {
		P(Ef, Ef.current), P(yf, e), bf === null && (bf = e);
	}
	function Cf(e) {
		e.tag === 22 ? (P(Ef, Ef.current), P(yf, e), bf === null && (bf = e)) : wf();
	}
	function wf() {
		P(Ef, Ef.current), P(yf, yf.current);
	}
	function Tf(e) {
		N(yf), bf === e && (bf = null), N(Ef);
	}
	var Ef = xe(0);
	function ep(e, t) {
		P(yf, yf.current), P(Ef, t);
	}
	function tp(e) {
		N(Ef), N(yf), bf === e && (bf = null);
	}
	function np(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var rp = 0, U = null, W = null, ip = null, ap = !1, op = !1, sp = !1, cp = 0, lp = 0, up = null, dp = 0;
	function fp() {
		throw Error(i(321));
	}
	function pp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!as(e[n], t[n])) return !1;
		return !0;
	}
	function mp(e, t, n, r, i, a) {
		return rp = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? rg : ig, sp = !1, a = n(r, i), sp = !1, op && (a = gp(t, n, r, i)), hp(e), a;
	}
	function hp(e) {
		j.H = ng;
		var t = W !== null && W.next !== null;
		if (rp = 0, ip = W = U = null, ap = !1, lp = 0, up = null, t) throw Error(i(300));
		e === null || xg || (e = e.dependencies) !== null && pu(e) && (xg = !0);
	}
	function gp(e, t, n, r) {
		U = e;
		var a = 0;
		do {
			if (op && (up = null), lp = 0, op = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ip = W = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = ag, o = t(n, r);
		} while (op);
		return o;
	}
	function _p() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? wp(t) : t, e = e.useState()[0], (W === null ? null : W.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function vp() {
		var e = cp !== 0;
		return cp = 0, e;
	}
	function yp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function bp(e) {
		if (ap) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ap = !1;
		}
		rp = 0, ip = W = U = null, op = !1, lp = cp = 0, up = null;
	}
	function xp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ip === null ? U.memoizedState = ip = e : ip = ip.next = e, ip;
	}
	function Sp() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = ip === null ? U.memoizedState : ip.next;
		if (t !== null) ip = t, W = e;
		else {
			if (e === null) throw U.alternate === null ? Error(i(467)) : Error(i(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, ip === null ? U.memoizedState = ip = e : ip = ip.next = e;
		}
		return ip;
	}
	function Cp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function wp(e) {
		var t = lp;
		return lp += 1, up === null && (up = []), e = hd(up, e, t), t = U, (ip === null ? t.memoizedState : ip.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? rg : ig), e;
	}
	function Tp(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return wp(e);
			if (e.$$typeof === pe) return;
			if (e.$$typeof === k) return hu(e);
		}
		throw Error(i(438, String(e)));
	}
	function Ep(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Cp(), U.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = de;
		return t.index++, n;
	}
	function em(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function tm(e) {
		return nm(Sp(), W, e);
	}
	function nm(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (rp & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === td && (d = !0);
					else if ((rp & p) === p) {
						u = u.next, p === td && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, U.lanes |= p, yy |= p;
					f = u.action, sp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, U.lanes |= f, yy |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !as(o, e.memoizedState) && (xg = !0, d && (n = nd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function rm(e) {
		var t = Sp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			as(o, t.memoizedState) || (xg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function im(e, t, n) {
		var r = U, a = Sp(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !as((W || a).memoizedState, n);
		if (s && (a.memoizedState = n, xg = !0), a = a.queue, nh(sm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || ip !== null && !!(ip.memoizedState.tag & 1), wm(e ? 9 : 8, { destroy: void 0 }, om.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || rp & 127 || am(r, t, n);
		}
		return n;
	}
	function am(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = U.updateQueue) === null ? (t = Cp(), U.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function om(e, t, n, r) {
		t.value = n, t.getSnapshot = r, cm(t) && lm(e);
	}
	function sm(e, t, n) {
		return n(function() {
			cm(t) && lm(e);
		});
	}
	function cm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !as(e, n);
		} catch {
			return !0;
		}
	}
	function lm(e) {
		var t = vc(e, 2);
		t !== null && b2(t, e, 2);
	}
	function um(e) {
		var t = xp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), sp) {
				R(!0);
				try {
					n();
				} finally {
					R(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: em,
			lastRenderedState: e
		}, t;
	}
	function dm(e, t, n, r) {
		return e.baseState = n, nm(e, W, typeof r == "function" ? r : em);
	}
	function fm(e, t, n, r, a) {
		if (Eh(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			j.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, pm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function pm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			o.types = a === null ? null : a.types, j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), mm(e, t, s);
			} catch (n) {
				gm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), mm(e, t, a);
		} catch (n) {
			gm(e, t, n);
		}
	}
	function mm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			hm(e, t, n);
		}, function(n) {
			return gm(e, t, n);
		}) : hm(e, t, n);
	}
	function hm(e, t, n) {
		t.status = "fulfilled", t.value = n, _m(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, pm(e, n)));
	}
	function gm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, _m(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function _m(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function vm(e, t) {
		return t;
	}
	function ym(e, t) {
		if (H) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = U;
					if (H) {
						if (V) {
							t: {
								for (var i = V, a = Cl; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								V = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						Tl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = xp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: vm,
			lastRenderedState: t
		}, n.queue = r, n = Ch.bind(null, U, r), r.dispatch = n, r = um(!1), a = Th.bind(null, U, !1, r.queue), r = xp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = fm.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function bm(e) {
		return xm(Sp(), W, e);
	}
	function xm(e, t, n) {
		if (t = nm(e, t, vm)[0], e = tm(em)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = wp(t);
		} catch (e) {
			throw e === ud ? fd : e;
		}
		else r = t;
		t = Sp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, wm(9, { destroy: void 0 }, Sm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Sm(e, t) {
		e.action = t;
	}
	function Cm(e) {
		var t = Sp(), n = W;
		if (n !== null) return xm(t, n, e);
		Sp(), t = t.memoizedState, n = Sp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function wm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = U.updateQueue) === null && (t = Cp(), U.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Tm() {
		return Sp().memoizedState;
	}
	function Em(e, t, n, r) {
		var i = xp();
		U.flags |= e, i.memoizedState = wm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function eh(e, t, n, r) {
		var i = Sp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		W !== null && r !== null && pp(r, W.memoizedState.deps) ? i.memoizedState = wm(t, a, n, r) : (U.flags |= e, i.memoizedState = wm(1 | t, a, n, r));
	}
	function th(e, t) {
		Em(8390656, 8, e, t);
	}
	function nh(e, t) {
		eh(2048, 8, e, t);
	}
	function rh(e) {
		var t = Sp().memoizedState;
		return function(e) {
			U.flags |= 4;
			var t = U.updateQueue;
			if (t === null) t = Cp(), U.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ih(e, t) {
		return eh(4, 2, e, t);
	}
	function ah(e, t) {
		return eh(4, 4, e, t);
	}
	function oh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function sh(e, t, n) {
		n = n == null ? null : n.concat([e]), eh(4, 4, oh.bind(null, t, e), n);
	}
	function ch() {}
	function lh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && pp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function uh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && pp(t, r[1])) return r[0];
		if (r = e(), sp) {
			R(!0);
			try {
				e();
			} finally {
				R(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function dh(e, t, n) {
		return n === void 0 || rp & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = v2(), U.lanes |= e, yy |= e, n);
	}
	function fh(e, t, n, r) {
		return as(n, t) ? n : mf.current === null ? !(rp & 106) || rp & 0x40000000 && !(Y & 261930) ? (xg = !0, e.memoizedState = n) : (e = v2(), U.lanes |= e, yy |= e, t) : (e = dh(e, n, r), as(e, t) || (xg = !0), e);
	}
	function ph(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		s.types = o === null ? null : o.types, j.T = s, Th(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? wh(e, t, id(c, r), _2(e)) : wh(e, t, r, _2(e));
		} catch (n) {
			wh(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _2());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function mh() {}
	function hh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		ph(e, gh(e).queue, t, ve, n === null ? mh : function() {
			return _h(e), n(r);
		});
	}
	function gh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ve,
			baseState: ve,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: em,
				lastRenderedState: ve
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: em,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function _h(e) {
		var t = gh(e);
		t.next === null && (t = e.alternate.memoizedState), wh(e, t.next.queue, {}, _2());
	}
	function vh() {
		return hu(Cx);
	}
	function yh() {
		return Sp().memoizedState;
	}
	function bh() {
		return Sp().memoizedState;
	}
	function xh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _2();
					e = af(n);
					var r = of(t, e, n);
					r !== null && (b2(r, t, n), sf(r, t, n)), t = { cache: Su() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Sh(e, t, n) {
		var r = _2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Eh(e) ? eg(t, n) : (n = _c(e, t, n, r)) !== null && (b2(n, e, r), tg(n, t, r));
	}
	function Ch(e, t, n) {
		wh(e, t, n, _2());
	}
	function wh(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Eh(e)) eg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, as(s, o)) return gc(e, t, i, 0), q === null && hc(), !1;
			} catch {}
			if ((n = _c(e, t, i, r)) !== null) return b2(n, e, r), tg(n, t, r), !0;
		}
		return !1;
	}
	function Th(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: h3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Eh(e)) {
			if (t) throw Error(i(479));
		} else (t = _c(e, n, r, 2)) !== null && b2(t, e, 2);
	}
	function Eh(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function eg(e, t) {
		op = ap = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function tg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, fn(e, n);
		}
	}
	var ng = {
		readContext: hu,
		use: Tp,
		useCallback: fp,
		useContext: fp,
		useEffect: fp,
		useImperativeHandle: fp,
		useLayoutEffect: fp,
		useInsertionEffect: fp,
		useMemo: fp,
		useReducer: fp,
		useRef: fp,
		useState: fp,
		useDebugValue: fp,
		useDeferredValue: fp,
		useTransition: fp,
		useSyncExternalStore: fp,
		useId: fp,
		useHostTransitionStatus: fp,
		useFormState: fp,
		useActionState: fp,
		useOptimistic: fp,
		useMemoCache: fp,
		useCacheRefresh: fp,
		useEffectEvent: fp
	}, rg = {
		readContext: hu,
		use: Tp,
		useCallback: function(e, t) {
			return xp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: hu,
		useEffect: th,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Em(4194308, 4, oh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Em(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Em(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = xp();
			t = t === void 0 ? null : t;
			var r = e();
			if (sp) {
				R(!0);
				try {
					e();
				} finally {
					R(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = xp();
			if (n !== void 0) {
				var i = n(t);
				if (sp) {
					R(!0);
					try {
						n(t);
					} finally {
						R(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Sh.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = xp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = um(e);
			var t = e.queue, n = Ch.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			return dh(xp(), e, t);
		},
		useTransition: function() {
			var e = um(!1);
			return e = ph.bind(null, U, e.queue, !0, !1), xp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, a = xp();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || am(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, th(sm.bind(null, r, o, e), [e]), r.flags |= 2048, wm(9, { destroy: void 0 }, om.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = xp(), t = q.identifierPrefix;
			if (H) {
				var n = hl, r = ml;
				n = (r & ~(1 << 32 - Ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = cp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = dp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: vh,
		useFormState: ym,
		useActionState: ym,
		useOptimistic: function(e) {
			var t = xp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Th.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Ep,
		useCacheRefresh: function() {
			return xp().memoizedState = xh.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = xp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, ig = {
		readContext: hu,
		use: Tp,
		useCallback: lh,
		useContext: hu,
		useEffect: nh,
		useImperativeHandle: sh,
		useInsertionEffect: ih,
		useLayoutEffect: ah,
		useMemo: uh,
		useReducer: tm,
		useRef: Tm,
		useState: function() {
			return tm(em);
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			return fh(Sp(), W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = tm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: yh,
		useHostTransitionStatus: vh,
		useFormState: bm,
		useActionState: bm,
		useOptimistic: function(e, t) {
			return dm(Sp(), W, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: bh,
		useEffectEvent: rh
	}, ag = {
		readContext: hu,
		use: Tp,
		useCallback: lh,
		useContext: hu,
		useEffect: nh,
		useImperativeHandle: sh,
		useInsertionEffect: ih,
		useLayoutEffect: ah,
		useMemo: uh,
		useReducer: rm,
		useRef: Tm,
		useState: function() {
			return rm(em);
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			var n = Sp();
			return W === null ? dh(n, e, t) : fh(n, W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = rm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: yh,
		useHostTransitionStatus: vh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e, t) {
			var n = Sp();
			return W === null ? (n.baseState = e, [e, n.queue.dispatch]) : dm(n, W, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: bh,
		useEffectEvent: rh
	};
	function og(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var sg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = af(r);
			i.payload = t, n != null && (i.callback = n), (t = of(e, i, r)) !== null && (b2(t, e, r), sf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = af(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = of(e, i, r)) !== null && (b2(t, e, r), sf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _2(), r = af(n);
			r.tag = 2, t != null && (r.callback = t), (t = of(e, r, n)) !== null && (b2(t, e, n), sf(t, e, n));
		}
	};
	function cg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !os(n, r) || !os(i, a) : !0;
	}
	function lg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && sg.enqueueReplaceState(t, t.state, null);
	}
	function ug(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function dg(e) {
		dc(e);
	}
	function fg(e) {
		console.error(e);
	}
	function pg(e) {
		dc(e);
	}
	function mg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function hg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function gg(e, t, n) {
		return n = af(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			mg(e, t);
		}, n;
	}
	function _g(e) {
		return e = af(e), e.tag = 3, e;
	}
	function vg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				hg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			hg(t, n, r), typeof i != "function" && (i2 === null ? i2 = /* @__PURE__ */ new Set([this]) : i2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function yg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && fu(t, n, a, !0), (n = yf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return bf === null ? a4() : n.alternate === null && vy === 0 && (vy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === pd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), w4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === pd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), w4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return w4(e, r, a), a4(), !1;
		}
		if (H) return (t = yf.current) === null ? (r !== wl && (t = Error(i(423), { cause: r }), iu(ol(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ol(r, n), a = gg(e.stateNode, r, a), cf(e, a), vy !== 4 && (vy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== wl && (e = Error(i(422), { cause: r }), iu(ol(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ol(o, n), wy === null ? wy = [o] : wy.push(o), vy !== 4 && (vy = 2), t === null) return !0;
		r = ol(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = gg(n.stateNode, r, e), cf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (i2 === null || !i2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = _g(a), vg(a, e, n, r), cf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var bg = Error(i(461)), xg = !1;
	function Sg(e, t, n, r) {
		t.child = e === null ? ef(t, null, n, r) : Ed(t, e.child, n, r);
	}
	function Cg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return mu(t), r = mp(e, t, n, o, a, i), s = vp(), e !== null && !xg ? (yp(e, t, i), C_(e, t, i)) : (H && s && vl(t), t.flags |= 1, Sg(e, t, r, i), t.child);
	}
	function wg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !wc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Tg(e, t, a, r, i)) : (e = el(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !w_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? os : n, n(o, r) && e.ref === t.ref) return C_(e, t, i);
		}
		return t.flags |= 1, e = Tc(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Tg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (os(a, r) && e.ref === t.ref) {
				if (xg = !1, t.pendingProps = r = a, w_(e, i)) e.flags & 131072 && (xg = !0);
				else return t.lanes = e.lanes, C_(e, t, i);
			}
		}
		return o_(e, t, n, r, i);
	}
	function Eg(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return t_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && cd(t, a === null ? null : a.cachePool), a === null ? _f() : gf(t, a), Cf(t);
			else return r = t.lanes = 536870912, t_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && cd(t, null), _f(), wf()) : (cd(t, a.cachePool), gf(t, a), wf(), t.memoizedState = null);
		return Sg(e, t, i, n), t.child;
	}
	function e_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function t_(e, t, n, r, i) {
		var a = sd();
		return a = a === null ? null : {
			parent: xu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && cd(t, null), _f(), Cf(t), e !== null && fu(e, t, r, !0), t.childLanes = i, null;
	}
	function n_(e, t) {
		return t = h_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function r_(e, t, n) {
		return Ed(t, e.child, null, n), e = n_(t, t.pendingProps), e.flags |= 2, Tf(t), t.memoizedState = null, e;
	}
	function i_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = n_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e_(null, e);
				if (Sf(t), (e = V) ? (e = s8(e, Cl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: pl === null ? null : {
						id: ml,
						overflow: hl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = rl(e), n.return = t, t.child = n, xl = t, V = null)) : e = null, e === null) throw Tl(t);
				return t.lanes = 536870912, null;
			}
			return n_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Sf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = r_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (xg || fu(e, t, n, !1), a = (n & e.childLanes) !== 0, xg || a) {
				if (mf.current === null) {
					if ((r = q) !== null && (s = pn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, vc(e, s), b2(r, e, s), bg;
					a4();
				}
				t = r_(e, t, n);
			} else e = o.treeContext, V = d8(s.nextSibling), xl = t, H = !0, Sl = null, Cl = !1, e !== null && bl(t, e), t = n_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Tc(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function a_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function o_(e, t, n, r, i) {
		return mu(t), n = mp(e, t, n, r, void 0, i), r = vp(), e !== null && !xg ? (yp(e, t, i), C_(e, t, i)) : (H && r && vl(t), t.flags |= 1, Sg(e, t, n, i), t.child);
	}
	function s_(e, t, n, r, i, a) {
		return mu(t), t.updateQueue = null, n = gp(t, r, n, i), hp(e), r = vp(), e !== null && !xg ? (yp(e, t, a), C_(e, t, a)) : (H && r && vl(t), t.flags |= 1, Sg(e, t, n, a), t.child);
	}
	function c_(e, t, n, r, i) {
		if (mu(t), t.stateNode === null) {
			var a = xc, o = n.contextType;
			typeof o == "object" && o && (a = hu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = sg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, nf(t), o = n.contextType, a.context = typeof o == "object" && o ? hu(o) : xc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (og(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && sg.enqueueReplaceState(a, a.state, null), df(t, r, a, i), uf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = ug(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = xc, typeof u == "object" && u && (o = hu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && lg(t, a, r, o), tf = !1;
			var f = t.memoizedState;
			a.state = f, df(t, r, a, i), uf(), l = t.memoizedState, s || f !== l || tf ? (typeof d == "function" && (og(t, n, d, r), l = t.memoizedState), (c = tf || cg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, rf(e, t), o = t.memoizedProps, u = ug(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = xc, typeof l == "object" && l && (c = hu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && lg(t, a, r, c), tf = !1, f = t.memoizedState, a.state = f, df(t, r, a, i), uf();
			var p = t.memoizedState;
			o !== d || f !== p || tf || e !== null && e.dependencies !== null && pu(e.dependencies) ? (typeof s == "function" && (og(t, n, s, r), p = t.memoizedState), (u = tf || cg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && pu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, a_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ed(t, e.child, null, i), t.child = Ed(t, null, n, i)) : Sg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = C_(e, t, i), e;
	}
	function l_(e, t, n, r) {
		return nu(), t.flags |= 256, Sg(e, t, n, r), t.child;
	}
	var u_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function d_(e) {
		return {
			baseLanes: e,
			cachePool: ld()
		};
	}
	function f_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Sy), e;
	}
	function p_(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(Ef.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (a ? xf(t) : wf(), (e = V) ? (e = s8(e, Cl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: pl === null ? null : {
						id: ml,
						overflow: hl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = rl(e), n.return = t, t.child = n, xl = t, V = null)) : e = null, e === null) throw Tl(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (wf(), a = t.mode, o = h_({
				mode: "hidden",
				children: o
			}, a), r = tl(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = d_(n), r.childLanes = f_(e, s, n), t.memoizedState = u_, e_(null, r)) : (xf(t), m_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (xf(t), t.flags &= -257, g_(e, t, c)) : t.memoizedState === null ? (wf(), o = a.fallback, s = t.mode, a = h_({
					mode: "visible",
					children: a.children
				}, s), o = tl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Ed(t, e.child, null, c), a = t.child, a.memoizedState = d_(c), a.childLanes = f_(e, r, c), t.memoizedState = u_, e_(null, a)) : (wf(), t.child = e.child, t.flags |= 128, null);
				if (xf(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, iu({
						value: a,
						source: null,
						stack: null
					})), g_(e, t, c);
				}
				if (xg || fu(e, t, c, !1), r = (c & e.childLanes) !== 0, xg || r) {
					if (mf.current !== null) return g_(e, t, c);
					if ((r = q) !== null && (a = pn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, vc(e, a), b2(r, e, a), bg;
					return c8(o) || a4(), g_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, V = d8(o.nextSibling), xl = t, H = !0, Sl = null, Cl = !1, e !== null && bl(t, e), t = m_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (wf(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = Tc(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = tl(a, o, n, null), a.flags |= 2) : a = Tc(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, e_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = d_(n) : ((o = a.cachePool) === null ? o = ld() : (c = xu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = f_(e, s, n), t.memoizedState = u_, e_(e.child, r)) : (xf(t), n = e.child, e = n.sibling, n = Tc(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function m_(e, t) {
		return t = h_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function h_(e, t) {
		return e = Cc(22, e, null, t), e.lanes = 0, e;
	}
	function g_(e, t, n) {
		return Ed(t, e.child, null, n), e = m_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function __(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), uu(e.return, t, n);
	}
	function v_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && np(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function y_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function b_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function x_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ef.current;
		if (t.flags & 128) return ep(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ep(t, o), i === "backwards" && e !== null ? (b_(e), Sg(e, t, r, n), b_(e)) : Sg(e, t, r, n), r = H ? ul : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && __(e, n, t);
			else if (e.tag === 19) __(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, b_(t)), y_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && np(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				y_(t, !0, n, null, a, r);
				break;
			case "together":
				y_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), y_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function S_(e, t, n) {
		var r = t.pendingProps;
		return cu(t, t.type, r.value), Sg(e, t, r.children, n), t.child;
	}
	function C_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), yy |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (fu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Tc(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Tc(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function w_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && pu(e));
	}
	function T_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) xg = !0;
			else {
				if (!w_(e, n) && !(t.flags & 128)) return xg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							Ee(t, t.stateNode.containerInfo), cu(t, xu, e.memoizedState.cache), nu();
							break;
						case 27:
						case 5:
							tt(t);
							break;
						case 4:
							Ee(t, t.stateNode.containerInfo);
							break;
						case 10:
							cu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, Sf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return xf(t), t.flags |= 128, null;
								r = fu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? p_(e, t, n) : (xf(t), (e = C_(e, t, n)) === null ? null : e.sibling);
							}
							xf(t);
							break;
						case 19:
							if (t.flags & 128) return x_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (fu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return x_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ep(t, Ef.current), r) break;
							return null;
						case 22: return t.lanes = 0, Eg(e, t, n, t.pendingProps);
						case 24: cu(t, xu, e.memoizedState.cache);
					}
					return C_(e, t, n);
				}(e, t, n);
				xg = !!(e.flags & 131072);
			}
		} else xg = !1, H && t.flags & 1048576 && _l(t, ul, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = gd(t.elementType), t.type = e, typeof e == "function") wc(e) ? (r = ug(e, r), t.tag = 1, t = c_(null, t, e, r, n)) : (t.tag = 0, t = o_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ie) {
								t.tag = 11, t = Cg(null, t, e, r, n);
								break e;
							}
							if (a === se) {
								t.tag = 14, t = wg(null, t, e, r, n);
								break e;
							}
							if (a === k) {
								t.tag = 10, t.type = e, t = S_(null, t, n);
								break e;
							}
						}
						throw t = ge(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return o_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = ug(r, t.pendingProps), c_(e, t, r, a, n);
			case 3:
				e: {
					if (Ee(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, rf(e, t), df(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, cu(t, xu, r), r !== o.cache && du(t, [xu], n, !0), uf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = l_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = ol(Error(i(424)), t), iu(a), t = l_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, V = d8(e.firstChild), xl = t, H = !0, Sl = null, Cl = !0, n = ef(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (nu(), r === a) {
							t = C_(e, t, n);
							break e;
						}
						Sg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return a_(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = v6(t.type, t.pendingProps, we.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return tt(t), e === null && H && (r = t.stateNode = h8(t.type, t.pendingProps, we.current), xl = t, Cl = !0, a = V, eb(t.type) ? (f8 = a, V = d8(r.firstChild)) : V = a), Sg(e, t, t.pendingProps.children, n), a_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = V) && ((r = a8(r, t.type, t.pendingProps, Cl)) === null ? a = !1 : (t.stateNode = r, xl = t, V = d8(r.firstChild), Cl = !1, a = !0)), a || Tl(t)), tt(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(a, o) ? r = null : s !== null && y6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = mp(e, t, _p, null, null, n), Cx._currentValue = a), a_(e, t), Sg(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = V) && ((n = o8(n, t.pendingProps, Cl)) === null ? e = !1 : (t.stateNode = n, xl = t, V = null, e = !0)), e || Tl(t)), null;
			case 13: return p_(e, t, n);
			case 4: return Ee(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ed(t, null, r, n) : Sg(e, t, r, n), t.child;
			case 11: return Cg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, a_(e, t), Sg(e, t, r, n), t.child;
			case 8:
			case 12: return Sg(e, t, t.pendingProps.children, n), t.child;
			case 10: return S_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, mu(t), a = hu(a), r = r(a), t.flags |= 1, Sg(e, t, r, n), t.child;
			case 14: return wg(e, t, t.type, t.pendingProps, n);
			case 15: return Tg(e, t, t.type, t.pendingProps, n);
			case 19: return x_(e, t, n);
			case 31: return i_(e, t, n);
			case 22: return Eg(e, t, n, t.pendingProps);
			case 24: return mu(t), r = hu(xu), e === null ? ((a = sd()) === null && (a = q, o = Su(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, nf(t), cu(t, xu, a)) : ((e.lanes & n) !== 0 && (rf(e, t), df(t, null, null, n), uf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, cu(t, xu, r), r !== a.cache && du(t, [xu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), cu(t, xu, r))), Sg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && vl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : a_(e, t), Sg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function E_(e) {
		e.flags |= 4;
	}
	function e1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (n4()) e.flags |= 8192;
				else throw _d = pd, dd;
			}
		} else e.flags &= -16777217;
	}
	function t1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (n4()) e.flags |= 8192;
			else throw _d = pd, dd;
		}
	}
	function n1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : cn(), e.lanes |= t, Cy |= t);
	}
	function r1(e, t) {
		if (!H) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function i1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function a1(e, t, n) {
		var r = t.pendingProps;
		switch (yl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return i1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), lu(xu), et(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (tu(t) ? E_(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ru())), i1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (E_(t), o === null ? (i1(t), e1(t, a, null, r, n)) : (i1(t), t1(t, o))) : o ? o === e.memoizedState ? (i1(t), t.flags &= -16777217) : (E_(t), i1(t), t1(t, o)) : ((e = e.memoizedProps) !== r && E_(t), i1(t), e1(t, a, e, r, n)), null;
			case 27:
				if (nt(t), n = we.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return i1(t), t.subtreeFlags &= -33554433, null;
					}
					e = Se.current, tu(t) ? El(t, e) : (e = h8(a, r, n), t.stateNode = e, E_(t));
				}
				return i1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (nt(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return i1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Se.current, tu(t)) El(t, o);
					else {
						var s = h6(we.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[yn] = t, o[bn] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && E_(t);
					}
				}
				return i1(t), t.subtreeFlags &= -33554433, e1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = we.current, tu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = xl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[yn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || s6(e.nodeValue, n))) || Tl(t, !0);
					} else e = h6(e).createTextNode(r), e[yn] = t, t.stateNode = e;
				}
				return i1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = tu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[yn] = t;
						} else nu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						i1(t), e = !1;
					} else n = ru(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Tf(t), t) : (Tf(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return i1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = tu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[yn] = t;
						} else nu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						i1(t), a = !1;
					} else a = ru(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Tf(t), t) : (Tf(t), null);
				}
				return Tf(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), n1(t, t.updateQueue), i1(t), null);
			case 4: return et(), e === null && w3(t.stateNode.containerInfo), t.flags |= 67108864, i1(t), null;
			case 10: return lu(t.type), i1(t), null;
			case 19:
				if (tp(t), (r = t.memoizedState) === null) return i1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) r1(r, !1);
					else {
						if (vy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = np(e)) !== null) {
								for (t.flags |= 128, r1(r, !1), e = o.updateQueue, t.updateQueue = e, n1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ec(n, e), n = n.sibling;
								return ep(t, Ef.current & 1 | 2), H && gl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && pt() > n2 && (t.flags |= 128, a = !0, r1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = np(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, n1(t, e), r1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return i1(t), null;
						} else 2 * pt() - r.renderingStartTime > n2 && n !== 536870912 && (t.flags |= 128, a = !0, r1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = pt(), e.sibling = null, o = Ef.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? ep(t, o) : (n = o, P(yf, t), P(Ef, n), bf === null && (bf = t)), H && gl(t, r.treeForkCount), e;
				}
				return i1(t), null;
			case 22:
			case 23: return Tf(t), vf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (i1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : i1(t), (n = t.updateQueue) !== null && n1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && N(od), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), lu(xu), i1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, i1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function o1(e, t) {
		switch (yl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return lu(xu), et(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return nt(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Tf(t), t.alternate === null) throw Error(i(340));
					nu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Tf(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					nu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return tp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return et(), null;
			case 10: return lu(t.type), null;
			case 22:
			case 23: return Tf(t), vf(), e !== null && N(od), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return lu(xu), null;
			default: return null;
		}
	}
	function s1(e, t) {
		switch (yl(t), t.tag) {
			case 3:
				lu(xu), et();
				break;
			case 26:
			case 27:
			case 5:
				nt(t);
				break;
			case 4:
				et();
				break;
			case 31:
				t.memoizedState !== null && Tf(t);
				break;
			case 13:
				Tf(t);
				break;
			case 19:
				tp(t);
				break;
			case 10:
				lu(t.type);
				break;
			case 22:
			case 23:
				Tf(t), vf(), e !== null && N(od);
				break;
			case 24: lu(xu);
		}
	}
	function c1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function l1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function u1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				pf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function d1(e, t, n) {
		n.props = ug(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function f1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = cc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							d(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function p1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function m1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function h1(e) {
		for (var t = e.return; t !== null && (v1(t) && n8(e.stateNode, t.stateNode), !_1(t));) t = t.return;
	}
	function g1(e) {
		for (var t = e.return; t !== null && (v1(t) && r8(e.stateNode, t.stateNode), !_1(t));) t = t.return;
	}
	function _1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function v1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function y1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function b1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[bn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function x1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function S1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || x1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function C1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = di)), m1(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (m1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (C1(e, t, n, r), e = e.sibling; e !== null;) C1(e, t, n, r), e = e.sibling;
	}
	function w1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), m1(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (m1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (w1(e, t, n, r), e = e.sibling; e !== null;) w1(e, t, n, r), e = e.sibling;
	}
	function T1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[yn] = e, t[bn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var E1 = !1, e0 = null;
	function t0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (E1 = !0);
	}
	var n0 = null;
	function r0() {
		var e = n0;
		return n0 = null, e;
	}
	var i0 = 0;
	function a0(e, t, n, r, i) {
		return i0 = 0, o0(e.child, t, n, r, i);
	}
	function o0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				E1 = !0, rb(o, i0 === 0 ? t : t + "_" + i0, n), i0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || o0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function s0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || s0(e.child, t), e = e.sibling;
	}
	function c0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (c0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = uc(t.default, t.share)) !== "none" && (a0(e, n, t, null, !1) || s0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function l0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = cc(r, n), a = uc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? c0(e) : a0(e, i, a, null, !1) ? (c0(e), n.paired || t || y2(e, r.onEnter)) : s0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) l0(e, t), e = e.sibling;
		else c0(e);
	}
	function u0(e) {
		if (e0 !== null && e0.size !== 0) {
			var t = e0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = uc(n.default, n.share);
								if (a !== "none" && (a0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, y2(e, n.onShare)) : s0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					u0(e);
				}
				e = e.sibling;
			}
		}
	}
	function d0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = cc(t, e.stateNode), r = e0 === null ? void 0 : e0.get(n), i = uc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (a0(e, n, i, null, !1) ? r === void 0 ? y2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, e0.delete(n), y2(e, t.onShare)) : s0(e.child, !1)), e0 !== null && u0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) d0(e), e = e.sibling;
		else e0 !== null && u0(e);
	}
	function f0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = cc(t, e.stateNode);
				t = uc(t.default, t.update), e.flags &= -5, t !== "none" && a0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && f0(e);
			e = e.sibling;
		}
	}
	function p0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, s0(e.child, !1));
				}
				p0(e);
			}
			e = e.sibling;
		}
	}
	function m0(e) {
		if (e.tag === 30) e.stateNode.paired = null, s0(e.child, !1), p0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) m0(e), e = e.sibling;
		else p0(e);
	}
	function h0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? s0(e.child, !1) : e.subtreeFlags & 33554432 && h0(e), e = e.sibling;
	}
	function g0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && i0 < a.length) {
					var l = a[i0], u = ob(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && rb(c, i0 === 0 ? n : n + "_" + i0, i), s && e.flags & 4 || (n0 === null && (n0 = []), n0.push(c, i0 === 0 ? r : r + "_" + i0, t.memoizedProps)), i0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : g0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function _0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = cc(n, r), a = uc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				i0 = 0, i = g0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || y2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && _0(e, t);
			e = e.sibling;
		}
	}
	var v0 = !1, G = !1, y0 = !1, b0 = !1, x0 = typeof WeakSet == "function" ? WeakSet : Set, S0 = null, C0 = !1, w0 = !1, T0 = !1, E0 = !1;
	function ev(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = ds(e), fs(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, S0 = t, t = n ? 9270 : 1024; S0 !== null;) {
			if (e = S0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && d0(r[a]);
			if (e.alternate === null && e.flags & 2) n && t0(e), tv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && d0(r), tv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && t0(e), tv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, S0 = r) : (n && f0(e), tv(n));
			}
		}
		e0 = null;
	}
	function tv(e) {
		for (; S0 !== null;) {
			var t = S0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = ug(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = cc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = uc(a.default, a.update)) !== "none" && a0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, S0 = r;
				break;
			}
			S0 = t.return;
		}
	}
	function nv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				xv(e, n), r & 4 && c1(5, n);
				break;
			case 1:
				if (xv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = ug(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && u1(n), r & 512 && f1(n, n.return);
				break;
			case 3:
				if (xv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						pf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && T1(n);
			case 26:
			case 5:
				xv(e, n), t === null && r & 4 && y1(n), r & 512 && f1(n, n.return);
				break;
			case 12:
				xv(e, n);
				break;
			case 31:
				xv(e, n), r & 4 && dv(e, n);
				break;
			case 13:
				xv(e, n), r & 4 && fv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = e3.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || v0)) {
					var a = t !== null && t.memoizedState !== null || G;
					t = v0, i = G, v0 = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Cv(e, n, r)) : xv(e, n), v0 = t, G = i;
				}
				break;
			case 30:
				xv(e, n), r & 512 && f1(n, n.return);
				break;
			case 7: r & 512 && f1(n, n.return);
			default: xv(e, n);
		}
	}
	function rv(e, t) {
		for (e = e.child; e !== null;) iv(e, t), e = e.sibling;
	}
	function iv(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				av(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, B = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && rv(e, t);
				break;
			default: rv(e, t);
		}
	}
	function av(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						iv(n, r);
						break e;
					case 22:
						n.memoizedState === null && av(n, r);
						break e;
					default: av(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function ov(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ov(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && er(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var sv = null, cv = !1;
	function lv(e, t, n) {
		for (n = n.child; n !== null;) uv(e, t, n), n = n.sibling;
	}
	function uv(e, t, n) {
		if (L && typeof L.onCommitFiberUnmount == "function") try {
			L.onCommitFiberUnmount(St, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || p1(n, t), lv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				G || p1(n, t), g1(n);
				var r = sv, i = cv;
				eb(n.type) && (sv = n.stateNode, cv = !1), lv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), sv = r, cv = i;
				break;
			case 5: G || p1(n, t), g1(n);
			case 6:
				if (n.tag === 6 && g1(n), r = sv, i = cv, sv = null, lv(e, t, n), sv = r, cv = i, sv !== null) {
					if (cv) try {
						(sv.nodeType === 9 ? sv.body : sv.nodeName === "HTML" ? sv.ownerDocument.body : sv).removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						sv.removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				sv !== null && (cv ? (e = sv, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(sv, n.stateNode));
				break;
			case 4:
				r = sv, i = cv, sv = n.stateNode.containerInfo, cv = !0, lv(e, t, n), sv = r, cv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				l1(2, n, t), G || l1(4, n, t), lv(e, t, n);
				break;
			case 1:
				G || (p1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && d1(n, t, r)), lv(e, t, n);
				break;
			case 21:
				lv(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, lv(e, t, n), G = r;
				break;
			case 30:
				p1(n, t), lv(e, t, n);
				break;
			case 7:
				G || p1(n, t), lv(e, t, n);
				break;
			default: lv(e, t, n);
		}
	}
	function dv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function pv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new x0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new x0()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = t3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function mv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							sv = l.stateNode, cv = !1;
							break e;
						}
						break;
					case 5:
						sv = l.stateNode, cv = !1;
						break e;
					case 3:
					case 4:
						sv = l.stateNode.containerInfo, cv = !0;
						break e;
				}
				l = l.return;
			}
			if (sv === null) throw Error(i(160));
			uv(s, c, o), sv = null, cv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gv(t, e, n), t = t.sibling;
	}
	var hv = null;
	function gv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				mv(t, e, n), _v(e), a & 4 && (l1(3, e, e.return), c1(3, e), l1(5, e, e.return));
				break;
			case 1:
				mv(t, e, n), _v(e), a & 512 && (G || r === null || p1(r, r.return)), a & 64 && v0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = hv, mv(t, e, n), _v(e), a & 512 && (G || r === null || p1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (v0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[En] || r[yn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), l6(r, t, n), r[yn] = e, ar(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[yn] = e, ar(r), t = r;
									}
									e.stateNode = t;
								}
							} else v0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && b1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || G || t.parentNode.removeChild(t) : a.count--, n === null ? v0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				mv(t, e, n), _v(e), a & 512 && (G || r === null || p1(r, r.return)), r !== null && a & 4 && b1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = y0, y0 = !1, mv(t, e, n), y0 = o, _v(e), a & 512 && (G || r === null || p1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						ri(t, ""), B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, b1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (b0 = !0);
				break;
			case 6:
				if (mv(t, e, n), _v(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (B = !1, cx = null, o = hv, hv = b8(t.containerInfo), mv(t, e, n), hv = o, _v(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				b0 && (b0 = !1, vv(e)), B = !1;
				break;
			case 4:
				a = y0, y0 = v0, r = mr(), o = hv, hv = b8(e.stateNode.containerInfo), mv(t, e, n), _v(e), hv = o, B && w0 && (T0 = !0), B = r, y0 = a;
				break;
			case 12:
				mv(t, e, n), _v(e);
				break;
			case 31:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 13:
				mv(t, e, n), _v(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (e2 = pt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = v0, l = G, u = y0;
				v0 = c || o, y0 = u || o, G = l || s, mv(t, e, n), G = l, y0 = u, v0 = c, _v(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || v0 || G || (t = s || G, n = v0, r = G, v0 = o || v0, G = t, Sv(e, 2), v0 = n, G = r), !o && y0 || rv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, pv(e, n));
				break;
			case 19:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 30:
				a & 512 && (G || r === null || p1(r, r.return)), a = mr(), o = w0, s = (n & 335544064) === n, c = e.memoizedProps, w0 = s && uc(c.default, c.update) !== "none", mv(t, e, n), _v(e), s && r !== null && B && (e.flags |= 4), w0 = o, B = a;
				break;
			case 21: break;
			case 7: a & 512 && (G || r === null || p1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: mv(t, e, n), _v(e);
		}
	}
	function _v(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (x1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (v1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (_1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						w1(e, S1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (ri(l, ""), n.flags &= -33), w1(e, S1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						C1(e, S1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function yv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) bv(t, e), t = t.sibling;
		else _0(t, !1);
	}
	function bv(e, t) {
		var n = e.alternate;
		if (n === null) l0(e, !1);
		else switch (e.tag) {
			case 3:
				if (E0 = C0 = !1, r0(), yv(t, e), !C0 && !T0) {
					if ((e = n0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), E0 = !0;
				}
				n0 = null;
				break;
			case 5:
				yv(t, e);
				break;
			case 4:
				r = C0, C0 = !1, yv(t, e), C0 && (T0 = !0), C0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? yv(t, e) : l0(e, !1));
				break;
			case 30:
				r = C0, i = r0(), C0 = !1, yv(t, e), C0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = cc(a, o), o = cc(n.memoizedProps, o);
				var s = uc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, i0 = 0, t = g0(e, n, t, o, s, a, !0), i0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (y2(e, e.memoizedProps.onUpdate), n0 = i) : i !== null && (i.push.apply(i, n0), n0 = i), C0 = e.flags & 32 ? !0 : r;
				break;
			default: yv(t, e);
		}
	}
	function xv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) nv(e, t.alternate, t), t = t.sibling;
	}
	function Sv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					l1(4, n, n.return), Sv(n, r);
					break;
				case 1:
					p1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && d1(n, n.return, i), Sv(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					p1(n, n.return), n.tag !== 5 && n.tag !== 27 || g1(n), Sv(n, r);
					break;
				case 6:
					g1(n);
					break;
				case 26:
					p1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Sv(n, r);
					break;
				case 22:
					n.memoizedState === null && Sv(n, r);
					break;
				case 30:
					p1(n, n.return), Sv(n, r);
					break;
				case 7: p1(n, n.return);
				default: Sv(n, r);
			}
			e = e.sibling;
		}
	}
	function Cv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Cv(i, a, n), c1(4, a);
					break;
				case 1:
					if (Cv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) ff(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && u1(a), f1(a, a.return);
					break;
				case 27: n & 2 && T1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || h1(a), Cv(i, a, n), s && r === null && o & 4 && y1(a), f1(a, a.return);
					break;
				case 6:
					h1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || v0 || ux(b8(c.ownerDocument), a.type, c), Cv(i, a, n), s && r === null && o & 4 && y1(a), f1(a, a.return);
					break;
				case 12:
					Cv(i, a, n);
					break;
				case 31:
					Cv(i, a, n), s && o & 4 && dv(i, a);
					break;
				case 13:
					Cv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 22:
					a.memoizedState === null && Cv(i, a, n), f1(a, a.return);
					break;
				case 30:
					Cv(i, a, n), f1(a, a.return);
					break;
				case 7: f1(a, a.return);
				default: Cv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function wv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Cu(n));
	}
	function Tv(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && Cu(e));
	}
	function Ev(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ey(e, t, n, r), t = t.sibling;
		else i && h0(t);
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && m0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ev(e, t, n, r), a & 2048 && c1(9, t);
				break;
			case 1:
				Ev(e, t, n, r);
				break;
			case 3:
				Ev(e, t, n, r), i && E0 && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && Cu(a)));
				break;
			case 12:
				if (a & 2048) {
					Ev(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Ev(e, t, n, r);
				break;
			case 31:
			case 13:
				Ev(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && m0(t), o._visibility & 2 ? Ev(e, t, n, r) : (o._visibility |= 2, ty(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && m0(s), o._visibility & 2 ? Ev(e, t, n, r) : ny(e, t)), a & 2048 && wv(s, t);
				break;
			case 24:
				Ev(e, t, n, r), a & 2048 && Tv(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (s0(a.child, !0), s0(t.child, !0)), Ev(e, t, n, r);
				break;
			default: Ev(e, t, n, r);
		}
	}
	function ty(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ty(a, o, s, c, i), c1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ty(a, o, s, c, i)) : u._visibility & 2 ? ty(a, o, s, c, i) : ny(a, o), i && l & 2048 && wv(o.alternate, o);
					break;
				case 24:
					ty(a, o, s, c, i), i && l & 2048 && Tv(o.alternate, o);
					break;
				default: ty(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ny(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ny(n, r), i & 2048 && wv(r.alternate, r);
					break;
				case 24:
					ny(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				default: ny(n, r);
			}
			t = t.sibling;
		}
	}
	var ry = 8192;
	function iy(e, t, n) {
		if (e.subtreeFlags & ry) for (e = e.child; e !== null;) ay(e, t, n), e = e.sibling;
	}
	function ay(e, t, n) {
		switch (e.tag) {
			case 26:
				iy(e, t, n), e.flags & ry && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, hv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				iy(e, t, n), e.flags & ry && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = hv;
				hv = b8(e.stateNode.containerInfo), iy(e, t, n), hv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = ry, ry = 16777216, iy(e, t, n), ry = r) : iy(e, t, n));
				break;
			case 30:
				if ((e.flags & ry) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, e0 === null && (e0 = /* @__PURE__ */ new Map()), e0.set(r, i);
				}
				iy(e, t, n);
				break;
			default: iy(e, t, n);
		}
	}
	function oy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function sy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				S0 = r, uy(r, e);
			}
			oy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) cy(e), e = e.sibling;
	}
	function cy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				sy(e), e.flags & 2048 && l1(9, e, e.return);
				break;
			case 3:
			case 12:
				sy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ly(e)) : sy(e);
				break;
			default: sy(e);
		}
	}
	function ly(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				S0 = r, uy(r, e);
			}
			oy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					l1(8, t, t.return), ly(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, ly(t));
					break;
				default: ly(t);
			}
			e = e.sibling;
		}
	}
	function uy(e, t) {
		for (; S0 !== null;) {
			var n = S0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					l1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Cu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, S0 = r;
			else for (n = e; S0 !== null;) {
				r = S0;
				var i = r.sibling, a = r.return;
				if (ov(r), r === n) {
					S0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, S0 = i;
					break;
				}
				S0 = a;
			}
		}
	}
	var dy = {
		getCacheForType: function(e) {
			var t = hu(xu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return hu(xu).controller.signal;
		}
	}, fy = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, py = null, my = !1, hy = !1, gy = !1, _y = 0, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = null, Ty = null, Ey = !1, e2 = 0, t2 = 0, n2 = 1e400, r2 = null, i2 = null, a2 = 0, o2 = null, s2 = null, c2 = 0, l2 = 0, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = 0, g2 = null;
	function _2() {
		return K & 2 && Y !== 0 ? Y & -Y : j.T === null ? gn() : h3();
	}
	function v2() {
		if (Sy === 0) {
			if (!(Y & 536870912) || H) {
				var e = en;
				!((en <<= 1) & 3932160) && (en = 262144), Sy = e;
			} else Sy = 536870912;
		}
		return (e = yf.current) !== null && (e.flags |= 32), Sy;
	}
	function y2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(cc(e.memoizedProps, n))), p2 === null && (p2 = []), p2.push(t.bind(null, r));
		}
	}
	function b2(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (e4(e, 0), w2(e, Y, Sy, !1)), un(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (by |= n), vy === 4 && w2(e, Y, Sy, !1)), c3(e));
	}
	function x2(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || an(e, t), a = r ? function(e, t) {
			var n = K;
			K |= 2;
			var r = r4(), a = i4();
			q !== e || Y !== t ? (r2 = null, n2 = pt() + 500, e4(e, t)) : hy = an(e, t);
			e: do
				try {
					if (X !== 0 && J !== null) {
						t = J;
						var o = py;
						t: switch (X) {
							case 1:
								X = 0, py = null, d4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (md(o)) {
									X = 0, py = null, u4(t);
									break;
								}
								t = function() {
									X !== 2 && X !== 9 || q !== e || (X = 7), c3(e);
								}, o.then(t, t);
								break e;
							case 3:
								X = 7;
								break e;
							case 4:
								X = 5;
								break e;
							case 7:
								md(o) ? (X = 0, py = null, u4(t)) : (X = 0, py = null, d4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (J.tag) {
									case 26: s = J.memoizedState;
									case 5:
									case 27:
										var c = J;
										if (s ? fx(s) : c.stateNode.complete) {
											X = 0, py = null;
											var l = c.sibling;
											if (l !== null) J = l;
											else {
												var u = c.return;
												u === null ? J = null : (J = u, f4(u));
											}
											break t;
										}
								}
								X = 0, py = null, d4(e, t, o, 5);
								break;
							case 6:
								X = 0, py = null, d4(e, t, o, 6);
								break;
							case 8:
								E2(), vy = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					c4();
					break;
				} catch (t) {
					t4(e, t);
				}
			while (1);
			return su = ou = null, j.H = r, j.A = a, K = n, J === null ? (q = null, Y = 0, hc(), vy) : 0;
		}(e, t) : o4(e, t, !0), o = r;
		do {
			if (a === 0) {
				hy && !r && w2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !C2(n)) a = o4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = wy;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (e4(c, s).flags |= 256), (s = o4(c, s, !1)) !== 2 && s !== 6) {
								if (gy && !l) {
									c.errorRecoveryDisabledLanes |= o, by |= o, a = 4;
									break e;
								}
								o = Ty, Ty = a, o !== null && (Ty === null ? Ty = o : Ty.push.apply(Ty, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					e4(e, 0), w2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							w2(r, t, Sy, !my);
							break e;
						case 2:
							Ty = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = e2 + 300 - pt(), 10 < a)) {
						if (w2(r, t, Sy, !my), rn(r, 0, !0) !== 0) break e;
						c2 = t, r.timeoutHandle = x6(S2.bind(null, r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, "Throttled", -0, 0), a);
						break e;
					}
					S2(r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		c3(e);
	}
	function S2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: di
		}, e0 = null, ay(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? e2 - pt() : (a & 4194048) === a ? t2 - pt() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (c2 = a, e.cancelPendingCommit = m(m4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), w2(e, a, o, !l)) : m4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function C2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!as(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function w2(e, t, n, r) {
		t = on(e, t), t &= ~xy, t &= ~by, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && dn(e, n, t);
	}
	function T2() {
		return K & 6 ? !0 : (l3(0, !1), !1);
	}
	function E2() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, su = ou = null, bp(e), bd = null, xd = 0, e = J;
			for (; e !== null;) s1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function e4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), c2 = 0, E2(), q = e, J = n = Tc(e.current, null), Y = t, X = 0, py = null, my = !1, hy = an(e, t), gy = !1, Cy = Sy = xy = by = yy = vy = 0, Ty = wy = null, Ey = !1, _y = on(e, t), hc(), n;
	}
	function t4(e, t) {
		U = null, j.H = ng, t === ud || t === fd ? (t = vd(), X = 3) : t === dd ? (t = vd(), X = 4) : X = t === bg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, py = t, J === null && (vy = 1, mg(e, ol(t, e.current)));
	}
	function n4() {
		var e = yf.current;
		return e === null ? !0 : (Y & 4194048) === Y ? bf === null : (Y & 62914560) === Y || Y & 536870912 ? e === bf : !1;
	}
	function r4() {
		var e = j.H;
		return j.H = ng, e === null ? ng : e;
	}
	function i4() {
		var e = j.A;
		return j.A = dy, e;
	}
	function a4() {
		vy = 4, my || (Y & 4194048) !== Y && yf.current !== null || (hy = !0), !(yy & 0x7ffffff) && !(by & 0x7ffffff) || q === null || w2(q, Y, Sy, !1);
	}
	function o4(e, t, n) {
		var r = K;
		K |= 2;
		var i = r4(), a = i4();
		(q !== e || Y !== t) && (r2 = null, e4(e, t)), t = !1;
		var o = vy;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = py;
					switch (X) {
						case 8:
							E2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							yf.current === null && (t = !0);
							var l = X;
							if (X = 0, py = null, d4(e, s, c, l), n && hy) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, py = null, d4(e, s, c, l);
					}
				}
				s4(), o = vy;
				break;
			} catch (t) {
				t4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, su = ou = null, K = r, j.H = i, j.A = a, J === null && (q = null, Y = 0, hc()), o;
	}
	function s4() {
		for (; J !== null;) l4(J);
	}
	function c4() {
		for (; J !== null && !dt();) l4(J);
	}
	function l4(e) {
		var t = T_(e.alternate, e, _y);
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : J = t;
	}
	function u4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = s_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = s_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				bp(t);
				var r = t;
				r === xl && (H ? (eu(r), r.tag === 5 && r.stateNode != null && (V = r.stateNode)) : (eu(r), H = !0));
			default: s1(n, t), t = J = Ec(t, _y), t = T_(n, t, _y);
		}
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : J = t;
	}
	function d4(e, t, n, r) {
		su = ou = null, bp(t), bd = null, xd = 0;
		var i = t.return;
		try {
			if (yg(e, i, t, n, Y)) {
				vy = 1, mg(e, ol(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			vy = 1, mg(e, ol(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : hy || Y & 536870912 ? e = !1 : (my = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = yf.current) !== null && r.tag === 13 && (r.flags |= 16384)), p4(t, e)) : f4(t);
	}
	function f4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				p4(t, my);
				return;
			}
			e = t.return;
			var n = a1(t.alternate, t, _y);
			if (n !== null) {
				J = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		vy === 0 && (vy = 5);
	}
	function p4(e, t) {
		do {
			var n = o1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		vy = 6, J = null;
	}
	function m4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			x4();
		while (a2 !== 0);
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === q && (J = q = null, Y = 0), s2 = t, o2 = e, c2 = n, u2 = a, d2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (l2 = s, s |= mc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - Ct(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && dn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), p2 = null, (n & 335544064) === n ? (m2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (m2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return lt(e, t);
				}(_t, function() {
					return S4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), E1 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = j.T, j.T = null, i = M.p, M.p = 2, a = K, K |= 4;
					try {
						ev(e, t, n);
					} finally {
						K = a, M.p = i, j.T = r;
					}
				}
				a2 = 1, E1 ? f2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, m2, _4, v4, g4, y4, S4, h4, null, null) : (_4(), v4(), y4());
			}(e, t, n, s, c, l, f);
		}
	}
	function h4(e) {
		a2 !== 0 && (0, o2.onRecoverableError)(e, { componentStack: null });
	}
	function g4() {
		a2 === 3 && (a2 = 0, bv(s2, o2), a2 = 4);
	}
	function _4() {
		if (a2 === 1) {
			a2 = 0;
			var e = o2, t = s2, n = c2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null;
				var i = M.p;
				M.p = 2;
				var a = K;
				K |= 4;
				try {
					w0 = T0 = !1, gv(t, e, n), n = m6;
					var o = ds(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && us(s.ownerDocument.documentElement, s)) {
						if (c !== null && fs(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ls(s, h), v = ls(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					K = a, M.p = i, j.T = r;
				}
			}
			e.current = t, a2 = 2;
		}
	}
	function v4() {
		if (a2 === 2) {
			a2 = 0;
			var e = o2, t = s2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = K;
				K |= 4;
				try {
					nv(e, t.alternate, t);
				} finally {
					K = i, M.p = r, j.T = n;
				}
			}
			a2 = 3;
		}
	}
	function y4() {
		if (a2 === 4 || a2 === 3) {
			a2 = 0;
			var e = f2;
			f2 = null, ft();
			var t = o2, n = s2, r = c2, i = d2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? a2 = 5 : (a2 = 0, s2 = o2 = null, b4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (i2 = null), hn(r), n = n.stateNode, L && typeof L.onCommitFiberRoot == "function") try {
				L.onCommitFiberRoot(St, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = j.T, a = M.p, M.p = 2, j.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					j.T = n, M.p = a;
				}
			}
			if (i = p2, o = m2, m2 = null, i !== null && (p2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			c2 & 3 && x4(), c3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === g2 ? h2++ : (h2 = 0, g2 = t) : (h2 = 0, g2 = null), l3(0, !1);
		}
	}
	function b4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, Cu(t));
	}
	function x4() {
		return f2 !== null && (f2.skipTransition(), f2 = null), _4(), v4(), y4(), S4();
	}
	function S4() {
		if (a2 !== 5) return !1;
		var e = o2, t = l2;
		l2 = 0;
		var n = hn(c2), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = u2, u2 = null;
			var o = o2, s = c2;
			if (a2 = 0, s2 = o2 = null, c2 = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, cy(o.current), ey(o, o.current, s, n), K = c, l3(0, !1), L && typeof L.onPostCommitFiberRoot == "function") try {
				L.onPostCommitFiberRoot(St, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, b4(e, t);
		}
	}
	function C4(e, t, n) {
		t = ol(n, t), t = gg(e.stateNode, t, 2), (e = of(e, t, 2)) !== null && (un(e, 2), c3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) C4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				C4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (i2 === null || !i2.has(r))) {
					e = ol(n, e), n = _g(2), (r = of(t, n, 2)) !== null && (vg(n, r, t, e), un(r, 2), c3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new fy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (gy = !0, i.add(n), e = T4.bind(null, e, t, n), t.then(e, e));
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (vy === 4 || vy === 3 && (Y & 62914560) === Y && 300 > pt() - e2 ? K & 2 ? xy |= n : e4(e, 0) : xy |= n, Cy === Y && (Cy = 0)), c3(e);
	}
	function E4(e, t) {
		t === 0 && (t = cn()), (e = vc(e, t)) !== null && (un(e, t), c3(e));
	}
	function e3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), E4(e, n);
	}
	function t3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), E4(e, n);
	}
	var n3 = null, r3 = null, i3 = !1, a3 = !1, o3 = !1, s3 = 0;
	function c3(e) {
		e !== r3 && e.next === null && (r3 === null ? n3 = r3 = e : r3 = r3.next = e), a3 = !0, i3 || (i3 = !0, T6(function() {
			K & 6 ? lt(ht, u3) : d3();
		}));
	}
	function l3(e, t) {
		if (!o3 && a3) {
			o3 = !0;
			do
				for (var n = !1, r = n3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, m3(r, a));
						} else a = Y, !((a = rn(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || an(r, a) || (n = !0, m3(r, a));
					}
					r = r.next;
				}
			while (n);
			o3 = !1;
		}
	}
	function u3() {
		d3();
	}
	function d3() {
		a3 = i3 = !1;
		var e = 0;
		s3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = s3);
		for (var t = pt(), n = null, r = n3; r !== null;) {
			var i = r.next, a = f3(r, t);
			a === 0 ? (r.next = null, n === null ? n3 = i : n.next = i, i === null && (r3 = n)) : (n = r, (e !== 0 || a & 3) && (a3 = !0)), r = i;
		}
		a2 !== 0 && a2 !== 5 || l3(e, !1), s3 !== 0 && (s3 = 0);
	}
	function f3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = sn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = rn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ut(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || an(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && ut(r), hn(n)) {
				case 2:
				case 8:
					n = gt;
					break;
				case 32:
					n = _t;
					break;
				case 268435456:
					n = yt;
					break;
				default: n = _t;
			}
			return r = p3.bind(null, e), n = lt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ut(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function p3(e, t) {
		if (a2 !== 0 && a2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (x4() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = rn(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (x2(e, r, t), f3(e, pt()), e.callbackNode != null && e.callbackNode === n ? p3.bind(null, e) : null);
	}
	function m3(e, t) {
		if (x4()) return null;
		x2(e, t, !0);
	}
	function h3() {
		if (s3 === 0) {
			var e = td;
			e === 0 && (e = Et, !((Et <<= 1) & 261888) && (Et = 256)), s3 = e;
		}
		return s3;
	}
	function g3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ui(e);
	}
	for (var _3 = 0; _3 < ac.length; _3++) {
		var v3 = ac[_3];
		oc(v3.toLowerCase(), "on" + (v3[0].toUpperCase() + v3.slice(1)));
	}
	oc(ws, "onAnimationEnd"), oc(Ts, "onAnimationIteration"), oc(Es, "onAnimationStart"), oc("dblclick", "onDoubleClick"), oc("focusin", "onFocus"), oc("focusout", "onBlur"), oc(ec, "onTransitionRun"), oc(tc, "onTransitionStart"), oc(nc, "onTransitionCancel"), oc(rc, "onTransitionEnd"), ur("onMouseEnter", ["mouseout", "mouseover"]), ur("onMouseLeave", ["mouseout", "mouseover"]), ur("onPointerEnter", ["pointerout", "pointerover"]), ur("onPointerLeave", ["pointerout", "pointerover"]), lr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), lr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), lr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), lr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), lr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), lr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var y3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), b3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(y3));
	function x3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						dc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						dc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Sn];
		n === void 0 && (n = t[Sn] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (T3(t, e, 2, !1), n.add(r));
	}
	function S3(e, t, n) {
		var r = 0;
		t && (r |= 4), T3(n, e, r, t);
	}
	var C3 = "_reactListening" + Math.random().toString(36).slice(2);
	function w3(e) {
		if (!e[C3]) {
			e[C3] = !0, sr.forEach(function(t) {
				t !== "selectionchange" && (b3.has(t) || S3(t, !1, e), S3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[C3] || (t[C3] = !0, S3("selectionchange", !1, t));
		}
	}
	function T3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !xi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function E3(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = tr(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		vi(function() {
			var r = o, i = pi(n), s = [];
			e: {
				var c = ic.get(e);
				if (c !== void 0) {
					var l = aa, u = e;
					switch (e) {
						case "keypress": if (ea(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Ca;
							break;
						case "focusin":
							u = "focus", l = ma;
							break;
						case "focusout":
							u = "blur", l = ma;
							break;
						case "beforeblur":
						case "afterblur":
							l = ma;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = fa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = pa;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Ea;
							break;
						case ws:
						case Ts:
						case Es:
							l = ha;
							break;
						case rc:
							l = eo;
							break;
						case "scroll":
						case "scrollend":
							l = sa;
							break;
						case "wheel":
							l = to;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = ga;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = wa;
							break;
						case "submit":
							l = Ta;
							break;
						case "toggle":
						case "beforetoggle": l = no;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = yi(m, p)) != null && d.push(e6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== fi && (u = n.relatedTarget || n.fromElement) && (tr(u) || u[xn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? tr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = fa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = wa, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : rr(c), h = l == null ? u : rr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, tr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? w(c, l, n6) : null, c !== null && r6(s, u, c, d, !1), l !== null && f !== null && r6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? rr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = xo;
					else if (ho(c)) {
						if (So) _ = is;
						else {
							_ = ns;
							var v = ts;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && si(r.elementType) && (_ = xo) : _ = rs;
					if (_ &&= _(e, r)) {
						go(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? rr(r) : window, e) {
					case "focusin":
						(ho(v) || v.contentEditable === "true") && (ms = v, hs = r, gs = null);
						break;
					case "focusout":
						gs = hs = ms = null;
						break;
					case "mousedown":
						_s = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						_s = !1, vs(s, n, i);
						break;
					case "selectionchange": if (ps) break;
					case "keydown":
					case "keyup": vs(s, n, i);
				}
				var y;
				if (io) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else po ? uo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (so && n.locale !== "ko" && (po || b !== "onCompositionStart" ? b === "onCompositionEnd" && po && (y = Ei()) : (Ci = i, wi = "value" in Ci ? Ci.value : Ci.textContent, po = !0)), v = t6(r, b), 0 < v.length && (b = new _a(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = fo(n)) !== null) && (b.data = y))), (y = oo ? function(e, t) {
					switch (e) {
						case "compositionend": return fo(t);
						case "keypress": return t.which === 32 ? (lo = !0, co) : null;
						case "textInput": return (e = t.data) === co && lo ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (po) return e === "compositionend" || !io && uo(e, t) ? (e = Ei(), Ti = wi = Ci = null, po = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return so && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = t6(r, "onBeforeInput"), 0 < b.length && (v = new _a("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = g3((i[bn] || null).action), o = r.submitter;
						o && (t = (t = o[bn] || null) ? g3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new aa("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (s3 !== 0) {
											var e = new FormData(i, o);
											hh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), hh(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(s, e, r, n, i);
			}
			x3(s, t);
		});
	}
	function e6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function t6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = yi(e, n)) != null && r.unshift(e6(e, i, a)), (i = yi(e, t)) != null && r.push(e6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function n6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function r6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yi(n, a)) != null && o.unshift(e6(n, l, c)) : i || (l = yi(n, a)) != null && o.push(e6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var i6 = /\r\n?/g, a6 = /\u0000|\uFFFD/g;
	function o6(e) {
		return (typeof e == "string" ? e : "" + e).replace(i6, "\n").replace(a6, "");
	}
	function s6(e, t) {
		return t = o6(t), o6(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || ri(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && ri(e, "" + r);
				else return;
				break;
			case "className":
				gr(e, "class", r);
				break;
			case "tabIndex":
				gr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				gr(e, n, r);
				break;
			case "style":
				oi(e, r, o);
				return;
			case "data": if (t !== "object") {
				gr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ui(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ui(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = di);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = ui(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), hr(e, "popover", r);
				break;
			case "xlinkActuate":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				hr(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ci.get(n) || n, hr(e, n, r);
			else return;
		}
		B = !0;
	}
	function c6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				oi(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") ri(e, r);
				else if (typeof r == "number" || typeof r == "bigint") ri(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = di);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!cr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[bn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					B = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : hr(e, n, r);
				}
				return;
		}
		B = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				Tr(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ei(e, !!r, n, !0) : ei(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				ni(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < y3.length; r++) Q(y3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (si(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (B = !0), o = m;
							break;
						case "name":
							m !== f && (B = !0), a = m;
							break;
						case "checked":
							m !== f && (B = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (B = !0), d = m;
							break;
						case "value":
							m !== f && (B = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (B = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				wr(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (B = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (B = !0), c = o;
						break;
					case "multiple": o !== l && (B = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ei(e, !!n, n ? [] : "", !1) : ei(e, !!n, t, !0)) : ei(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (B = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (B = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				ti(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (B = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (si(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[yn] = r, n[bn] = t, l6(n, e, t), ar(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[En] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return v(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return v(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = v(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = v(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = v(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : T({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), d(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), d(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = v(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		d(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		d(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = v(e), (e = h6(e).activeElement) !== null && d(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), d(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), d(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = v(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = v(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return d(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : v(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		d(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = v(t);
		if (n.length === 0) {
			if (n = r, h(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = g(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = v(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = v(n[0]), i = v(n[n.length - 1]);
		var a = h(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = tr(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = p(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = w(n, a, C)) === null ? t = !1 : (d(t, !0, x, a, n), a = y, y = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = w(r, a, C)) === null ? t = !1 : (d(t, !0, S, a, r), a = y, b = y = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		d(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = g(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = v(r), Eb(e, n);
				return;
			}
			if ((r = v(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = v(a), Eb(a, n)) : v(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = v(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), er(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[En]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === di && (e.onclick = null), er(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		er(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = M.d;
	M.d = {
		f: function() {
			var e = x8.f(), t = T2();
			return e || t;
		},
		r: function(e) {
			var t = nr(e);
			t !== null && t.tag === 5 && t.type === "form" ? _h(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + Cr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Cr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Cr(n.imageSizes) + "\"]")) : i += "[href=\"" + Cr(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = T({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[z] = !0, o.onload = o.onerror = function() {
						or(o);
					}), ar(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Cr(r) + "\"][href=\"" + Cr(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = T({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), ar(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = ir(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), ar(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = ir(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = T({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						ar(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = ir(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), ar(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = Cr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), ar(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var a = (a = we.current) ? b8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = ir(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = ir(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = ir(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + Cr(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return T({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[z]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[z] = !0, t.onload = t.onerror = or.bind(null, t), l6(t, "link", n), ar(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + Cr(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Cr(n.href) + "\"]");
				if (r) return t.instance = r, ar(r), r;
				var a = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), ar(r), l6(r, "style", a), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = T8(n.href);
				var o = e.querySelector(E8(a));
				if (o) return t.state.loading |= 4, t.instance = o, ar(o), o;
				r = ex(n), (a = v8.get(a)) && ox(r, a), o = (e.ownerDocument || e).createElement("link"), ar(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (a = e.querySelector(rx(o))) ? (t.instance = a, ar(a), a) : (r = n, (a = v8.get(o)) && (r = T({}, n), sx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), ar(a), l6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[En] || a[yn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, ar(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), ar(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: k,
		Provider: null,
		Consumer: null,
		_currentValue: ve,
		_currentValue2: ve,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ln(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ln(0), this.hiddenUpdates = ln(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = xc : xc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = af(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = of(e, r, t)) !== null && (b2(n, e, t), sf(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = vc(e, 67108864);
			t !== null && b2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _2();
			t = mn(t);
			var n = vc(e, t);
			n !== null && b2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, o5(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, o5(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) E3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = nr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = nn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									c3(a), !(K & 6) && (n2 = pt() + 500, l3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = vc(a, 2)) !== null && b2(s, a, 2), T2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && E3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else E3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = pi(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = tr(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (mt()) {
				case ht: return 2;
				case gt: return 8;
				case _t:
				case vt: return 32;
				case yt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = nr(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = tr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, _n(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, _n(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				fi = r, n.target.dispatchEvent(r), fi = null;
			} else return (t = nr(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = nr(n);
				a !== null && (e.splice(t, 3), t -= 3, hh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[bn] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[bn] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Tx(t.current, _2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), T2(), t[xn] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = gn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.1") throw Error(i(527, a7, "19.3.1"));
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : l(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			St = s7.inject(o7), L = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = dg, o = fg, s = pg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Cc(3, null, null, t), e.current = a, a.stateNode = e, t = Su(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, nf(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, n7), e[xn] = t.current, w3(e), new r7(t);
	};
})), 
// node_modules/react-dom/client.js
n = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = (
// node_modules/@base-ui/utils/formatErrorMessage.mjs
function(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
})("https://base-ui.com/production-error", "Base UI"), 
// node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
v = /* @__PURE__ */ t(u(), 1), y = /*#__PURE__*/ v.createContext(void 0);
function b(e) {
	let t = v.useContext(y);
	if (!e && t === void 0) throw Error(_(27));
	return t;
}
// node_modules/@base-ui/utils/useRefWithInit.mjs
var x = {};
function S(e, t) {
	let n = v.useRef(x);
	return n.current === x && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function C(e, t, n, r) {
	let i = S(w).current;
	return (i.refs[0] !== e || i.refs[1] !== t || i.refs[2] !== n || i.refs[3] !== r) && T(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function w() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function T(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (typeof i == "function") {
					let t = i(n);
					typeof t == "function" && (r[e] = t);
				} else typeof i == "object" && i && (i.current = n);
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (typeof n == "function") {
						let t = r[e];
						typeof t == "function" ? t() : n(null);
					} else typeof n == "object" && n && (n.current = null);
				}
			};
		}
	};
}
// node_modules/@base-ui/utils/reactVersion.mjs
var ee = parseInt(v.version, 10);
function te(e) {
	return ee >= e;
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function E(e) {
	if (!/*#__PURE__*/ v.isValidElement(e)) return null;
	let t = e.props;
	return (te(19) ? t?.ref : e.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function D(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/utils/empty.mjs
function ne() {}
var O = Object.freeze([]), re = Object.freeze({}), 
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
k = {};
function ie(e, t, n, r, i) {
	if (!n && !r && !i && !e) return ae(t);
	let a = ae(e);
	return t && (a = oe(a, t)), n && (a = oe(a, n)), r && (a = oe(a, r)), i && (a = oe(a, i)), a;
}
function ae(e) {
	if (ce(e)) return { ...e(k) };
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		se(e, n) && (t[e] = le(n));
	}
	return t;
}
function oe(e, t) {
	return ce(t) ? t(e) : function(e, t) {
		if (!t) return e;
		for (let n in t) {
			let r = t[n];
			switch (n) {
				case "style":
					e[n] = D(e.style, r);
					break;
				case "className":
					e[n] = de(e.className, r);
					break;
				default: e[n] = se(n, r) ? le(r, e[n]) : r;
			}
		}
		return e;
	}(e, t);
}
function se(e, t) {
	if (!e.startsWith("on")) return !1;
	let n = e.charCodeAt(2);
	return n >= 65 && n <= 90 && (typeof t == "function" || t === void 0);
}
function ce(e) {
	return typeof e == "function";
}
function le(e, t) {
	return e ? (...n) => {
		let r = n[0], i = typeof r == "object" && r && "nativeEvent" in r ? ue(r) : null, a = e(...n);
		return t && !i?.baseUIHandlerPrevented && t(...n), a;
	} : t;
}
function ue(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function de(e, t) {
	return t ? e ? t + " " + e : t : e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function fe(e, t, n = {}) {
	var r;
	let { ref: i, props: a } = n, o = n.state ?? re, s = typeof document < "u";
	if (n.enabled === !1) return s && C(null, null), null;
	let c = me(t.render), l = (
	// node_modules/@base-ui/react/utils/resolveClassName.mjs
	function(e, t) {
		return typeof e == "function" ? e(t) : e;
	})(t.className, o), u = (
	// node_modules/@base-ui/react/utils/resolveStyle.mjs
	function(e, t) {
		return typeof e == "function" ? e(t) : e;
	})(t.style, o), d = (
	// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
	function(e, t) {
		let n = {};
		for (let r in e) {
			let i = e[r];
			if (t?.hasOwnProperty(r)) {
				let e = t[r](i);
				e != null && Object.assign(n, e);
			} else i && (n[`data-${r.toLowerCase()}`] = i === !0 ? "" : i.toString());
		}
		return n;
	})(o, n.stateAttributesMapping), f = a ? {
		...d,
		...(r = a, Array.isArray(r) ? function(e) {
			if (e.length === 0) return k;
			if (e.length === 1) return ae(e[0]);
			let t = ae(e[0]);
			for (let n = 1; n < e.length; n += 1) t = oe(t, e[n]);
			return t;
		}(r) : ie(void 0, r))
	} : d;
	return s && (f.ref = Array.isArray(i) ? function(e) {
		let t = S(w).current;
		return function(e, t) {
			return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
		}(t, e) && T(t, e), t.callback;
	}([
		f.ref,
		E(c),
		...i
	]) : C(f.ref, E(c), i)), l !== void 0 && (f.className = de(f.className, l)), u !== void 0 && (f.style = D(f.style, u)), function(e, t, n, r) {
		if (t) {
			if (typeof t == "function") return t(n, r);
			let e = ie(n, t.props);
			return e.ref = n.ref, /*#__PURE__*/ v.cloneElement(t, e);
		}
		return e === "button" ? /*#__PURE__*/ v.createElement("button", {
			type: "button",
			...n,
			key: n.key
		}) : e === "img" ? /*#__PURE__*/ v.createElement("img", {
			alt: "",
			...n,
			key: n.key
		}) : /*#__PURE__*/ v.createElement(e, n);
	}(e, c, f, o);
}
var pe = Symbol.for("react.lazy");
function me(e) {
	if (e?.$$typeof !== pe) return e;
	let t;
	return v.Children.forEach(e, (e) => {
		t ??= e;
	}), /*#__PURE__*/ v.isValidElement(t) ? t : e;
}
// node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
var A = "data-starting-style", 
// node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
he = { [A]: "" }, ge = { "data-ending-style": "" }, r = { transitionStatus(e) {
	return e === "starting" ? he : e === "ending" ? ge : null;
} }, 
// node_modules/@base-ui/react/utils/popups/popupStateMapping.mjs
j = { "data-open": "" }, M = { "data-closed": "" }, ve = { "data-anchor-hidden": "" }, ye = {
	open(e) {
		return e ? j : M;
	},
	anchorHidden(e) {
		return e ? ve : null;
	},
	...r
}, 
// node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
be = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = b(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return fe("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: ye,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, o],
		enabled: a || !l
	});
});
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function xe() {
	return typeof window < "u";
}
function N(e) {
	return Se(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function P(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Se(e) {
	return xe() ? e instanceof Node || e instanceof P(e).Node : !1;
}
function Ce(e) {
	return xe() ? e instanceof Element || e instanceof P(e).Element : !1;
}
function we(e) {
	return xe() ? e instanceof HTMLElement || e instanceof P(e).HTMLElement : !1;
}
function Te(e) {
	return !xe() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof P(e).ShadowRoot;
}
function Ee(e) {
	return /^(html|body|#document)$/.test(N(e));
}
function et(e) {
	return P(e).getComputedStyle(e);
}
function tt(e) {
	if (N(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Te(e) && e.host || ((Se(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
	return Te(t) ? t.host : t;
}
// node_modules/@base-ui/utils/safeReact.mjs
var nt = { ...v }, 
// node_modules/@base-ui/utils/useStableCallback.mjs
rt = nt.useInsertionEffect, it = rt && rt !== nt.useLayoutEffect ? rt : (e) => e();
function F(e) {
	let t = S(at).current;
	return t.next = e, it(t.effect), t.trampoline;
}
function at() {
	let e = {
		next: void 0,
		callback: ot,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function ot() {}
var I = typeof document < "u" ? v.useLayoutEffect : () => {}, 
// node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
st = /*#__PURE__*/ v.createContext(void 0);
function ct(e) {
	let t = v.useContext(st);
	if (t === void 0 && !e) throw Error(_(16));
	return t;
}
var { userAgent: lt, platform: ut, maxTouchPoints: dt } = typeof navigator > "u" ? {
	userAgent: "",
	platform: "",
	maxTouchPoints: 0
} : {
	userAgent: navigator.userAgent,
	platform: navigator.platform ?? "",
	maxTouchPoints: navigator.maxTouchPoints ?? 0
}, ft = lt.toLowerCase(), pt = ut.toLowerCase(), 
// node_modules/@base-ui/utils/platform/os.mjs
mt = /^i(os$|p)/.test(pt) || pt === "macintel" && dt > 1, ht = "android", gt = pt === ht || ft.includes(ht), _t = !mt && pt.startsWith("mac");
pt.startsWith("win"), !gt && /^(linux|chrome os)/.test(pt);
var vt = _t || mt, 
// node_modules/@base-ui/utils/platform/engine.mjs
yt = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!yt && ft.includes("firefox"), !yt && ft.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var bt = vt, 
// node_modules/@base-ui/utils/platform/env.mjs
xt = /jsdom|happydom/.test(ft);
// node_modules/@base-ui/utils/owner.mjs
function St(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/shadowDom.mjs
function L(e) {
	let t;
	if (Ce(e)) {
		let n = e.getRootNode();
		t = Te(n) ? n : St(e);
	} else t = e;
	let n = t.activeElement;
	for (; n?.shadowRoot?.activeElement != null;) n = n.shadowRoot.activeElement;
	return n;
}
function R(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && Te(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function Ct(e, t) {
	let n = e;
	for (; n;) {
		if (Ce(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (Te(n) ? n.host : null);
	}
	return null;
}
function wt(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/utils/popups/element.mjs
function Tt(e, t) {
	return t == null ? !1 : "composedPath" in e ? e.composedPath().includes(t) : e.target != null && R(t, e.target);
}
function Et(e) {
	return e.target === e.currentTarget || Tt(e.nativeEvent, e.currentTarget);
}
function en(e) {
	return we(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function tn(e) {
	return e ? e.getAttribute("role") === "combobox" && en(e) : !1;
}
function nn(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function rn(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (P(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/@base-ui/react/internals/use-button/useButton.mjs
function an(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = v.useRef(null), s = ct(!0), c = a ?? s !== void 0, { props: l } = (
	// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
	function(e) {
		let { focusableWhenDisabled: t, disabled: n, composite: r = !1, disabledKeys: i = "all", tabIndex: a = 0, isNativeButton: o } = e, s = r && t !== !1, c = r && t === !1;
		return { props: v.useMemo(() => {
			let e = { onKeyDown(e) {
				n && t && e.key !== "Tab" && (i === "all" || e.key === " " || e.key === "Enter") && Et(e) && e.preventDefault();
			} };
			return r || (e.tabIndex = a, !o && n && (e.tabIndex = t ? a : -1)), (o && (t || s) || !o && n) && (e["aria-disabled"] = n), o && (!t || c) && (e.disabled = n), e;
		}, [
			r,
			n,
			i,
			t,
			s,
			c,
			o,
			a
		]) };
	})({
		focusableWhenDisabled: n,
		disabledKeys: e.disabledKeys,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = v.useCallback(() => {
		let e = o.current;
		on(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return I(u, [u]), {
		getButtonProps: v.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return ie({
				onClick(e) {
					t ? Et(e) && e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (ue(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = on(r), s = !i && we(r) && r.tagName === "A" && !!r.href, l = e.key === "Enter", u = e.key === " ", d = r.getAttribute("role"), f = d?.startsWith("menuitem") || d === "option" || d === "gridcell";
					if (n && c && u) {
						if (e.defaultPrevented && f) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), rn(r, e));
					} else i || !n || s || !u && !l ? n && s && u && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), l && (e.preventBaseUIHandler(), rn(r, e)));
				},
				onKeyUp(e) {
					t || (ue(e), a?.(e), e.target === e.currentTarget && i && c && on(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), rn(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? Et(e) && e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: F((e) => {
			o.current = e, u();
		})
	};
}
function on(e) {
	return we(e) && e.tagName === "BUTTON";
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function sn(e, t, n, r) {
	let i = !1, a = !1, o = r ?? re;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
// node_modules/@base-ui/react/internals/reason-parts.mjs
var cn = "none", ln = "trigger-press", un = "trigger-hover", dn = "outside-press", fn = "close-press", pn = "focus-out", mn = "escape-key", hn = "imperative-action", 
// node_modules/@base-ui/react/dialog/close/DialogClose.mjs
gn = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, c = b(), l = c.useState("open"), { getButtonProps: u, buttonRef: d } = an({
		disabled: a,
		native: o
	});
	return fe("button", e, {
		state: { disabled: a },
		ref: [t, d],
		props: [
			{ onClick: function(e) {
				l && c.setOpen(!1, sn(fn, e.nativeEvent));
			} },
			s,
			u
		]
	});
});
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function _n() {
	return v.useReducer(vn, 0)[1];
}
function vn(e) {
	return e + 1;
}
// node_modules/@base-ui/utils/useId.mjs
var yn = 0;
function bn(e, t = "base-ui") {
	let n = v.useRef(void 0), r = _n(), i = e ?? n.current;
	return v.useEffect(() => {
		n.current ?? (yn += 1, n.current = `${t}-${yn}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var xn = nt.useId;
function Sn(e, t) {
	if (xn !== void 0) {
		let n = xn();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return bn(e, t);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function Cn(e) {
	return Sn(e, "base-ui");
}
// node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function wn(e, t) {
	let n = (
	// node_modules/@base-ui/react/internals/resolveRenderedId.mjs
	function(e, t) {
		let n = me(e.render);
		if (/*#__PURE__*/ v.isValidElement(n)) {
			let e = n.props;
			if (Object.hasOwn(e, "id")) return e.id ?? "";
		}
		return e.id ?? t;
	})(e, Cn(e.id)) || void 0;
	return I(() => {
		if (n !== void 0) return t(n), () => {
			t((e) => e === n ? void 0 : e);
		};
	}, [n, t]), n;
}
// node_modules/@base-ui/react/utils/useStoreIdSetter.mjs
function Tn(e, t) {
	return F((n) => {
		let r = typeof n == "function" ? n(e.state[t]) : n;
		e.set(t, r);
	});
}
// node_modules/@base-ui/react/dialog/description/DialogDescription.mjs
var En = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return fe("p", e, {
		ref: t,
		props: [{ id: wn(e, Tn(b(), "descriptionElementId")) }, o]
	});
});
// node_modules/@base-ui/utils/addEventListener.mjs
function z(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/mergeCleanups.mjs
function er(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function tr(e) {
	let t = S(nr, e).current;
	return t.next = e, I(t.effect), t;
}
function nr(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/@base-ui/utils/useOnMount.mjs
function rr(e) {
	v.useEffect(e, O);
}
// node_modules/@base-ui/utils/useTimeout.mjs
var ir = 0, ar = class e {
	static create() {
		return new e();
	}
	currentId = ir;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = ir, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== ir;
	}
	clear = () => {
		this.currentId !== ir && (clearTimeout(this.currentId), this.currentId = ir);
	};
	disposeEffect = () => this.clear;
};
function or() {
	let e = S(ar.create).current;
	return rr(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var sr = null, cr = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), lr = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return cr.request(e);
	}
	static cancel(e) {
		return cr.cancel(e);
	}
	currentId = sr;
	request(e) {
		this.cancel(), this.currentId = cr.request(() => {
			this.currentId = sr, e();
		});
	}
	cancel = () => {
		this.currentId !== sr && (cr.cancel(this.currentId), this.currentId = sr);
	};
	disposeEffect = () => this.cancel;
};
function ur() {
	let e = S(lr.create).current;
	return rr(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/visuallyHidden.mjs
var dr = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, fr = {
	...dr,
	position: "fixed",
	margin: 0,
	top: -1,
	left: 0
};
({ ...dr }), { ...fr };
// node_modules/react/cjs/react-jsx-runtime.production.js
var pr = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/@base-ui/react/utils/popups/focus/FocusGuard.mjs
B = (/* @__PURE__ */ e(((e, t) => {
	t.exports = pr();
})))(), mr = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let [n, r] = v.useState();
	I(() => {
		bt && yt && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ B.jsx("span", {
		...e,
		ref: t,
		style: fr,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
function hr(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : gt && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function gr(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/react/internals/composite/listIndex.mjs
function _r(e, t) {
	return t < 0 || t >= e.length;
}
function vr(e, { startingIndex: t = -1, decrement: n, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && yr(e, a, r));
	return a;
}
function yr(e, t, n, r = !1) {
	if (typeof n == "function" ? n(t) : n?.includes(t)) return !0;
	let i = e[t];
	return i ? i.matches(":disabled") || !n && gr(i) ? !0 : r ? i.hidden : !br(i) : !1;
}
function br(e, t = e ? et(e) : null) {
	return !e || !e.isConnected || !t || t.visibility === "hidden" || t.visibility === "collapse" ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/utils/popups/focus/tabbable.mjs
var xr = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Sr(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return Te(n) ? n.host : null;
}
function Cr(e) {
	return Array.from(e.children).find((e) => N(e) === "summary");
}
function wr(e) {
	let t = e ? N(e) : "";
	return e != null && e.matches(xr) && (t !== "summary" || e.parentElement != null && N(e.parentElement) === "details" && Cr(e.parentElement) === e) && (t !== "details" || Cr(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Tr(e) {
	if (!wr(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Sr(t)) {
		let n = t !== e, r = N(t) === "slot";
		if (t.hasAttribute("inert") || n && N(t) === "details" && !t.open && !R(Cr(t), e) || t.hasAttribute("hidden") || !r && !Er(t, n)) return !1;
	}
	return !0;
}
function Er(e, t) {
	let n = et(e);
	return t ? n.display !== "none" : br(e, n);
}
function ei(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = N(e);
		if (t === "details" || t === "audio" || t === "video" || we(e) && e.isContentEditable) return 0;
	}
	return t;
}
function ti(e) {
	return N(e) === "input" && e.type === "radio" && e.name !== "" ? e : null;
}
function ni(e, t) {
	let n = ti(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = ti(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = ti(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function ri(e, t, n) {
	(function(e) {
		if (we(e) && N(e) === "slot") {
			let t = e.assignedElements({ flatten: !0 });
			if (t.length > 0) return t;
		}
		return we(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
	})(e).forEach((e) => {
		t(e) && n.push(e), ri(e, t, n);
	});
}
function ii(e) {
	return Tr(e) && ei(e) >= 0;
}
function ai(e) {
	let t = [];
	return ri(e, wr, t), t.filter(Tr);
}
function oi(e) {
	let t = ai(e);
	return t.filter((e) => ei(e) >= 0 && ni(e, t));
}
function si(e, t) {
	let n = oi(e), r = n.length;
	if (r === 0) return;
	let i = L(St(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function ci(e) {
	return si(St(e).body, 1) || e;
}
function li(e) {
	return si(St(e).body, -1) || e;
}
function ui(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !R(n, r);
}
function di(e) {
	let t = [];
	ri(e, (e) => we(e) && e.matches("[data-tabindex]"), t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/utils/popups/createAttribute.mjs
function fi(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/utils/popups/focus/enqueueFocus.mjs
var pi = 0, 
// node_modules/@base-ui/react/utils/popups/focus/markOthers.mjs
mi = "data-base-ui-inert", hi = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakSet(), _i = /* @__PURE__ */ new WeakMap(), vi = 0;
function yi(e) {
	return e ? Te(e) ? e.host : yi(e.parentNode) : null;
}
var bi = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = yi(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), xi = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Si = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			N(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Ci(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = St(e[0]).body, a = bi(i, e), o = r ? Si(i, xi(a), new Set(a)) : [], s = [], c = [];
	if (n) {
		let e = bi(i, Array.from(i.querySelectorAll("[aria-live]:not([aria-live=\"off\" i])"))), t = a.concat(e);
		Si(i, xi(t), new Set(t)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (hi.get(e) || 0) + 1;
			hi.set(e, r), s.push(e), r === 1 && n && gi.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return o.forEach((e) => {
		let t = (_i.get(e) || 0) + 1;
		_i.set(e, t), c.push(e), t === 1 && e.setAttribute(mi, "");
	}), vi += 1, () => {
		s.forEach((e) => {
			let t = (hi.get(e) || 0) - 1;
			hi.set(e, t), t || (gi.has(e) || e.removeAttribute("aria-hidden"), gi.delete(e));
		}), c.forEach((e) => {
			let t = (_i.get(e) || 0) - 1;
			_i.set(e, t), t || e.removeAttribute(mi);
		}), --vi || (hi = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakSet(), _i = /* @__PURE__ */ new WeakMap());
	};
}
var wi = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, 
// node_modules/@base-ui/react/internals/createFlushBeforePaint.mjs
Ti = /* @__PURE__ */ t(m(), 1);
function Ei() {
	let e = null;
	return function(t) {
		if (!e) {
			let t = [];
			e = t, queueMicrotask(() => {
				e = null, Ti.flushSync(() => {
					for (let e of t) e();
				});
			});
		}
		e.push(t);
	};
}
// node_modules/@base-ui/react/utils/popups/portal/FloatingPortal.mjs
var ea = /*#__PURE__*/ v.createContext(null), ta = () => v.useContext(ea), na = fi("portal"), ra = Ei();
function ia(e) {
	let { node: t } = e, [n] = v.useState(t);
	return t && t !== n ? /*#__PURE__*/ Ti.createPortal(e.children, t) : null;
}
var aa = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = function(e) {
		let { ref: t, container: n, componentProps: r, elementProps: i, children: a } = e, o = Sn(), s = ta()?.portalNode, [c, l] = v.useState(null), [u, d] = v.useState(null), f = F((e) => {
			e !== null && d(e);
		}), p = v.useRef(null), [m, h] = v.useState(0), g = v.useRef(null);
		I(() => {
			let e = g.current;
			e && (g.current = null, ra(e));
		}, [m]), I(() => {
			if (n === null) {
				p.current && (p.current = null, d(null), l(null));
				return;
			}
			let e = !1;
			function t() {
				if (e) return;
				let t = (n && (Se(n) ? n : n.current)) ?? s ?? document.body;
				p.current !== t && (p.current = t, d(null), l(t));
			}
			return n && !Se(n) && !n.current ? (g.current = t, h((e) => e + 1)) : t(), () => {
				e = !0, g.current === t && (g.current = null);
			};
		}, [n, s]);
		let _ = fe("div", r, {
			ref: [t, f],
			props: [{
				id: o,
				[na]: ""
			}, i]
		}), y = /*#__PURE__*/ v.isValidElement(_) ? _.props : null, b = /*#__PURE__*/ B.jsx(ia, {
			node: u,
			children: a
		}), x = null;
		return c && _ && (x = y && typeof _.type == "string" && na in y ? /*#__PURE__*/ Ti.createPortal(/*#__PURE__*/ v.cloneElement(_, void 0, y.children, b), c) : /*#__PURE__*/ B.jsxs(v.Fragment, { children: [/*#__PURE__*/ Ti.createPortal(_, c), b] })), {
			node: u,
			nodeId: y?.id,
			subtree: x
		};
	}({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c,
		children: a
	}), f = v.useRef(null), p = v.useRef(null), m = v.useRef(null), h = v.useRef(null), [g, _] = v.useState(null), y = v.useRef(!1), b = g?.modal, x = g?.open, S = !!g && !g.modal && g.open && !!l;
	v.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && ui(e) && (e.type === "focusin" ? y.current &&= (di(l), !1) : e.relatedTarget && (function(e) {
				oi(e).forEach((e) => {
					e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
				});
			}(l), y.current = !0));
		}
		return er(z(l, "focusin", e, !0), z(l, "focusout", e, !0));
	}, [l, b]), I(() => {
		l && x === !0 && y.current && (di(l), y.current = !1);
	}, [x, l]);
	let C = v.useMemo(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: _
	}), [l]);
	return /*#__PURE__*/ B.jsxs(ea.Provider, {
		value: C,
		children: [
			d,
			S && /*#__PURE__*/ B.jsx(mr, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					ui(e, l) ? m.current?.focus() : li(g.domReference)?.focus();
				}
			}),
			S && /*#__PURE__*/ B.jsx("span", {
				role: s,
				"aria-owns": u,
				style: wi
			}),
			S && /*#__PURE__*/ B.jsx(mr, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					ui(e, l) ? h.current?.focus() : (ci(g.domReference)?.focus(), g.closeOnFocusOut && g.onOpenChange(!1, sn("focus-out", e.nativeEvent)));
				}
			})
		]
	});
});
// node_modules/@base-ui/react/utils/resolveRef.mjs
function oa(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
var sa = 20, ca = [];
function la() {
	ca = ca.filter((e) => e.deref()?.isConnected);
}
function ua(e) {
	la(), e && N(e) !== "body" && (ca.push(new WeakRef(e)), ca.length > sa && (ca = ca.slice(-20)));
}
function da(e) {
	la();
	for (let t = ca.length - 1; t >= 0; --t) {
		let n = ca[t].deref();
		if (!e || !Ct(n, "[hidden],[data-base-ui-inert]")) return n;
	}
}
function fa(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = ai(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return ii(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function pa(e) {
	let { store: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, getInsideElements: m } = e, h = t.useState("open"), g = t.useState("anchorElement"), _ = t.useState("positionerElement"), y = t.context, { events: b } = y, x = i === !1, S = tn(g) && x, w = tr(i), T = tr(a), ee = tr(o), te = tr(u), E = tr(h), D = t.useState("popupTree"), O = ta(), re = v.useRef(!1), k = v.useRef(!1), ie = v.useRef(!1), ae = v.useRef(null), oe = v.useRef(""), se = v.useRef(""), ce = v.useRef(null), le = v.useRef(null), ue = C(ce, p, O?.beforeInsideRef), de = C(le, O?.afterInsideRef), fe = or(), pe = or(), me = ur(), A = nn(_), he = F((e = A) => e ? oi(e) : []), ge = F(() => m?.().filter((e) => e != null) ?? []);
	v.useEffect(() => r || !c ? void 0 : z(St(A), "keydown", function(e) {
		e.key === "Tab" && R(A, L(St(A))) && he().length === 0 && !S && (
		// node_modules/@base-ui/react/utils/popups/event.mjs
		function(e) {
			e.preventDefault(), e.stopPropagation();
		})(e);
	}), [
		r,
		A,
		c,
		S,
		he
	]), v.useEffect(() => {
		if (r || !h) return;
		let e = St(A);
		function t() {
			ie.current = !1;
		}
		return er(z(e, "pointerdown", function(e) {
			let t = wt(e), n = ge(), r = R(_, t) || R(g, t) || R(O?.portalNode, t) || n.some((e) => R(e, t));
			ie.current = !r, se.current = e.pointerType || "keyboard", Ct(t, "[data-base-ui-click-trigger]") && (k.current = !0, pe.start(0, () => {
				k.current = !1;
			}));
		}, !0), z(e, "pointerup", t, !0), z(e, "pointercancel", t, !0), z(e, "keydown", function() {
			se.current = "keyboard";
		}, !0), t);
	}, [
		r,
		_,
		g,
		A,
		h,
		O,
		pe,
		ge
	]), v.useEffect(() => {
		if (r || !l) return;
		let e = St(A), n = /* @__PURE__ */ new WeakSet();
		function i(r) {
			let i = r.relatedTarget, a = r.currentTarget, o = wt(r);
			c && i == null && o != null && R(_, o) && ua(o), queueMicrotask(() => {
				let l = t.select("popupNodeId"), u = t.context.triggerElements, p = ge(), m = i?.hasAttribute(fi("focus-guard")) && [
					ce.current,
					le.current,
					O?.beforeInsideRef.current,
					O?.afterInsideRef.current,
					O?.beforeOutsideRef.current,
					O?.afterOutsideRef.current,
					oa(f),
					oa(d)
				].includes(i), h = !(R(g, i) || R(_, i) || R(i, _) || R(O?.portalNode, i) || p.some((e) => R(e, i)) || u.hasMatchingElement((e) => R(e, i)) || m || D?.descendantContains(l, i, !1, !0) || D?.ancestors(l).some((e) => [e.context?.elements.floating, nn(e.context?.elements.floating)].includes(i) || e.context?.elements.domReference === i));
				if (a === g && A && fa(A), s && a !== g && !br(o) && L(e) === e.body) {
					if (we(A) && (A.focus(), s === "popup")) {
						me.request(() => {
							let t = L(e);
							(t == null || t === e.body) && A.focus();
						});
						return;
					}
					let t = he(), n = ae.current, r = (n && t.includes(n) ? n : null) || t[t.length - 1] || A;
					we(r) && r.focus();
				}
				n.has(r) || y.insideReactTree ? y.insideReactTree = !1 : (S || !c) && i && h && !k.current && (S || i !== da()) && (re.current = !0, t.select("open") && t.setOpen(!1, sn(pn, r)));
			});
		}
		let a = we(g) ? g : null;
		if (_ || a) return er(a && z(a, "focusout", i), a && z(a, "pointerdown", function() {
			k.current = !0, pe.start(0, () => {
				k.current = !1;
			});
		}), _ && z(_, "focusin", function(e) {
			let t = wt(e);
			ii(t) && (ae.current = t);
		}), _ && z(_, "focusout", i), _ && O && z(_, "focusout", function(e) {
			ie.current || (n.add(e), y.insideReactTree = !0, fe.start(0, () => {
				y.insideReactTree = !1;
			}));
		}, !0));
	}, [
		r,
		g,
		_,
		A,
		c,
		D,
		O,
		t,
		l,
		s,
		he,
		S,
		y,
		fe,
		pe,
		me,
		d,
		f,
		ge
	]), v.useEffect(() => {
		if (r || !_ || !h) return;
		let e = Array.from(O?.portalNode?.querySelectorAll(`[${fi("portal")}]`) || []), n = D?.ancestors(t.select("popupNodeId")).find((e) => tn(e.context?.elements.domReference || null))?.context?.elements.domReference, i = Ci([
			_,
			...e,
			ce.current,
			le.current,
			O?.beforeOutsideRef.current,
			O?.afterOutsideRef.current,
			...ge(),
			n,
			oa(f),
			oa(d),
			S ? g : null,
			...S ? function(e) {
				if (!e) return [];
				let t = P(e);
				return e instanceof t.HTMLInputElement || e instanceof t.HTMLTextAreaElement ? Array.from(e.labels ?? []) : [];
			}(g) : []
		].filter((e) => e != null), {
			ariaHidden: c || S,
			mark: !1
		}), a = Ci([_, ...e].filter((e) => e != null));
		return () => {
			a(), i();
		};
	}, [
		h,
		r,
		g,
		_,
		c,
		O,
		S,
		D,
		t,
		d,
		f,
		ge
	]), I(() => {
		if (!h || r || !we(A)) return;
		oe.current = "", se.current = "";
		let e = St(A), t = L(e);
		queueMicrotask(() => {
			let n = w.current, r = typeof n == "function" ? n(te.current || "") : n;
			if (r === void 0 || r === !1 || R(A, t)) return;
			let i = null, a = () => (i ??= he(A))[0] || A, o;
			o = r === !0 || r === null ? a() : oa(r), o ||= a();
			let s = R(A, L(e)), c = y.openEvent, l = c?.type === "mousedown" && hr(c);
			(function(e, t) {
				let { preventScroll: n, sync: r, shouldFocus: i } = t;
				cancelAnimationFrame(pi);
				function a() {
					(!i || i()) && e?.focus({ preventScroll: n });
				}
				if (r) return a(), ne;
				let o = requestAnimationFrame(a);
				return pi = o, () => {
					pi === o && (cancelAnimationFrame(o), pi = 0);
				};
			})(o, {
				sync: l,
				preventScroll: o === A,
				shouldFocus() {
					if (!E.current) return !1;
					if (s) return !0;
					let t = L(e);
					return !(t !== o && R(A, t));
				}
			});
		});
	}, [
		r,
		h,
		A,
		he,
		w,
		te,
		E,
		y
	]);
	let _e = v.useRef(null);
	I(() => {
		if (r || !A) {
			_e.current = null;
			return;
		}
		_e.current &&= (_e.current.cancelled = !0, null);
		let e = St(A), n = L(e), i = te.current == null;
		function a(e) {
			var n;
			if (e.open || (oe.current = (
			// node_modules/@base-ui/react/utils/popups/focus/FloatingFocusManager.mjs
			function(e, t) {
				let n = P(wt(e));
				return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (hr(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
			})(e.nativeEvent, se.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(fi("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (re.current = !0), e.reason !== "outside-press") return;
			let r = t.select("popupParentNodeId") != null || hr(e.nativeEvent) || (n = e.nativeEvent, xt ? !1 : !gt && n.width === 0 && n.height === 0 || n.type === "pointerdown" && n.width === 1 && n.height === 1 && n.pressure === 0 && n.detail === 0 && n.pointerType === "mouse" && (gt || n.buttons === 0) || n.width < 1 && n.height < 1 && n.pressure === 0 && n.detail === 0 && n.pointerType === "touch");
			r || St(A).createElement("div").focus({ get preventScroll() {
				return r = !0, !1;
			} }), re.current = !r;
		}
		ua(n === e.body && !i ? g : n), b.on("openChange", a);
		function o() {
			let e = g?.isConnected ? g : null, t = n?.isConnected && N(n) !== "body" ? n : null;
			return (i ? t || e : e || t) || da() || null;
		}
		return () => {
			b.off("openChange", a);
			let n = L(e), r = ge(), i = R(_, n) || r.some((e) => R(e, n)) || D?.descendantContains(t.select("popupNodeId"), n, !0), s = T.current, c = oe.current, l = typeof s == "function" ? s(c) : s, u = typeof l == "object" && oa(l), d = o(), f = Ct(d, `[${fi("portal")}]`), p = Ct(_, `[${fi("portal")}]`), m = R(p, n), h = { cancelled: !1 };
			_e.current = h, queueMicrotask(() => {
				var t;
				_e.current === h && (_e.current = null);
				let r = (t = l === void 0 || l === !1 ? null : u || (f?.isConnected === !1 ? o() : d)) ? ii(t) ? t : oi(t)[0] || t : null;
				r?.isConnected && Ct(r, "[hidden]") && (r = [n, e.body].includes(L(e)) && da(!0) || null);
				let a = ee.current ?? typeof s != "boolean";
				if (!h.cancelled && s && !re.current && we(r) && (a || r === n || n === e.body || m && !p?.isConnected || i)) {
					let e = { preventScroll: !0 };
					c === "keyboard" && (e.focusVisible = !0), r.focus(e);
				}
				re.current = !1;
			});
		};
	}, [
		r,
		_,
		A,
		T,
		ee,
		te,
		b,
		D,
		g,
		ge,
		t
	]), I(() => {
		if (!yt || h || !_) return;
		let e = L(St(_));
		we(e) && en(e) && R(_, e) && e.blur();
	}, [h, _]), I(() => {
		if (!r && O) return O.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: h,
			onOpenChange: t.setOpen,
			domReference: g
		}), () => {
			O.setFocusManagerState(null);
		};
	}, [
		r,
		O,
		c,
		h,
		t,
		l,
		g
	]), I(() => {
		if (!r && A) return fa(A), () => {
			queueMicrotask(la);
		};
	}, [r, A]);
	let j = !r && (c ? !S : O != null);
	return /*#__PURE__*/ B.jsxs(v.Fragment, { children: [
		j && /*#__PURE__*/ B.jsx(mr, {
			"data-type": "inside",
			ref: ue,
			onFocus: (e) => {
				if (c) {
					let e = he();
					e[e.length - 1]?.focus();
				} else O?.portalNode && (re.current = !1, ui(e, O.portalNode) ? ci(g)?.focus() : (oa(f) ?? O.beforeOutsideRef.current)?.focus());
			}
		}),
		n,
		j && /*#__PURE__*/ B.jsx(mr, {
			"data-type": "inside",
			ref: de,
			onFocus: (e) => {
				c ? he()[0]?.focus() : O?.portalNode && (l && (re.current = !0), ui(e, O.portalNode) ? li(g)?.focus() : (oa(d) ?? O.afterOutsideRef.current ?? function(e, t, n) {
					if (!e) return null;
					let r = [];
					ri(St(e).body, wr, r);
					let i = r.indexOf(e);
					if (i === -1) return null;
					let a = r.filter(Tr);
					for (let e = 1; e < r.length; e += 1) {
						let o = r[(i + t * e + r.length) % r.length];
						if (!R(n, o) && ii(o) && ni(o, a)) return o;
					}
					return r[i];
				}(g, 1, _))?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
var ma = /*#__PURE__*/ v.createContext(void 0);
// node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function ha(e) {
	let t = e.effect?.getTiming();
	return t?.duration !== 1e400 && t?.iterations !== 1e400;
}
var ga = (
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
function(e) {
	let t = [];
	return (n) => {
		t.length || queueMicrotask(() => {
			let n = t;
			t = [], e(n);
		}), t.push(n);
	};
})((e) => {
	let t = /* @__PURE__ */ new Map();
	for (let [n] of e) t.set(n, void 0);
	let n = t.size, r, i;
	for (let [a, o] of e) {
		let e = t.get(a);
		if (!e) {
			--n;
			let o = a.getRootNode();
			if (o === r && !i) {
				i = /* @__PURE__ */ new Map();
				for (let e of o.getAnimations()) {
					let t = e.effect;
					t.pseudoElement || i.set(t.target, [...i.get(t.target) ?? [], e]);
				}
			}
			e = o === r ? i.get(a) ?? [] : a.getAnimations(), n > 1 && e.length && a.isConnected && o.getAnimations && (r ??= o), t.set(a, e);
		}
		o(e);
	}
}), _a = Ei();
// node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function va(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i, restartKey: a, onComplete: o } = e, s = F(o), c = function(e, t, n) {
		let r = ur();
		return F((i, a) => {
			r.cancel();
			let o = oa(e);
			if (o == null) return;
			let s = o, c = () => {
				n ? _a(() => {
					a?.aborted || i();
				}) : Ti.flushSync(i);
			};
			if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
				i();
				return;
			}
			function l() {
				ga([s, u]);
			}
			function u(e) {
				Promise.all(e.filter(ha).map((e) => e.finished.then(ne))).then(() => {
					a?.aborted || c();
				}, () => {
					a?.aborted || l();
				});
			}
			if (t) {
				let e = A;
				if (!s.hasAttribute(e)) {
					r.request(l);
					return;
				}
				let t = new MutationObserver(() => {
					s.hasAttribute(e) || (t.disconnect(), l());
				});
				t.observe(s, {
					attributes: !0,
					attributeFilter: [e]
				}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
			} else r.request(l);
		});
	}(r, n, i);
	v.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return c(s, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		s,
		c,
		a
	]);
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var ya = "ArrowUp", ba = "ArrowDown", xa = "ArrowLeft", Sa = "ArrowRight", Ca = /* @__PURE__ */ new Set([
	ya,
	ba,
	xa,
	Sa,
	"Home",
	"End"
]), wa = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function Ta(e) {
	return we(e) && (e.tagName === "TEXTAREA" || e.tagName === "INPUT" && e.selectionStart != null);
}
function Ea(e, t, n, r) {
	e && t && t.scrollTo && e.scrollTo({
		left: eo(e, t, !0, r !== "vertical", n === "ltr"),
		top: eo(e, t, !1, r !== "horizontal", !1),
		behavior: "auto"
	});
}
function eo(e, t, n, r, i) {
	let a = n ? "Left" : "Top", o = n ? "Right" : "Bottom", s = n ? "Width" : "Height", c = e[`scroll${a}`], l = e[`client${s}`];
	if (r && l < e[`scroll${s}`]) {
		let r = function(e, t) {
			let n = to(e), r = to(t), i = n.left - r.left - t.clientLeft, a = n.top - r.top - t.clientTop, o = tt(e);
			for (; we(o) && o !== t && !Ee(o);) i -= o.scrollLeft, a -= o.scrollTop, o = tt(o);
			return {
				left: i,
				top: a
			};
		}(t, e)[n ? "left" : "top"], u = et(e), d = et(t), f = parseFloat(u[`scrollPadding${a}`]) || 0, p = parseFloat(u[`scrollPadding${o}`]) || 0, m = r - (parseFloat(d[`scrollMargin${a}`]) || 0), h = r + t[`offset${s}`] + (parseFloat(d[`scrollMargin${o}`]) || 0), g = m < c + f;
		if (h > c + l - p && (i || !g)) return h - l + p;
		if (g) return m - f;
	}
	return c;
}
function to(e) {
	let t = 0, n = 0, r = e;
	for (; r != null;) {
		t += r.offsetLeft, n += r.offsetTop;
		let e = r.offsetParent;
		e != null && (t += e.clientLeft, n += e.clientTop), r = e;
	}
	return {
		left: t,
		top: n
	};
}
var no = "data-base-ui-composite-root", 
// node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
ro = /*#__PURE__*/ v.createContext(void 0), 
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
io = {
	tabIndex: -1,
	"data-base-ui-focusable": ""
}, 
// node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
ao = "--nested-dialogs", oo = "data-nested-dialog-open", 
// node_modules/@base-ui/react/dialog/utils/stateAttributesMapping.mjs
so = {
	...ye,
	nestedDialogOpen(e) {
		return e ? { [oo]: "" } : null;
	}
}, 
// node_modules/@base-ui/react/dialog/popup/DialogPopup.mjs
co = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, id: s, ...c } = e, l = b(), u = (
	// node_modules/@base-ui/react/dialog/popup/useDialogPopupKeyDown.mjs
	function() {
		let e = v.useContext(ro) != null;
		return function(t) {
			Ca.has(t.key) && (e || Ct(t.currentTarget, "[data-base-ui-composite-root]")) && t.stopPropagation();
		};
	})(), d = l.useState("descriptionElementId"), f = l.useState("disablePointerDismissal"), p = l.useState("popupProps"), m = l.useState("modal"), h = l.useState("mounted"), g = l.useState("nested"), y = l.useState("nestedOpenDialogCount"), x = l.useState("open"), S = l.useState("openMethod"), C = l.useState("titleElementId"), w = l.useState("transitionStatus"), T = l.useState("role"), ee = l.useState("defaultPopupId");
	(function() {
		let e = v.useContext(ma);
		if (e === void 0) throw Error(_(26));
		return e;
	})(), va({
		open: x,
		ref: l.context.popupRef,
		onComplete() {
			x && l.context.onOpenChangeComplete?.(!0);
		}
	});
	let te = o === void 0 ? function(e) {
		return (t) => t !== "touch" || e.current;
	}(l.context.popupRef) : o, E = y > 0, D = l.useStateSetter("popupElement"), ne = fe("div", e, {
		state: {
			open: x,
			nested: g,
			transitionStatus: w,
			nestedDialogOpen: E
		},
		props: [
			p,
			{
				id: s ?? ee,
				"aria-labelledby": C,
				"aria-describedby": d,
				role: T,
				...io,
				hidden: !h,
				onKeyDown: u,
				style: { [ao]: y }
			},
			c
		],
		ref: [
			t,
			l.context.popupRef,
			D
		],
		stateAttributesMapping: so
	});
	return /*#__PURE__*/ B.jsx(pa, {
		store: l,
		openInteractionType: S,
		disabled: !h,
		closeOnFocusOut: !f,
		initialFocus: te,
		returnFocus: a,
		modal: m !== !1,
		restoreFocus: "popup",
		children: ne
	});
}), 
// node_modules/@base-ui/react/utils/popups/InternalBackdrop.mjs
lo = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ B.jsx("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
}), 
// node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
uo = /*#__PURE__*/ v.forwardRef(function(e, t) {
	var n;
	let { keepMounted: r = !1, ...i } = e, a = b(), o = a.useState("mounted"), s = a.useState("modal"), c = a.useState("open");
	return !o && !r ? null : /*#__PURE__*/ B.jsx(ma.Provider, {
		value: r,
		children: /*#__PURE__*/ B.jsxs(aa, {
			ref: t,
			...i,
			children: [o && s === !0 && /*#__PURE__*/ B.jsx(lo, {
				ref: a.context.internalBackdropRef,
				inert: (n = !c, te(19) ? n : n ? "true" : void 0)
			}), e.children]
		})
	});
}), 
// node_modules/@base-ui/utils/fastHooks.mjs
fo = [], po = void 0;
function mo() {
	return { didInitialize: !1 };
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var ho = {}, go = {}, _o = "";
function vo(e, t) {
	return function(e) {
		let { overflow: t, overflowX: n, overflowY: r, display: i } = et(e);
		return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
	}(e) ? e : t;
}
function yo(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(vo(t, n)).overflowY);
}
var bo = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = ar.create();
	timeoutUnlock = ar.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = St(e), n = t.documentElement, r = t.body, i = P(n);
		if (yo(i, n, r)) {
			let t = new i.MutationObserver(() => {
				yo(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = mt || !function(e) {
			if (typeof document > "u") return !1;
			let t = St(e);
			return P(t).innerWidth - t.documentElement.clientWidth > 0;
		}(e);
		this.restore = a ? function(e, t) {
			let n = vo(e, t), r = {
				overflowY: n.style.overflowY,
				overflowX: n.style.overflowX
			};
			return Object.assign(n.style, {
				overflowY: "hidden",
				overflowX: "hidden"
			}), () => {
				Object.assign(n.style, r);
			};
		}(n, r) : function(e, t, n) {
			let r = 0, i = 0, a = !1, o = lr.create();
			if (yt && (e.visualViewport?.scale ?? 1) !== 1) return () => {};
			function s() {
				let o = e.getComputedStyle(t), s = e.getComputedStyle(n), c = (o.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
				r = t.scrollTop, i = t.scrollLeft, ho = {
					scrollbarGutter: t.style.scrollbarGutter,
					overflowY: t.style.overflowY,
					overflowX: t.style.overflowX
				}, _o = t.style.scrollBehavior, go = {
					position: n.style.position,
					height: n.style.height,
					width: n.style.width,
					boxSizing: n.style.boxSizing,
					overflowY: n.style.overflowY,
					overflowX: n.style.overflowX,
					scrollBehavior: n.style.scrollBehavior
				};
				let l = t.scrollHeight > t.clientHeight, u = t.scrollWidth > t.clientWidth, d = o.overflowY === "scroll" || s.overflowY === "scroll", f = o.overflowX === "scroll" || s.overflowX === "scroll", p = Math.max(0, e.innerWidth - n.clientWidth), m = Math.max(0, e.innerHeight - n.clientHeight), h = parseFloat(s.marginTop) + parseFloat(s.marginBottom), g = parseFloat(s.marginLeft) + parseFloat(s.marginRight), _ = vo(t, n);
				(a = function(e, t) {
					if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable"))) return !1;
					let n = vo(e, t), r = n.style.overflowY, i = e.style.scrollbarGutter;
					e.style.scrollbarGutter = "stable", n.style.overflowY = "scroll";
					let a = n.offsetWidth;
					n.style.overflowY = "hidden";
					let o = n.offsetWidth;
					return n.style.overflowY = r, e.style.scrollbarGutter = i, a === o;
				}(t, n)) ? (t.style.scrollbarGutter = c, _.style.overflowY = "hidden", _.style.overflowX = "hidden") : (Object.assign(t.style, {
					scrollbarGutter: c,
					overflowY: "hidden",
					overflowX: "hidden"
				}), (l || d) && (t.style.overflowY = "scroll"), (u || f) && (t.style.overflowX = "scroll"), Object.assign(n.style, {
					position: "relative",
					height: h || m ? `calc(100dvh - ${h + m}px)` : "100dvh",
					width: g || p ? `calc(100vw - ${g + p}px)` : "100vw",
					boxSizing: "border-box",
					overflowY: "hidden",
					overflowX: "hidden",
					scrollBehavior: "unset"
				}), n.scrollTop = r, n.scrollLeft = i, t.setAttribute("data-base-ui-scroll-locked", ""), t.style.scrollBehavior = "unset");
			}
			function c() {
				Object.assign(t.style, ho), Object.assign(n.style, go), a || (t.scrollTop = r, t.scrollLeft = i, t.removeAttribute("data-base-ui-scroll-locked"), t.style.scrollBehavior = _o);
			}
			s();
			let l = z(e, "resize", function() {
				c(), o.request(s);
			});
			return () => {
				o.cancel(), c(), typeof e.removeEventListener == "function" && l();
			};
		}(i, n, r);
	}
}();
function xo(e = !0, t = null) {
	I(() => {
		if (e) return bo.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/popups/interactions/useDismiss.mjs
var So = 0, Co = /* @__PURE__ */ new WeakMap(), wo = /* @__PURE__ */ new WeakMap(), To = () => !0;
function Eo(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = To, outsidePressEvent: a = "sloppy", referencePress: o, bubbles: s } = t, c = e.useState("open"), l = e.useState("positionerElement"), u = e.context, { events: d } = u, f = e.useState("popupTree"), p = F(i), m = F(() => a), h = typeof s == "boolean" ? s : s?.escapeKey ?? !1, g = s !== !1, _ = v.useRef(!1), y = v.useRef(!1), b = v.useRef(!1), x = v.useRef(!1), S = v.useRef(!1), C = v.useRef(""), w = v.useRef(null), T = or(), ee = or(), te = or(), E = F(() => {
		ee.clear(), u.insideReactTree = !1;
	}), D = F((t) => Tt(t, e.select("positionerElement")) || Tt(t, e.select("anchorElement"))), ne = F((t) => {
		o?.() && e.setOpen(!1, sn(ln, t.nativeEvent));
	}), O = F((t) => {
		if (!c || !n || !r || t.key !== "Escape") return;
		let i = function(e) {
			return "nativeEvent" in e;
		}(t) ? t.nativeEvent : t, a = i.keyCode === 229;
		if (S.current || i.isComposing || a || !h && f?.hasBlockingChild(e.select("popupNodeId"), "escapeKeyBubbles")) return;
		let o = sn(mn, i);
		e.setOpen(!1, o), o.isCanceled || t.preventDefault(), !h && !o.isPropagationAllowed && t.stopPropagation();
	}), re = v.useMemo(() => c ? So += 1 : 0, [c]), k = F(() => {
		u.insideReactTree = !0, ee.start(0, E);
	}), ie = F((t) => {
		if (!c || !n || t.button !== 0) return;
		let r = wt(t.nativeEvent);
		R(e.select("positionerElement"), r) && (_.current || (_.current = !0, y.current = !1));
	}), ae = F((e) => {
		c && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && _.current && (y.current = !0);
	});
	v.useEffect(() => {
		function e(e) {
			e.open || (x.current = !1);
		}
		return d.on("openChange", e), () => {
			d.off("openChange", e);
		};
	}, [d]), v.useEffect(() => E, [E]), v.useEffect(() => {
		if (!c || !n) return c || (x.current = !1, S.current = !1, C.current = "", w.current = null), E;
		u.escapeKeyBubbles = h, u.outsidePressBubbles = g;
		let t = new ar(), i = St(l);
		function a() {
			b.current = !0, t.start(0, () => {
				b.current = !1;
			});
		}
		function o() {
			_.current = !1, y.current = !1;
		}
		function s() {
			let e = C.current, t = e === "pen" || !e ? "mouse" : e, n = m(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function d(t) {
			return D(t) || f?.descendants(e.select("popupNodeId")).some((e) => Tt(t, e.context?.elements.floating));
		}
		function v(n) {
			if (function(e) {
				let t = s();
				return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
			}(n)) {
				n.type !== "click" && !D(n) && (t.clear(), b.current = !1), E();
				return;
			}
			if (u.insideReactTree) {
				E();
				return;
			}
			if ((wo.get(n) ?? 0) > re) return;
			let r = wt(n), i = `[${fi("inert")}]`, a = Ce(r) ? r.getRootNode() : null, o = Array.from((Te(a) ? a : St(e.select("positionerElement"))).querySelectorAll(i));
			if (e.context.triggerElements.hasMatchingElement((e) => R(e, r))) return;
			let c = Ce(r) ? r : null;
			for (; c && !Ee(c);) {
				let e = tt(c);
				if (Ee(e) || !Ce(e)) break;
				c = e;
			}
			if (!(o.length && Ce(r) && !r.matches("html,body") && !R(r, e.select("positionerElement")) && o.every((e) => !R(c, e)))) {
				if (we(r) && !("touches" in n)) {
					let e = Ee(r), t = et(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!d(n)) {
					if (s() === "intentional") {
						if (n.detail !== 0 && !hr(n) && !x.current) return;
						if (b.current) {
							t.clear(), b.current = !1;
							return;
						}
					}
					p(n) && (f?.hasBlockingChild(e.select("popupNodeId"), "outsidePressBubbles") || (e.setOpen(!1, sn(dn, n)), E()));
				}
			}
		}
		function ee(t) {
			if (s() !== "sloppy" || !e.select("open") || D(t)) return;
			let n = t.touches[0];
			n && (w.current = {
				startTime: Date.now(),
				startX: n.clientX,
				startY: n.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, T.start(1e3, () => {
				w.current && (w.current.dismissOnTouchEnd = !1, w.current.dismissOnMouseDown = !1);
			}));
		}
		function ne(e, t) {
			let n = wt(e);
			if (!n) return;
			let r = z(n, e.type, (n) => {
				r(), n === e && t(e);
			});
		}
		function k(t) {
			T.clear(), t.type === "pointerdown" && (t.button === 0 && (x.current = !0), C.current = t.pointerType), (t.type !== "mousedown" || !w.current || w.current.dismissOnMouseDown) && ne(t, (t) => {
				t.type === "pointerdown" ? function(t) {
					s() === "sloppy" && t.pointerType !== "touch" && e.select("open") && !D(t) && v(t);
				}(t) : v(t);
			});
		}
		function ie(e) {
			if (e.type === "pointercancel" && (x.current = !1), !_.current) return;
			let n = y.current;
			o(), s() === "intentional" && (e.type === "pointercancel" ? n && a() : d(e) || (n ? a() : p(e) && (t.clear(), b.current = !0, E())));
		}
		function ae(e) {
			if (s() !== "sloppy" || !w.current || D(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - w.current.startX), r = Math.abs(t.clientY - w.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (w.current.dismissOnTouchEnd = !0), i > 10 && (v(e), T.clear(), w.current = null);
		}
		function oe(e) {
			s() === "sloppy" && w.current && !D(e) && (w.current.dismissOnTouchEnd && v(e), T.clear(), w.current = null);
		}
		function se(t) {
			Tt(t, e.select("positionerElement")) && wo.set(t, Math.max(wo.get(t) ?? 0, re));
		}
		let ce = er(z(i, "pointerdown", se, !0), z(i, "mousedown", se, !0), z(i, "click", se, !0), z(i, "touchmove", se, {
			capture: !0,
			passive: !0
		}), z(i, "touchend", se, {
			capture: !0,
			passive: !0
		}), r && er(z(i, "keydown", (e) => {
			h || Co.set(e, Math.max(Co.get(e) ?? 0, re));
		}, !0), z(i, "keydown", (e) => {
			re >= (Co.get(e) ?? 0) && O(e);
		}), z(i, "compositionend", function() {
			S.current = !0, te.start(yt ? 5 : 0, () => {
				S.current = !1;
			});
		})), z(i, "click", k, !0), z(i, "pointerdown", k, !0), z(i, "pointerup", ie, !0), z(i, "pointercancel", ie, !0), z(i, "mousedown", k, !0), z(i, "mouseup", ie, !0), z(i, "touchstart", function(e) {
			C.current = "touch", ne(e, ee);
		}, {
			capture: !0,
			passive: !0
		}), z(i, "touchmove", function(e) {
			ne(e, ae);
		}, {
			capture: !0,
			passive: !0
		}), z(i, "touchend", function(e) {
			ne(e, oe);
		}, {
			capture: !0,
			passive: !0
		}));
		return () => {
			ce(), t.clear(), o(), b.current = !1;
		};
	}, [
		u,
		l,
		r,
		p,
		c,
		n,
		h,
		g,
		O,
		re,
		E,
		m,
		D,
		f,
		e,
		T,
		te
	]);
	let oe = v.useMemo(() => ({
		onKeyDown: O,
		onPointerDown: ne,
		onClick: ne
	}), [O, ne]), se = v.useMemo(() => ({
		onKeyDown: O,
		onPointerDown: ae,
		onMouseDown: ae,
		onClickCapture: k,
		onMouseDownCapture(e) {
			k(), ie(e);
		},
		onPointerDownCapture(e) {
			k(), ie(e);
		},
		onMouseUpCapture: k,
		onTouchEndCapture: k,
		onTouchMoveCapture: k
	}), [
		O,
		k,
		ie,
		ae
	]);
	return v.useMemo(() => n ? {
		reference: oe,
		floating: se,
		trigger: oe
	} : {}, [
		n,
		oe,
		se
	]);
}
// node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function es({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("mounted"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), [c, l] = v.useState(0), [u, d] = v.useState(0), f = c === 0, p = Eo(e, {
		outsidePressEvent() {
			return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
				mouse: o === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(t) {
			if (!e.context.outsidePressEnabledRef.current || "button" in t && t.button !== 0) return !1;
			if ("touches" in t) {
				if (t.type === "touchend") {
					if (t.changedTouches.length !== 1 || t.touches.length !== 0) return !1;
				} else if (t.touches.length !== 1) return !1;
			}
			let n = wt(t);
			if (f && !a) {
				if (o) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || R(n, s) && !(Ce(n) && n.hasAttribute("data-base-ui-portal")) : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: f
	});
	return xo(r && o === !0, s), e.useContextCallback("onNestedDialogOpen", (t, n) => {
		(e.select("open") || e.select("mounted")) && (l(t), d(n));
	}), I(() => {
		!r && !i && (l(0), d(0));
	}, [r, i]), I(() => {
		if (r) return t?.onNestedDialogOpen?.(c + 1, u + +!!n), () => t?.onNestedDialogOpen?.(0, 0);
	}, [
		n,
		r,
		c,
		u,
		t
	]), function(e, t) {
		e.useSyncedValues(t), I(() => () => {
			e.update({
				activeTriggerProps: re,
				inactiveTriggerProps: re,
				popupProps: re
			});
		}, [e]);
	}(e, {
		activeTriggerProps: p.reference,
		inactiveTriggerProps: p.trigger,
		popupProps: p.floating,
		nestedOpenDialogCount: c,
		nestedOpenDrawerCount: u
	}), null;
}
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var ts = /* @__PURE__ */ e(((e) => {
	var t = u(), n = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}, r = t.useState, i = t.useEffect, a = t.useLayoutEffect, o = t.useDebugValue;
	function s(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var r = t();
			return !n(e, r);
		} catch {
			return !0;
		}
	}
	var c = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? function(e, t) {
		return t();
	} : function(e, t) {
		var n = t(), c = r({ inst: {
			value: n,
			getSnapshot: t
		} }), l = c[0].inst, u = c[1];
		return a(function() {
			l.value = n, l.getSnapshot = t, s(l) && u({ inst: l });
		}, [
			e,
			n,
			t
		]), i(function() {
			return s(l) && u({ inst: l }), e(function() {
				s(l) && u({ inst: l });
			});
		}, [e]), o(n), n;
	};
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? c : t.useSyncExternalStore;
})), 
// node_modules/use-sync-external-store/shim/index.js
ns = /* @__PURE__ */ e(((e, t) => {
	t.exports = ts();
})), 
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
rs = /* @__PURE__ */ e(((e) => {
	var t = u(), n = ns(), r = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}, i = n.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, c = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, l, u) {
		var d = a(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = s(function() {
			function e(e) {
				if (!i) {
					if (i = !0, a = e, e = l(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return o = t;
					}
					return o = e;
				}
				if (t = o, r(a, e)) return t;
				var n = l(e);
				return u !== void 0 && u(t, n) ? (a = e, t) : (a = e, o = n);
			}
			var i = !1, a, o, s = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, s === null ? void 0 : function() {
				return e(s());
			}];
		}, [
			t,
			n,
			l,
			u
		]);
		var p = i(e, d[0], d[1]);
		return o(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), c(p), p;
	};
})), 
// node_modules/use-sync-external-store/shim/with-selector.js
is = /* @__PURE__ */ e(((e, t) => {
	t.exports = rs();
})), 
// node_modules/@base-ui/utils/store/useStore.mjs
as = ns(), os = is(), ss = te(19) ? function(e, t, n, r, i) {
	let a = po;
	if (!a) return function(e, t, n, r, i) {
		let a = v.useCallback(() => t(e.getSnapshot(), n, r, i), [
			e,
			t,
			n,
			r,
			i
		]);
		return (0, as.useSyncExternalStore)(e.subscribe, a, a);
	}(e, t, n, r, i);
	let o = a.syncIndex, s;
	return a.syncIndex += 1, a.didInitialize ? (s = a.syncHooks[o]).store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i)) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
} : function(e, t, n, r, i) {
	return os.useSyncExternalStoreWithSelector(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
};
function cs(e, t, n, r, i) {
	return ss(e, t, n, r, i);
}
fo.push({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, as.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
// node_modules/@base-ui/utils/store/Store.mjs
var ls = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return cs(this, e, t, n, r);
	}
}, 
// node_modules/@base-ui/utils/store/ReactStore.mjs
us = class extends ls {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		v.useDebugValue(e);
		let n = this;
		I(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		I(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		I(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		v.useDebugValue(e);
		let n = this, r = t !== void 0;
		I(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		return (0, this.selectors[e])(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return v.useDebugValue(e), cs(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		v.useDebugValue(e);
		let n = F(t ?? ne);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = v.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/@base-ui/react/utils/popups/floating-root/dispatchOpenChange.mjs
function ds(e, t, n, r, i = !1) {
	let a = r.event;
	(!n || !t || i || a != null && function(e) {
		let t = e.type;
		return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
	}(a)) && (e.openEvent = n ? a : void 0);
	let o = {
		open: n,
		reason: r.reason,
		nativeEvent: a,
		triggerElement: r.trigger
	};
	e.events.emit("openChange", o);
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var fs = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, ps = (e) => e.triggerIdProp ?? e.activeTriggerId, ms = (e) => e.openProp ?? e.open, hs = (e) => e.mounted ? e.activeTriggerElement : null, gs = (e) => (e.popupElement?.id ?? e.defaultPopupId) || void 0;
function _s(e, t) {
	return t !== void 0 && ms(e) && ps(e) === t;
}
var vs = {
	open: ms,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => ms(e) && !e.mounted ? "starting" : e.transitionStatus,
	triggerCount: (e) => e.triggerCount,
	popupTree: (e) => e.popupTree,
	popupNodeId: (e) => e.popupNodeId,
	popupParentNodeId: (e) => e.popupParentNodeId,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: ps,
	activeTriggerElement: hs,
	popupId: gs,
	isTriggerActive: (e, t) => t !== void 0 && ps(e) === t,
	isOpenedByTrigger: _s,
	isMountedByTrigger: (e, t) => t !== void 0 && ps(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => _s(e, t) || t !== void 0 && ms(e) && ps(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1 ? gs(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => ms(e) && !e.mounted ? null : e.positionerElement,
	defaultPopupId: (e) => e.defaultPopupId,
	anchorElement: (e) => e.anchorElement,
	anchor: (e) => e.anchorOverride ?? hs(e)
}, ys = class extends us {
	openSession = {};
	appliedOpenProp = this.state.openProp;
	setState(e) {
		!ms(this.state) && ms(e) && (this.openSession = {}), super.setState(this.anchorsToActiveTrigger() ? function(e, t) {
			let n = hs(e), r = hs(t);
			if (n === r) return t;
			let i = t.anchorOverride === e.anchorOverride && e.anchorOverride === n;
			return {
				...t,
				anchorElement: r ?? t.anchorElement,
				anchorOverride: i ? r : t.anchorOverride
			};
		}(this.state, e) : e);
	}
	anchorsToActiveTrigger() {
		return !0;
	}
	clearPositioning() {
		this.update({
			anchorElement: null,
			anchorOverride: null
		});
	}
	setOpen = (e, t) => {
		let n = t;
		if (!e && !this.state.open && !this.state.openProp) {
			this.context.events.emit("droppedClose", void 0);
			return;
		}
		if (this.isOpenChangeIgnored(e, n)) return;
		if (!e && n.trigger == null) {
			let e = this.getCloseTrigger();
			n.trigger = e?.isConnected ? e : void 0;
		}
		let r = !1, i;
		if (n.preventUnmountOnClose = () => {
			r = !0, i === this.openSession && this.set("preventUnmountingOnClose", !0);
		}, this.context.onOpenChange?.(e, n), n.isCanceled) return;
		ds(this.context, vs.open(this.state), e, n, n.trigger != null && n.trigger !== this.state.activeTriggerElement);
		let a = this.prepareOpenChange(e, n), o = () => {
			this.update({
				...a,
				...function(e, t, n, r) {
					let i = !t && (e.preventUnmountingOnClose || r), a = n?.id ?? null, o = ps(e), s = e.activeTriggerElement;
					return (t || a && n !== e.activeTriggerElement) && (o = a, s = n ?? null), {
						open: t,
						preventUnmountingOnClose: i,
						activeTriggerId: o,
						activeTriggerElement: s,
						openedWithoutTrigger: t ? n == null : e.openedWithoutTrigger
					};
				}(this.state, e, n.trigger, r),
				openChangeReason: n.reason
			});
		};
		e || (i = this.openSession), this.isCommittedSynchronously(n) ? Ti.flushSync(o) : o();
	};
	isOpenChangeIgnored(e, t) {
		return !1;
	}
	getCloseTrigger() {
		let e = ps(this.state);
		if (e != null) return this.context.triggerElements.getById(e) ?? hs(this.state);
	}
	prepareOpenChange(e, t) {
		return {};
	}
	applyOpenProp(e) {
		let t = e !== this.appliedOpenProp;
		this.appliedOpenProp = e, e !== void 0 && e !== this.state.open && this.update({
			...t ? this.prepareOpenPropChange() : void 0,
			...e ? void 0 : { open: !1 }
		});
	}
	prepareOpenPropChange() {
		return {};
	}
	isCommittedSynchronously(e) {
		return e.reason === un;
	}
	resetOnUnmount() {
		let e = {
			mounted: !1,
			preventUnmountingOnClose: !1
		};
		this.state.open || (e.activeTriggerId = null, e.activeTriggerElement = null), this.update({
			...this.prepareUnmount(),
			...e
		});
	}
	prepareUnmount() {
		return {};
	}
}, 
// node_modules/@base-ui/react/dialog/store/DialogStore.mjs
bs = {
	...vs,
	modal: (e) => e.modal,
	nested: (e) => e.nested,
	nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
	nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
	disablePointerDismissal: (e) => e.disablePointerDismissal,
	openMethod: (e) => e.openMethod,
	descriptionElementId: (e) => e.descriptionElementId,
	titleElementId: (e) => e.titleElementId,
	viewportElement: (e) => e.viewportElement,
	role: (e) => e.role,
	positionerElement: (e) => e.popupElement
}, xs = class extends ys {
	constructor(e, t) {
		super({
			...(
			// node_modules/@base-ui/react/utils/popups/store.mjs
			function(e) {
				return {
					open: !1,
					openProp: void 0,
					mounted: !1,
					transitionStatus: void 0,
					defaultPopupId: e,
					triggerCount: 0,
					popupTree: null,
					popupNodeId: void 0,
					popupParentNodeId: null,
					preventUnmountingOnClose: !1,
					payload: void 0,
					activeTriggerId: null,
					activeTriggerElement: null,
					anchorElement: null,
					openedWithoutTrigger: !1,
					openChangeReason: null,
					triggerIdProp: void 0,
					popupElement: null,
					positionerElement: null,
					anchorOverride: null,
					activeTriggerProps: re,
					inactiveTriggerProps: re,
					popupProps: re
				};
			})(t),
			modal: !0,
			disablePointerDismissal: !1,
			viewportElement: null,
			descriptionElementId: void 0,
			titleElementId: void 0,
			openMethod: null,
			nested: !1,
			nestedOpenDialogCount: 0,
			nestedOpenDrawerCount: 0,
			role: "dialog",
			...e
		}, {
			popupRef: /*#__PURE__*/ v.createRef(),
			triggerElements: new fs(),
			onOpenChange: void 0,
			onOpenChangeComplete: void 0,
			events: (
			// node_modules/@base-ui/react/utils/popups/createEventEmitter.mjs
			function() {
				let e = /* @__PURE__ */ new Map();
				return {
					emit(t, n) {
						e.get(t)?.forEach((e) => e(n));
					},
					on(t, n) {
						e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
					},
					off(t, n) {
						e.get(t)?.delete(n);
					}
				};
			})(),
			backdropRef: /*#__PURE__*/ v.createRef(),
			internalBackdropRef: /*#__PURE__*/ v.createRef(),
			outsidePressEnabledRef: { current: !0 }
		}, bs);
	}
}, 
// node_modules/@base-ui/react/utils/popups/tree/PopupTree.mjs
Ss = /*#__PURE__*/ v.createContext(void 0), Cs = /*#__PURE__*/ v.createContext(null), ws = () => v.useContext(Ss) || null, Ts = () => v.useContext(Cs);
// node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function Es(e, t = !1, n = !1, r) {
	let [i, a] = v.useState(e && t ? "idle" : void 0), [o, s] = v.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), I(() => {
		if (!e && o && i !== "ending" && n) {
			let e = lr.request(() => {
				a("ending");
			});
			return () => {
				lr.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), I(() => {
		if (!e || t || i === void 0) return;
		let n = lr.request(() => {
			a(void 0);
		});
		return () => {
			lr.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), I(() => {
		if (!e || !t) return;
		o && i !== "idle" && a("starting");
		let n = lr.request(() => {
			a("idle");
		});
		return () => {
			lr.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/@base-ui/react/utils/popups/popupRoot.mjs
function ec(e, t, n = {}) {
	return function(e, t, n, r) {
		let { open: i, defaultOpen: a = !1, triggerId: o, defaultTriggerId: s = null } = e, { closeOnActiveTriggerUnmount: c = !1, animateInitialOpen: l = !1, disabled: u = !1, ownsTreeNode: d } = r, f = function(e, t, n) {
			let r = Ts(), i = ws(), a = Sn(), o = n ? a : void 0, s = S(() => {
				let n = e(t);
				return n.update({
					popupTree: r,
					popupNodeId: o,
					popupParentNodeId: i
				}), n;
			}).current;
			return s.useSyncedValue("defaultPopupId", t), s.useSyncedValues({
				popupTree: r,
				popupNodeId: o,
				popupParentNodeId: i
			}), s;
		}((e) => t({
			open: a,
			openProp: i,
			activeTriggerId: s,
			triggerIdProp: o
		}, e), n, d), p = function(e, t, n) {
			let { open: r, onOpenChange: i, onOpenChangeComplete: a } = t;
			e.useControlledProp("openProp", r), e.useContextCallback("onOpenChange", i), e.useContextCallback("onOpenChangeComplete", a);
			let o = e.useState("open");
			return !n && (r ?? o);
		}(f, e, u);
		f.useControlledProp("triggerIdProp", o);
		let m = f.useState("open"), h = !u && m, g = f.useState("mounted"), _ = f.useState("payload");
		return nc(f, { closeOnActiveTriggerUnmount: c }), {
			store: f,
			open: h,
			mounted: g,
			payload: _,
			transitionStatus: function(e, t, n, r, i) {
				let { forceUnmount: a, transitionStatus: o } = rc(t, e, n.open, r, i);
				return v.useImperativeHandle(n.actionsRef, () => ({
					unmount: a,
					close: () => e.setOpen(!1, sn(hn))
				}), [a, e]), o;
			}(f, p, e, l)
		};
	}(e, t, Sn(), n);
}
function tc({ handle: e, store: t }) {
	return I(() => e.attachStore(t), [e, t]), null;
}
function nc(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = v.useRef(null), i = e.useState("open");
	I(() => {
		if (!i) {
			r.current = null, e.set("triggerCount", 0), e.set("openedWithoutTrigger", !1);
			return;
		}
		let t = e.context.triggerElements.size, a = { triggerCount: t }, o = e.select("activeTriggerId"), s = null;
		if (o) {
			let t = e.context.triggerElements.getById(o);
			if (t) r.current = o, t !== e.state.activeTriggerElement && (a.activeTriggerElement = t);
			else {
				for (let [t, n] of e.context.triggerElements.entries()) if (n === e.state.activeTriggerElement) {
					a.activeTriggerId = t, a.activeTriggerElement = n, r.current = t;
					break;
				}
				a.activeTriggerId === void 0 && (r.current === o ? s = o : r.current = null);
			}
		} else r.current = null;
		if (!s && !o && !e.state.openedWithoutTrigger && t === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [e, n] = t.value;
				a.activeTriggerId = e, a.activeTriggerElement = n, r.current = e;
			}
		}
		e.update(a), s && n && queueMicrotask(() => {
			if (e.select("open") && e.select("activeTriggerId") === s && !e.context.triggerElements.getById(s)) {
				let t = sn(cn);
				e.setOpen(!1, t), t.isCanceled || e.update({
					activeTriggerId: null,
					activeTriggerElement: null
				});
			}
		});
	}, [
		i,
		e,
		e.useState("triggerCount"),
		e.useState("activeTriggerId"),
		e.useState("activeTriggerElement"),
		n
	]);
}
function rc(e, t, n, r, i = t.context.popupRef) {
	I(() => {
		t.applyOpenProp(n);
	}, [n, t]);
	let { mounted: a, transitionStatus: o, forceUnmount: s } = (
	// node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
	function(e) {
		let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o, subscribeToAttach: s } = e, c = F(i), { mounted: l, setMounted: u, transitionStatus: d } = Es(t, !1, !1, o), f = !t && r;
		I(() => {
			t && c(!1);
		}, [t, c]);
		let p = v.useRef(l), [m, h] = v.useState(0), g = v.useRef(0), _ = v.useRef(null), y = !1, b = () => {
			y = !0, p.current = !1, u(!1), a();
		};
		I(() => {
			y || (p.current = l), _.current !== null && _.current <= m && (_.current = null, !t && p.current && b());
		});
		let x = F(() => {
			p.current && (t ? (g.current += 1, _.current = g.current, h(g.current)) : b());
		}), S = l && !t && !f, [C, w] = v.useState(0);
		return v.useEffect(() => {
			if (!S || n.current != null || !s) return;
			let e = s(() => {
				n.current != null && (e(), w((e) => e + 1));
			});
			return e;
		}, [
			S,
			n,
			s
		]), va({
			enabled: S,
			open: t,
			ref: n,
			restartKey: C,
			onComplete() {
				t || x();
			}
		}), {
			mounted: l,
			transitionStatus: d,
			preventUnmountingOnClose: f,
			forceUnmount: x
		};
	})({
		open: e,
		ref: i,
		subscribeToAttach: t.subscribe,
		preventUnmountOnClose: t.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (e) => t.set("preventUnmountingOnClose", e),
		animateInitialOpen: r,
		onUnmount() {
			t.resetOnUnmount(), t.context.onOpenChangeComplete?.(!1);
		}
	});
	return S(() => (t.set("mounted", a), null)), t.useSyncedValues({
		mounted: a,
		transitionStatus: o
	}), {
		forceUnmount: s,
		transitionStatus: o
	};
}
// node_modules/@base-ui/react/dialog/root/DialogRoot.mjs
var ic = function(e) {
	let t = (t, n) => {
		let r = S(mo).current, i;
		try {
			po = r;
			for (let e of fo) e.before(r);
			i = e(t, n);
			for (let e of fo) e.after(r);
			r.didInitialize = !0;
		} finally {
			po = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}(function(e) {
	return (
	// node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
	function(e, t) {
		let { children: n, disablePointerDismissal: r = !1, modal: i = !0, handle: a } = t, o = i, s = r, c = b(!0), l = {
			modal: o,
			disablePointerDismissal: s,
			nested: c != null,
			role: "dialog"
		}, { store: u, open: d, mounted: f, payload: p } = ec(t, (e, t) => new xs({
			...e,
			...l
		}, t));
		u.useSyncedValues(l), function(e, t) {
			I(() => {
				t || e.set("openMethod", null);
			}, [t, e]), I(() => () => {
				e.set("openMethod", null);
			}, [e]);
		}(u, d);
		let m = d || f || a != null;
		return /*#__PURE__*/ B.jsx(y.Provider, {
			value: u,
			children: function(e) {
				let { store: t, handle: n, interactions: r, children: i, payload: a } = e;
				return /*#__PURE__*/ B.jsxs(v.Fragment, { children: [
					n && /*#__PURE__*/ B.jsx(tc, {
						handle: n,
						store: t
					}),
					r,
					typeof i == "function" ? i({ payload: a }) : i
				] });
			}({
				store: u,
				handle: a,
				interactions: m && /*#__PURE__*/ B.jsx(es, {
					store: u,
					parentContext: c?.context,
					isDrawer: !1
				}),
				children: n,
				payload: p
			})
		});
	})("dialog", e);
}), 
// node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
ac = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return fe("h2", e, {
		ref: t,
		props: [{ id: wn(e, Tn(b(), "titleElementId")) }, o]
	});
}), 
// node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
oc = /*#__PURE__*/ v.createContext(void 0), 
// node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
sc = function(e) {
	let { direction: t = "ltr" } = e, n = v.useMemo(() => ({ direction: t }), [t]);
	return /*#__PURE__*/ B.jsx(oc.Provider, {
		value: n,
		children: e.children
	});
};
// node_modules/@base-ui/utils/useControlled.mjs
function cc({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = v.useRef(e !== void 0), [a, o] = v.useState(() => t);
	return [i && e !== void 0 ? e : a, v.useCallback((e) => {
		i || o(e);
	}, [])];
}
// node_modules/@base-ui/react/toggle-group/ToggleGroupContext.mjs
var lc = /*#__PURE__*/ v.createContext(void 0), 
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
uc = /*#__PURE__*/ v.createContext({
	register: ne,
	unregister: ne,
	subscribeMapChange: () => ne,
	guessIndex: () => -1
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function dc(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a, list: o } = e, s = v.useContext(uc), { register: c, unregister: l, guessIndex: u } = o ?? s, d = -1, [f, p] = v.useState(a == null && t ? () => (d === -1 && (d = u()), d) : -1), m = a ?? f, h = S(() => function(e, t) {
		let n = {
			element: null,
			index: e,
			setIndex(e) {
				n.index !== e && (n.index = e, t(e));
			}
		};
		return n;
	}(f, p)).current;
	return {
		ref: v.useCallback((e) => {
			h.element && l(h.element), h.element = e, e && c(e, {
				metadata: r ?? null,
				index: a ?? null,
				label: n,
				textRef: i,
				setIndex: h.setIndex
			});
		}, [
			a,
			c,
			l,
			r,
			n,
			i,
			h
		]),
		index: m
	};
}
// node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function fc(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = ct(), { ref: i, index: a } = dc(e), o = n === a, s = v.useRef(null), c = C(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				let e = s.current;
				t && e && !o && !gr(e) && e.focus();
			}
		},
		compositeRef: c,
		index: a
	};
}
// node_modules/@base-ui/react/internals/composite/item/CompositeItem.mjs
function pc(e) {
	let { render: t, className: n, style: r, state: i, props: a = O, refs: o = O, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = fc({ metadata: s });
	return fe(l, e, {
		state: i,
		ref: [f, ...o],
		props: [
			d,
			...a,
			u
		],
		stateAttributesMapping: c
	});
}
// node_modules/@base-ui/react/toggle/Toggle.mjs
var mc = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { className: n, defaultPressed: r = !1, disabled: i = !1, form: a, onPressedChange: o, pressed: s, render: c, type: l, value: u, nativeButton: d = !0, style: f, ...p } = e, m = Cn(u || void 0), h = v.useContext(lc), g = (i || h?.disabled) ?? !1, [_, y] = cc({
		controlled: h ? m !== void 0 && h.value?.includes(m) === !0 : s,
		default: r,
		name: "Toggle",
		state: "pressed"
	}), { getButtonProps: b, buttonRef: x } = an({
		disabled: g,
		native: d
	}), S = {
		disabled: g,
		pressed: _
	}, C = [x, t], w = [
		{
			"aria-pressed": _,
			onClick(e) {
				let t = !_, n = sn(cn, e.nativeEvent);
				o?.(t, n), n.isCanceled || (m && h?.setGroupValue?.(m, t, n), n.isCanceled || y(t));
			}
		},
		p,
		b
	], T = fe("button", e, {
		enabled: !h,
		state: S,
		ref: C,
		props: w
	}), ee = v.useMemo(() => ({
		disabled: g,
		focusableWhenDisabled: !1
	}), [g]);
	return h ? /*#__PURE__*/ B.jsx(pc, {
		tag: "button",
		render: c,
		className: n,
		style: f,
		metadata: ee,
		state: S,
		refs: C,
		props: w
	}) : T;
}), 
// node_modules/@base-ui/react/internals/composite/list/CompositeListModel.mjs
hc = class {
	dirty = !0;
	#e = null;
	#t = null;
	#n = null;
	#r = null;
	#i = 0;
	#a = null;
	#o = O;
	constructor(e) {
		this.elementsRef = e.elementsRef, this.labelsRef = e.labelsRef, this.onMapChange = e.onMapChange, this.requestFlush = e.requestFlush;
	}
	get context() {
		return this.#e ??= {
			register: (e, t) => {
				this.#t ??= /* @__PURE__ */ new Map();
				let n = this.#t.get(e);
				this.#t.set(e, n && n.setIndex !== t.setIndex ? function(e, t) {
					let n = {
						...t,
						setIndex(n) {
							_c(e) && e.setIndex(n), t.index === null && t.setIndex(n);
						}
					};
					return gc.add(n), n;
				}(n, t) : t), this.#l();
			},
			unregister: (e) => {
				this.#t?.delete(e) && this.#l();
			},
			subscribeMapChange: (e) => {
				this.#n ??= /* @__PURE__ */ new Set();
				let t = this.#n;
				return t.add(e), () => {
					t.delete(e);
				};
			},
			guessIndex: () => {
				let e = this.#i;
				return this.#i += 1, e;
			}
		}, this.#e;
	}
	setRefs(e, t) {
		(this.elementsRef !== e || this.labelsRef !== t) && (this.#d(), this.elementsRef = e, this.labelsRef = t, e.current.length = 0, t && (t.current.length = 0), this.dirty = !0);
	}
	flush() {
		if (this.dirty = !1, !this.#t?.size) {
			this.#s();
			return;
		}
		let e = this.#r, [t, n] = function(e) {
			let t = [], n = [];
			e.forEach((e, r) => {
				if (!r.isConnected) return;
				let i = e.index, a = {
					index: i ?? -1,
					element: r,
					registration: e
				};
				i === null ? n.push(a) : i >= 0 && t.push(a);
			}), n.sort((e, t) => yc(e.element, t.element));
			let r = n.map((e) => e.element);
			if (t.length === 0) return n.forEach((e, t) => {
				e.index = t;
			}), [n, r];
			let i = new Set(t.map((e) => e.index)), a = 0;
			return n.forEach((e) => {
				for (; i.has(a);) a += 1;
				e.index = a, t.push(e), a += 1;
			}), t.sort((e, t) => e.index - t.index), [t, r];
		}(this.#t);
		this.#r = t, this.#u(t), function(e, t) {
			return e.length === t.length && e.every((e, n) => e === t[n]);
		}(this.#o, n) || this.#f(n), e && function(e, t) {
			return e.length === t.length && t.every((t, n) => {
				let r = e[n];
				return t.index === r.index && t.element === r.element && t.registration.index === r.registration.index && t.registration.metadata === r.registration.metadata;
			});
		}(e, t) || (t.forEach((e) => {
			_c(e.registration) && e.registration.setIndex(e.index);
		}), this.#c(t));
	}
	dispose() {
		this.#p(), this.#d(), this.#r = null, this.dirty = !0;
	}
	#s() {
		this.#i = 0, this.#r?.length !== 0 && (this.#r = O, this.#p(), this.elementsRef.current.length = 0, this.labelsRef && (this.labelsRef.current.length = 0), this.#c(O));
	}
	#c(e) {
		if (!this.#n?.size && !this.onMapChange) return;
		let t = function(e) {
			let t = /* @__PURE__ */ new Map();
			return e.forEach((e) => {
				t.set(e.element, {
					...e.registration.metadata,
					index: e.index
				});
			}), t;
		}(e);
		this.#n?.forEach((e) => e(t)), this.onMapChange?.(t);
	}
	#l() {
		this.dirty || (this.dirty = !0, this.requestFlush());
	}
	#u(e) {
		let t = this.elementsRef.current, n = this.labelsRef?.current;
		t.length = 0, n && (n.length = 0), e.forEach((e) => {
			t[e.index] = e.element, n && (n[e.index] = function(e) {
				let { label: t, textRef: n } = e.registration;
				return t === void 0 ? n?.current?.textContent ?? e.element.textContent : t;
			}(e));
		}), this.#i = t.length;
	}
	#d() {
		this.elementsRef.current = [], this.labelsRef && (this.labelsRef.current = []);
	}
	#f(e) {
		if (this.#p(), this.#o = e, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((t) => {
			(function(e) {
				for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
				return !1;
			})(t) && !function(e) {
				let t = null;
				for (let n of e) if (n.isConnected) {
					if (t && yc(t, n) > 0) return !1;
					t = n;
				}
				return !0;
			}(e) && (this.#p(), this.#l());
		});
		this.#a = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = vc(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	#p() {
		this.#a?.disconnect(), this.#a = null, this.#o = O;
	}
}, gc = /* @__PURE__ */ new WeakSet();
function _c(e) {
	return e.index === null || gc.has(e);
}
function vc(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function yc(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
function bc(e) {
	let t = (
	// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
	function(e) {
		let { elementsRef: t, labelsRef: n, onMapChange: r } = e, i = _n(), a = S(() => new hc({
			elementsRef: t,
			labelsRef: n,
			requestFlush: i
		})).current;
		return I(() => {
			a.onMapChange = r, a.setRefs(t, n), a.dirty && a.flush();
		}), I(() => () => a.dispose(), [a]), a.context;
	})(e);
	return /*#__PURE__*/ B.jsx(uc.Provider, {
		value: t,
		children: e.children
	});
}
function xc(e, t, n = 0, r = !1) {
	let i = -1;
	for (let n = 0; n < e.length; n += 1) {
		let a = e[n];
		if (a && !yr(e, n, t, r)) {
			if (a.hasAttribute("data-composite-item-active")) return n;
			i === -1 && (i = n);
		}
	}
	return i === -1 ? n : i;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function Sc(e) {
	let { render: t, className: n, style: r, refs: i = O, props: a = O, state: o, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: p, enableHomeAndEndKeys: m, onMapChange: h, stopEventPropagation: g = !0, rootRef: _, disabledIndices: y, modifierKeys: b, highlightItemOnHover: x = !1, tag: S = "div", ...w } = e, { props: T, highlightedIndex: ee, onHighlightedIndexChange: te, elementsRef: E, onMapChange: D, relayKeyboardEvent: ne, syncTabStop: re } = (
	// node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
	function(e) {
		let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: s, rootRef: c, enableHomeAndEndKeys: l, stopEventPropagation: u, disabledIndices: d, modifierKeys: f = O } = e, [p, m] = v.useState(0), h = v.useRef(null), g = C(h, c), _ = v.useRef([]), y = v.useRef(!1), b = v.useRef(null), x = o ?? p, S = F((e, t) => {
			if (b.current = _.current[e] ?? null, (s ?? m)(e), t) {
				let t = _.current[e];
				Ea(h.current, t, a, n);
			}
		}), w = F(() => {
			let e = _.current;
			if (e[x]?.isConnected === !1) return null;
			let t = L(St(h.current)), n = e.find((e) => e === t) ?? e.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, r = n ? e.indexOf(n) : -1, i = r;
			return (!n || n !== t) && yr(e, r === -1 ? x : r, d) && (i = xc(e, d, -1)) === -1 && (i = br(h.current) ? r : xc(e, d, r, !0)), i !== -1 && S(i), n;
		}), T = F((e) => {
			if (e.size === 0) return;
			let t = L(St(h.current));
			if (y.current) {
				let e = _.current, n = e.indexOf(b.current), r = t ? e.indexOf(t) : -1;
				if (n === -1 && r !== -1) S(r);
				else if (n === -1) {
					let t = e[x];
					!t || yr(e, x, d) ? S(xc(e, d)) : b.current = t;
				} else n !== x && S(n);
			} else y.current = !0, Ea(h.current, w(), a, n);
		});
		I(() => {
			if (d == null || o != null || !y.current) return;
			let e = _.current;
			if (yr(e, x, d)) {
				let t = vr(e, { disabledIndices: d });
				_r(e, t) || S(t);
			}
		}, [
			d,
			o,
			x,
			_,
			S
		]);
		let ee = F((e, t, n) => i ? i(e, t, n, _) : n), te = F((e) => {
			let o = e.key === "Home" || e.key === "End";
			if (!Ca.has(e.key) || !l && o || function(e, t) {
				for (let n of wa) if (!t.includes(n) && e.getModifierState(n)) return !0;
				return !1;
			}(e, f) || !h.current) return;
			let s = a === "rtl", c = s ? xa : Sa, p = s ? Sa : xa, m = n === "vertical" ? ba : c, g = n === "vertical" ? ya : p, v = wt(e.nativeEvent);
			if (v != null && Ta(v) && !gr(v)) {
				let t = v.selectionStart, n = v.selectionEnd, r = v.value;
				if (t == null || e.shiftKey || t !== n || e.key !== g && t < r.length || e.key !== m && t > 0) return;
			}
			let y = x, b = function(e, t) {
				return vr(e.current, { disabledIndices: t });
			}(_, d), C = function(e, t) {
				return vr(e.current, {
					decrement: !0,
					startingIndex: e.current.length,
					disabledIndices: t
				});
			}(_, d);
			r && (y = r({
				disabledIndices: d,
				elementsRef: _,
				event: e,
				highlightedIndex: x,
				loopFocus: t,
				maxIndex: C,
				minIndex: b,
				onLoop: ee,
				orientation: n,
				rtl: s
			}));
			let w = n !== "vertical" && e.key === c || n !== "horizontal" && e.key === "ArrowDown", T = n !== "vertical" && e.key === p || n !== "horizontal" && e.key === "ArrowUp";
			l && (e.key === "Home" ? y = b : e.key === "End" && (y = C)), y === x && (w || T) && (t && y === (w ? C : b) ? (y = w ? b : C, i && (y = i(e, x, y, _))) : y = vr(_.current, {
				startingIndex: y,
				decrement: T,
				disabledIndices: d
			})), y !== x && !_r(_.current, y) && (u && e.stopPropagation(), (r || o || w || T) && e.preventDefault(), S(y, !0), queueMicrotask(() => {
				_.current[y]?.focus();
			}));
		});
		function E(e) {
			return !R(h.current, e.target);
		}
		return {
			props: {
				[no]: "",
				ref: g,
				onFocus(e) {
					if (E(e)) return;
					let t = wt(e.nativeEvent), n = _.current.indexOf(t);
					n !== -1 && S(n), t != null && Ta(t) && t.setSelectionRange(0, t.value.length);
				},
				onKeyDown(e) {
					E(e) || te(e);
				}
			},
			highlightedIndex: x,
			onHighlightedIndexChange: S,
			elementsRef: _,
			onMapChange: T,
			relayKeyboardEvent: te,
			syncTabStop: w
		};
	})({
		grid: d,
		loopFocus: f,
		onLoop: p,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: _,
		stopEventPropagation: g,
		enableHomeAndEndKeys: m,
		direction: v.useContext(oc)?.direction ?? "ltr",
		disabledIndices: y,
		modifierKeys: b
	}), k = fe(S, e, {
		state: o,
		ref: i,
		props: [
			T,
			...a,
			w
		],
		stateAttributesMapping: s
	}), ie = v.useMemo(() => ({
		highlightedIndex: ee,
		onHighlightedIndexChange: te,
		highlightItemOnHover: x,
		relayKeyboardEvent: ne,
		syncTabStop: re
	}), [
		ee,
		te,
		x,
		ne,
		re
	]);
	return /*#__PURE__*/ B.jsx(st.Provider, {
		value: ie,
		children: /*#__PURE__*/ B.jsx(bc, {
			elementsRef: E,
			onMapChange: (e) => {
				h?.(e), D(e);
			},
			children: k
		})
	});
}
// node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var Cc = /*#__PURE__*/ v.createContext(void 0), 
// node_modules/@base-ui/react/toolbar/group/ToolbarGroupContext.mjs
wc = /*#__PURE__*/ v.createContext(void 0), 
// node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
Tc = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { defaultValue: n, disabled: r = !1, loopFocus: i = !0, onValueChange: a, orientation: o = "horizontal", multiple: s = !1, value: c, className: l, render: u, style: d, ...f } = e, p = v.useContext(Cc), m = v.useContext(wc), h = c !== void 0 || n !== void 0, g = p?.disabled || m?.disabled || r, [_, y] = cc({
		controlled: c,
		default: n ?? O,
		name: "ToggleGroup",
		state: "value"
	}), b = F((e, t, n) => {
		let r;
		s ? (r = _.slice(), t ? r.push(e) : r.splice(_.indexOf(e), 1)) : r = t ? [e] : [], a?.(r, n), n.isCanceled || y(r);
	}), x = {
		disabled: g,
		multiple: s,
		orientation: o
	}, S = v.useMemo(() => ({
		disabled: g,
		setGroupValue: b,
		value: _,
		isValueInitialized: h
	}), [
		g,
		b,
		_,
		h
	]), C = { role: "group" }, w = fe("div", e, {
		enabled: !!p,
		state: x,
		ref: t,
		props: [C, f]
	});
	return /*#__PURE__*/ B.jsx(lc.Provider, {
		value: S,
		children: p ? w : /*#__PURE__*/ B.jsx(Sc, {
			render: u,
			className: l,
			style: d,
			state: x,
			refs: [t],
			props: [C, f],
			loopFocus: i,
			enableHomeAndEndKeys: !0,
			orientation: o
		})
	});
}), 
// src/gallery.css
Ec = n(), 
// src/gallery.jsx
el = [
	["all", "הכול"],
	["ring", "טבעות"],
	["earrings", "עגילים"],
	["necklace", "שרשראות"],
	["bracelet", "צמידים"]
], tl = (e) => "https://wa.me/972542985027?text=" + encodeURIComponent(`היי, ראיתי באתר את "${e.name}" ואשמח למשהו דומה`);
function nl({ points: e }) {
	return /* @__PURE__ */ B.jsx("svg", {
		width: "22",
		height: "22",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ B.jsx("polyline", { points: e })
	});
}
var rl = document.getElementById("gallery");
if (rl) {
	let e = function(e) {
		return [...e.querySelectorAll(".portfolio-item")].map((e) => {
			let t = e.querySelector("img");
			return {
				type: e.dataset.type,
				src: t.getAttribute("src"),
				srcSet: t.getAttribute("srcset") ?? void 0,
				sizes: t.getAttribute("sizes") ?? void 0,
				alt: t.alt,
				name: e.querySelector(".portfolio-overlay-name").textContent.trim(),
				spec: e.querySelector(".portfolio-overlay-cat").textContent.trim()
			};
		});
	}(rl);
	e.length && Ec.createRoot(rl).render(/* @__PURE__ */ B.jsx(sc, {
		direction: "rtl",
		children: /* @__PURE__ */ B.jsx(function({ pieces: e }) {
			let [t, n] = v.useState("all"), [r, i] = v.useState(0), [a, o] = v.useState(!1), s = v.useRef(!1), c = v.useRef(null), l = t === "all" ? e : e.filter((e) => e.type === t), u = l[r] ?? l[0], d = (e) => i((t) => (t + e + l.length) % l.length);
			return v.useEffect(() => {
				if (!a) return;
				let e = () => o(!1);
				return window.openLayer?.(e), () => window.dropLayer?.(e);
			}, [a]), /* @__PURE__ */ B.jsxs(B.Fragment, { children: [
				/* @__PURE__ */ B.jsx(Tc, {
					className: "gallery-filters",
					"aria-label": "סינון לפי סוג תכשיט",
					value: [t],
					onValueChange: ([e]) => {
						e && (n(e), i(0));
					},
					children: el.map(([e, t]) => /* @__PURE__ */ B.jsx(mc, {
						value: e,
						className: "gallery-filter",
						children: t
					}, e))
				}),
				/* @__PURE__ */ B.jsx("p", {
					className: "sr-only",
					role: "status",
					children: l.length === 1 ? "מוצג תכשיט אחד" : `מוצגים ${l.length} תכשיטים`
				}),
				/* @__PURE__ */ B.jsx("ul", {
					className: "portfolio-grid",
					children: l.map((e, t) => /* @__PURE__ */ B.jsx("li", { children: /* @__PURE__ */ B.jsxs("button", {
						type: "button",
						className: "portfolio-item",
						"aria-haspopup": "dialog",
						onClick: () => function(e) {
							s.current = !1, i(e), o(!0);
						}(t),
						children: [/* @__PURE__ */ B.jsx("img", {
							src: e.src,
							srcSet: e.srcSet,
							sizes: e.sizes,
							alt: e.alt,
							width: "900",
							height: "1200",
							loading: "lazy",
							decoding: "async"
						}), /* @__PURE__ */ B.jsxs("span", {
							className: "portfolio-overlay",
							children: [/* @__PURE__ */ B.jsx("span", {
								className: "portfolio-overlay-name",
								children: e.name
							}), /* @__PURE__ */ B.jsx("span", {
								className: "portfolio-overlay-cat",
								children: e.spec
							})]
						})]
					}) }, e.src))
				}),
				/* @__PURE__ */ B.jsx(ic, {
					open: a,
					onOpenChange: o,
					children: /* @__PURE__ */ B.jsxs(uo, { children: [/* @__PURE__ */ B.jsx(be, { className: "piece-backdrop" }), /* @__PURE__ */ B.jsxs(co, {
						className: "piece",
						dir: "rtl",
						onKeyDown: function(e) {
							l.length < 2 || (e.key === "ArrowLeft" && d(1), e.key === "ArrowRight" && d(-1));
						},
						finalFocus: function() {
							if (!s.current) return !0;
							let e = document.getElementById("cf-first");
							return window.showContactForm?.(), document.getElementById("contact-form")?.classList.remove("sent"), document.getElementById("contact-form")?.scrollIntoView({ block: "start" }), e ?? !0;
						},
						children: [
							/* @__PURE__ */ B.jsxs("div", {
								className: "piece-photo",
								onTouchStart: (e) => {
									c.current = e.touches.length === 1 ? e.touches[0] : null;
								},
								onTouchEnd: function(e) {
									let t = c.current;
									if (c.current = null, !t || l.length < 2) return;
									let n = e.changedTouches[0].clientX - t.clientX, r = e.changedTouches[0].clientY - t.clientY;
									Math.abs(n) > 45 && Math.abs(n) > 1.5 * Math.abs(r) && d(n > 0 ? 1 : -1);
								},
								children: [/* @__PURE__ */ B.jsx("img", {
									src: u.src,
									srcSet: u.srcSet,
									sizes: "(max-width: 700px) 100vw, 580px",
									alt: u.alt,
									width: "900",
									height: "1200"
								}, u.src), l.length > 1 && /* @__PURE__ */ B.jsxs(B.Fragment, { children: [
									/* @__PURE__ */ B.jsx("button", {
										type: "button",
										className: "piece-nav piece-prev",
										onClick: () => d(-1),
										"aria-label": "התכשיט הקודם",
										children: /* @__PURE__ */ B.jsx(nl, { points: "9 18 15 12 9 6" })
									}),
									/* @__PURE__ */ B.jsx("button", {
										type: "button",
										className: "piece-nav piece-next",
										onClick: () => d(1),
										"aria-label": "התכשיט הבא",
										children: /* @__PURE__ */ B.jsx(nl, { points: "15 18 9 12 15 6" })
									}),
									/* @__PURE__ */ B.jsxs("span", {
										className: "piece-count",
										children: [
											r + 1,
											" מתוך ",
											l.length
										]
									})
								] })]
							}),
							/* @__PURE__ */ B.jsxs("div", {
								className: "piece-info",
								children: [
									/* @__PURE__ */ B.jsxs("div", {
										"aria-live": "polite",
										children: [/* @__PURE__ */ B.jsx(ac, {
											className: "piece-name",
											children: u.name
										}), /* @__PURE__ */ B.jsx(En, {
											className: "piece-spec",
											children: u.spec
										})]
									}),
									/* @__PURE__ */ B.jsx("p", {
										className: "piece-note",
										children: "כל תכשיט נעשה בהזמנה אישית. אפשר לשנות מתכת, אבן, מידה וחריטה."
									}),
									/* @__PURE__ */ B.jsx("a", {
										className: "piece-whatsapp",
										href: tl(u),
										target: "_blank",
										rel: "noopener noreferrer",
										children: "רוצה משהו דומה בוואטסאפ"
									}),
									/* @__PURE__ */ B.jsx("button", {
										type: "button",
										className: "piece-form",
										onClick: function() {
											(function(e) {
												let t = document.getElementById("cf-type"), n = document.getElementById("cf-msg");
												t && (t.value = e.type), n && !n.value.trim() && (n.value = `אשמח למשהו בסגנון "${e.name}" (${e.spec}).`);
											})(u), s.current = !0, o(!1);
										},
										children: "להשאיר פרטים בטופס"
									})
								]
							}),
							/* @__PURE__ */ B.jsx(gn, {
								className: "piece-close",
								"aria-label": "סגירה",
								children: /* @__PURE__ */ B.jsx("svg", {
									width: "20",
									height: "20",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									strokeLinecap: "round",
									"aria-hidden": "true",
									children: /* @__PURE__ */ B.jsx("path", { d: "M6 6l12 12M18 6L6 18" })
								})
							})
						]
					})] })
				})
			] });
		}, { pieces: e })
	}));
}
