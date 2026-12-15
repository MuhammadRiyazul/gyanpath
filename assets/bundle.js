(() => {
    var Vy = Object.create;
    var Ks = Object.defineProperty;
    var Zy = Object.getOwnPropertyDescriptor;
    var Ly = Object.getOwnPropertyNames;
    var wy = Object.getPrototypeOf,
        Ky = Object.prototype.hasOwnProperty;
    var _t = (l, t) => () => {
        try {
            return (t || l((t = { exports: {} }).exports, t), t.exports);
        } catch (a) {
            throw ((t = 0), a);
        }
    };
    var Jy = (l, t, a, e) => {
        if ((t && typeof t == 'object') || typeof t == 'function')
            for (let n of Ly(t))
                !Ky.call(l, n) &&
                    n !== a &&
                    Ks(l, n, {
                        get: () => t[n],
                        enumerable: !(e = Zy(t, n)) || e.enumerable,
                    });
        return l;
    };
    var At = (l, t, a) => (
        (a = l != null ? Vy(wy(l)) : {}),
        Jy(
            t || !l || !l.__esModule
                ? Ks(a, 'default', { value: l, enumerable: !0 })
                : a,
            l,
        )
    );
    var ud = _t((H) => {
        'use strict';
        var Mc = Symbol.for('react.transitional.element'),
            ky = Symbol.for('react.portal'),
            Fy = Symbol.for('react.fragment'),
            $y = Symbol.for('react.strict_mode'),
            Wy = Symbol.for('react.profiler'),
            Iy = Symbol.for('react.consumer'),
            Py = Symbol.for('react.context'),
            l1 = Symbol.for('react.forward_ref'),
            t1 = Symbol.for('react.suspense'),
            a1 = Symbol.for('react.memo'),
            Ws = Symbol.for('react.lazy'),
            e1 = Symbol.for('react.activity'),
            n1 = Symbol.for('react.view_transition'),
            Js = Symbol.iterator;
        function u1(l) {
            return l === null || typeof l != 'object'
                ? null
                : ((l = (Js && l[Js]) || l['@@iterator']),
                  typeof l == 'function' ? l : null);
        }
        var Is = {
                isMounted: function () {
                    return !1;
                },
                enqueueForceUpdate: function () {},
                enqueueReplaceState: function () {},
                enqueueSetState: function () {},
            },
            Ps = Object.assign,
            ld = {};
        function pe(l, t, a) {
            ((this.props = l),
                (this.context = t),
                (this.refs = ld),
                (this.updater = a || Is));
        }
        pe.prototype.isReactComponent = {};
        pe.prototype.setState = function (l, t) {
            if (typeof l != 'object' && typeof l != 'function' && l != null)
                throw Error(
                    'takes an object of state variables to update or a function which returns an object of state variables.',
                );
            this.updater.enqueueSetState(this, l, t, 'setState');
        };
        pe.prototype.forceUpdate = function (l) {
            this.updater.enqueueForceUpdate(this, l, 'forceUpdate');
        };
        function td() {}
        td.prototype = pe.prototype;
        function Dc(l, t, a) {
            ((this.props = l),
                (this.context = t),
                (this.refs = ld),
                (this.updater = a || Is));
        }
        var Uc = (Dc.prototype = new td());
        Uc.constructor = Dc;
        Ps(Uc, pe.prototype);
        Uc.isPureReactComponent = !0;
        var ks = Array.isArray;
        function Cc() {}
        var P = { H: null, A: null, T: null, S: null },
            ad = Object.prototype.hasOwnProperty;
        function Rc(l, t, a) {
            var e = a.ref;
            return {
                $$typeof: Mc,
                type: l,
                key: t,
                ref: e !== void 0 ? e : null,
                props: a,
            };
        }
        function i1(l, t) {
            return Rc(l.type, t, l.props);
        }
        function Hc(l) {
            return typeof l == 'object' && l !== null && l.$$typeof === Mc;
        }
        function c1(l) {
            var t = { '=': '=0', ':': '=2' };
            return (
                '$' +
                l.replace(/[=:]/g, function (a) {
                    return t[a];
                })
            );
        }
        var Fs = /\/+/g;
        function Ac(l, t) {
            return typeof l == 'object' && l !== null && l.key != null
                ? c1('' + l.key)
                : t.toString(36);
        }
        function f1(l) {
            switch (l.status) {
                case 'fulfilled':
                    return l.value;
                case 'rejected':
                    throw l.reason;
                default:
                    switch (
                        (typeof l.status == 'string'
                            ? l.then(Cc, Cc)
                            : ((l.status = 'pending'),
                              l.then(
                                  function (t) {
                                      l.status === 'pending' &&
                                          ((l.status = 'fulfilled'),
                                          (l.value = t));
                                  },
                                  function (t) {
                                      l.status === 'pending' &&
                                          ((l.status = 'rejected'),
                                          (l.reason = t));
                                  },
                              )),
                        l.status)
                    ) {
                        case 'fulfilled':
                            return l.value;
                        case 'rejected':
                            throw l.reason;
                    }
            }
            throw l;
        }
        function be(l, t, a, e, n) {
            var u = typeof l;
            (u === 'undefined' || u === 'boolean') && (l = null);
            var i = !1;
            if (l === null) i = !0;
            else
                switch (u) {
                    case 'bigint':
                    case 'string':
                    case 'number':
                        i = !0;
                        break;
                    case 'object':
                        switch (l.$$typeof) {
                            case Mc:
                            case ky:
                                i = !0;
                                break;
                            case Ws:
                                return (
                                    (i = l._init),
                                    be(i(l._payload), t, a, e, n)
                                );
                        }
                }
            if (i)
                return (
                    (n = n(l)),
                    (i = e === '' ? '.' + Ac(l, 0) : e),
                    ks(n)
                        ? ((a = ''),
                          i != null && (a = i.replace(Fs, '$&/') + '/'),
                          be(n, t, a, '', function (d) {
                              return d;
                          }))
                        : n != null &&
                          (Hc(n) &&
                              (n = i1(
                                  n,
                                  a +
                                      (n.key == null || (l && l.key === n.key)
                                          ? ''
                                          : ('' + n.key).replace(Fs, '$&/') +
                                            '/') +
                                      i,
                              )),
                          t.push(n)),
                    1
                );
            i = 0;
            var f = e === '' ? '.' : e + ':';
            if (ks(l))
                for (var o = 0; o < l.length; o++)
                    ((e = l[o]), (u = f + Ac(e, o)), (i += be(e, t, a, u, n)));
            else if (((o = u1(l)), typeof o == 'function'))
                for (l = o.call(l), o = 0; !(e = l.next()).done; )
                    ((e = e.value),
                        (u = f + Ac(e, o++)),
                        (i += be(e, t, a, u, n)));
            else if (u === 'object') {
                if (typeof l.then == 'function') return be(f1(l), t, a, e, n);
                throw (
                    (t = String(l)),
                    Error(
                        'Objects are not valid as a React child (found: ' +
                            (t === '[object Object]'
                                ? 'object with keys {' +
                                  Object.keys(l).join(', ') +
                                  '}'
                                : t) +
                            '). If you meant to render a collection of children, use an array instead.',
                    )
                );
            }
            return i;
        }
        function Ru(l, t, a) {
            if (l == null) return l;
            var e = [],
                n = 0;
            return (
                be(l, e, '', '', function (u) {
                    return t.call(a, u, n++);
                }),
                e
            );
        }
        function o1(l) {
            if (l._status === -1) {
                var t = l._result,
                    a = t();
                (a.then(
                    function (e) {
                        (l._status === 0 || l._status === -1) &&
                            ((l._status = 1),
                            (l._result = e),
                            a.status === void 0 &&
                                ((a.status = 'fulfilled'), (a.value = e)));
                    },
                    function (e) {
                        (l._status === 0 || l._status === -1) &&
                            ((l._status = 2),
                            (l._result = e),
                            a.status === void 0 &&
                                ((a.status = 'rejected'), (a.reason = e)));
                    },
                ),
                    l._status === -1 && ((l._status = 0), (l._result = a)));
            }
            if (l._status === 1) return l._result.default;
            throw l._result;
        }
        var $s =
            typeof reportError == 'function'
                ? reportError
                : function (l) {
                      if (
                          typeof window == 'object' &&
                          typeof window.ErrorEvent == 'function'
                      ) {
                          var t = new window.ErrorEvent('error', {
                              bubbles: !0,
                              cancelable: !0,
                              message:
                                  typeof l == 'object' &&
                                  l !== null &&
                                  typeof l.message == 'string'
                                      ? String(l.message)
                                      : String(l),
                              error: l,
                          });
                          if (!window.dispatchEvent(t)) return;
                      } else if (
                          typeof process == 'object' &&
                          typeof process.emit == 'function'
                      ) {
                          process.emit('uncaughtException', l);
                          return;
                      }
                      console.error(l);
                  };
        function ed(l) {
            var t = P.T,
                a = {};
            ((a.types = t !== null ? t.types : null), (P.T = a));
            try {
                var e = l(),
                    n = P.S;
                (n !== null && n(a, e),
                    typeof e == 'object' &&
                        e !== null &&
                        typeof e.then == 'function' &&
                        e.then(Cc, $s));
            } catch (u) {
                $s(u);
            } finally {
                (t !== null && a.types !== null && (t.types = a.types),
                    (P.T = t));
            }
        }
        function nd(l) {
            var t = P.T;
            if (t !== null) {
                var a = t.types;
                a === null ? (t.types = [l]) : a.indexOf(l) === -1 && a.push(l);
            } else ed(nd.bind(null, l));
        }
        var s1 = {
            map: Ru,
            forEach: function (l, t, a) {
                Ru(
                    l,
                    function () {
                        t.apply(this, arguments);
                    },
                    a,
                );
            },
            count: function (l) {
                var t = 0;
                return (
                    Ru(l, function () {
                        t++;
                    }),
                    t
                );
            },
            toArray: function (l) {
                return (
                    Ru(l, function (t) {
                        return t;
                    }) || []
                );
            },
            only: function (l) {
                if (!Hc(l))
                    throw Error(
                        'React.Children.only expected to receive a single React element child.',
                    );
                return l;
            },
        };
        H.Activity = e1;
        H.Children = s1;
        H.Component = pe;
        H.Fragment = Fy;
        H.Profiler = Wy;
        H.PureComponent = Dc;
        H.StrictMode = $y;
        H.Suspense = t1;
        H.ViewTransition = n1;
        H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P;
        H.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function (l) {
                return P.H.useMemoCache(l);
            },
        };
        H.addTransitionType = nd;
        H.cache = function (l) {
            return function () {
                return l.apply(null, arguments);
            };
        };
        H.cacheSignal = function () {
            return null;
        };
        H.cloneElement = function (l, t, a) {
            if (l == null)
                throw Error(
                    'The argument must be a React element, but you passed ' +
                        l +
                        '.',
                );
            var e = Ps({}, l.props),
                n = l.key;
            if (t != null)
                for (u in (t.key !== void 0 && (n = '' + t.key), t))
                    !ad.call(t, u) ||
                        u === 'key' ||
                        u === '__self' ||
                        u === '__source' ||
                        (u === 'ref' && t.ref === void 0) ||
                        (e[u] = t[u]);
            var u = arguments.length - 2;
            if (u === 1) e.children = a;
            else if (1 < u) {
                for (var i = Array(u), f = 0; f < u; f++)
                    i[f] = arguments[f + 2];
                e.children = i;
            }
            return Rc(l.type, n, e);
        };
        H.createContext = function (l) {
            return (
                (l = {
                    $$typeof: Py,
                    _currentValue: l,
                    _currentValue2: l,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                }),
                (l.Provider = l),
                (l.Consumer = { $$typeof: Iy, _context: l }),
                l
            );
        };
        H.createElement = function (l, t, a) {
            var e,
                n = {},
                u = null;
            if (t != null)
                for (e in (t.key !== void 0 && (u = '' + t.key), t))
                    ad.call(t, e) &&
                        e !== 'key' &&
                        e !== '__self' &&
                        e !== '__source' &&
                        (n[e] = t[e]);
            var i = arguments.length - 2;
            if (i === 1) n.children = a;
            else if (1 < i) {
                for (var f = Array(i), o = 0; o < i; o++)
                    f[o] = arguments[o + 2];
                n.children = f;
            }
            if (l && l.defaultProps)
                for (e in ((i = l.defaultProps), i))
                    n[e] === void 0 && (n[e] = i[e]);
            return Rc(l, u, n);
        };
        H.createRef = function () {
            return { current: null };
        };
        H.forwardRef = function (l) {
            return { $$typeof: l1, render: l };
        };
        H.isValidElement = Hc;
        H.lazy = function (l) {
            return {
                $$typeof: Ws,
                _payload: { _status: -1, _result: l },
                _init: o1,
            };
        };
        H.memo = function (l, t) {
            return { $$typeof: a1, type: l, compare: t === void 0 ? null : t };
        };
        H.startTransition = ed;
        H.unstable_useCacheRefresh = function () {
            return P.H.useCacheRefresh();
        };
        H.use = function (l) {
            return P.H.use(l);
        };
        H.useActionState = function (l, t, a) {
            return P.H.useActionState(l, t, a);
        };
        H.useCallback = function (l, t) {
            return P.H.useCallback(l, t);
        };
        H.useContext = function (l) {
            return P.H.useContext(l);
        };
        H.useDebugValue = function () {};
        H.useDeferredValue = function (l, t) {
            return P.H.useDeferredValue(l, t);
        };
        H.useEffect = function (l, t) {
            return P.H.useEffect(l, t);
        };
        H.useEffectEvent = function (l) {
            return P.H.useEffectEvent(l);
        };
        H.useId = function () {
            return P.H.useId();
        };
        H.useImperativeHandle = function (l, t, a) {
            return P.H.useImperativeHandle(l, t, a);
        };
        H.useInsertionEffect = function (l, t) {
            return P.H.useInsertionEffect(l, t);
        };
        H.useLayoutEffect = function (l, t) {
            return P.H.useLayoutEffect(l, t);
        };
        H.useMemo = function (l, t) {
            return P.H.useMemo(l, t);
        };
        H.useOptimistic = function (l, t) {
            return P.H.useOptimistic(l, t);
        };
        H.useReducer = function (l, t, a) {
            return P.H.useReducer(l, t, a);
        };
        H.useRef = function (l) {
            return P.H.useRef(l);
        };
        H.useState = function (l) {
            return P.H.useState(l);
        };
        H.useSyncExternalStore = function (l, t, a) {
            return P.H.useSyncExternalStore(l, t, a);
        };
        H.useTransition = function () {
            return P.H.useTransition();
        };
        H.version = '19.3.1';
    });
    var Se = _t((Hb, id) => {
        'use strict';
        id.exports = ud();
    });
    var hd = _t((el) => {
        'use strict';
        function qc(l, t) {
            var a = l.length;
            l.push(t);
            l: for (; 0 < a; ) {
                var e = (a - 1) >>> 1,
                    n = l[e];
                if (0 < Hu(n, t)) ((l[e] = t), (l[a] = n), (a = e));
                else break l;
            }
        }
        function Ct(l) {
            return l.length === 0 ? null : l[0];
        }
        function xu(l) {
            if (l.length === 0) return null;
            var t = l[0],
                a = l.pop();
            if (a !== t) {
                l[0] = a;
                l: for (var e = 0, n = l.length, u = n >>> 1; e < u; ) {
                    var i = 2 * (e + 1) - 1,
                        f = l[i],
                        o = i + 1,
                        d = l[o];
                    if (0 > Hu(f, a))
                        o < n && 0 > Hu(d, f)
                            ? ((l[e] = d), (l[o] = a), (e = o))
                            : ((l[e] = f), (l[i] = a), (e = i));
                    else if (o < n && 0 > Hu(d, a))
                        ((l[e] = d), (l[o] = a), (e = o));
                    else break l;
                }
            }
            return t;
        }
        function Hu(l, t) {
            var a = l.sortIndex - t.sortIndex;
            return a !== 0 ? a : l.id - t.id;
        }
        el.unstable_now = void 0;
        typeof performance == 'object' && typeof performance.now == 'function'
            ? ((cd = performance),
              (el.unstable_now = function () {
                  return cd.now();
              }))
            : ((Bc = Date),
              (fd = Bc.now()),
              (el.unstable_now = function () {
                  return Bc.now() - fd;
              }));
        var cd,
            Bc,
            fd,
            Kt = [],
            oa = [],
            d1 = 1,
            ct = null,
            Ml = 3,
            Gc = !1,
            On = !1,
            _n = !1,
            jc = !1,
            dd = typeof setTimeout == 'function' ? setTimeout : null,
            md = typeof clearTimeout == 'function' ? clearTimeout : null,
            od = typeof setImmediate < 'u' ? setImmediate : null;
        function Bu(l) {
            for (var t = Ct(oa); t !== null; ) {
                if (t.callback === null) xu(oa);
                else if (t.startTime <= l)
                    (xu(oa), (t.sortIndex = t.expirationTime), qc(Kt, t));
                else break;
                t = Ct(oa);
            }
        }
        function Qc(l) {
            if (((_n = !1), Bu(l), !On))
                if (Ct(Kt) !== null) ((On = !0), Te || ((Te = !0), Ne()));
                else {
                    var t = Ct(oa);
                    t !== null && Xc(Qc, t.startTime - l);
                }
        }
        var Te = !1,
            An = -1,
            rd = 5,
            vd = -1;
        function yd() {
            return jc ? !0 : !(el.unstable_now() - vd < rd);
        }
        function xc() {
            if (((jc = !1), Te)) {
                var l = el.unstable_now();
                vd = l;
                var t = !0;
                try {
                    l: {
                        ((On = !1),
                            _n && ((_n = !1), md(An), (An = -1)),
                            (Gc = !0));
                        var a = Ml;
                        try {
                            t: {
                                for (
                                    Bu(l), ct = Ct(Kt);
                                    ct !== null &&
                                    !(ct.expirationTime > l && yd());
                                ) {
                                    var e = ct.callback;
                                    if (typeof e == 'function') {
                                        ((ct.callback = null),
                                            (Ml = ct.priorityLevel));
                                        var n = e(ct.expirationTime <= l);
                                        if (
                                            ((l = el.unstable_now()),
                                            typeof n == 'function')
                                        ) {
                                            ((ct.callback = n),
                                                Bu(l),
                                                (t = !0));
                                            break t;
                                        }
                                        (ct === Ct(Kt) && xu(Kt), Bu(l));
                                    } else xu(Kt);
                                    ct = Ct(Kt);
                                }
                                if (ct !== null) t = !0;
                                else {
                                    var u = Ct(oa);
                                    (u !== null && Xc(Qc, u.startTime - l),
                                        (t = !1));
                                }
                            }
                            break l;
                        } finally {
                            ((ct = null), (Ml = a), (Gc = !1));
                        }
                        t = void 0;
                    }
                } finally {
                    t ? Ne() : (Te = !1);
                }
            }
        }
        var Ne;
        typeof od == 'function'
            ? (Ne = function () {
                  od(xc);
              })
            : typeof MessageChannel < 'u'
              ? ((Yc = new MessageChannel()),
                (sd = Yc.port2),
                (Yc.port1.onmessage = xc),
                (Ne = function () {
                    sd.postMessage(null);
                }))
              : (Ne = function () {
                    dd(xc, 0);
                });
        var Yc, sd;
        function Xc(l, t) {
            An = dd(function () {
                l(el.unstable_now());
            }, t);
        }
        el.unstable_IdlePriority = 5;
        el.unstable_ImmediatePriority = 1;
        el.unstable_LowPriority = 4;
        el.unstable_NormalPriority = 3;
        el.unstable_Profiling = null;
        el.unstable_UserBlockingPriority = 2;
        el.unstable_cancelCallback = function (l) {
            l.callback = null;
        };
        el.unstable_forceFrameRate = function (l) {
            0 > l || 125 < l
                ? console.error(
                      'forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported',
                  )
                : (rd = 0 < l ? Math.floor(1e3 / l) : 5);
        };
        el.unstable_getCurrentPriorityLevel = function () {
            return Ml;
        };
        el.unstable_next = function (l) {
            switch (Ml) {
                case 1:
                case 2:
                case 3:
                    var t = 3;
                    break;
                default:
                    t = Ml;
            }
            var a = Ml;
            Ml = t;
            try {
                return l();
            } finally {
                Ml = a;
            }
        };
        el.unstable_requestPaint = function () {
            jc = !0;
        };
        el.unstable_runWithPriority = function (l, t) {
            switch (l) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    l = 3;
            }
            var a = Ml;
            Ml = l;
            try {
                return t();
            } finally {
                Ml = a;
            }
        };
        el.unstable_scheduleCallback = function (l, t, a) {
            var e = el.unstable_now();
            switch (
                (typeof a == 'object' && a !== null
                    ? ((a = a.delay),
                      (a = typeof a == 'number' && 0 < a ? e + a : e))
                    : (a = e),
                l)
            ) {
                case 1:
                    var n = -1;
                    break;
                case 2:
                    n = 250;
                    break;
                case 5:
                    n = 1073741823;
                    break;
                case 4:
                    n = 1e4;
                    break;
                default:
                    n = 5e3;
            }
            return (
                (n = a + n),
                (l = {
                    id: d1++,
                    callback: t,
                    priorityLevel: l,
                    startTime: a,
                    expirationTime: n,
                    sortIndex: -1,
                }),
                a > e
                    ? ((l.sortIndex = a),
                      qc(oa, l),
                      Ct(Kt) === null &&
                          l === Ct(oa) &&
                          (_n ? (md(An), (An = -1)) : (_n = !0), Xc(Qc, a - e)))
                    : ((l.sortIndex = n),
                      qc(Kt, l),
                      On || Gc || ((On = !0), Te || ((Te = !0), Ne()))),
                l
            );
        };
        el.unstable_shouldYield = yd;
        el.unstable_wrapCallback = function (l) {
            var t = Ml;
            return function () {
                var a = Ml;
                Ml = t;
                try {
                    return l.apply(this, arguments);
                } finally {
                    Ml = a;
                }
            };
        };
    });
    var bd = _t((xb, gd) => {
        'use strict';
        gd.exports = hd();
    });
    var Nd = _t((Dl) => {
        'use strict';
        var m1 = Se();
        function Sd(l) {
            var t = atob('aHR0cHM6Ly9yZWFjdC5kZXYvZXJyb3JzLw==') + l;
            if (1 < arguments.length) {
                t += '?args[]=' + encodeURIComponent(arguments[1]);
                for (var a = 2; a < arguments.length; a++)
                    t += '&args[]=' + encodeURIComponent(arguments[a]);
            }
            return (
                'Minified React error #' +
                l +
                '; visit ' +
                t +
                ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
            );
        }
        function sa() {}
        var Rl = {
                d: {
                    f: sa,
                    r: function () {
                        throw Error(Sd(522));
                    },
                    D: sa,
                    C: sa,
                    L: sa,
                    m: sa,
                    X: sa,
                    S: sa,
                    M: sa,
                },
                p: 0,
                findDOMNode: null,
            },
            r1 = Symbol.for('react.portal'),
            v1 = Symbol.for('react.recoverable'),
            pd = Symbol.for('react.optimistic_key');
        function y1(l, t, a) {
            var e =
                3 < arguments.length && arguments[3] !== void 0
                    ? arguments[3]
                    : null;
            return {
                $$typeof: r1,
                key: e == null ? null : e === pd ? pd : '' + e,
                children: l,
                containerInfo: t,
                implementation: a,
            };
        }
        var Cn =
            m1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function Yu(l, t) {
            if (l === 'font') return '';
            if (typeof t == 'string') return t === 'use-credentials' ? t : '';
        }
        Dl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Rl;
        Dl.browser = function (l) {
            return { $$typeof: v1, _reason: l };
        };
        Dl.createPortal = function (l, t) {
            var a =
                2 < arguments.length && arguments[2] !== void 0
                    ? arguments[2]
                    : null;
            if (
                !t ||
                (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
            )
                throw Error(Sd(299));
            return y1(l, t, null, a);
        };
        Dl.flushSync = function (l) {
            var t = Cn.T,
                a = Rl.p;
            try {
                if (((Cn.T = null), (Rl.p = 2), l)) return l();
            } finally {
                ((Cn.T = t), (Rl.p = a), Rl.d.f());
            }
        };
        Dl.preconnect = function (l, t) {
            typeof l == 'string' &&
                (t
                    ? ((t = t.crossOrigin),
                      (t =
                          typeof t == 'string'
                              ? t === 'use-credentials'
                                  ? t
                                  : ''
                              : void 0))
                    : (t = null),
                Rl.d.C(l, t));
        };
        Dl.prefetchDNS = function (l) {
            typeof l == 'string' && Rl.d.D(l);
        };
        Dl.preinit = function (l, t) {
            if (typeof l == 'string' && t && typeof t.as == 'string') {
                var a = t.as,
                    e = Yu(a, t.crossOrigin),
                    n = typeof t.integrity == 'string' ? t.integrity : void 0,
                    u =
                        typeof t.fetchPriority == 'string'
                            ? t.fetchPriority
                            : void 0;
                a === 'style'
                    ? Rl.d.S(
                          l,
                          typeof t.precedence == 'string'
                              ? t.precedence
                              : void 0,
                          { crossOrigin: e, integrity: n, fetchPriority: u },
                      )
                    : a === 'script' &&
                      Rl.d.X(l, {
                          crossOrigin: e,
                          integrity: n,
                          fetchPriority: u,
                          nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                      });
            }
        };
        Dl.preinitModule = function (l, t) {
            if (typeof l == 'string')
                if (typeof t == 'object' && t !== null) {
                    if (t.as == null || t.as === 'script') {
                        var a = Yu(t.as, t.crossOrigin);
                        Rl.d.M(l, {
                            crossOrigin: a,
                            integrity:
                                typeof t.integrity == 'string'
                                    ? t.integrity
                                    : void 0,
                            nonce:
                                typeof t.nonce == 'string' ? t.nonce : void 0,
                            fetchPriority:
                                typeof t.fetchPriority == 'string'
                                    ? t.fetchPriority
                                    : void 0,
                        });
                    }
                } else t == null && Rl.d.M(l);
        };
        Dl.preload = function (l, t) {
            if (
                typeof l == 'string' &&
                typeof t == 'object' &&
                t !== null &&
                typeof t.as == 'string'
            ) {
                var a = t.as,
                    e = Yu(a, t.crossOrigin);
                Rl.d.L(l, a, {
                    crossOrigin: e,
                    integrity:
                        typeof t.integrity == 'string' ? t.integrity : void 0,
                    nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                    type: typeof t.type == 'string' ? t.type : void 0,
                    fetchPriority:
                        typeof t.fetchPriority == 'string'
                            ? t.fetchPriority
                            : void 0,
                    referrerPolicy:
                        typeof t.referrerPolicy == 'string'
                            ? t.referrerPolicy
                            : void 0,
                    imageSrcSet:
                        typeof t.imageSrcSet == 'string'
                            ? t.imageSrcSet
                            : void 0,
                    imageSizes:
                        typeof t.imageSizes == 'string' ? t.imageSizes : void 0,
                    media: typeof t.media == 'string' ? t.media : void 0,
                });
            }
        };
        Dl.preloadModule = function (l, t) {
            if (typeof l == 'string')
                if (t) {
                    var a = Yu(t.as, t.crossOrigin);
                    Rl.d.m(l, {
                        as:
                            typeof t.as == 'string' && t.as !== 'script'
                                ? t.as
                                : void 0,
                        crossOrigin: a,
                        integrity:
                            typeof t.integrity == 'string'
                                ? t.integrity
                                : void 0,
                        nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                        fetchPriority:
                            typeof t.fetchPriority == 'string'
                                ? t.fetchPriority
                                : void 0,
                    });
                } else Rl.d.m(l);
        };
        Dl.requestFormReset = function (l) {
            Rl.d.r(l);
        };
        Dl.unstable_batchedUpdates = function (l, t) {
            return l(t);
        };
        Dl.useFormState = function (l, t, a) {
            return Cn.H.useFormState(l, t, a);
        };
        Dl.useFormStatus = function () {
            return Cn.H.useHostTransitionStatus();
        };
        Dl.version = '19.3.1';
    });
    var zd = _t((qb, Ed) => {
        'use strict';
        function Td() {
            if (
                !(
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
                )
            )
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Td);
                } catch (l) {
                    console.error(l);
                }
        }
        (Td(), (Ed.exports = Nd()));
    });
    var sy = _t((gc) => {
        'use strict';
        var gl = bd(),
            or = Se(),
            h1 = zd();
        function S(l) {
            var t = atob('aHR0cHM6Ly9yZWFjdC5kZXYvZXJyb3JzLw==') + l;
            if (1 < arguments.length) {
                t += '?args[]=' + encodeURIComponent(arguments[1]);
                for (var a = 2; a < arguments.length; a++)
                    t += '&args[]=' + encodeURIComponent(arguments[a]);
            }
            return (
                'Minified React error #' +
                l +
                '; visit ' +
                t +
                ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
            );
        }
        function sr(l) {
            return !(
                !l ||
                (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
            );
        }
        function yu(l) {
            for (var t = l, a = t; a && !a.alternate; )
                ((t = a),
                    (t.flags & 4098) !== 0 && (l = t.return),
                    (a = t.return));
            for (; t.return; ) t = t.return;
            return t.tag === 3 ? l : null;
        }
        function dr(l) {
            if (l.tag === 13) {
                var t = l.memoizedState;
                if (
                    (t === null &&
                        ((l = l.alternate),
                        l !== null && (t = l.memoizedState)),
                    t !== null)
                )
                    return t.dehydrated;
            }
            return null;
        }
        function mr(l) {
            if (l.tag === 31) {
                var t = l.memoizedState;
                if (
                    (t === null &&
                        ((l = l.alternate),
                        l !== null && (t = l.memoizedState)),
                    t !== null)
                )
                    return t.dehydrated;
            }
            return null;
        }
        function Od(l) {
            if (yu(l) !== l) throw Error(S(188));
        }
        function g1(l) {
            var t = l.alternate;
            if (!t) {
                if (((t = yu(l)), t === null)) throw Error(S(188));
                return t !== l ? null : l;
            }
            for (var a = l, e = t; ; ) {
                var n = a.return;
                if (n === null) break;
                var u = n.alternate;
                if (u === null) {
                    if (((e = n.return), e !== null)) {
                        a = e;
                        continue;
                    }
                    break;
                }
                if (n.child === u.child) {
                    for (u = n.child; u; ) {
                        if (u === a) return (Od(n), l);
                        if (u === e) return (Od(n), t);
                        u = u.sibling;
                    }
                    throw Error(S(188));
                }
                if (a.return !== e.return) ((a = n), (e = u));
                else {
                    for (var i = !1, f = n.child; f; ) {
                        if (f === a) {
                            ((i = !0), (a = n), (e = u));
                            break;
                        }
                        if (f === e) {
                            ((i = !0), (e = n), (a = u));
                            break;
                        }
                        f = f.sibling;
                    }
                    if (!i) {
                        for (f = u.child; f; ) {
                            if (f === a) {
                                ((i = !0), (a = u), (e = n));
                                break;
                            }
                            if (f === e) {
                                ((i = !0), (e = u), (a = n));
                                break;
                            }
                            f = f.sibling;
                        }
                        if (!i) throw Error(S(189));
                    }
                }
                if (a.alternate !== e) throw Error(S(190));
            }
            if (a.tag !== 3) throw Error(S(188));
            return a.stateNode.current === a ? l : t;
        }
        function rr(l) {
            var t = l.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return l;
            for (l = l.child; l !== null; ) {
                if (((t = rr(l)), t !== null)) return t;
                l = l.sibling;
            }
            return null;
        }
        function Vl(l, t, a, e, n, u) {
            for (; l !== null; ) {
                if (
                    ((l.tag === 5 || l.tag === 27 || l.tag === 6) &&
                        a(l, e, n, u)) ||
                    ((l.tag !== 22 || l.memoizedState === null) &&
                        (t || (l.tag !== 5 && l.tag !== 27)) &&
                        Vl(l.child, t, a, e, n, u))
                )
                    return !0;
                l = l.sibling;
            }
            return !1;
        }
        function se(l) {
            for (l = l.return; l !== null; ) {
                if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
                l = l.return;
            }
            return null;
        }
        function _d(l) {
            var t = !1;
            for (
                l = l.return;
                l !== null &&
                (l.tag === 4 && (t = !0),
                !(l.tag === 3 || l.tag === 5 || l.tag === 27));
            )
                l = l.return;
            return t;
        }
        function vr(l) {
            var t = [null, null],
                a = se(l);
            return (a === null || yr(t, l, a.child, { foundSelf: !1 }), t);
        }
        function yr(l, t, a, e) {
            for (; a !== null; ) {
                if (a === t) e.foundSelf = !0;
                else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
                    if (e.foundSelf) return ((l[1] = a), !0);
                    l[0] = a;
                } else if (
                    (a.tag !== 22 || a.memoizedState === null) &&
                    yr(l, t, a.child, e)
                )
                    return !0;
                a = a.sibling;
            }
            return !1;
        }
        function hl(l) {
            switch (l.tag) {
                case 5:
                case 27:
                case 6:
                    return l.stateNode;
                case 3:
                    return l.stateNode.containerInfo;
                default:
                    throw Error(S(559));
            }
        }
        var Me = null,
            Sf = null;
        function b1(l, t, a) {
            return l === a ? !0 : l === t ? ((Me = l), !0) : !1;
        }
        function p1(l, t, a) {
            return l === a
                ? ((Sf = l), !1)
                : l === t
                  ? (Sf !== null && (Me = l), !0)
                  : !1;
        }
        function Ad(l) {
            if (l === null) return null;
            do l = l === null ? null : l.return;
            while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
            return l || null;
        }
        function Nf(l, t, a) {
            for (var e = 0, n = l; n; n = a(n)) e++;
            n = 0;
            for (var u = t; u; u = a(u)) n++;
            for (; 0 < e - n; ) ((l = a(l)), e--);
            for (; 0 < n - e; ) ((t = a(t)), n--);
            for (; e--; ) {
                if (l === t || (t !== null && l === t.alternate)) return l;
                ((l = a(l)), (t = a(t)));
            }
            return null;
        }
        var I = Object.assign,
            S1 = Symbol.for('react.element'),
            qu = Symbol.for('react.transitional.element'),
            xn = Symbol.for('react.portal'),
            De = Symbol.for('react.fragment'),
            hr = Symbol.for('react.strict_mode'),
            Tf = Symbol.for('react.profiler'),
            gr = Symbol.for('react.consumer'),
            Bt = Symbol.for('react.context'),
            Ro = Symbol.for('react.forward_ref'),
            Ef = Symbol.for('react.suspense'),
            zf = Symbol.for('react.suspense_list'),
            Ho = Symbol.for('react.memo'),
            va = Symbol.for('react.lazy'),
            Of = Symbol.for('react.activity'),
            N1 = Symbol.for('react.legacy_hidden'),
            T1 = Symbol.for('react.memo_cache_sentinel'),
            _f = Symbol.for('react.view_transition'),
            E1 = Symbol.for('react.recoverable'),
            Cd = Symbol.iterator;
        function Mn(l) {
            return l === null || typeof l != 'object'
                ? null
                : ((l = (Cd && l[Cd]) || l['@@iterator']),
                  typeof l == 'function' ? l : null);
        }
        var z1 = Symbol.for('react.client.reference');
        function Af(l) {
            if (l == null) return null;
            if (typeof l == 'function')
                return l.$$typeof === z1
                    ? null
                    : l.displayName || l.name || null;
            if (typeof l == 'string') return l;
            switch (l) {
                case De:
                    return 'Fragment';
                case Tf:
                    return 'Profiler';
                case hr:
                    return 'StrictMode';
                case Ef:
                    return 'Suspense';
                case zf:
                    return 'SuspenseList';
                case Of:
                    return 'Activity';
                case _f:
                    return 'ViewTransition';
            }
            if (typeof l == 'object')
                switch (l.$$typeof) {
                    case xn:
                        return 'Portal';
                    case Bt:
                        return l.displayName || 'Context';
                    case gr:
                        return (
                            (l._context.displayName || 'Context') + '.Consumer'
                        );
                    case Ro:
                        var t = l.render;
                        return (
                            (l = l.displayName),
                            l ||
                                ((l = t.displayName || t.name || ''),
                                (l =
                                    l !== ''
                                        ? 'ForwardRef(' + l + ')'
                                        : 'ForwardRef')),
                            l
                        );
                    case Ho:
                        return (
                            (t = l.displayName || null),
                            t !== null ? t : Af(l.type) || 'Memo'
                        );
                    case va:
                        ((t = l._payload), (l = l._init));
                        try {
                            return Af(l(t));
                        } catch {}
                }
            return null;
        }
        var Yn = Array.isArray,
            D =
                or.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            L = h1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            Wa = { pending: !1, data: null, method: null, action: null },
            Cf = [],
            Ue = -1;
        function Xt(l) {
            return { current: l };
        }
        function Ol(l) {
            0 > Ue || ((l.current = Cf[Ue]), (Cf[Ue] = null), Ue--);
        }
        function al(l, t) {
            (Ue++, (Cf[Ue] = l.current), (l.current = t));
        }
        var Gt = Xt(null),
            Pn = Xt(null),
            Ea = Xt(null),
            Ei = Xt(null);
        function zi(l, t) {
            switch ((al(Ea, t), al(Pn, l), al(Gt, null), t.nodeType)) {
                case 9:
                case 11:
                    l =
                        (l = t.documentElement) && (l = l.namespaceURI)
                            ? Vm(l)
                            : 0;
                    break;
                default:
                    if (((l = t.tagName), (t = t.namespaceURI)))
                        ((t = Vm(t)), (l = jv(t, l)));
                    else
                        switch (l) {
                            case 'svg':
                                l = 1;
                                break;
                            case 'math':
                                l = 2;
                                break;
                            default:
                                l = 0;
                        }
            }
            (Ol(Gt), al(Gt, l));
        }
        function We() {
            (Ol(Gt), Ol(Pn), Ol(Ea));
        }
        function Mf(l) {
            var t = l.memoizedState;
            (t !== null && ((fn._currentValue = t.memoizedState), al(Ei, l)),
                (t = Gt.current));
            var a = jv(t, l.type);
            t !== a && (al(Pn, l), al(Gt, a));
        }
        function Oi(l) {
            (Pn.current === l && (Ol(Gt), Ol(Pn)),
                Ei.current === l && (Ol(Ei), (fn._currentValue = Wa)));
        }
        var Vc, Md;
        function ma(l) {
            if (Vc === void 0)
                try {
                    throw Error();
                } catch (a) {
                    var t = a.stack.trim().match(/\n( *(at )?)/);
                    ((Vc = (t && t[1]) || ''),
                        (Md =
                            -1 <
                            a.stack.indexOf(`
    at`)
                                ? ' (<anonymous>)'
                                : -1 < a.stack.indexOf('@')
                                  ? '@unknown:0:0'
                                  : ''));
                }
            return (
                `
` +
                Vc +
                l +
                Md
            );
        }
        var Zc = !1;
        function Lc(l, t) {
            if (!l || Zc) return '';
            Zc = !0;
            var a = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
                var e = {
                    DetermineComponentFrameRoot: function () {
                        try {
                            if (t) {
                                var p = function () {
                                    throw Error();
                                };
                                if (
                                    (Object.defineProperty(
                                        p.prototype,
                                        'props',
                                        {
                                            set: function () {
                                                throw Error();
                                            },
                                        },
                                    ),
                                    typeof Reflect == 'object' &&
                                        Reflect.construct)
                                ) {
                                    try {
                                        Reflect.construct(p, []);
                                    } catch (T) {
                                        var m = T;
                                    }
                                    Reflect.construct(l, [], p);
                                } else {
                                    try {
                                        p.call();
                                    } catch (T) {
                                        m = T;
                                    }
                                    p = !1;
                                    try {
                                        var h = Object.getOwnPropertyDescriptor(
                                            l.prototype,
                                            'props',
                                        );
                                        (Object.defineProperty(
                                            l.prototype,
                                            'props',
                                            {
                                                configurable: !0,
                                                set: function () {
                                                    throw Error();
                                                },
                                            },
                                        ),
                                            (p = !0),
                                            new l());
                                    } finally {
                                        p &&
                                            (h !== void 0
                                                ? Object.defineProperty(
                                                      l.prototype,
                                                      'props',
                                                      h,
                                                  )
                                                : delete l.prototype.props);
                                    }
                                }
                            } else {
                                try {
                                    throw Error();
                                } catch (T) {
                                    m = T;
                                }
                                (p = l()) &&
                                    typeof p.catch == 'function' &&
                                    p.catch(function () {});
                            }
                        } catch (T) {
                            if (T && m && typeof T.stack == 'string')
                                return [T.stack, m.stack];
                        }
                        return [null, null];
                    },
                };
                e.DetermineComponentFrameRoot.displayName =
                    'DetermineComponentFrameRoot';
                var n = Object.getOwnPropertyDescriptor(
                    e.DetermineComponentFrameRoot,
                    'name',
                );
                n &&
                    n.configurable &&
                    Object.defineProperty(
                        e.DetermineComponentFrameRoot,
                        'name',
                        { value: 'DetermineComponentFrameRoot' },
                    );
                var u = e.DetermineComponentFrameRoot(),
                    i = u[0],
                    f = u[1];
                if (i && f) {
                    var o = i.split(`
`),
                        d = f.split(`
`);
                    for (
                        n = e = 0;
                        e < o.length &&
                        !o[e].includes('DetermineComponentFrameRoot');
                    )
                        e++;
                    for (
                        ;
                        n < d.length &&
                        !d[n].includes('DetermineComponentFrameRoot');
                    )
                        n++;
                    if (e === o.length || n === d.length)
                        for (
                            e = o.length - 1, n = d.length - 1;
                            1 <= e && 0 <= n && o[e] !== d[n];
                        )
                            n--;
                    for (; 1 <= e && 0 <= n; e--, n--)
                        if (o[e] !== d[n]) {
                            if (e !== 1 || n !== 1)
                                do
                                    if ((e--, n--, 0 > n || o[e] !== d[n])) {
                                        var g =
                                            `
` + o[e].replace(' at new ', ' at ');
                                        return (
                                            l.displayName &&
                                                g.includes('<anonymous>') &&
                                                (g = g.replace(
                                                    '<anonymous>',
                                                    l.displayName,
                                                )),
                                            g
                                        );
                                    }
                                while (1 <= e && 0 <= n);
                            break;
                        }
                }
            } finally {
                ((Zc = !1), (Error.prepareStackTrace = a));
            }
            return (a = l ? l.displayName || l.name : '') ? ma(a) : '';
        }
        function O1(l, t) {
            switch (l.tag) {
                case 26:
                case 27:
                case 5:
                    return ma(l.type);
                case 16:
                    return ma('Lazy');
                case 13:
                    return l.child !== t && t !== null
                        ? ma('Suspense Fallback')
                        : ma('Suspense');
                case 19:
                    return ma('SuspenseList');
                case 0:
                case 15:
                    return Lc(l.type, !1);
                case 11:
                    return Lc(l.type.render, !1);
                case 1:
                    return Lc(l.type, !0);
                case 31:
                    return ma('Activity');
                case 30:
                    return ma('ViewTransition');
                default:
                    return '';
            }
        }
        function Dd(l) {
            try {
                var t = '',
                    a = null;
                do ((t += O1(l, a)), (a = l), (l = l.return));
                while (l);
                return t;
            } catch (e) {
                return (
                    `
Error generating stack: ` +
                    e.message +
                    `
` +
                    e.stack
                );
            }
        }
        var Df = Object.prototype.hasOwnProperty,
            Bo = gl.unstable_scheduleCallback,
            wc = gl.unstable_cancelCallback,
            _1 = gl.unstable_shouldYield,
            A1 = gl.unstable_requestPaint,
            $l = gl.unstable_now,
            C1 = gl.unstable_getCurrentPriorityLevel,
            br = gl.unstable_ImmediatePriority,
            pr = gl.unstable_UserBlockingPriority,
            _i = gl.unstable_NormalPriority,
            M1 = gl.unstable_LowPriority,
            Sr = gl.unstable_IdlePriority,
            D1 = gl.log,
            U1 = gl.unstable_setDisableYieldValue,
            hu = null,
            Wl = null;
        function ga(l) {
            if (
                (typeof D1 == 'function' && U1(l),
                Wl && typeof Wl.setStrictMode == 'function')
            )
                try {
                    Wl.setStrictMode(hu, l);
                } catch {}
        }
        var Il = Math.clz32 ? Math.clz32 : B1,
            R1 = Math.log,
            H1 = Math.LN2;
        function B1(l) {
            return ((l >>>= 0), l === 0 ? 32 : (31 - ((R1(l) / H1) | 0)) | 0);
        }
        var Gu = 256,
            ju = 262144,
            Qu = 4194304;
        function Ka(l) {
            var t = l & 42;
            if (t !== 0) return t;
            switch (l & -l) {
                case 1:
                    return 1;
                case 2:
                    return 2;
                case 4:
                    return 4;
                case 8:
                    return 8;
                case 16:
                    return 16;
                case 32:
                    return 32;
                case 64:
                    return 64;
                case 128:
                    return 128;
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
                    return l & -l;
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return l & 3932160;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return l & 62914560;
                case 67108864:
                    return 67108864;
                case 134217728:
                    return 134217728;
                case 268435456:
                    return 268435456;
                case 536870912:
                    return 536870912;
                case 1073741824:
                    return 0;
                default:
                    return l;
            }
        }
        function Ii(l, t, a) {
            var e = l.pendingLanes;
            if (e === 0) return 0;
            var n = 0,
                u = l.suspendedLanes,
                i = l.pingedLanes;
            l = l.warmLanes;
            var f = e & 134217727;
            return (
                f !== 0
                    ? ((e = f & ~u),
                      e !== 0
                          ? (n = Ka(e))
                          : ((i &= f),
                            i !== 0
                                ? (n = Ka(i))
                                : a || ((a = f & ~l), a !== 0 && (n = Ka(a)))))
                    : ((f = e & ~u),
                      f !== 0
                          ? (n = Ka(f))
                          : i !== 0
                            ? (n = Ka(i))
                            : a || ((a = e & ~l), a !== 0 && (n = Ka(a)))),
                n === 0
                    ? 0
                    : t !== 0 &&
                        t !== n &&
                        (t & u) === 0 &&
                        ((u = n & -n),
                        (a = t & -t),
                        u >= a || (u === 32 && (a & 4194048) !== 0))
                      ? t
                      : n
            );
        }
        function gu(l, t) {
            return (
                (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) ===
                0
            );
        }
        function Nr(l, t) {
            (t & 8) !== 0 && (t |= t & 32);
            var a = l.entangledLanes;
            if (a !== 0)
                for (l = l.entanglements, a &= t; 0 < a; ) {
                    var e = 31 - Il(a),
                        n = 1 << e;
                    ((t |= l[e]), (a &= ~n));
                }
            return t;
        }
        function x1(l, t) {
            switch (l) {
                case 1:
                case 2:
                case 4:
                case 8:
                case 64:
                    return t + 250;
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
                case 2097152:
                    return t + 5e3;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return -1;
                case 67108864:
                case 134217728:
                case 268435456:
                case 536870912:
                case 1073741824:
                    return -1;
                default:
                    return -1;
            }
        }
        function Tr() {
            var l = Qu;
            return ((Qu <<= 1), (Qu & 62914560) === 0 && (Qu = 4194304), l);
        }
        function Kc(l) {
            for (var t = [], a = 0; 31 > a; a++) t.push(l);
            return t;
        }
        function bu(l, t) {
            ((l.pendingLanes |= t),
                t !== 268435456 &&
                    ((l.suspendedLanes = 0),
                    (l.pingedLanes = 0),
                    (l.warmLanes = 0)));
        }
        function Y1(l, t, a, e, n, u) {
            var i = l.pendingLanes;
            ((l.pendingLanes = a),
                (l.suspendedLanes = 0),
                (l.pingedLanes = 0),
                (l.warmLanes = 0),
                (l.expiredLanes &= a),
                (l.entangledLanes &= a),
                (l.errorRecoveryDisabledLanes &= a),
                (l.shellSuspendCounter = 0));
            var f = l.entanglements,
                o = l.expirationTimes,
                d = l.hiddenUpdates;
            for (a = i & ~a; 0 < a; ) {
                var g = 31 - Il(a),
                    p = 1 << g;
                ((f[g] = 0), (o[g] = -1));
                var m = d[g];
                if (m !== null)
                    for (d[g] = null, g = 0; g < m.length; g++) {
                        var h = m[g];
                        h !== null && (h.lane &= -536870913);
                    }
                a &= ~p;
            }
            (e !== 0 && Er(l, e, 0),
                u !== 0 &&
                    n === 0 &&
                    l.tag !== 0 &&
                    (l.suspendedLanes |= u & ~(i & ~t)));
        }
        function Er(l, t, a) {
            ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
            var e = 31 - Il(t);
            ((l.entangledLanes |= t),
                (l.entanglements[e] =
                    l.entanglements[e] | 1073741824 | (a & 261930)));
        }
        function zr(l, t) {
            var a = (l.entangledLanes |= t);
            for (l = l.entanglements; a; ) {
                var e = 31 - Il(a),
                    n = 1 << e;
                ((n & t) | (l[e] & t) && (l[e] |= t), (a &= ~n));
            }
        }
        function Or(l, t) {
            var a = t & -t;
            return (
                (a = (a & 42) !== 0 ? 1 : xo(a)),
                (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
            );
        }
        function xo(l) {
            switch (l) {
                case 2:
                    l = 1;
                    break;
                case 8:
                    l = 4;
                    break;
                case 32:
                    l = 16;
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
                    l = 128;
                    break;
                case 268435456:
                    l = 134217728;
                    break;
                default:
                    l = 0;
            }
            return l;
        }
        function Yo(l) {
            return (
                (l &= -l),
                2 < l
                    ? 8 < l
                        ? (l & 134217727) !== 0
                            ? 32
                            : 268435456
                        : 8
                    : 2
            );
        }
        function _r() {
            var l = L.p;
            return l !== 0
                ? l
                : ((l = window.event), l === void 0 ? 32 : cy(l.type));
        }
        function Ud(l, t) {
            var a = L.p;
            try {
                return ((L.p = l), t());
            } finally {
                L.p = a;
            }
        }
        var ua = Math.random().toString(36).slice(2),
            El = '__reactFiber$' + ua,
            Zl = '__reactProps$' + ua,
            dn = '__reactContainer$' + ua,
            Rd = '__reactEvents$' + ua,
            q1 = '__reactListeners$' + ua,
            G1 = '__reactHandles$' + ua,
            Hd = '__reactResources$' + ua,
            pu = '__reactMarker$' + ua,
            Ai = '__reactLoad$' + ua;
        function Pi(l) {
            (delete l[El], delete l[Zl], delete l[q1], delete l[G1]);
        }
        function Fa(l) {
            var t;
            if ((t = l[El])) return t;
            for (var a = l.parentNode; a; ) {
                if ((t = a[dn] || a[El])) {
                    if (
                        ((a = t.alternate),
                        t.child !== null || (a !== null && a.child !== null))
                    )
                        for (l = $m(l); l !== null; ) {
                            if ((a = l[El])) return a;
                            l = $m(l);
                        }
                    return t;
                }
                ((l = a), (a = l.parentNode));
            }
            return null;
        }
        function mn(l) {
            if ((l = l[El] || l[dn])) {
                var t = l.tag;
                if (
                    t === 5 ||
                    t === 6 ||
                    t === 13 ||
                    t === 31 ||
                    t === 26 ||
                    t === 27 ||
                    t === 3
                )
                    return l;
            }
            return null;
        }
        function qn(l) {
            var t = l.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
            throw Error(S(33));
        }
        function Xe(l) {
            var t = l[Hd];
            return (
                t ||
                    (t = l[Hd] =
                        {
                            hoistableStyles: new Map(),
                            hoistableScripts: new Map(),
                        }),
                t
            );
        }
        function Sl(l) {
            l[pu] = !0;
        }
        function Ar(l) {
            l[Ai] = void 0;
        }
        var Cr = new Set(),
            Mr = {};
        function de(l, t) {
            (Ie(l, t), Ie(l + 'Capture', t));
        }
        function Ie(l, t) {
            for (Mr[l] = t, l = 0; l < t.length; l++) Cr.add(t[l]);
        }
        var j1 = RegExp(
                '^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$',
            ),
            Bd = {},
            xd = {};
        function Q1(l) {
            return Df.call(xd, l)
                ? !0
                : Df.call(Bd, l)
                  ? !1
                  : j1.test(l)
                    ? (xd[l] = !0)
                    : ((Bd[l] = !0), !1);
        }
        var V = !1;
        function Yd() {
            var l = V;
            return ((V = !1), l);
        }
        function ni(l, t, a) {
            if (Q1(t))
                if (a === null) l.removeAttribute(t);
                else {
                    switch (typeof a) {
                        case 'undefined':
                        case 'function':
                        case 'symbol':
                            l.removeAttribute(t);
                            return;
                        case 'boolean':
                            var e = t.toLowerCase().slice(0, 5);
                            if (e !== 'data-' && e !== 'aria-') {
                                l.removeAttribute(t);
                                return;
                            }
                    }
                    l.setAttribute(t, a);
                }
        }
        function Xu(l, t, a) {
            if (a === null) l.removeAttribute(t);
            else {
                switch (typeof a) {
                    case 'undefined':
                    case 'function':
                    case 'symbol':
                    case 'boolean':
                        l.removeAttribute(t);
                        return;
                }
                l.setAttribute(t, a);
            }
        }
        function Jt(l, t, a, e) {
            if (e === null) l.removeAttribute(a);
            else {
                switch (typeof e) {
                    case 'undefined':
                    case 'function':
                    case 'symbol':
                    case 'boolean':
                        l.removeAttribute(a);
                        return;
                }
                l.setAttributeNS(t, a, e);
            }
        }
        function Kl(l) {
            switch (typeof l) {
                case 'bigint':
                case 'boolean':
                case 'number':
                case 'string':
                case 'undefined':
                    return l;
                case 'object':
                    return l;
                default:
                    return '';
            }
        }
        function Dr(l) {
            var t = l.type;
            return (
                (l = l.nodeName) &&
                l.toLowerCase() === 'input' &&
                (t === 'checkbox' || t === 'radio')
            );
        }
        function X1(l, t, a) {
            var e = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
            if (
                !l.hasOwnProperty(t) &&
                typeof e < 'u' &&
                typeof e.get == 'function' &&
                typeof e.set == 'function'
            ) {
                var n = e.get,
                    u = e.set;
                return (
                    Object.defineProperty(l, t, {
                        configurable: !0,
                        get: function () {
                            return n.call(this);
                        },
                        set: function (i) {
                            ((a = '' + i), u.call(this, i));
                        },
                    }),
                    Object.defineProperty(l, t, { enumerable: e.enumerable }),
                    {
                        getValue: function () {
                            return a;
                        },
                        setValue: function (i) {
                            a = '' + i;
                        },
                        stopTracking: function () {
                            ((l._valueTracker = null), delete l[t]);
                        },
                    }
                );
            }
        }
        function Uf(l) {
            if (!l._valueTracker) {
                var t = Dr(l) ? 'checked' : 'value';
                l._valueTracker = X1(l, t, '' + l[t]);
            }
        }
        function Ur(l) {
            if (!l) return !1;
            var t = l._valueTracker;
            if (!t) return !0;
            var a = t.getValue(),
                e = '';
            return (
                l && (e = Dr(l) ? (l.checked ? 'true' : 'false') : l.value),
                (l = e),
                l !== a ? (t.setValue(l), !0) : !1
            );
        }
        var V1 = /[\n"\\]/g;
        function mt(l) {
            return l.replace(V1, function (t) {
                return '\\' + t.charCodeAt(0).toString(16) + ' ';
            });
        }
        function Rf(l, t, a, e, n, u, i, f) {
            ((l.name = ''),
                i != null &&
                typeof i != 'function' &&
                typeof i != 'symbol' &&
                typeof i != 'boolean'
                    ? (l.type = i)
                    : l.removeAttribute('type'),
                t != null
                    ? i === 'number'
                        ? ((t === 0 && l.value === '') || l.value != t) &&
                          (l.value = '' + Kl(t))
                        : l.value !== '' + Kl(t) && (l.value = '' + Kl(t))
                    : (i !== 'submit' && i !== 'reset') ||
                      l.removeAttribute('value'),
                t != null
                    ? i === 'number' && l.value == t
                        ? Jc(l, Kl(l.value))
                        : Jc(l, Kl(t))
                    : a != null
                      ? Jc(l, Kl(a))
                      : e != null && l.removeAttribute('value'),
                n == null && u != null && (l.defaultChecked = !!u),
                n != null &&
                    (l.checked =
                        n && typeof n != 'function' && typeof n != 'symbol'),
                f != null &&
                typeof f != 'function' &&
                typeof f != 'symbol' &&
                typeof f != 'boolean'
                    ? (l.name = '' + Kl(f))
                    : l.removeAttribute('name'));
        }
        function Rr(l, t, a, e, n, u, i, f) {
            if (
                (u != null &&
                    typeof u != 'function' &&
                    typeof u != 'symbol' &&
                    typeof u != 'boolean' &&
                    (l.type = u),
                t != null || a != null)
            ) {
                if (!((u !== 'submit' && u !== 'reset') || t != null)) {
                    Uf(l);
                    return;
                }
                ((a = a != null ? '' + Kl(a) : ''),
                    (t = t != null ? '' + Kl(t) : a),
                    f || t === l.value || (l.value = t),
                    (l.defaultValue = t));
            }
            ((e = e ?? n),
                (e = typeof e != 'function' && typeof e != 'symbol' && !!e),
                (l.checked = f ? l.checked : !!e),
                (l.defaultChecked = !!e),
                i != null &&
                    typeof i != 'function' &&
                    typeof i != 'symbol' &&
                    typeof i != 'boolean' &&
                    (l.name = i),
                Uf(l));
        }
        function Jc(l, t) {
            l.defaultValue !== '' + t && (l.defaultValue = '' + t);
        }
        function Ve(l, t, a, e) {
            if (((l = l.options), t)) {
                t = {};
                for (var n = 0; n < a.length; n++) t['$' + a[n]] = !0;
                for (a = 0; a < l.length; a++)
                    ((n = t.hasOwnProperty('$' + l[a].value)),
                        l[a].selected !== n && (l[a].selected = n),
                        n && e && (l[a].defaultSelected = !0));
            } else {
                for (a = '' + Kl(a), t = null, n = 0; n < l.length; n++) {
                    if (l[n].value === a) {
                        ((l[n].selected = !0),
                            e && (l[n].defaultSelected = !0));
                        return;
                    }
                    t !== null || l[n].disabled || (t = l[n]);
                }
                t !== null && (t.selected = !0);
            }
        }
        function Hr(l, t, a) {
            if (
                t != null &&
                ((t = '' + Kl(t)), t !== l.value && (l.value = t), a == null)
            ) {
                l.defaultValue !== t && (l.defaultValue = t);
                return;
            }
            l.defaultValue = a != null ? '' + Kl(a) : '';
        }
        function Br(l, t, a, e) {
            if (t == null) {
                if (e != null) {
                    if (a != null) throw Error(S(92));
                    if (Yn(e)) {
                        if (1 < e.length) throw Error(S(93));
                        e = e[0];
                    }
                    a = e;
                }
                (a == null && (a = ''), (t = a));
            }
            ((a = Kl(t)),
                (l.defaultValue = a),
                (e = l.textContent),
                e === a && e !== '' && e !== null && (l.value = e),
                Uf(l));
        }
        function Pe(l, t) {
            if (t) {
                var a = l.firstChild;
                if (a && a === l.lastChild && a.nodeType === 3) {
                    a.nodeValue = t;
                    return;
                }
            }
            l.textContent = t;
        }
        var Z1 = new Set(
            'animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp'.split(
                ' ',
            ),
        );
        function qd(l, t, a) {
            var e = t.indexOf('--') === 0;
            a == null || typeof a == 'boolean' || a === ''
                ? e
                    ? l.setProperty(t, '')
                    : t === 'float'
                      ? (l.cssFloat = '')
                      : (l[t] = '')
                : e
                  ? l.setProperty(t, a)
                  : typeof a != 'number' || a === 0 || Z1.has(t)
                    ? t === 'float'
                        ? (l.cssFloat = a)
                        : (l[t] = ('' + a).trim())
                    : (l[t] = a + 'px');
        }
        function xr(l, t, a) {
            if (t != null && typeof t != 'object') throw Error(S(62));
            if (((l = l.style), a != null)) {
                for (var e in a)
                    !a.hasOwnProperty(e) ||
                        (t != null && t.hasOwnProperty(e)) ||
                        (e.indexOf('--') === 0
                            ? l.setProperty(e, '')
                            : e === 'float'
                              ? (l.cssFloat = '')
                              : (l[e] = ''),
                        (V = !0));
                for (var n in t)
                    ((e = t[n]),
                        t.hasOwnProperty(n) &&
                            a[n] !== e &&
                            (qd(l, n, e), (V = !0)));
            } else for (var u in t) t.hasOwnProperty(u) && qd(l, u, t[u]);
        }
        function qo(l) {
            if (l.indexOf('-') === -1) return !1;
            switch (l) {
                case 'annotation-xml':
                case 'color-profile':
                case 'font-face':
                case 'font-face-src':
                case 'font-face-uri':
                case 'font-face-format':
                case 'font-face-name':
                case 'missing-glyph':
                    return !1;
                default:
                    return !0;
            }
        }
        var L1 = new Map([
                ['acceptCharset', 'accept-charset'],
                ['htmlFor', 'for'],
                ['httpEquiv', 'http-equiv'],
                ['crossOrigin', 'crossorigin'],
                ['accentHeight', 'accent-height'],
                ['alignmentBaseline', 'alignment-baseline'],
                ['arabicForm', 'arabic-form'],
                ['baselineShift', 'baseline-shift'],
                ['capHeight', 'cap-height'],
                ['clipPath', 'clip-path'],
                ['clipRule', 'clip-rule'],
                ['colorInterpolation', 'color-interpolation'],
                ['colorInterpolationFilters', 'color-interpolation-filters'],
                ['colorProfile', 'color-profile'],
                ['colorRendering', 'color-rendering'],
                ['dominantBaseline', 'dominant-baseline'],
                ['enableBackground', 'enable-background'],
                ['fillOpacity', 'fill-opacity'],
                ['fillRule', 'fill-rule'],
                ['floodColor', 'flood-color'],
                ['floodOpacity', 'flood-opacity'],
                ['fontFamily', 'font-family'],
                ['fontSize', 'font-size'],
                ['fontSizeAdjust', 'font-size-adjust'],
                ['fontStretch', 'font-stretch'],
                ['fontStyle', 'font-style'],
                ['fontVariant', 'font-variant'],
                ['fontWeight', 'font-weight'],
                ['glyphName', 'glyph-name'],
                ['glyphOrientationHorizontal', 'glyph-orientation-horizontal'],
                ['glyphOrientationVertical', 'glyph-orientation-vertical'],
                ['horizAdvX', 'horiz-adv-x'],
                ['horizOriginX', 'horiz-origin-x'],
                ['imageRendering', 'image-rendering'],
                ['letterSpacing', 'letter-spacing'],
                ['lightingColor', 'lighting-color'],
                ['markerEnd', 'marker-end'],
                ['markerMid', 'marker-mid'],
                ['markerStart', 'marker-start'],
                ['maskType', 'mask-type'],
                ['overlinePosition', 'overline-position'],
                ['overlineThickness', 'overline-thickness'],
                ['paintOrder', 'paint-order'],
                ['panose-1', 'panose-1'],
                ['pointerEvents', 'pointer-events'],
                ['renderingIntent', 'rendering-intent'],
                ['shapeRendering', 'shape-rendering'],
                ['stopColor', 'stop-color'],
                ['stopOpacity', 'stop-opacity'],
                ['strikethroughPosition', 'strikethrough-position'],
                ['strikethroughThickness', 'strikethrough-thickness'],
                ['strokeDasharray', 'stroke-dasharray'],
                ['strokeDashoffset', 'stroke-dashoffset'],
                ['strokeLinecap', 'stroke-linecap'],
                ['strokeLinejoin', 'stroke-linejoin'],
                ['strokeMiterlimit', 'stroke-miterlimit'],
                ['strokeOpacity', 'stroke-opacity'],
                ['strokeWidth', 'stroke-width'],
                ['textAnchor', 'text-anchor'],
                ['textDecoration', 'text-decoration'],
                ['textRendering', 'text-rendering'],
                ['transformOrigin', 'transform-origin'],
                ['underlinePosition', 'underline-position'],
                ['underlineThickness', 'underline-thickness'],
                ['unicodeBidi', 'unicode-bidi'],
                ['unicodeRange', 'unicode-range'],
                ['unitsPerEm', 'units-per-em'],
                ['vAlphabetic', 'v-alphabetic'],
                ['vHanging', 'v-hanging'],
                ['vIdeographic', 'v-ideographic'],
                ['vMathematical', 'v-mathematical'],
                ['vectorEffect', 'vector-effect'],
                ['vertAdvY', 'vert-adv-y'],
                ['vertOriginX', 'vert-origin-x'],
                ['vertOriginY', 'vert-origin-y'],
                ['wordSpacing', 'word-spacing'],
                ['writingMode', 'writing-mode'],
                ['xmlnsXlink', 'xmlns:xlink'],
                ['xHeight', 'x-height'],
            ]),
            w1 =
                /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function ui(l) {
            return w1.test('' + l)
                ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
                : l;
        }
        function xt() {}
        var Hf = null;
        function Go(l) {
            return (
                (l = l.target || l.srcElement || window),
                l.correspondingUseElement && (l = l.correspondingUseElement),
                l.nodeType === 3 ? l.parentNode : l
            );
        }
        var Re = null,
            Ze = null;
        function Gd(l) {
            var t = mn(l);
            if (t && (l = t.stateNode)) {
                var a = l[Zl] || null;
                l: switch (((l = t.stateNode), t.type)) {
                    case 'input':
                        if (
                            (Rf(
                                l,
                                a.value,
                                a.defaultValue,
                                a.defaultValue,
                                a.checked,
                                a.defaultChecked,
                                a.type,
                                a.name,
                            ),
                            (t = a.name),
                            a.type === 'radio' && t != null)
                        ) {
                            for (a = l; a.parentNode; ) a = a.parentNode;
                            for (
                                a = a.querySelectorAll(
                                    'input[name="' +
                                        mt('' + t) +
                                        '"][type="radio"]',
                                ),
                                    t = 0;
                                t < a.length;
                                t++
                            ) {
                                var e = a[t];
                                if (e !== l && e.form === l.form) {
                                    var n = e[Zl] || null;
                                    if (!n) throw Error(S(90));
                                    Rf(
                                        e,
                                        n.value,
                                        n.defaultValue,
                                        n.defaultValue,
                                        n.checked,
                                        n.defaultChecked,
                                        n.type,
                                        n.name,
                                    );
                                }
                            }
                            for (t = 0; t < a.length; t++)
                                ((e = a[t]), e.form === l.form && Ur(e));
                        }
                        break l;
                    case 'textarea':
                        Hr(l, a.value, a.defaultValue);
                        break l;
                    case 'select':
                        ((t = a.value),
                            t != null && Ve(l, !!a.multiple, t, !1));
                }
            }
        }
        var kc = !1;
        function Yr(l, t, a) {
            if (kc) return l(t, a);
            kc = !0;
            try {
                var e = l(t);
                return e;
            } finally {
                if (
                    ((kc = !1),
                    (Re !== null || Ze !== null) &&
                        (rc(),
                        Re && ((t = Re), (l = Ze), (Ze = Re = null), Gd(t), l)))
                )
                    for (t = 0; t < l.length; t++) Gd(l[t]);
            }
        }
        function lu(l, t) {
            var a = l.stateNode;
            if (a === null) return null;
            var e = a[Zl] || null;
            if (e === null) return null;
            a = e[t];
            l: switch (t) {
                case 'onClick':
                case 'onClickCapture':
                case 'onDoubleClick':
                case 'onDoubleClickCapture':
                case 'onMouseDown':
                case 'onMouseDownCapture':
                case 'onMouseMove':
                case 'onMouseMoveCapture':
                case 'onMouseUp':
                case 'onMouseUpCapture':
                case 'onMouseEnter':
                    ((e = !e.disabled) ||
                        ((l = l.type),
                        (e = !(
                            l === 'button' ||
                            l === 'input' ||
                            l === 'select' ||
                            l === 'textarea'
                        ))),
                        (l = !e));
                    break l;
                default:
                    l = !1;
            }
            if (l) return null;
            if (a && typeof a != 'function') throw Error(S(231, t, typeof a));
            return a;
        }
        var Pt = !(
                typeof window > 'u' ||
                typeof window.document > 'u' ||
                typeof window.document.createElement > 'u'
            ),
            Bf = !1;
        if (Pt)
            try {
                ((Ee = {}),
                    Object.defineProperty(Ee, 'passive', {
                        get: function () {
                            Bf = !0;
                        },
                    }),
                    window.addEventListener('test', Ee, Ee),
                    window.removeEventListener('test', Ee, Ee));
            } catch {
                Bf = !1;
            }
        var Ee,
            ba = null,
            jo = null,
            ii = null;
        function qr() {
            if (ii) return ii;
            var l,
                t = jo,
                a = t.length,
                e,
                n = 'value' in ba ? ba.value : ba.textContent,
                u = n.length;
            for (l = 0; l < a && t[l] === n[l]; l++);
            var i = a - l;
            for (e = 1; e <= i && t[a - e] === n[u - e]; e++);
            return (ii = n.slice(l, 1 < e ? 1 - e : void 0));
        }
        function ci(l) {
            var t = l.keyCode;
            return (
                'charCode' in l
                    ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
                    : (l = t),
                l === 10 && (l = 13),
                32 <= l || l === 13 ? l : 0
            );
        }
        function Vu() {
            return !0;
        }
        function jd() {
            return !1;
        }
        function Yl(l) {
            function t(a, e, n, u, i) {
                ((this._reactName = a),
                    (this._targetInst = n),
                    (this.type = e),
                    (this.nativeEvent = u),
                    (this.target = i),
                    (this.currentTarget = null));
                for (var f in l)
                    l.hasOwnProperty(f) &&
                        ((a = l[f]), (this[f] = a ? a(u) : u[f]));
                return (
                    (this.isDefaultPrevented = (
                        u.defaultPrevented != null
                            ? u.defaultPrevented
                            : u.returnValue === !1
                    )
                        ? Vu
                        : jd),
                    (this.isPropagationStopped = jd),
                    this
                );
            }
            return (
                I(t.prototype, {
                    preventDefault: function () {
                        this.defaultPrevented = !0;
                        var a = this.nativeEvent;
                        a &&
                            (a.preventDefault
                                ? a.preventDefault()
                                : typeof a.returnValue != 'unknown' &&
                                  (a.returnValue = !1),
                            (this.isDefaultPrevented = Vu));
                    },
                    stopPropagation: function () {
                        var a = this.nativeEvent;
                        a &&
                            (a.stopPropagation
                                ? a.stopPropagation()
                                : typeof a.cancelBubble != 'unknown' &&
                                  (a.cancelBubble = !0),
                            (this.isPropagationStopped = Vu));
                    },
                    persist: function () {},
                    isPersistent: Vu,
                }),
                t
            );
        }
        var Ga = {
                eventPhase: 0,
                bubbles: 0,
                cancelable: 0,
                timeStamp: function (l) {
                    return l.timeStamp || Date.now();
                },
                defaultPrevented: 0,
                isTrusted: 0,
            },
            lc = Yl(Ga),
            Su = I({}, Ga, { view: 0, detail: 0 }),
            K1 = Yl(Su),
            Fc,
            $c,
            Dn,
            tc = I({}, Su, {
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
                getModifierState: Qo,
                button: 0,
                buttons: 0,
                relatedTarget: function (l) {
                    return l.relatedTarget === void 0
                        ? l.fromElement === l.srcElement
                            ? l.toElement
                            : l.fromElement
                        : l.relatedTarget;
                },
                movementX: function (l) {
                    return 'movementX' in l
                        ? l.movementX
                        : (l !== Dn &&
                              (Dn && l.type === 'mousemove'
                                  ? ((Fc = l.screenX - Dn.screenX),
                                    ($c = l.screenY - Dn.screenY))
                                  : ($c = Fc = 0),
                              (Dn = l)),
                          Fc);
                },
                movementY: function (l) {
                    return 'movementY' in l ? l.movementY : $c;
                },
            }),
            Qd = Yl(tc),
            J1 = I({}, tc, { dataTransfer: 0 }),
            k1 = Yl(J1),
            F1 = I({}, Su, { relatedTarget: 0 }),
            Wc = Yl(F1),
            $1 = I({}, Ga, {
                animationName: 0,
                elapsedTime: 0,
                pseudoElement: 0,
            }),
            W1 = Yl($1),
            I1 = I({}, Ga, {
                clipboardData: function (l) {
                    return 'clipboardData' in l
                        ? l.clipboardData
                        : window.clipboardData;
                },
            }),
            P1 = Yl(I1),
            lh = I({}, Ga, { data: 0 }),
            Xd = Yl(lh),
            th = {
                Esc: 'Escape',
                Spacebar: ' ',
                Left: 'ArrowLeft',
                Up: 'ArrowUp',
                Right: 'ArrowRight',
                Down: 'ArrowDown',
                Del: 'Delete',
                Win: 'OS',
                Menu: 'ContextMenu',
                Apps: 'ContextMenu',
                Scroll: 'ScrollLock',
                MozPrintableKey: 'Unidentified',
            },
            ah = {
                8: 'Backspace',
                9: 'Tab',
                12: 'Clear',
                13: 'Enter',
                16: 'Shift',
                17: 'Control',
                18: 'Alt',
                19: 'Pause',
                20: 'CapsLock',
                27: 'Escape',
                32: ' ',
                33: 'PageUp',
                34: 'PageDown',
                35: 'End',
                36: 'Home',
                37: 'ArrowLeft',
                38: 'ArrowUp',
                39: 'ArrowRight',
                40: 'ArrowDown',
                45: 'Insert',
                46: 'Delete',
                112: 'F1',
                113: 'F2',
                114: 'F3',
                115: 'F4',
                116: 'F5',
                117: 'F6',
                118: 'F7',
                119: 'F8',
                120: 'F9',
                121: 'F10',
                122: 'F11',
                123: 'F12',
                144: 'NumLock',
                145: 'ScrollLock',
                224: 'Meta',
            },
            eh = {
                Alt: 'altKey',
                Control: 'ctrlKey',
                Meta: 'metaKey',
                Shift: 'shiftKey',
            };
        function nh(l) {
            var t = this.nativeEvent;
            return t.getModifierState
                ? t.getModifierState(l)
                : (l = eh[l])
                  ? !!t[l]
                  : !1;
        }
        function Qo() {
            return nh;
        }
        var uh = I({}, Su, {
                key: function (l) {
                    if (l.key) {
                        var t = th[l.key] || l.key;
                        if (t !== 'Unidentified') return t;
                    }
                    return l.type === 'keypress'
                        ? ((l = ci(l)),
                          l === 13 ? 'Enter' : String.fromCharCode(l))
                        : l.type === 'keydown' || l.type === 'keyup'
                          ? ah[l.keyCode] || 'Unidentified'
                          : '';
                },
                code: 0,
                location: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                repeat: 0,
                locale: 0,
                getModifierState: Qo,
                charCode: function (l) {
                    return l.type === 'keypress' ? ci(l) : 0;
                },
                keyCode: function (l) {
                    return l.type === 'keydown' || l.type === 'keyup'
                        ? l.keyCode
                        : 0;
                },
                which: function (l) {
                    return l.type === 'keypress'
                        ? ci(l)
                        : l.type === 'keydown' || l.type === 'keyup'
                          ? l.keyCode
                          : 0;
                },
            }),
            ih = Yl(uh),
            ch = I({}, tc, {
                pointerId: 0,
                width: 0,
                height: 0,
                pressure: 0,
                tangentialPressure: 0,
                tiltX: 0,
                tiltY: 0,
                twist: 0,
                pointerType: 0,
                isPrimary: 0,
            }),
            Vd = Yl(ch),
            fh = I({}, Ga, { submitter: 0 }),
            oh = Yl(fh),
            sh = I({}, Su, {
                touches: 0,
                targetTouches: 0,
                changedTouches: 0,
                altKey: 0,
                metaKey: 0,
                ctrlKey: 0,
                shiftKey: 0,
                getModifierState: Qo,
            }),
            dh = Yl(sh),
            mh = I({}, Ga, {
                propertyName: 0,
                elapsedTime: 0,
                pseudoElement: 0,
            }),
            rh = Yl(mh),
            vh = I({}, tc, {
                deltaX: function (l) {
                    return 'deltaX' in l
                        ? l.deltaX
                        : 'wheelDeltaX' in l
                          ? -l.wheelDeltaX
                          : 0;
                },
                deltaY: function (l) {
                    return 'deltaY' in l
                        ? l.deltaY
                        : 'wheelDeltaY' in l
                          ? -l.wheelDeltaY
                          : 'wheelDelta' in l
                            ? -l.wheelDelta
                            : 0;
                },
                deltaZ: 0,
                deltaMode: 0,
            }),
            yh = Yl(vh),
            hh = I({}, Ga, { newState: 0, oldState: 0, source: 0 }),
            gh = Yl(hh),
            bh = [9, 13, 27, 32],
            Xo = Pt && 'CompositionEvent' in window,
            Qn = null;
        Pt && 'documentMode' in document && (Qn = document.documentMode);
        var ph = Pt && 'TextEvent' in window && !Qn,
            Gr = Pt && (!Xo || (Qn && 8 < Qn && 11 >= Qn)),
            Zd = ' ',
            Ld = !1;
        function jr(l, t) {
            switch (l) {
                case 'keyup':
                    return bh.indexOf(t.keyCode) !== -1;
                case 'keydown':
                    return t.keyCode !== 229;
                case 'keypress':
                case 'mousedown':
                case 'focusout':
                    return !0;
                default:
                    return !1;
            }
        }
        function Qr(l) {
            return (
                (l = l.detail),
                typeof l == 'object' && 'data' in l ? l.data : null
            );
        }
        var He = !1;
        function Sh(l, t) {
            switch (l) {
                case 'compositionend':
                    return Qr(t);
                case 'keypress':
                    return t.which !== 32 ? null : ((Ld = !0), Zd);
                case 'textInput':
                    return ((l = t.data), l === Zd && Ld ? null : l);
                default:
                    return null;
            }
        }
        function Nh(l, t) {
            if (He)
                return l === 'compositionend' || (!Xo && jr(l, t))
                    ? ((l = qr()), (ii = jo = ba = null), (He = !1), l)
                    : null;
            switch (l) {
                case 'paste':
                    return null;
                case 'keypress':
                    if (
                        !(t.ctrlKey || t.altKey || t.metaKey) ||
                        (t.ctrlKey && t.altKey)
                    ) {
                        if (t.char && 1 < t.char.length) return t.char;
                        if (t.which) return String.fromCharCode(t.which);
                    }
                    return null;
                case 'compositionend':
                    return Gr && t.locale !== 'ko' ? null : t.data;
                default:
                    return null;
            }
        }
        var Th = {
            color: !0,
            date: !0,
            datetime: !0,
            'datetime-local': !0,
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
            week: !0,
        };
        function wd(l) {
            var t = l && l.nodeName && l.nodeName.toLowerCase();
            return t === 'input' ? !!Th[l.type] : t === 'textarea';
        }
        function Xr(l, t, a, e) {
            (Re ? (Ze ? Ze.push(e) : (Ze = [e])) : (Re = e),
                (t = Fi(t, 'onChange')),
                0 < t.length &&
                    ((a = new lc('onChange', 'change', null, a, e)),
                    l.push({ event: a, listeners: t })));
        }
        var Xn = null,
            tu = null;
        function Eh(l) {
            Yv(l, 0);
        }
        function ac(l) {
            var t = qn(l);
            if (Ur(t)) return l;
        }
        function Kd(l, t) {
            if (l === 'change') return t;
        }
        var Vr = !1;
        Pt &&
            (Pt
                ? ((Lu = 'oninput' in document),
                  Lu ||
                      ((Ic = document.createElement('div')),
                      Ic.setAttribute('oninput', 'return;'),
                      (Lu = typeof Ic.oninput == 'function')),
                  (Zu = Lu))
                : (Zu = !1),
            (Vr = Zu && (!document.documentMode || 9 < document.documentMode)));
        var Zu, Lu, Ic;
        function Jd() {
            Xn && (Xn.detachEvent('onpropertychange', Zr), (tu = Xn = null));
        }
        function Zr(l) {
            if (l.propertyName === 'value' && ac(tu)) {
                var t = [];
                (Xr(t, tu, l, Go(l)), Yr(Eh, t));
            }
        }
        function zh(l, t, a) {
            l === 'focusin'
                ? (Jd(),
                  (Xn = t),
                  (tu = a),
                  Xn.attachEvent('onpropertychange', Zr))
                : l === 'focusout' && Jd();
        }
        function Oh(l) {
            if (l === 'selectionchange' || l === 'keyup' || l === 'keydown')
                return ac(tu);
        }
        function _h(l, t) {
            if (l === 'click') return ac(t);
        }
        function Ah(l, t) {
            if (l === 'input' || l === 'change') return ac(t);
        }
        function Ch(l, t) {
            return (
                (l === t && (l !== 0 || 1 / l === 1 / t)) ||
                (l !== l && t !== t)
            );
        }
        var lt = typeof Object.is == 'function' ? Object.is : Ch;
        function au(l, t) {
            if (lt(l, t)) return !0;
            if (
                typeof l != 'object' ||
                l === null ||
                typeof t != 'object' ||
                t === null
            )
                return !1;
            var a = Object.keys(l),
                e = Object.keys(t);
            if (a.length !== e.length) return !1;
            for (e = 0; e < a.length; e++) {
                var n = a[e];
                if (!Df.call(t, n) || !lt(l[n], t[n])) return !1;
            }
            return !0;
        }
        function xf(l) {
            if (
                ((l = l || (typeof document < 'u' ? document : void 0)),
                typeof l > 'u')
            )
                return null;
            try {
                return l.activeElement || l.body;
            } catch {
                return l.body;
            }
        }
        function kd(l) {
            for (; l && l.firstChild; ) l = l.firstChild;
            return l;
        }
        function Fd(l, t) {
            var a = kd(l);
            l = 0;
            for (var e; a; ) {
                if (a.nodeType === 3) {
                    if (((e = l + a.textContent.length), l <= t && e >= t))
                        return { node: a, offset: t - l };
                    l = e;
                }
                l: {
                    for (; a; ) {
                        if (a.nextSibling) {
                            a = a.nextSibling;
                            break l;
                        }
                        a = a.parentNode;
                    }
                    a = void 0;
                }
                a = kd(a);
            }
        }
        function Lr(l, t) {
            return l && t
                ? l === t
                    ? !0
                    : l && l.nodeType === 3
                      ? !1
                      : t && t.nodeType === 3
                        ? Lr(l, t.parentNode)
                        : 'contains' in l
                          ? l.contains(t)
                          : l.compareDocumentPosition
                            ? !!(l.compareDocumentPosition(t) & 16)
                            : !1
                : !1;
        }
        function wr(l) {
            l =
                l != null &&
                l.ownerDocument != null &&
                l.ownerDocument.defaultView != null
                    ? l.ownerDocument.defaultView
                    : window;
            for (var t = xf(l.document); t instanceof l.HTMLIFrameElement; ) {
                try {
                    var a = typeof t.contentWindow.location.href == 'string';
                } catch {
                    a = !1;
                }
                if (a) l = t.contentWindow;
                else break;
                t = xf(l.document);
            }
            return t;
        }
        function Vo(l) {
            var t = l && l.nodeName && l.nodeName.toLowerCase();
            return (
                t &&
                ((t === 'input' &&
                    (l.type === 'text' ||
                        l.type === 'search' ||
                        l.type === 'tel' ||
                        l.type === 'url' ||
                        l.type === 'password')) ||
                    t === 'textarea' ||
                    l.contentEditable === 'true')
            );
        }
        var Mh =
                Pt && 'documentMode' in document && 11 >= document.documentMode,
            Be = null,
            Yf = null,
            Vn = null,
            qf = !1;
        function $d(l, t, a) {
            var e =
                a.window === a
                    ? a.document
                    : a.nodeType === 9
                      ? a
                      : a.ownerDocument;
            qf ||
                Be == null ||
                Be !== xf(e) ||
                ((e = Be),
                'selectionStart' in e && Vo(e)
                    ? (e = { start: e.selectionStart, end: e.selectionEnd })
                    : ((e = (
                          (e.ownerDocument && e.ownerDocument.defaultView) ||
                          window
                      ).getSelection()),
                      (e = {
                          anchorNode: e.anchorNode,
                          anchorOffset: e.anchorOffset,
                          focusNode: e.focusNode,
                          focusOffset: e.focusOffset,
                      })),
                (Vn && au(Vn, e)) ||
                    ((Vn = e),
                    (e = Fi(Yf, 'onSelect')),
                    0 < e.length &&
                        ((t = new lc('onSelect', 'select', null, t, a)),
                        l.push({ event: t, listeners: e }),
                        (t.target = Be))));
        }
        function La(l, t) {
            var a = {};
            return (
                (a[l.toLowerCase()] = t.toLowerCase()),
                (a['Webkit' + l] = 'webkit' + t),
                (a['Moz' + l] = 'moz' + t),
                a
            );
        }
        var xe = {
                animationend: La('Animation', 'AnimationEnd'),
                animationiteration: La('Animation', 'AnimationIteration'),
                animationstart: La('Animation', 'AnimationStart'),
                transitionrun: La('Transition', 'TransitionRun'),
                transitionstart: La('Transition', 'TransitionStart'),
                transitioncancel: La('Transition', 'TransitionCancel'),
                transitionend: La('Transition', 'TransitionEnd'),
            },
            Pc = {},
            Kr = {};
        Pt &&
            ((Kr = document.createElement('div').style),
            'AnimationEvent' in window ||
                (delete xe.animationend.animation,
                delete xe.animationiteration.animation,
                delete xe.animationstart.animation),
            'TransitionEvent' in window || delete xe.transitionend.transition);
        function me(l) {
            if (Pc[l]) return Pc[l];
            if (!xe[l]) return l;
            var t = xe[l],
                a;
            for (a in t)
                if (t.hasOwnProperty(a) && a in Kr) return (Pc[l] = t[a]);
            return l;
        }
        var Jr = me('animationend'),
            kr = me('animationiteration'),
            Fr = me('animationstart'),
            Dh = me('transitionrun'),
            Uh = me('transitionstart'),
            Rh = me('transitioncancel'),
            $r = me('transitionend'),
            Wr = new Map(),
            Gf =
                'abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel'.split(
                    ' ',
                );
        Gf.push('scrollEnd');
        function Et(l, t) {
            (Wr.set(l, t), de(t, [l]));
        }
        var Hh = 0;
        function la(l, t) {
            if (l.name != null && l.name !== 'auto') return l.name;
            if (t.autoName !== null) return t.autoName;
            l = Tt.identifierPrefix;
            var a = Hh++;
            return (
                (l = '_' + l + 't_' + a.toString(32) + '_'),
                (t.autoName = l)
            );
        }
        function Wd(l) {
            if (l == null || typeof l == 'string') return l;
            var t = null,
                a = $e;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = l[a[e]];
                    if (n != null) {
                        if (n === 'none') return 'none';
                        t = t == null ? n : t + (' ' + n);
                    }
                }
            return t ?? l.default;
        }
        function ia(l, t) {
            return (
                (l = Wd(l)),
                (t = Wd(t)),
                t == null ? (l === 'auto' ? null : l) : t === 'auto' ? null : t
            );
        }
        var Ci =
                typeof reportError == 'function'
                    ? reportError
                    : function (l) {
                          if (
                              typeof window == 'object' &&
                              typeof window.ErrorEvent == 'function'
                          ) {
                              var t = new window.ErrorEvent('error', {
                                  bubbles: !0,
                                  cancelable: !0,
                                  message:
                                      typeof l == 'object' &&
                                      l !== null &&
                                      typeof l.message == 'string'
                                          ? String(l.message)
                                          : String(l),
                                  error: l,
                              });
                              if (!window.dispatchEvent(t)) return;
                          } else if (
                              typeof process == 'object' &&
                              typeof process.emit == 'function'
                          ) {
                              process.emit('uncaughtException', l);
                              return;
                          }
                          console.error(l);
                      },
            ot = [],
            Ye = 0,
            Zo = 0;
        function ec() {
            for (var l = Ye, t = (Zo = Ye = 0); t < l; ) {
                var a = ot[t];
                ot[t++] = null;
                var e = ot[t];
                ot[t++] = null;
                var n = ot[t];
                ot[t++] = null;
                var u = ot[t];
                if (((ot[t++] = null), e !== null && n !== null)) {
                    var i = e.pending;
                    (i === null
                        ? (n.next = n)
                        : ((n.next = i.next), (i.next = n)),
                        (e.pending = n));
                }
                u !== 0 && Ir(a, n, u);
            }
        }
        function nc(l, t, a, e) {
            ((ot[Ye++] = l),
                (ot[Ye++] = t),
                (ot[Ye++] = a),
                (ot[Ye++] = e),
                (Zo |= e),
                (l.lanes |= e),
                (l = l.alternate),
                l !== null && (l.lanes |= e));
        }
        function Lo(l, t, a, e) {
            return (nc(l, t, a, e), Mi(l));
        }
        function re(l, t) {
            return (nc(l, null, null, t), Mi(l));
        }
        function Ir(l, t, a) {
            l.lanes |= a;
            var e = l.alternate;
            e !== null && (e.lanes |= a);
            for (var n = !1, u = l.return; u !== null; )
                ((u.childLanes |= a),
                    (e = u.alternate),
                    e !== null && (e.childLanes |= a),
                    u.tag === 22 &&
                        ((l = u.stateNode),
                        l === null || l._visibility & 1 || (n = !0)),
                    (l = u),
                    (u = u.return));
            return l.tag === 3
                ? ((u = l.stateNode),
                  n &&
                      t !== null &&
                      ((n = 31 - Il(a)),
                      (l = u.hiddenUpdates),
                      (e = l[n]),
                      e === null ? (l[n] = [t]) : e.push(t),
                      (t.lane = a | 536870912)),
                  u)
                : null;
        }
        function Mi(l) {
            if (50 < In) throw ((In = 0), (gi = null), Error(S(185)));
            for (var t = l.return; t !== null; ) ((l = t), (t = l.return));
            return l.tag === 3 ? l.stateNode : null;
        }
        var qe = {};
        function Bh(l, t, a, e) {
            ((this.tag = l),
                (this.key = a),
                (this.sibling =
                    this.child =
                    this.return =
                    this.stateNode =
                    this.type =
                    this.elementType =
                        null),
                (this.index = 0),
                (this.refCleanup = this.ref = null),
                (this.pendingProps = t),
                (this.dependencies =
                    this.memoizedState =
                    this.updateQueue =
                    this.memoizedProps =
                        null),
                (this.mode = e),
                (this.subtreeFlags = this.flags = 0),
                (this.deletions = null),
                (this.childLanes = this.lanes = 0),
                (this.alternate = null));
        }
        function Ql(l, t, a, e) {
            return new Bh(l, t, a, e);
        }
        function wo(l) {
            return ((l = l.prototype), !(!l || !l.isReactComponent));
        }
        function Wt(l, t) {
            var a = l.alternate;
            return (
                a === null
                    ? ((a = Ql(l.tag, t, l.key, l.mode)),
                      (a.elementType = l.elementType),
                      (a.type = l.type),
                      (a.stateNode = l.stateNode),
                      (a.alternate = l),
                      (l.alternate = a))
                    : ((a.pendingProps = t),
                      (a.type = l.type),
                      (a.flags = 0),
                      (a.subtreeFlags = 0),
                      (a.deletions = null)),
                (a.flags = l.flags & 1206910976),
                (a.childLanes = l.childLanes),
                (a.lanes = l.lanes),
                (a.child = l.child),
                (a.memoizedProps = l.memoizedProps),
                (a.memoizedState = l.memoizedState),
                (a.updateQueue = l.updateQueue),
                (t = l.dependencies),
                (a.dependencies =
                    t === null
                        ? null
                        : { lanes: t.lanes, firstContext: t.firstContext }),
                (a.sibling = l.sibling),
                (a.index = l.index),
                (a.ref = l.ref),
                (a.refCleanup = l.refCleanup),
                a
            );
        }
        function Pr(l, t) {
            l.flags &= 1206910978;
            var a = l.alternate;
            return (
                a === null
                    ? ((l.childLanes = 0),
                      (l.lanes = t),
                      (l.child = null),
                      (l.subtreeFlags = 0),
                      (l.memoizedProps = null),
                      (l.memoizedState = null),
                      (l.updateQueue = null),
                      (l.dependencies = null),
                      (l.stateNode = null))
                    : ((l.childLanes = a.childLanes),
                      (l.lanes = a.lanes),
                      (l.child = a.child),
                      (l.subtreeFlags = 0),
                      (l.deletions = null),
                      (l.memoizedProps = a.memoizedProps),
                      (l.memoizedState = a.memoizedState),
                      (l.updateQueue = a.updateQueue),
                      (l.type = a.type),
                      (t = a.dependencies),
                      (l.dependencies =
                          t === null
                              ? null
                              : {
                                    lanes: t.lanes,
                                    firstContext: t.firstContext,
                                })),
                l
            );
        }
        function fi(l, t, a, e, n, u) {
            var i = 0;
            if (((e = l), typeof e == 'function')) wo(e) && (i = 1);
            else if (typeof e == 'string')
                i = ib(l, a, Gt.current)
                    ? 26
                    : l === 'html' || l === 'head' || l === 'body'
                      ? 27
                      : 5;
            else
                l: switch (e) {
                    case Of:
                        return (
                            (l = Ql(31, a, t, n)),
                            (l.elementType = Of),
                            (l.lanes = u),
                            l
                        );
                    case De:
                        return Ia(a.children, n, u, t);
                    case hr:
                        ((i = 8), (n |= 24));
                        break;
                    case Tf:
                        return (
                            (l = Ql(12, a, t, n | 2)),
                            (l.elementType = Tf),
                            (l.lanes = u),
                            l
                        );
                    case Ef:
                        return (
                            (l = Ql(13, a, t, n)),
                            (l.elementType = Ef),
                            (l.lanes = u),
                            l
                        );
                    case zf:
                        return (
                            (l = Ql(19, a, t, n)),
                            (l.elementType = zf),
                            (l.lanes = u),
                            l
                        );
                    case N1:
                    case _f:
                        return (
                            (l = n | 32),
                            (l = Ql(30, a, t, l)),
                            (l.elementType = _f),
                            (l.lanes = u),
                            (l.stateNode = {
                                autoName: null,
                                paired: null,
                                clones: null,
                                ref: null,
                            }),
                            l
                        );
                    default:
                        if (typeof e == 'object' && e !== null)
                            switch (e.$$typeof) {
                                case Bt:
                                    i = 10;
                                    break l;
                                case gr:
                                    i = 9;
                                    break l;
                                case Ro:
                                    i = 11;
                                    break l;
                                case Ho:
                                    i = 14;
                                    break l;
                                case va:
                                    ((i = 16), (e = null));
                                    break l;
                            }
                        ((i = 29),
                            (a = Error(
                                S(130, l === null ? 'null' : typeof l, ''),
                            )),
                            (e = null));
                }
            return (
                (t = Ql(i, a, t, n)),
                (t.elementType = l),
                (t.type = e),
                (t.lanes = u),
                t
            );
        }
        function Ia(l, t, a, e) {
            return ((l = Ql(7, l, e, t)), (l.lanes = a), l);
        }
        function lf(l, t, a) {
            return ((l = Ql(6, l, null, t)), (l.lanes = a), l);
        }
        function l0(l) {
            var t = Ql(18, null, null, 0);
            return ((t.stateNode = l), t);
        }
        function tf(l, t, a) {
            return (
                (t = Ql(4, l.children !== null ? l.children : [], l.key, t)),
                (t.lanes = a),
                (t.stateNode = {
                    containerInfo: l.containerInfo,
                    pendingChildren: null,
                    implementation: l.implementation,
                }),
                t
            );
        }
        var Id = new WeakMap();
        function rt(l, t) {
            if (typeof l == 'object' && l !== null) {
                var a = Id.get(l);
                return a !== void 0
                    ? a
                    : ((t = { value: l, source: t, stack: Dd(t) }),
                      Id.set(l, t),
                      t);
            }
            return { value: l, source: t, stack: Dd(t) };
        }
        var Ge = [],
            je = 0,
            Di = null,
            eu = 0,
            st = [],
            dt = 0,
            Ha = null,
            Yt = 1,
            qt = '';
        function Ft(l, t) {
            ((Ge[je++] = eu), (Ge[je++] = Di), (Di = l), (eu = t));
        }
        function t0(l, t, a) {
            ((st[dt++] = Yt), (st[dt++] = qt), (st[dt++] = Ha), (Ha = l));
            var e = Yt;
            l = qt;
            var n = 32 - Il(e) - 1;
            ((e &= ~(1 << n)), (a += 1));
            var u = 32 - Il(t) + n;
            if (30 < u) {
                var i = n - (n % 5);
                ((u = (e & ((1 << i) - 1)).toString(32)),
                    (e >>= i),
                    (n -= i),
                    (Yt = (1 << (32 - Il(t) + n)) | (a << n) | e),
                    (qt = u + l));
            } else ((Yt = (1 << u) | (a << n) | e), (qt = l));
        }
        function uc(l) {
            l.return !== null && (Ft(l, 1), t0(l, 1, 0));
        }
        function Ko(l) {
            for (; l === Di; )
                ((Di = Ge[--je]),
                    (Ge[je] = null),
                    (eu = Ge[--je]),
                    (Ge[je] = null));
            for (; l === Ha; )
                ((Ha = st[--dt]),
                    (st[dt] = null),
                    (qt = st[--dt]),
                    (st[dt] = null),
                    (Yt = st[--dt]),
                    (st[dt] = null));
        }
        function a0(l, t) {
            ((st[dt++] = Yt),
                (st[dt++] = qt),
                (st[dt++] = Ha),
                (Yt = t.id),
                (qt = t.overflow),
                (Ha = l));
        }
        var Nl = null,
            tl = null,
            Y = !1,
            za = null,
            vt = !1,
            jf = Error(S(519));
        function Ba(l) {
            var t = Error(
                S(
                    418,
                    1 < arguments.length &&
                        arguments[1] !== void 0 &&
                        arguments[1]
                        ? 'text'
                        : 'HTML',
                    '',
                ),
            );
            throw (nu(rt(t, l)), jf);
        }
        function Pd(l) {
            var t = l.stateNode,
                a = l.type,
                e = l.memoizedProps;
            switch (((t[El] = l), (t[Zl] = e), a)) {
                case 'dialog':
                    (G('cancel', t), G('close', t));
                    break;
                case 'iframe':
                case 'object':
                case 'embed':
                    G('load', t);
                    break;
                case 'video':
                case 'audio':
                    for (a = 0; a < fu.length; a++) G(fu[a], t);
                    break;
                case 'source':
                    G('error', t);
                    break;
                case 'img':
                case 'image':
                case 'link':
                    (G('error', t), G('load', t));
                    break;
                case 'details':
                    G('toggle', t);
                    break;
                case 'input':
                    (G('invalid', t),
                        Rr(
                            t,
                            e.value,
                            e.defaultValue,
                            e.checked,
                            e.defaultChecked,
                            e.type,
                            e.name,
                            !0,
                        ));
                    break;
                case 'select':
                    G('invalid', t);
                    break;
                case 'textarea':
                    (G('invalid', t),
                        Br(t, e.value, e.defaultValue, e.children));
            }
            ((a = e.children),
                (typeof a != 'string' &&
                    typeof a != 'number' &&
                    typeof a != 'bigint') ||
                t.textContent === '' + a ||
                e.suppressHydrationWarning === !0 ||
                Gv(t.textContent, a)
                    ? (e.popover != null &&
                          (G('beforetoggle', t), G('toggle', t)),
                      e.onScroll != null && G('scroll', t),
                      e.onScrollEnd != null && G('scrollend', t),
                      e.onClick != null && (t.onclick = xt),
                      (t = !0))
                    : (t = !1),
                t || Ba(l, !0));
        }
        function Ui(l) {
            for (Nl = l.return; Nl; )
                switch (Nl.tag) {
                    case 5:
                    case 31:
                    case 13:
                        vt = !1;
                        return;
                    case 27:
                    case 3:
                        vt = !0;
                        return;
                    default:
                        Nl = Nl.return;
                }
        }
        function ze(l) {
            if (l !== Nl) return !1;
            if (!Y) return (Ui(l), (Y = !0), !1);
            var t = l.tag,
                a;
            if (
                ((a = t !== 3 && t !== 27) &&
                    ((a = t === 5) &&
                        ((a = l.type),
                        (a =
                            !(a !== 'form' && a !== 'button') ||
                            zo(l.type, l.memoizedProps))),
                    (a = !a)),
                a && tl && Ba(l),
                Ui(l),
                t === 13)
            ) {
                if (
                    ((l = l.memoizedState),
                    (l = l !== null ? l.dehydrated : null),
                    !l)
                )
                    throw Error(S(317));
                tl = Fm(l);
            } else if (t === 31) {
                if (
                    ((l = l.memoizedState),
                    (l = l !== null ? l.dehydrated : null),
                    !l)
                )
                    throw Error(S(317));
                tl = Fm(l);
            } else
                t === 27
                    ? ((t = tl),
                      ja(l.type) ? ((l = Co), (Co = null), (tl = l)) : (tl = t))
                    : (tl = Nl ? yt(l.stateNode.nextSibling) : null);
            return !0;
        }
        function ae() {
            ((tl = Nl = null), (Y = !1));
        }
        function af() {
            var l = za;
            return (
                l !== null &&
                    (Gl === null ? (Gl = l) : Gl.push.apply(Gl, l),
                    (za = null)),
                l
            );
        }
        function nu(l) {
            za === null ? (za = [l]) : za.push(l);
        }
        var Qf = Xt(null),
            ve = null,
            $t = null;
        function pa(l, t, a) {
            (al(Qf, t._currentValue), (t._currentValue = a));
        }
        function It(l) {
            ((l._currentValue = Qf.current), Ol(Qf));
        }
        function oi(l, t, a) {
            for (; l !== null; ) {
                var e = l.alternate;
                if (
                    ((l.childLanes & t) !== t
                        ? ((l.childLanes |= t),
                          e !== null && (e.childLanes |= t))
                        : e !== null &&
                          (e.childLanes & t) !== t &&
                          (e.childLanes |= t),
                    l === a)
                )
                    break;
                l = l.return;
            }
        }
        function Xf(l, t, a, e) {
            var n = l.child;
            for (n !== null && (n.return = l); n !== null; ) {
                var u = n.dependencies;
                if (u !== null) {
                    var i = n.child;
                    u = u.firstContext;
                    l: for (; u !== null; ) {
                        var f = u;
                        u = n;
                        for (var o = 0; o < t.length; o++)
                            if (f.context === t[o]) {
                                ((u.lanes |= a),
                                    (f = u.alternate),
                                    f !== null && (f.lanes |= a),
                                    oi(u.return, a, l),
                                    e || (i = null));
                                break l;
                            }
                        u = f.next;
                    }
                } else if (n.tag === 18) {
                    if (((i = n.return), i === null)) throw Error(S(341));
                    ((i.lanes |= a),
                        (u = i.alternate),
                        u !== null && (u.lanes |= a),
                        oi(i, a, l),
                        (i = null));
                } else
                    n.tag === 13 &&
                    n.memoizedState !== null &&
                    n.memoizedState.dehydrated === null
                        ? ((n.lanes |= a),
                          (i = n.alternate),
                          i !== null && (i.lanes |= a),
                          oi(n.return, a, l),
                          (i = n.child),
                          (i = i !== null ? i.sibling : null))
                        : (i = n.child);
                if (i !== null) i.return = n;
                else
                    for (i = n; i !== null; ) {
                        if (i === l) {
                            i = null;
                            break;
                        }
                        if (((n = i.sibling), n !== null)) {
                            ((n.return = i.return), (i = n));
                            break;
                        }
                        i = i.return;
                    }
                n = i;
            }
        }
        function ee(l, t, a, e) {
            l = null;
            for (var n = t, u = !1; n !== null; ) {
                if (!u) {
                    if ((n.flags & 524288) !== 0) u = !0;
                    else if ((n.flags & 262144) !== 0) break;
                }
                if (n.tag === 10) {
                    var i = n.alternate;
                    if (i === null) throw Error(S(387));
                    if (((i = i.memoizedProps), i !== null)) {
                        var f = n.type;
                        lt(n.pendingProps.value, i.value) ||
                            (l !== null ? l.push(f) : (l = [f]));
                    }
                } else if (n === Ei.current) {
                    if (((i = n.alternate), i === null)) throw Error(S(387));
                    i.memoizedState.memoizedState !==
                        n.memoizedState.memoizedState &&
                        (l !== null ? l.push(fn) : (l = [fn]));
                }
                n = n.return;
            }
            return (
                l !== null && Xf(t, l, a, e),
                (t.flags |= 262144),
                l !== null
            );
        }
        function Ri(l) {
            for (l = l.firstContext; l !== null; ) {
                if (!lt(l.context._currentValue, l.memoizedValue)) return !0;
                l = l.next;
            }
            return !1;
        }
        function ne(l) {
            ((ve = l),
                ($t = null),
                (l = l.dependencies),
                l !== null && (l.firstContext = null));
        }
        function zl(l) {
            return e0(ve, l);
        }
        function wu(l, t) {
            return (ve === null && ne(l), e0(l, t));
        }
        function e0(l, t) {
            var a = t._currentValue;
            if (
                ((t = { context: t, memoizedValue: a, next: null }),
                $t === null)
            ) {
                if (l === null) throw Error(S(308));
                (($t = t),
                    (l.dependencies = { lanes: 0, firstContext: t }),
                    (l.flags |= 524288));
            } else $t = $t.next = t;
            return a;
        }
        var xh =
                typeof AbortController < 'u'
                    ? AbortController
                    : function () {
                          var l = [],
                              t = (this.signal = {
                                  aborted: !1,
                                  addEventListener: function (a, e) {
                                      l.push(e);
                                  },
                              });
                          this.abort = function () {
                              ((t.aborted = !0),
                                  l.forEach(function (a) {
                                      return a();
                                  }));
                          };
                      },
            Yh = gl.unstable_scheduleCallback,
            qh = gl.unstable_NormalPriority,
            ml = {
                $$typeof: Bt,
                Consumer: null,
                Provider: null,
                _currentValue: null,
                _currentValue2: null,
                _threadCount: 0,
            };
        function Jo() {
            return { controller: new xh(), data: new Map(), refCount: 0 };
        }
        function Nu(l) {
            (l.refCount--,
                l.refCount === 0 &&
                    Yh(qh, function () {
                        l.controller.abort();
                    }));
        }
        function lm(l, t) {
            if ((l.pendingLanes & 4194048) !== 0) {
                var a = l.transitionTypes;
                for (
                    a === null && (a = l.transitionTypes = []), l = 0;
                    l < t.length;
                    l++
                ) {
                    var e = t[l];
                    a.indexOf(e) === -1 && a.push(e);
                }
            }
        }
        var Gn = null;
        function Gh(l) {
            var t = l.transitionTypes;
            return ((l.transitionTypes = null), t);
        }
        var Zn = null,
            Vf = 0,
            ue = 0,
            Le = null;
        function jh(l, t) {
            if (Zn === null) {
                var a = (Zn = []);
                ((Vf = 0),
                    (ue = Ns()),
                    (Le = {
                        status: 'pending',
                        value: void 0,
                        then: function (e) {
                            a.push(e);
                        },
                    }));
            }
            return (Vf++, t.then(tm, tm), t);
        }
        function tm() {
            if (--Vf === 0 && ((Gn = null), Zn !== null)) {
                Le !== null && (Le.status = 'fulfilled');
                var l = Zn;
                ((Zn = null), (ue = 0), (Le = null));
                for (var t = 0; t < l.length; t++) (0, l[t])();
            }
        }
        function Qh(l, t) {
            var a = [],
                e = {
                    status: 'pending',
                    value: null,
                    reason: null,
                    then: function (n) {
                        a.push(n);
                    },
                };
            return (
                l.then(
                    function () {
                        ((e.status = 'fulfilled'), (e.value = t));
                        for (var n = 0; n < a.length; n++) (0, a[n])(t);
                    },
                    function (n) {
                        for (
                            e.status = 'rejected', e.reason = n, n = 0;
                            n < a.length;
                            n++
                        )
                            (0, a[n])(void 0);
                    },
                ),
                e
            );
        }
        var am = D.S;
        D.S = function (l, t) {
            if (
                ((Nv = $l()),
                typeof t == 'object' &&
                    t !== null &&
                    typeof t.then == 'function' &&
                    jh(l, t),
                Gn !== null)
            )
                for (var a = nn; a !== null; ) (lm(a, Gn), (a = a.next));
            if (((a = l.types), a !== null)) {
                for (var e = nn; e !== null; ) (lm(e, a), (e = e.next));
                if (ue !== 0) {
                    ((e = Gn), e === null && (e = Gn = []));
                    for (var n = 0; n < a.length; n++) {
                        var u = a[n];
                        e.indexOf(u) === -1 && e.push(u);
                    }
                }
            }
            am !== null && am(l, t);
        };
        var Pa = Xt(null);
        function ko() {
            var l = Pa.current;
            return l !== null ? l : W.pooledCache;
        }
        function si(l, t) {
            t === null ? al(Pa, Pa.current) : al(Pa, t.pool);
        }
        function n0() {
            var l = ko();
            return l === null ? null : { parent: ml._currentValue, pool: l };
        }
        var rn = Error(S(460)),
            Fo = Error(S(474)),
            ic = Error(S(542)),
            Hi = { then: function () {} };
        function em(l) {
            return ((l = l.status), l === 'fulfilled' || l === 'rejected');
        }
        function u0(l, t, a) {
            switch (
                ((a = l[a]),
                a === void 0 ? l.push(t) : a !== t && (t.then(xt, xt), (t = a)),
                t.status)
            ) {
                case 'fulfilled':
                    return t.value;
                case 'rejected':
                    throw (
                        (l = t.reason),
                        um(l),
                        l === void 0 && !('reason' in t) ? Error(S(600)) : l
                    );
                default:
                    if (typeof t.status == 'string') t.then(xt, xt);
                    else {
                        if (
                            ((l = W), l !== null && 100 < l.shellSuspendCounter)
                        )
                            throw Error(S(482));
                        ((l = t),
                            (l.status = 'pending'),
                            l.then(
                                function (e) {
                                    if (t.status === 'pending') {
                                        var n = t;
                                        ((n.status = 'fulfilled'),
                                            (n.value = e));
                                    }
                                },
                                function (e) {
                                    if (t.status === 'pending') {
                                        var n = t;
                                        ((n.status = 'rejected'),
                                            (n.reason = e));
                                    }
                                },
                            ));
                    }
                    switch (t.status) {
                        case 'fulfilled':
                            return t.value;
                        case 'rejected':
                            throw ((l = t.reason), um(l), l);
                    }
                    throw ((le = t), rn);
            }
        }
        function Ja(l) {
            try {
                var t = l._init;
                return t(l._payload);
            } catch (a) {
                throw a !== null &&
                    typeof a == 'object' &&
                    typeof a.then == 'function'
                    ? ((le = a), rn)
                    : a;
            }
        }
        var le = null;
        function nm() {
            if (le === null) throw Error(S(459));
            var l = le;
            return ((le = null), l);
        }
        function um(l) {
            if (l === rn || l === ic) throw Error(S(483));
        }
        var we = null,
            uu = 0;
        function Ku(l) {
            var t = uu;
            return ((uu += 1), we === null && (we = []), u0(we, l, t));
        }
        function da(l, t) {
            ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
        }
        function Ju(l, t) {
            throw t.$$typeof === S1
                ? Error(S(525))
                : ((l = Object.prototype.toString.call(t)),
                  Error(
                      S(
                          31,
                          l === '[object Object]'
                              ? 'object with keys {' +
                                    Object.keys(t).join(', ') +
                                    '}'
                              : l,
                      ),
                  ));
        }
        function i0(l) {
            function t(r, s) {
                if (l) {
                    var y = r.deletions;
                    y === null
                        ? ((r.deletions = [s]), (r.flags |= 16))
                        : y.push(s);
                }
            }
            function a(r, s) {
                if (!l) return null;
                for (; s !== null; ) (t(r, s), (s = s.sibling));
                return null;
            }
            function e(r) {
                for (var s = new Map(); r !== null; )
                    (r.key === null ? s.set(r.index, r) : s.set(r.key, r),
                        (r = r.sibling));
                return s;
            }
            function n(r, s) {
                return ((r = Wt(r, s)), (r.index = 0), (r.sibling = null), r);
            }
            function u(r, s, y) {
                return (
                    (r.index = y),
                    l
                        ? ((y = r.alternate),
                          y !== null
                              ? ((y = y.index), y < s ? ((r.flags |= 2), s) : y)
                              : ((r.flags |= 134217730), s))
                        : ((r.flags |= 1048576), s)
                );
            }
            function i(r) {
                return (l && r.alternate === null && (r.flags |= 134217730), r);
            }
            function f(r, s, y, b) {
                return s === null || s.tag !== 6
                    ? ((s = lf(y, r.mode, b)), (s.return = r), s)
                    : ((s = n(s, y)), (s.return = r), s);
            }
            function o(r, s, y, b) {
                var z = y.type;
                return z === De
                    ? ((r = g(r, s, y.props.children, b, y.key)), da(r, y), r)
                    : s !== null &&
                        (s.elementType === z ||
                            (typeof z == 'object' &&
                                z !== null &&
                                z.$$typeof === va &&
                                Ja(z) === s.type))
                      ? ((s = n(s, y.props)), da(s, y), (s.return = r), s)
                      : ((s = fi(y.type, y.key, y.props, null, r.mode, b)),
                        da(s, y),
                        (s.return = r),
                        s);
            }
            function d(r, s, y, b) {
                return s === null ||
                    s.tag !== 4 ||
                    s.stateNode.containerInfo !== y.containerInfo ||
                    s.stateNode.implementation !== y.implementation
                    ? ((s = tf(y, r.mode, b)), (s.return = r), s)
                    : ((s = n(s, y.children || [])), (s.return = r), s);
            }
            function g(r, s, y, b, z) {
                return s === null || s.tag !== 7
                    ? ((s = Ia(y, r.mode, b, z)), (s.return = r), s)
                    : ((s = n(s, y)), (s.return = r), s);
            }
            function p(r, s, y) {
                if (
                    (typeof s == 'string' && s !== '') ||
                    typeof s == 'number' ||
                    typeof s == 'bigint'
                )
                    return ((s = lf('' + s, r.mode, y)), (s.return = r), s);
                if (typeof s == 'object' && s !== null) {
                    switch (s.$$typeof) {
                        case qu:
                            return (
                                (y = fi(
                                    s.type,
                                    s.key,
                                    s.props,
                                    null,
                                    r.mode,
                                    y,
                                )),
                                da(y, s),
                                (y.return = r),
                                y
                            );
                        case xn:
                            return ((s = tf(s, r.mode, y)), (s.return = r), s);
                        case va:
                            return ((s = Ja(s)), p(r, s, y));
                    }
                    if (Yn(s) || Mn(s))
                        return (
                            (s = Ia(s, r.mode, y, null)),
                            (s.return = r),
                            s
                        );
                    if (typeof s.then == 'function') return p(r, Ku(s), y);
                    if (s.$$typeof === Bt) return p(r, wu(r, s), y);
                    Ju(r, s);
                }
                return null;
            }
            function m(r, s, y, b) {
                var z = s !== null ? s.key : null;
                if (
                    (typeof y == 'string' && y !== '') ||
                    typeof y == 'number' ||
                    typeof y == 'bigint'
                )
                    return z !== null ? null : f(r, s, '' + y, b);
                if (typeof y == 'object' && y !== null) {
                    switch (y.$$typeof) {
                        case qu:
                            return y.key === z ? o(r, s, y, b) : null;
                        case xn:
                            return y.key === z ? d(r, s, y, b) : null;
                        case va:
                            return ((y = Ja(y)), m(r, s, y, b));
                    }
                    if (Yn(y) || Mn(y))
                        return z !== null ? null : g(r, s, y, b, null);
                    if (typeof y.then == 'function') return m(r, s, Ku(y), b);
                    if (y.$$typeof === Bt) return m(r, s, wu(r, y), b);
                    Ju(r, y);
                }
                return null;
            }
            function h(r, s, y, b, z) {
                if (
                    (typeof b == 'string' && b !== '') ||
                    typeof b == 'number' ||
                    typeof b == 'bigint'
                )
                    return ((r = r.get(y) || null), f(s, r, '' + b, z));
                if (typeof b == 'object' && b !== null) {
                    switch (b.$$typeof) {
                        case qu:
                            return (
                                (r = r.get(b.key === null ? y : b.key) || null),
                                o(s, r, b, z)
                            );
                        case xn:
                            return (
                                (r = r.get(b.key === null ? y : b.key) || null),
                                d(s, r, b, z)
                            );
                        case va:
                            return ((b = Ja(b)), h(r, s, y, b, z));
                    }
                    if (Yn(b) || Mn(b))
                        return ((r = r.get(y) || null), g(s, r, b, z, null));
                    if (typeof b.then == 'function')
                        return h(r, s, y, Ku(b), z);
                    if (b.$$typeof === Bt) return h(r, s, y, wu(s, b), z);
                    Ju(s, b);
                }
                return null;
            }
            function T(r, s, y, b) {
                for (
                    var z = null, x = null, A = s, C = (s = 0), ul = null;
                    A !== null && C < y.length;
                    C++
                ) {
                    A.index > C ? ((ul = A), (A = null)) : (ul = A.sibling);
                    var q = m(r, A, y[C], b);
                    if (q === null) {
                        A === null && (A = ul);
                        break;
                    }
                    (l && A && q.alternate === null && t(r, A),
                        (s = u(q, s, C)),
                        x === null ? (z = q) : (x.sibling = q),
                        (x = q),
                        (A = ul));
                }
                if (C === y.length) return (a(r, A), Y && Ft(r, C), z);
                if (A === null) {
                    for (; C < y.length; C++)
                        ((A = p(r, y[C], b)),
                            A !== null &&
                                ((s = u(A, s, C)),
                                x === null ? (z = A) : (x.sibling = A),
                                (x = A)));
                    return (Y && Ft(r, C), z);
                }
                for (A = e(A); C < y.length; C++)
                    ((ul = h(A, r, C, y[C], b)),
                        ul !== null &&
                            (l &&
                                ((q = ul.alternate),
                                q !== null &&
                                    A.delete(q.key === null ? C : q.key)),
                            (s = u(ul, s, C)),
                            x === null ? (z = ul) : (x.sibling = ul),
                            (x = ul)));
                return (
                    l &&
                        A.forEach(function (et) {
                            return t(r, et);
                        }),
                    Y && Ft(r, C),
                    z
                );
            }
            function E(r, s, y, b) {
                if (y == null) throw Error(S(151));
                for (
                    var z = null,
                        x = null,
                        A = s,
                        C = (s = 0),
                        ul = null,
                        q = y.next();
                    A !== null && !q.done;
                    C++, q = y.next()
                ) {
                    A.index > C ? ((ul = A), (A = null)) : (ul = A.sibling);
                    var et = m(r, A, q.value, b);
                    if (et === null) {
                        A === null && (A = ul);
                        break;
                    }
                    (l && A && et.alternate === null && t(r, A),
                        (s = u(et, s, C)),
                        x === null ? (z = et) : (x.sibling = et),
                        (x = et),
                        (A = ul));
                }
                if (q.done) return (a(r, A), Y && Ft(r, C), z);
                if (A === null) {
                    for (; !q.done; C++, q = y.next())
                        ((q = p(r, q.value, b)),
                            q !== null &&
                                ((s = u(q, s, C)),
                                x === null ? (z = q) : (x.sibling = q),
                                (x = q)));
                    return (Y && Ft(r, C), z);
                }
                for (A = e(A); !q.done; C++, q = y.next())
                    ((q = h(A, r, C, q.value, b)),
                        q !== null &&
                            (l &&
                                ((ul = q.alternate),
                                ul !== null &&
                                    A.delete(ul.key === null ? C : ul.key)),
                            (s = u(q, s, C)),
                            x === null ? (z = q) : (x.sibling = q),
                            (x = q)));
                return (
                    l &&
                        A.forEach(function (gt) {
                            return t(r, gt);
                        }),
                    Y && Ft(r, C),
                    z
                );
            }
            function U(r, s, y, b) {
                if (
                    (typeof y == 'object' &&
                        y !== null &&
                        y.type === De &&
                        y.key === null &&
                        y.props.ref === void 0 &&
                        (y = y.props.children),
                    typeof y == 'object' && y !== null)
                ) {
                    switch (y.$$typeof) {
                        case qu:
                            l: {
                                for (var z = y.key; s !== null; ) {
                                    if (s.key === z) {
                                        if (((z = y.type), z === De)) {
                                            if (s.tag === 7) {
                                                (a(r, s.sibling),
                                                    (b = n(
                                                        s,
                                                        y.props.children,
                                                    )),
                                                    da(b, y),
                                                    (b.return = r),
                                                    (r = b));
                                                break l;
                                            }
                                        } else if (
                                            s.elementType === z ||
                                            (typeof z == 'object' &&
                                                z !== null &&
                                                z.$$typeof === va &&
                                                Ja(z) === s.type)
                                        ) {
                                            (a(r, s.sibling),
                                                (b = n(s, y.props)),
                                                da(b, y),
                                                (b.return = r),
                                                (r = b));
                                            break l;
                                        }
                                        a(r, s);
                                        break;
                                    } else t(r, s);
                                    s = s.sibling;
                                }
                                y.type === De
                                    ? ((b = Ia(
                                          y.props.children,
                                          r.mode,
                                          b,
                                          y.key,
                                      )),
                                      da(b, y),
                                      (b.return = r),
                                      (r = b))
                                    : ((b = fi(
                                          y.type,
                                          y.key,
                                          y.props,
                                          null,
                                          r.mode,
                                          b,
                                      )),
                                      da(b, y),
                                      (b.return = r),
                                      (r = b));
                            }
                            return i(r);
                        case xn:
                            l: {
                                for (z = y.key; s !== null; ) {
                                    if (s.key === z)
                                        if (
                                            s.tag === 4 &&
                                            s.stateNode.containerInfo ===
                                                y.containerInfo &&
                                            s.stateNode.implementation ===
                                                y.implementation
                                        ) {
                                            (a(r, s.sibling),
                                                (b = n(s, y.children || [])),
                                                (b.return = r),
                                                (r = b));
                                            break l;
                                        } else {
                                            a(r, s);
                                            break;
                                        }
                                    else t(r, s);
                                    s = s.sibling;
                                }
                                ((b = tf(y, r.mode, b)),
                                    (b.return = r),
                                    (r = b));
                            }
                            return i(r);
                        case va:
                            return ((y = Ja(y)), U(r, s, y, b));
                    }
                    if (Yn(y)) return T(r, s, y, b);
                    if (Mn(y)) {
                        if (((z = Mn(y)), typeof z != 'function'))
                            throw Error(S(150));
                        return ((y = z.call(y)), E(r, s, y, b));
                    }
                    if (typeof y.then == 'function') return U(r, s, Ku(y), b);
                    if (y.$$typeof === Bt) return U(r, s, wu(r, y), b);
                    Ju(r, y);
                }
                return (typeof y == 'string' && y !== '') ||
                    typeof y == 'number' ||
                    typeof y == 'bigint'
                    ? ((y = '' + y),
                      s !== null && s.tag === 6
                          ? (a(r, s.sibling),
                            (b = n(s, y)),
                            (b.return = r),
                            (r = b))
                          : (a(r, s),
                            (b = lf(y, r.mode, b)),
                            (b.return = r),
                            (r = b)),
                      i(r))
                    : a(r, s);
            }
            return function (r, s, y, b) {
                try {
                    uu = 0;
                    var z = U(r, s, y, b);
                    return ((we = null), z);
                } catch (A) {
                    if (A === rn || A === ic) throw A;
                    var x = Ql(29, A, null, r.mode);
                    return ((x.lanes = b), (x.return = r), x);
                }
            };
        }
        var ie = i0(!0),
            c0 = i0(!1),
            ya = !1;
        function $o(l) {
            l.updateQueue = {
                baseState: l.memoizedState,
                firstBaseUpdate: null,
                lastBaseUpdate: null,
                shared: { pending: null, lanes: 0, hiddenCallbacks: null },
                callbacks: null,
            };
        }
        function Zf(l, t) {
            ((l = l.updateQueue),
                t.updateQueue === l &&
                    (t.updateQueue = {
                        baseState: l.baseState,
                        firstBaseUpdate: l.firstBaseUpdate,
                        lastBaseUpdate: l.lastBaseUpdate,
                        shared: l.shared,
                        callbacks: null,
                    }));
        }
        function Oa(l) {
            return {
                lane: l,
                tag: 0,
                payload: null,
                callback: null,
                next: null,
            };
        }
        function _a(l, t, a) {
            var e = l.updateQueue;
            if (e === null) return null;
            if (((e = e.shared), (Z & 2) !== 0)) {
                var n = e.pending;
                return (
                    n === null
                        ? (t.next = t)
                        : ((t.next = n.next), (n.next = t)),
                    (e.pending = t),
                    (t = Mi(l)),
                    Ir(l, null, a),
                    t
                );
            }
            return (nc(l, e, t, a), Mi(l));
        }
        function Ln(l, t, a) {
            if (
                ((t = t.updateQueue),
                t !== null && ((t = t.shared), (a & 4194048) !== 0))
            ) {
                var e = t.lanes;
                ((e &= l.pendingLanes), (a |= e), (t.lanes = a), zr(l, a));
            }
        }
        function ef(l, t) {
            var a = l.updateQueue,
                e = l.alternate;
            if (e !== null && ((e = e.updateQueue), a === e)) {
                var n = null,
                    u = null;
                if (((a = a.firstBaseUpdate), a !== null)) {
                    do {
                        var i = {
                            lane: a.lane,
                            tag: a.tag,
                            payload: a.payload,
                            callback: null,
                            next: null,
                        };
                        (u === null ? (n = u = i) : (u = u.next = i),
                            (a = a.next));
                    } while (a !== null);
                    u === null ? (n = u = t) : (u = u.next = t);
                } else n = u = t;
                ((a = {
                    baseState: e.baseState,
                    firstBaseUpdate: n,
                    lastBaseUpdate: u,
                    shared: e.shared,
                    callbacks: e.callbacks,
                }),
                    (l.updateQueue = a));
                return;
            }
            ((l = a.lastBaseUpdate),
                l === null ? (a.firstBaseUpdate = t) : (l.next = t),
                (a.lastBaseUpdate = t));
        }
        var Lf = !1;
        function wn() {
            if (Lf) {
                var l = Le;
                if (l !== null) throw l;
            }
        }
        function Kn(l, t, a, e) {
            Lf = !1;
            var n = l.updateQueue;
            ya = !1;
            var u = n.firstBaseUpdate,
                i = n.lastBaseUpdate,
                f = n.shared.pending;
            if (f !== null) {
                n.shared.pending = null;
                var o = f,
                    d = o.next;
                ((o.next = null), i === null ? (u = d) : (i.next = d), (i = o));
                var g = l.alternate;
                g !== null &&
                    ((g = g.updateQueue),
                    (f = g.lastBaseUpdate),
                    f !== i &&
                        (f === null ? (g.firstBaseUpdate = d) : (f.next = d),
                        (g.lastBaseUpdate = o)));
            }
            if (u !== null) {
                var p = n.baseState;
                ((i = 0), (g = d = o = null), (f = u));
                do {
                    var m = f.lane & -536870913,
                        h = m !== f.lane;
                    if (h ? (Q & m) === m : (e & m) === m) {
                        (m !== 0 && m === ue && (Lf = !0),
                            g !== null &&
                                (g = g.next =
                                    {
                                        lane: 0,
                                        tag: f.tag,
                                        payload: f.payload,
                                        callback: null,
                                        next: null,
                                    }));
                        l: {
                            var T = l,
                                E = f;
                            m = t;
                            var U = a;
                            switch (E.tag) {
                                case 1:
                                    if (
                                        ((T = E.payload),
                                        typeof T == 'function')
                                    ) {
                                        p = T.call(U, p, m);
                                        break l;
                                    }
                                    p = T;
                                    break l;
                                case 3:
                                    T.flags = (T.flags & -65537) | 128;
                                case 0:
                                    if (
                                        ((T = E.payload),
                                        (m =
                                            typeof T == 'function'
                                                ? T.call(U, p, m)
                                                : T),
                                        m == null)
                                    )
                                        break l;
                                    p = I({}, p, m);
                                    break l;
                                case 2:
                                    ya = !0;
                            }
                        }
                        ((m = f.callback),
                            m !== null &&
                                ((l.flags |= 64),
                                h && (l.flags |= 8192),
                                (h = n.callbacks),
                                h === null ? (n.callbacks = [m]) : h.push(m)));
                    } else
                        ((h = {
                            lane: m,
                            tag: f.tag,
                            payload: f.payload,
                            callback: f.callback,
                            next: null,
                        }),
                            g === null
                                ? ((d = g = h), (o = p))
                                : (g = g.next = h),
                            (i |= m));
                    if (((f = f.next), f === null)) {
                        if (((f = n.shared.pending), f === null)) break;
                        ((h = f),
                            (f = h.next),
                            (h.next = null),
                            (n.lastBaseUpdate = h),
                            (n.shared.pending = null));
                    }
                } while (!0);
                (g === null && (o = p),
                    (n.baseState = o),
                    (n.firstBaseUpdate = d),
                    (n.lastBaseUpdate = g),
                    u === null && (n.shared.lanes = 0),
                    (qa |= i),
                    (l.lanes = i),
                    (l.memoizedState = p));
            }
        }
        function f0(l, t) {
            if (typeof l != 'function') throw Error(S(191, l));
            l.call(t);
        }
        function o0(l, t) {
            var a = l.callbacks;
            if (a !== null)
                for (l.callbacks = null, l = 0; l < a.length; l++) f0(a[l], t);
        }
        var xa = Xt(null),
            Bi = Xt(0);
        function im(l, t) {
            ((l = na), al(Bi, l), al(xa, t), (na = l | t.baseLanes));
        }
        function wf() {
            (al(Bi, na), al(xa, xa.current));
        }
        function Wo() {
            ((na = Bi.current), Ol(xa), Ol(Bi));
        }
        var Cl = Xt(null),
            Ul = null;
        function Aa(l) {
            var t = l.alternate;
            (al(_l, _l.current & 1),
                al(Cl, l),
                Ul === null &&
                    (t === null ||
                        xa.current !== null ||
                        t.memoizedState !== null) &&
                    (Ul = l));
        }
        function Kf(l) {
            (al(_l, _l.current), al(Cl, l), Ul === null && (Ul = l));
        }
        function s0(l) {
            l.tag === 22
                ? (al(_l, _l.current), al(Cl, l), Ul === null && (Ul = l))
                : Ca();
        }
        function Ca() {
            (al(_l, _l.current), al(Cl, Cl.current));
        }
        function Jl(l) {
            (Ol(Cl), Ul === l && (Ul = null), Ol(_l));
        }
        var _l = Xt(0);
        function iu(l, t) {
            (al(Cl, Cl.current), al(_l, t));
        }
        function Io(l) {
            (Ol(_l), Ol(Cl), Ul === l && (Ul = null));
        }
        function xi(l) {
            for (var t = l; t !== null; ) {
                if (t.tag === 13) {
                    var a = t.memoizedState;
                    if (
                        a !== null &&
                        ((a = a.dehydrated), a === null || Ao(a) || Os(a))
                    )
                        return t;
                } else if (
                    t.tag === 19 &&
                    t.memoizedProps.revealOrder !== 'independent'
                ) {
                    if ((t.flags & 128) !== 0) return t;
                } else if (t.child !== null) {
                    ((t.child.return = t), (t = t.child));
                    continue;
                }
                if (t === l) break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === l) return null;
                    t = t.return;
                }
                ((t.sibling.return = t.return), (t = t.sibling));
            }
            return null;
        }
        var ta = 0,
            B = null,
            $ = null,
            dl = null,
            Yi = !1,
            Ke = !1,
            ce = !1,
            qi = 0,
            cu = 0,
            Je = null,
            Xh = 0;
        function fl() {
            throw Error(S(321));
        }
        function Po(l, t) {
            if (t === null) return !1;
            for (var a = 0; a < t.length && a < l.length; a++)
                if (!lt(l[a], t[a])) return !1;
            return !0;
        }
        function ls(l, t, a, e, n, u) {
            return (
                (ta = u),
                (B = t),
                (t.memoizedState = null),
                (t.updateQueue = null),
                (t.lanes = 0),
                (D.H = l === null || l.memoizedState === null ? X0 : V0),
                (ce = !1),
                (u = a(e, n)),
                (ce = !1),
                Ke && (u = m0(t, a, e, n)),
                d0(l),
                u
            );
        }
        function d0(l) {
            D.H = Gi;
            var t = $ !== null && $.next !== null;
            if (
                ((ta = 0),
                (dl = $ = B = null),
                (Yi = !1),
                (cu = 0),
                (Je = null),
                t)
            )
                throw Error(S(300));
            l === null ||
                rl ||
                ((l = l.dependencies), l !== null && Ri(l) && (rl = !0));
        }
        function m0(l, t, a, e) {
            B = l;
            var n = 0;
            do {
                if ((Ke && (Je = null), (cu = 0), (Ke = !1), 25 <= n))
                    throw Error(S(301));
                if (((n += 1), (dl = $ = null), l.updateQueue != null)) {
                    var u = l.updateQueue;
                    ((u.lastEffect = null),
                        (u.events = null),
                        (u.stores = null),
                        u.memoCache != null && (u.memoCache.index = 0));
                }
                ((D.H = Fh), (u = t(a, e)));
            } while (Ke);
            return u;
        }
        function Vh() {
            var l = D.H,
                t = l.useState()[0];
            return (
                (t = typeof t.then == 'function' ? Tu(t) : t),
                (l = l.useState()[0]),
                ($ !== null ? $.memoizedState : null) !== l &&
                    (B.flags |= 1024),
                t
            );
        }
        function ts() {
            var l = qi !== 0;
            return ((qi = 0), l);
        }
        function as(l, t, a) {
            ((t.updateQueue = l.updateQueue),
                (t.flags &= -2053),
                (l.lanes &= ~a));
        }
        function es(l) {
            if (Yi) {
                for (l = l.memoizedState; l !== null; ) {
                    var t = l.queue;
                    (t !== null && (t.pending = null), (l = l.next));
                }
                Yi = !1;
            }
            ((ta = 0),
                (dl = $ = B = null),
                (Ke = !1),
                (cu = qi = 0),
                (Je = null));
        }
        function xl() {
            var l = {
                memoizedState: null,
                baseState: null,
                baseQueue: null,
                queue: null,
                next: null,
            };
            return (
                dl === null ? (B.memoizedState = dl = l) : (dl = dl.next = l),
                dl
            );
        }
        function sl() {
            if ($ === null) {
                var l = B.alternate;
                l = l !== null ? l.memoizedState : null;
            } else l = $.next;
            var t = dl === null ? B.memoizedState : dl.next;
            if (t !== null) ((dl = t), ($ = l));
            else {
                if (l === null)
                    throw B.alternate === null ? Error(S(467)) : Error(S(310));
                (($ = l),
                    (l = {
                        memoizedState: $.memoizedState,
                        baseState: $.baseState,
                        baseQueue: $.baseQueue,
                        queue: $.queue,
                        next: null,
                    }),
                    dl === null
                        ? (B.memoizedState = dl = l)
                        : (dl = dl.next = l));
            }
            return dl;
        }
        function cc() {
            return {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
            };
        }
        function Tu(l) {
            var t = cu;
            return (
                (cu += 1),
                Je === null && (Je = []),
                (l = u0(Je, l, t)),
                (t = B),
                (dl === null ? t.memoizedState : dl.next) === null &&
                    ((t = t.alternate),
                    (D.H = t === null || t.memoizedState === null ? X0 : V0)),
                l
            );
        }
        function fc(l) {
            if (l !== null && typeof l == 'object') {
                if (typeof l.then == 'function') return Tu(l);
                if (l.$$typeof === E1) return;
                if (l.$$typeof === Bt) return zl(l);
            }
            throw Error(S(438, String(l)));
        }
        function ns(l) {
            var t = null,
                a = B.updateQueue;
            if ((a !== null && (t = a.memoCache), t == null)) {
                var e = B.alternate;
                e !== null &&
                    ((e = e.updateQueue),
                    e !== null &&
                        ((e = e.memoCache),
                        e != null &&
                            (t = {
                                data: e.data.map(function (n) {
                                    return n.slice();
                                }),
                                index: 0,
                            })));
            }
            if (
                (t == null && (t = { data: [], index: 0 }),
                a === null && ((a = cc()), (B.updateQueue = a)),
                (a.memoCache = t),
                (a = t.data[t.index]),
                a === void 0)
            )
                for (a = t.data[t.index] = Array(l), e = 0; e < l; e++)
                    a[e] = T1;
            return (t.index++, a);
        }
        function aa(l, t) {
            return typeof t == 'function' ? t(l) : t;
        }
        function di(l) {
            var t = sl();
            return us(t, $, l);
        }
        function us(l, t, a) {
            var e = l.queue;
            if (e === null) throw Error(S(311));
            e.lastRenderedReducer = a;
            var n = l.baseQueue,
                u = e.pending;
            if (u !== null) {
                if (n !== null) {
                    var i = n.next;
                    ((n.next = u.next), (u.next = i));
                }
                ((t.baseQueue = n = u), (e.pending = null));
            }
            if (((u = l.baseState), n === null)) l.memoizedState = u;
            else {
                t = n.next;
                var f = (i = null),
                    o = null,
                    d = t,
                    g = !1;
                do {
                    var p = d.lane & -536870913;
                    if (p !== d.lane ? (Q & p) === p : (ta & p) === p) {
                        var m = d.revertLane;
                        if (m === 0)
                            (o !== null &&
                                (o = o.next =
                                    {
                                        lane: 0,
                                        revertLane: 0,
                                        gesture: null,
                                        action: d.action,
                                        hasEagerState: d.hasEagerState,
                                        eagerState: d.eagerState,
                                        next: null,
                                    }),
                                p === ue && (g = !0));
                        else if ((ta & m) === m) {
                            ((d = d.next), m === ue && (g = !0));
                            continue;
                        } else
                            ((p = {
                                lane: 0,
                                revertLane: d.revertLane,
                                gesture: null,
                                action: d.action,
                                hasEagerState: d.hasEagerState,
                                eagerState: d.eagerState,
                                next: null,
                            }),
                                o === null
                                    ? ((f = o = p), (i = u))
                                    : (o = o.next = p),
                                (B.lanes |= m),
                                (qa |= m));
                        ((p = d.action),
                            ce && a(u, p),
                            (u = d.hasEagerState ? d.eagerState : a(u, p)));
                    } else
                        ((m = {
                            lane: p,
                            revertLane: d.revertLane,
                            gesture: d.gesture,
                            action: d.action,
                            hasEagerState: d.hasEagerState,
                            eagerState: d.eagerState,
                            next: null,
                        }),
                            o === null
                                ? ((f = o = m), (i = u))
                                : (o = o.next = m),
                            (B.lanes |= p),
                            (qa |= p));
                    d = d.next;
                } while (d !== null && d !== t);
                if (
                    (o === null ? (i = u) : (o.next = f),
                    !lt(u, l.memoizedState) &&
                        ((rl = !0), g && ((a = Le), a !== null)))
                )
                    throw a;
                ((l.memoizedState = u),
                    (l.baseState = i),
                    (l.baseQueue = o),
                    (e.lastRenderedState = u));
            }
            return (n === null && (e.lanes = 0), [l.memoizedState, e.dispatch]);
        }
        function nf(l) {
            var t = sl(),
                a = t.queue;
            if (a === null) throw Error(S(311));
            a.lastRenderedReducer = l;
            var e = a.dispatch,
                n = a.pending,
                u = t.memoizedState;
            if (n !== null) {
                a.pending = null;
                var i = (n = n.next);
                do ((u = l(u, i.action)), (i = i.next));
                while (i !== n);
                (lt(u, t.memoizedState) || (rl = !0),
                    (t.memoizedState = u),
                    t.baseQueue === null && (t.baseState = u),
                    (a.lastRenderedState = u));
            }
            return [u, e];
        }
        function r0(l, t, a) {
            var e = B,
                n = sl(),
                u = Y;
            if (u) {
                if (a === void 0) throw Error(S(407));
                a = a();
            } else a = t();
            var i = !lt(($ || n).memoizedState, a);
            if (
                (i && ((n.memoizedState = a), (rl = !0)),
                (n = n.queue),
                is(h0.bind(null, e, n, l), [l]),
                (l =
                    n.getSnapshot !== t ||
                    i ||
                    (dl !== null && (dl.memoizedState.tag & 1) !== 0)),
                ln(
                    l ? 9 : 8,
                    { destroy: void 0 },
                    y0.bind(null, e, n, a, t),
                    null,
                ),
                l)
            ) {
                if (((e.flags |= 2048), W === null)) throw Error(S(349));
                u || (ta & 127) !== 0 || v0(e, t, a);
            }
            return a;
        }
        function v0(l, t, a) {
            ((l.flags |= 16384),
                (l = { getSnapshot: t, value: a }),
                (t = B.updateQueue),
                t === null
                    ? ((t = cc()), (B.updateQueue = t), (t.stores = [l]))
                    : ((a = t.stores),
                      a === null ? (t.stores = [l]) : a.push(l)));
        }
        function y0(l, t, a, e) {
            ((t.value = a), (t.getSnapshot = e), g0(t) && b0(l));
        }
        function h0(l, t, a) {
            return a(function () {
                g0(t) && b0(l);
            });
        }
        function g0(l) {
            var t = l.getSnapshot;
            l = l.value;
            try {
                var a = t();
                return !lt(l, a);
            } catch {
                return !0;
            }
        }
        function b0(l) {
            var t = re(l, 2);
            t !== null && Xl(t, l, 2);
        }
        function Jf(l) {
            var t = xl();
            if (typeof l == 'function') {
                var a = l;
                if (((l = a()), ce)) {
                    ga(!0);
                    try {
                        a();
                    } finally {
                        ga(!1);
                    }
                }
            }
            return (
                (t.memoizedState = t.baseState = l),
                (t.queue = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: aa,
                    lastRenderedState: l,
                }),
                t
            );
        }
        function p0(l, t, a, e) {
            return (
                (l.baseState = a),
                us(l, $, typeof e == 'function' ? e : aa)
            );
        }
        function Zh(l, t, a, e, n) {
            if (sc(l)) throw Error(S(485));
            if (((l = t.action), l !== null)) {
                var u = {
                    payload: n,
                    action: l,
                    next: null,
                    isTransition: !0,
                    status: 'pending',
                    value: null,
                    reason: null,
                    listeners: [],
                    then: function (i) {
                        u.listeners.push(i);
                    },
                };
                (D.T !== null ? a(!0) : (u.isTransition = !1),
                    e(u),
                    (a = t.pending),
                    a === null
                        ? ((u.next = t.pending = u), S0(t, u))
                        : ((u.next = a.next), (t.pending = a.next = u)));
            }
        }
        function S0(l, t) {
            var a = t.action,
                e = t.payload,
                n = l.state;
            if (t.isTransition) {
                var u = D.T,
                    i = {};
                ((i.types = u !== null ? u.types : null), (D.T = i));
                try {
                    var f = a(n, e),
                        o = D.S;
                    (o !== null && o(i, f), cm(l, t, f));
                } catch (d) {
                    kf(l, t, d);
                } finally {
                    (u !== null && i.types !== null && (u.types = i.types),
                        (D.T = u));
                }
            } else
                try {
                    ((u = a(n, e)), cm(l, t, u));
                } catch (d) {
                    kf(l, t, d);
                }
        }
        function cm(l, t, a) {
            a !== null && typeof a == 'object' && typeof a.then == 'function'
                ? a.then(
                      function (e) {
                          fm(l, t, e);
                      },
                      function (e) {
                          return kf(l, t, e);
                      },
                  )
                : fm(l, t, a);
        }
        function fm(l, t, a) {
            ((t.status = 'fulfilled'),
                (t.value = a),
                N0(t),
                (l.state = a),
                (t = l.pending),
                t !== null &&
                    ((a = t.next),
                    a === t
                        ? (l.pending = null)
                        : ((a = a.next), (t.next = a), S0(l, a))));
        }
        function kf(l, t, a) {
            var e = l.pending;
            if (((l.pending = null), e !== null)) {
                e = e.next;
                do
                    ((t.status = 'rejected'),
                        (t.reason = a),
                        N0(t),
                        (t = t.next));
                while (t !== e);
            }
            l.action = null;
        }
        function N0(l) {
            l = l.listeners;
            for (var t = 0; t < l.length; t++) (0, l[t])();
        }
        function T0(l, t) {
            return t;
        }
        function om(l, t) {
            if (Y) {
                var a = W.formState;
                if (a !== null) {
                    l: {
                        var e = B;
                        if (Y) {
                            if (tl) {
                                t: {
                                    for (
                                        var n = tl, u = vt;
                                        n.nodeType !== 8;
                                    ) {
                                        if (!u) {
                                            n = null;
                                            break t;
                                        }
                                        if (
                                            ((n = yt(n.nextSibling)),
                                            n === null)
                                        ) {
                                            n = null;
                                            break t;
                                        }
                                    }
                                    ((u = n.data),
                                        (n =
                                            u === 'F!' || u === 'F'
                                                ? n
                                                : null));
                                }
                                if (n) {
                                    ((tl = yt(n.nextSibling)),
                                        (e = n.data === 'F!'));
                                    break l;
                                }
                            }
                            Ba(e);
                        }
                        e = !1;
                    }
                    e && (t = a[0]);
                }
            }
            return (
                (a = xl()),
                (a.memoizedState = a.baseState = t),
                (e = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: T0,
                    lastRenderedState: t,
                }),
                (a.queue = e),
                (a = G0.bind(null, B, e)),
                (e.dispatch = a),
                (e = Jf(!1)),
                (u = ss.bind(null, B, !1, e.queue)),
                (e = xl()),
                (n = { state: t, dispatch: null, action: l, pending: null }),
                (e.queue = n),
                (a = Zh.bind(null, B, n, u, a)),
                (n.dispatch = a),
                (e.memoizedState = l),
                [t, a, !1]
            );
        }
        function sm(l) {
            var t = sl();
            return E0(t, $, l);
        }
        function E0(l, t, a) {
            if (
                ((t = us(l, t, T0)[0]),
                (l = di(aa)[0]),
                typeof t == 'object' &&
                    t !== null &&
                    typeof t.then == 'function')
            )
                try {
                    var e = Tu(t);
                } catch (i) {
                    throw i === rn ? ic : i;
                }
            else e = t;
            t = sl();
            var n = t.queue,
                u = n.dispatch;
            return (
                a !== t.memoizedState &&
                    ((B.flags |= 2048),
                    ln(9, { destroy: void 0 }, Lh.bind(null, n, a), null)),
                [e, u, l]
            );
        }
        function Lh(l, t) {
            l.action = t;
        }
        function dm(l) {
            var t = sl(),
                a = $;
            if (a !== null) return E0(t, a, l);
            (sl(), (t = t.memoizedState), (a = sl()));
            var e = a.queue.dispatch;
            return ((a.memoizedState = l), [t, e, !1]);
        }
        function ln(l, t, a, e) {
            return (
                (l = { tag: l, create: a, deps: e, inst: t, next: null }),
                (t = B.updateQueue),
                t === null && ((t = cc()), (B.updateQueue = t)),
                (a = t.lastEffect),
                a === null
                    ? (t.lastEffect = l.next = l)
                    : ((e = a.next),
                      (a.next = l),
                      (l.next = e),
                      (t.lastEffect = l)),
                l
            );
        }
        function z0() {
            return sl().memoizedState;
        }
        function mi(l, t, a, e) {
            var n = xl();
            ((B.flags |= l),
                (n.memoizedState = ln(
                    1 | t,
                    { destroy: void 0 },
                    a,
                    e === void 0 ? null : e,
                )));
        }
        function oc(l, t, a, e) {
            var n = sl();
            e = e === void 0 ? null : e;
            var u = n.memoizedState.inst;
            $ !== null && e !== null && Po(e, $.memoizedState.deps)
                ? (n.memoizedState = ln(t, u, a, e))
                : ((B.flags |= l), (n.memoizedState = ln(1 | t, u, a, e)));
        }
        function mm(l, t) {
            mi(8390656, 8, l, t);
        }
        function is(l, t) {
            oc(2048, 8, l, t);
        }
        function wh(l) {
            B.flags |= 4;
            var t = B.updateQueue;
            if (t === null) ((t = cc()), (B.updateQueue = t), (t.events = [l]));
            else {
                var a = t.events;
                a === null ? (t.events = [l]) : a.push(l);
            }
        }
        function O0(l) {
            var t = sl().memoizedState;
            return (
                wh({ ref: t, nextImpl: l }),
                function () {
                    if ((Z & 2) !== 0) throw Error(S(440));
                    return t.impl.apply(void 0, arguments);
                }
            );
        }
        function _0(l, t) {
            return oc(4, 2, l, t);
        }
        function A0(l, t) {
            return oc(4, 4, l, t);
        }
        function C0(l, t) {
            if (typeof t == 'function') {
                l = l();
                var a = t(l);
                return function () {
                    typeof a == 'function' ? a() : t(null);
                };
            }
            if (t != null)
                return (
                    (l = l()),
                    (t.current = l),
                    function () {
                        t.current = null;
                    }
                );
        }
        function M0(l, t, a) {
            ((a = a != null ? a.concat([l]) : null),
                oc(4, 4, C0.bind(null, t, l), a));
        }
        function cs() {}
        function D0(l, t) {
            var a = sl();
            t = t === void 0 ? null : t;
            var e = a.memoizedState;
            return t !== null && Po(t, e[1])
                ? e[0]
                : ((a.memoizedState = [l, t]), l);
        }
        function U0(l, t) {
            var a = sl();
            t = t === void 0 ? null : t;
            var e = a.memoizedState;
            if (t !== null && Po(t, e[1])) return e[0];
            if (((e = l()), ce)) {
                ga(!0);
                try {
                    l();
                } finally {
                    ga(!1);
                }
            }
            return ((a.memoizedState = [e, t]), e);
        }
        function fs(l, t, a) {
            return a === void 0 ||
                ((ta & 1073741824) !== 0 && (Q & 261930) === 0)
                ? (l.memoizedState = t)
                : ((l.memoizedState = a),
                  (l = Ev()),
                  (B.lanes |= l),
                  (qa |= l),
                  a);
        }
        function R0(l, t, a, e) {
            return lt(a, t)
                ? a
                : xa.current !== null
                  ? ((l = fs(l, a, e)), lt(l, t) || (rl = !0), l)
                  : (ta & 106) === 0 ||
                      ((ta & 1073741824) !== 0 && (Q & 261930) === 0)
                    ? ((rl = !0), (l.memoizedState = a))
                    : ((l = Ev()), (B.lanes |= l), (qa |= l), t);
        }
        function H0(l, t, a, e, n) {
            var u = L.p;
            L.p = u !== 0 && 8 > u ? u : 8;
            var i = D.T,
                f = {};
            ((f.types = i !== null ? i.types : null),
                (D.T = f),
                ss(l, !1, t, a));
            try {
                var o = n(),
                    d = D.S;
                if (
                    (d !== null && d(f, o),
                    o !== null &&
                        typeof o == 'object' &&
                        typeof o.then == 'function')
                ) {
                    var g = Qh(o, e);
                    Jn(l, t, g, Pl(l));
                } else Jn(l, t, e, Pl(l));
            } catch (p) {
                Jn(
                    l,
                    t,
                    { then: function () {}, status: 'rejected', reason: p },
                    Pl(),
                );
            } finally {
                ((L.p = u),
                    i !== null && f.types !== null && (i.types = f.types),
                    (D.T = i));
            }
        }
        function Kh() {}
        function Ff(l, t, a, e) {
            if (l.tag !== 5) throw Error(S(476));
            var n = B0(l).queue;
            H0(
                l,
                n,
                t,
                Wa,
                a === null
                    ? Kh
                    : function () {
                          return (x0(l), a(e));
                      },
            );
        }
        function B0(l) {
            var t = l.memoizedState;
            if (t !== null) return t;
            t = {
                memoizedState: Wa,
                baseState: Wa,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: aa,
                    lastRenderedState: Wa,
                },
                next: null,
            };
            var a = {};
            return (
                (t.next = {
                    memoizedState: a,
                    baseState: a,
                    baseQueue: null,
                    queue: {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: aa,
                        lastRenderedState: a,
                    },
                    next: null,
                }),
                (l.memoizedState = t),
                (l = l.alternate),
                l !== null && (l.memoizedState = t),
                t
            );
        }
        function x0(l) {
            var t = B0(l);
            (t.next === null && (t = l.alternate.memoizedState),
                Jn(l, t.next.queue, {}, Pl()));
        }
        function os() {
            return zl(fn);
        }
        function Y0() {
            return sl().memoizedState;
        }
        function q0() {
            return sl().memoizedState;
        }
        function Jh(l) {
            for (var t = l.return; t !== null; ) {
                switch (t.tag) {
                    case 24:
                    case 3:
                        var a = Pl();
                        l = Oa(a);
                        var e = _a(t, l, a);
                        (e !== null && (Xl(e, t, a), Ln(e, t, a)),
                            (t = { cache: Jo() }),
                            (l.payload = t));
                        return;
                }
                t = t.return;
            }
        }
        function kh(l, t, a) {
            var e = Pl();
            ((a = {
                lane: e,
                revertLane: 0,
                gesture: null,
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null,
            }),
                sc(l)
                    ? j0(t, a)
                    : ((a = Lo(l, t, a, e)),
                      a !== null && (Xl(a, l, e), Q0(a, t, e))));
        }
        function G0(l, t, a) {
            var e = Pl();
            Jn(l, t, a, e);
        }
        function Jn(l, t, a, e) {
            var n = {
                lane: e,
                revertLane: 0,
                gesture: null,
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null,
            };
            if (sc(l)) j0(t, n);
            else {
                var u = l.alternate;
                if (
                    l.lanes === 0 &&
                    (u === null || u.lanes === 0) &&
                    ((u = t.lastRenderedReducer), u !== null)
                )
                    try {
                        var i = t.lastRenderedState,
                            f = u(i, a);
                        if (
                            ((n.hasEagerState = !0),
                            (n.eagerState = f),
                            lt(f, i))
                        )
                            return (nc(l, t, n, 0), W === null && ec(), !1);
                    } catch {}
                if (((a = Lo(l, t, n, e)), a !== null))
                    return (Xl(a, l, e), Q0(a, t, e), !0);
            }
            return !1;
        }
        function ss(l, t, a, e) {
            if (
                ((e = {
                    lane: 2,
                    revertLane: Ns(),
                    gesture: null,
                    action: e,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null,
                }),
                sc(l))
            ) {
                if (t) throw Error(S(479));
            } else ((t = Lo(l, a, e, 2)), t !== null && Xl(t, l, 2));
        }
        function sc(l) {
            var t = l.alternate;
            return l === B || (t !== null && t === B);
        }
        function j0(l, t) {
            Ke = Yi = !0;
            var a = l.pending;
            (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
                (l.pending = t));
        }
        function Q0(l, t, a) {
            if ((a & 4194048) !== 0) {
                var e = t.lanes;
                ((e &= l.pendingLanes), (a |= e), (t.lanes = a), zr(l, a));
            }
        }
        var Gi = {
                readContext: zl,
                use: fc,
                useCallback: fl,
                useContext: fl,
                useEffect: fl,
                useImperativeHandle: fl,
                useLayoutEffect: fl,
                useInsertionEffect: fl,
                useMemo: fl,
                useReducer: fl,
                useRef: fl,
                useState: fl,
                useDebugValue: fl,
                useDeferredValue: fl,
                useTransition: fl,
                useSyncExternalStore: fl,
                useId: fl,
                useHostTransitionStatus: fl,
                useFormState: fl,
                useActionState: fl,
                useOptimistic: fl,
                useMemoCache: fl,
                useCacheRefresh: fl,
                useEffectEvent: fl,
            },
            X0 = {
                readContext: zl,
                use: fc,
                useCallback: function (l, t) {
                    return (
                        (xl().memoizedState = [l, t === void 0 ? null : t]),
                        l
                    );
                },
                useContext: zl,
                useEffect: mm,
                useImperativeHandle: function (l, t, a) {
                    ((a = a != null ? a.concat([l]) : null),
                        mi(4194308, 4, C0.bind(null, t, l), a));
                },
                useLayoutEffect: function (l, t) {
                    return mi(4194308, 4, l, t);
                },
                useInsertionEffect: function (l, t) {
                    mi(4, 2, l, t);
                },
                useMemo: function (l, t) {
                    var a = xl();
                    t = t === void 0 ? null : t;
                    var e = l();
                    if (ce) {
                        ga(!0);
                        try {
                            l();
                        } finally {
                            ga(!1);
                        }
                    }
                    return ((a.memoizedState = [e, t]), e);
                },
                useReducer: function (l, t, a) {
                    var e = xl();
                    if (a !== void 0) {
                        var n = a(t);
                        if (ce) {
                            ga(!0);
                            try {
                                a(t);
                            } finally {
                                ga(!1);
                            }
                        }
                    } else n = t;
                    return (
                        (e.memoizedState = e.baseState = n),
                        (l = {
                            pending: null,
                            lanes: 0,
                            dispatch: null,
                            lastRenderedReducer: l,
                            lastRenderedState: n,
                        }),
                        (e.queue = l),
                        (l = l.dispatch = kh.bind(null, B, l)),
                        [e.memoizedState, l]
                    );
                },
                useRef: function (l) {
                    var t = xl();
                    return ((l = { current: l }), (t.memoizedState = l));
                },
                useState: function (l) {
                    l = Jf(l);
                    var t = l.queue,
                        a = G0.bind(null, B, t);
                    return ((t.dispatch = a), [l.memoizedState, a]);
                },
                useDebugValue: cs,
                useDeferredValue: function (l, t) {
                    var a = xl();
                    return fs(a, l, t);
                },
                useTransition: function () {
                    var l = Jf(!1);
                    return (
                        (l = H0.bind(null, B, l.queue, !0, !1)),
                        (xl().memoizedState = l),
                        [!1, l]
                    );
                },
                useSyncExternalStore: function (l, t, a) {
                    var e = B,
                        n = xl();
                    if (Y) {
                        if (a === void 0) throw Error(S(407));
                        a = a();
                    } else {
                        if (((a = t()), W === null)) throw Error(S(349));
                        (Q & 127) !== 0 || v0(e, t, a);
                    }
                    n.memoizedState = a;
                    var u = { value: a, getSnapshot: t };
                    return (
                        (n.queue = u),
                        mm(h0.bind(null, e, u, l), [l]),
                        (e.flags |= 2048),
                        ln(
                            9,
                            { destroy: void 0 },
                            y0.bind(null, e, u, a, t),
                            null,
                        ),
                        a
                    );
                },
                useId: function () {
                    var l = xl(),
                        t = W.identifierPrefix;
                    if (Y) {
                        var a = qt,
                            e = Yt;
                        ((a = (e & ~(1 << (32 - Il(e) - 1))).toString(32) + a),
                            (t = '_' + t + 'R_' + a),
                            (a = qi++),
                            0 < a && (t += 'H' + a.toString(32)),
                            (t += '_'));
                    } else
                        ((a = Xh++),
                            (t = '_' + t + 'r_' + a.toString(32) + '_'));
                    return (l.memoizedState = t);
                },
                useHostTransitionStatus: os,
                useFormState: om,
                useActionState: om,
                useOptimistic: function (l) {
                    var t = xl();
                    t.memoizedState = t.baseState = l;
                    var a = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: null,
                        lastRenderedState: null,
                    };
                    return (
                        (t.queue = a),
                        (t = ss.bind(null, B, !0, a)),
                        (a.dispatch = t),
                        [l, t]
                    );
                },
                useMemoCache: ns,
                useCacheRefresh: function () {
                    return (xl().memoizedState = Jh.bind(null, B));
                },
                useEffectEvent: function (l) {
                    var t = xl(),
                        a = { impl: l };
                    return (
                        (t.memoizedState = a),
                        function () {
                            if ((Z & 2) !== 0) throw Error(S(440));
                            return a.impl.apply(void 0, arguments);
                        }
                    );
                },
            },
            V0 = {
                readContext: zl,
                use: fc,
                useCallback: D0,
                useContext: zl,
                useEffect: is,
                useImperativeHandle: M0,
                useInsertionEffect: _0,
                useLayoutEffect: A0,
                useMemo: U0,
                useReducer: di,
                useRef: z0,
                useState: function () {
                    return di(aa);
                },
                useDebugValue: cs,
                useDeferredValue: function (l, t) {
                    var a = sl();
                    return R0(a, $.memoizedState, l, t);
                },
                useTransition: function () {
                    var l = di(aa)[0],
                        t = sl().memoizedState;
                    return [typeof l == 'boolean' ? l : Tu(l), t];
                },
                useSyncExternalStore: r0,
                useId: Y0,
                useHostTransitionStatus: os,
                useFormState: sm,
                useActionState: sm,
                useOptimistic: function (l, t) {
                    var a = sl();
                    return p0(a, $, l, t);
                },
                useMemoCache: ns,
                useCacheRefresh: q0,
                useEffectEvent: O0,
            },
            Fh = {
                readContext: zl,
                use: fc,
                useCallback: D0,
                useContext: zl,
                useEffect: is,
                useImperativeHandle: M0,
                useInsertionEffect: _0,
                useLayoutEffect: A0,
                useMemo: U0,
                useReducer: nf,
                useRef: z0,
                useState: function () {
                    return nf(aa);
                },
                useDebugValue: cs,
                useDeferredValue: function (l, t) {
                    var a = sl();
                    return $ === null
                        ? fs(a, l, t)
                        : R0(a, $.memoizedState, l, t);
                },
                useTransition: function () {
                    var l = nf(aa)[0],
                        t = sl().memoizedState;
                    return [typeof l == 'boolean' ? l : Tu(l), t];
                },
                useSyncExternalStore: r0,
                useId: Y0,
                useHostTransitionStatus: os,
                useFormState: dm,
                useActionState: dm,
                useOptimistic: function (l, t) {
                    var a = sl();
                    return $ !== null
                        ? p0(a, $, l, t)
                        : ((a.baseState = l), [l, a.queue.dispatch]);
                },
                useMemoCache: ns,
                useCacheRefresh: q0,
                useEffectEvent: O0,
            };
        function uf(l, t, a, e) {
            ((t = l.memoizedState),
                (a = a(e, t)),
                (a = a == null ? t : I({}, t, a)),
                (l.memoizedState = a),
                l.lanes === 0 && (l.updateQueue.baseState = a));
        }
        var $f = {
            enqueueSetState: function (l, t, a) {
                l = l._reactInternals;
                var e = Pl(),
                    n = Oa(e);
                ((n.payload = t),
                    a != null && (n.callback = a),
                    (t = _a(l, n, e)),
                    t !== null && (Xl(t, l, e), Ln(t, l, e)));
            },
            enqueueReplaceState: function (l, t, a) {
                l = l._reactInternals;
                var e = Pl(),
                    n = Oa(e);
                ((n.tag = 1),
                    (n.payload = t),
                    a != null && (n.callback = a),
                    (t = _a(l, n, e)),
                    t !== null && (Xl(t, l, e), Ln(t, l, e)));
            },
            enqueueForceUpdate: function (l, t) {
                l = l._reactInternals;
                var a = Pl(),
                    e = Oa(a);
                ((e.tag = 2),
                    t != null && (e.callback = t),
                    (t = _a(l, e, a)),
                    t !== null && (Xl(t, l, a), Ln(t, l, a)));
            },
        };
        function rm(l, t, a, e, n, u, i) {
            return (
                (l = l.stateNode),
                typeof l.shouldComponentUpdate == 'function'
                    ? l.shouldComponentUpdate(e, u, i)
                    : t.prototype && t.prototype.isPureReactComponent
                      ? !au(a, e) || !au(n, u)
                      : !0
            );
        }
        function vm(l, t, a, e) {
            ((l = t.state),
                typeof t.componentWillReceiveProps == 'function' &&
                    t.componentWillReceiveProps(a, e),
                typeof t.UNSAFE_componentWillReceiveProps == 'function' &&
                    t.UNSAFE_componentWillReceiveProps(a, e),
                t.state !== l && $f.enqueueReplaceState(t, t.state, null));
        }
        function fe(l, t) {
            var a = t;
            if ('ref' in t) {
                a = {};
                for (var e in t) e !== 'ref' && (a[e] = t[e]);
            }
            if ((l = l.defaultProps)) {
                a === t && (a = I({}, a));
                for (var n in l) a[n] === void 0 && (a[n] = l[n]);
            }
            return a;
        }
        function Z0(l) {
            Ci(l);
        }
        function L0(l) {
            console.error(l);
        }
        function w0(l) {
            Ci(l);
        }
        function ji(l, t) {
            try {
                var a = l.onUncaughtError;
                a(t.value, { componentStack: t.stack });
            } catch (e) {
                setTimeout(function () {
                    throw e;
                });
            }
        }
        function ym(l, t, a) {
            try {
                var e = l.onCaughtError;
                e(a.value, {
                    componentStack: a.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null,
                });
            } catch (n) {
                setTimeout(function () {
                    throw n;
                });
            }
        }
        function Wf(l, t, a) {
            return (
                (a = Oa(a)),
                (a.tag = 3),
                (a.payload = { element: null }),
                (a.callback = function () {
                    ji(l, t);
                }),
                a
            );
        }
        function K0(l) {
            return ((l = Oa(l)), (l.tag = 3), l);
        }
        function J0(l, t, a, e) {
            var n = a.type.getDerivedStateFromError;
            if (typeof n == 'function') {
                var u = e.value;
                ((l.payload = function () {
                    return n(u);
                }),
                    (l.callback = function () {
                        ym(t, a, e);
                    }));
            }
            var i = a.stateNode;
            i !== null &&
                typeof i.componentDidCatch == 'function' &&
                (l.callback = function () {
                    (ym(t, a, e),
                        typeof n != 'function' &&
                            (Ma === null
                                ? (Ma = new Set([this]))
                                : Ma.add(this)));
                    var f = e.stack;
                    this.componentDidCatch(e.value, {
                        componentStack: f !== null ? f : '',
                    });
                });
        }
        function $h(l, t, a, e, n) {
            if (
                ((a.flags |= 32768),
                e !== null &&
                    typeof e == 'object' &&
                    typeof e.then == 'function')
            ) {
                if (
                    ((t = a.alternate),
                    t !== null && ee(t, a, n, !0),
                    (a = Cl.current),
                    a !== null)
                ) {
                    switch (a.tag) {
                        case 31:
                        case 13:
                        case 19:
                            return (
                                Ul === null
                                    ? Ji()
                                    : a.alternate === null &&
                                      ol === 0 &&
                                      (ol = 3),
                                (a.flags &= -257),
                                (a.flags |= 65536),
                                (a.lanes = n),
                                e === Hi
                                    ? (a.flags |= 16384)
                                    : ((t = a.updateQueue),
                                      t === null
                                          ? (a.updateQueue = new Set([e]))
                                          : t.add(e),
                                      rf(l, e, n)),
                                !1
                            );
                        case 22:
                            return (
                                (a.flags |= 65536),
                                e === Hi
                                    ? (a.flags |= 16384)
                                    : ((t = a.updateQueue),
                                      t === null
                                          ? ((t = {
                                                transitions: null,
                                                markerInstances: null,
                                                retryQueue: new Set([e]),
                                            }),
                                            (a.updateQueue = t))
                                          : ((a = t.retryQueue),
                                            a === null
                                                ? (t.retryQueue = new Set([e]))
                                                : a.add(e)),
                                      rf(l, e, n)),
                                !1
                            );
                    }
                    throw Error(S(435, a.tag));
                }
                return (rf(l, e, n), Ji(), !1);
            }
            if (Y)
                return (
                    (t = Cl.current),
                    t !== null
                        ? ((t.flags & 65536) === 0 && (t.flags |= 256),
                          (t.flags |= 65536),
                          (t.lanes = n),
                          e !== jf &&
                              ((l = Error(S(422), { cause: e })), nu(rt(l, a))))
                        : (e !== jf &&
                              ((t = Error(S(423), { cause: e })), nu(rt(t, a))),
                          (l = l.current.alternate),
                          (l.flags |= 65536),
                          (n &= -n),
                          (l.lanes |= n),
                          (e = rt(e, a)),
                          (n = Wf(l.stateNode, e, n)),
                          ef(l, n),
                          ol !== 4 && (ol = 2)),
                    !1
                );
            var u = Error(S(520), { cause: e });
            if (
                ((u = rt(u, a)),
                Wn === null ? (Wn = [u]) : Wn.push(u),
                ol !== 4 && (ol = 2),
                t === null)
            )
                return !0;
            ((e = rt(e, a)), (a = t));
            do {
                switch (a.tag) {
                    case 3:
                        return (
                            (a.flags |= 65536),
                            (l = n & -n),
                            (a.lanes |= l),
                            (l = Wf(a.stateNode, e, l)),
                            ef(a, l),
                            !1
                        );
                    case 1:
                        if (
                            ((t = a.type),
                            (u = a.stateNode),
                            (a.flags & 128) === 0 &&
                                (typeof t.getDerivedStateFromError ==
                                    'function' ||
                                    (u !== null &&
                                        typeof u.componentDidCatch ==
                                            'function' &&
                                        (Ma === null || !Ma.has(u)))))
                        )
                            return (
                                (a.flags |= 65536),
                                (n &= -n),
                                (a.lanes |= n),
                                (n = K0(n)),
                                J0(n, l, a, e),
                                ef(a, n),
                                !1
                            );
                        break;
                    case 22:
                        if (a.memoizedState !== null)
                            return ((a.flags |= 65536), !1);
                }
                a = a.return;
            } while (a !== null);
            return !1;
        }
        var ds = Error(S(461)),
            rl = !1;
        function yl(l, t, a, e) {
            t.child = l === null ? c0(t, null, a, e) : ie(t, l.child, a, e);
        }
        function hm(l, t, a, e, n) {
            a = a.render;
            var u = t.ref;
            if ('ref' in e) {
                var i = {};
                for (var f in e) f !== 'ref' && (i[f] = e[f]);
            } else i = e;
            return (
                ne(t),
                (e = ls(l, t, a, i, u, n)),
                (f = ts()),
                l !== null && !rl
                    ? (as(l, t, n), ea(l, t, n))
                    : (Y && f && uc(t), (t.flags |= 1), yl(l, t, e, n), t.child)
            );
        }
        function gm(l, t, a, e, n) {
            if (l === null) {
                var u = a.type;
                return typeof u == 'function' &&
                    !wo(u) &&
                    u.defaultProps === void 0 &&
                    a.compare === null
                    ? ((t.tag = 15), (t.type = u), k0(l, t, u, e, n))
                    : ((l = fi(a.type, null, e, t, t.mode, n)),
                      (l.ref = t.ref),
                      (l.return = t),
                      (t.child = l));
            }
            if (((u = l.child), !rs(l, n))) {
                var i = u.memoizedProps;
                if (
                    ((a = a.compare),
                    (a = a !== null ? a : au),
                    a(i, e) && l.ref === t.ref)
                )
                    return ea(l, t, n);
            }
            return (
                (t.flags |= 1),
                (l = Wt(u, e)),
                (l.ref = t.ref),
                (l.return = t),
                (t.child = l)
            );
        }
        function k0(l, t, a, e, n) {
            if (l !== null) {
                var u = l.memoizedProps;
                if (au(u, e) && l.ref === t.ref)
                    if (((rl = !1), (t.pendingProps = e = u), rs(l, n)))
                        (l.flags & 131072) !== 0 && (rl = !0);
                    else return ((t.lanes = l.lanes), ea(l, t, n));
            }
            return If(l, t, a, e, n);
        }
        function F0(l, t, a, e) {
            var n = e.children,
                u = l !== null ? l.memoizedState : null;
            if (
                (l === null &&
                    t.stateNode === null &&
                    (t.stateNode = {
                        _visibility: 1,
                        _pendingMarkers: null,
                        _retryCache: null,
                        _transitions: null,
                    }),
                e.mode === 'hidden')
            ) {
                if ((t.flags & 128) !== 0) {
                    if (((u = u !== null ? u.baseLanes | a : a), l !== null)) {
                        for (e = t.child = l.child, n = 0; e !== null; )
                            ((n = n | e.lanes | e.childLanes), (e = e.sibling));
                        e = n & ~u;
                    } else ((e = 0), (t.child = null));
                    return bm(l, t, u, a, e);
                }
                if ((a & 536870912) !== 0)
                    ((t.memoizedState = { baseLanes: 0, cachePool: null }),
                        l !== null && si(t, u !== null ? u.cachePool : null),
                        u !== null ? im(t, u) : wf(),
                        s0(t));
                else
                    return (
                        (e = t.lanes = 536870912),
                        bm(l, t, u !== null ? u.baseLanes | a : a, a, e)
                    );
            } else
                u !== null
                    ? (si(t, u.cachePool),
                      im(t, u),
                      Ca(),
                      (t.memoizedState = null))
                    : (l !== null && si(t, null), wf(), Ca());
            return (yl(l, t, n, a), t.child);
        }
        function kn(l, t) {
            return (
                (l !== null && l.tag === 22) ||
                    t.stateNode !== null ||
                    (t.stateNode = {
                        _visibility: 1,
                        _pendingMarkers: null,
                        _retryCache: null,
                        _transitions: null,
                    }),
                t.sibling
            );
        }
        function bm(l, t, a, e, n) {
            var u = ko();
            return (
                (u = u === null ? null : { parent: ml._currentValue, pool: u }),
                (t.memoizedState = { baseLanes: a, cachePool: u }),
                l !== null && si(t, null),
                wf(),
                s0(t),
                l !== null && ee(l, t, e, !0),
                (t.childLanes = n),
                null
            );
        }
        function ri(l, t) {
            return (
                (t = dc({ mode: t.mode, children: t.children }, l.mode)),
                (t.ref = l.ref),
                (l.child = t),
                (t.return = l),
                t
            );
        }
        function pm(l, t, a) {
            return (
                ie(t, l.child, null, a),
                (l = ri(t, t.pendingProps)),
                (l.flags |= 2),
                Jl(t),
                (t.memoizedState = null),
                l
            );
        }
        function Wh(l, t, a) {
            var e = t.pendingProps,
                n = (t.flags & 128) !== 0;
            if (((t.flags &= -129), l === null)) {
                if (Y) {
                    if (e.mode === 'hidden')
                        return (
                            (l = ri(t, e)),
                            (t.lanes = 536870912),
                            (l.memoizedState = {
                                baseLanes: 0,
                                cachePool: null,
                            }),
                            kn(null, l)
                        );
                    if (
                        (Kf(t),
                        (l = tl)
                            ? ((l = Fv(l, vt)),
                              (l = l !== null && l.data === '&' ? l : null),
                              l !== null &&
                                  ((t.memoizedState = {
                                      dehydrated: l,
                                      treeContext:
                                          Ha !== null
                                              ? { id: Yt, overflow: qt }
                                              : null,
                                      retryLane: 536870912,
                                      hydrationErrors: null,
                                  }),
                                  (a = l0(l)),
                                  (a.return = t),
                                  (t.child = a),
                                  (Nl = t),
                                  (tl = null)))
                            : (l = null),
                        l === null)
                    )
                        throw Ba(t);
                    return ((t.lanes = 536870912), null);
                }
                return ri(t, e);
            }
            var u = l.memoizedState;
            if (u !== null) {
                var i = u.dehydrated;
                if ((Kf(t), n))
                    if (t.flags & 256) ((t.flags &= -257), (t = pm(l, t, a)));
                    else if (t.memoizedState !== null)
                        ((t.child = l.child), (t.flags |= 128), (t = null));
                    else throw Error(S(558));
                else if (
                    (rl || ee(l, t, a, !1),
                    (n = (a & l.childLanes) !== 0),
                    rl || n)
                ) {
                    if (xa.current === null) {
                        if (
                            ((e = W),
                            e !== null &&
                                ((i = Or(e, a)), i !== 0 && i !== u.retryLane))
                        )
                            throw (
                                (u.retryLane = i),
                                re(l, i),
                                Xl(e, l, i),
                                ds
                            );
                        Ji();
                    }
                    t = pm(l, t, a);
                } else
                    ((l = u.treeContext),
                        (tl = yt(i.nextSibling)),
                        (Nl = t),
                        (Y = !0),
                        (za = null),
                        (vt = !1),
                        l !== null && a0(t, l),
                        (t = ri(t, e)),
                        (t.flags |= 134221824));
                return t;
            }
            return (
                (l = Wt(l.child, { mode: e.mode, children: e.children })),
                (l.ref = t.ref),
                (t.child = l),
                (l.return = t),
                l
            );
        }
        function _e(l, t) {
            var a = t.ref;
            if (a === null)
                l !== null && l.ref !== null && (t.flags |= 4194816);
            else {
                if (typeof a != 'function' && typeof a != 'object')
                    throw Error(S(284));
                (l === null || l.ref !== a) && (t.flags |= 4194816);
            }
        }
        function If(l, t, a, e, n) {
            return (
                ne(t),
                (a = ls(l, t, a, e, void 0, n)),
                (e = ts()),
                l !== null && !rl
                    ? (as(l, t, n), ea(l, t, n))
                    : (Y && e && uc(t), (t.flags |= 1), yl(l, t, a, n), t.child)
            );
        }
        function Sm(l, t, a, e, n, u) {
            return (
                ne(t),
                (t.updateQueue = null),
                (a = m0(t, e, a, n)),
                d0(l),
                (e = ts()),
                l !== null && !rl
                    ? (as(l, t, u), ea(l, t, u))
                    : (Y && e && uc(t), (t.flags |= 1), yl(l, t, a, u), t.child)
            );
        }
        function Nm(l, t, a, e, n) {
            if ((ne(t), t.stateNode === null)) {
                var u = qe,
                    i = a.contextType;
                (typeof i == 'object' && i !== null && (u = zl(i)),
                    (u = new a(e, u)),
                    (t.memoizedState =
                        u.state !== null && u.state !== void 0
                            ? u.state
                            : null),
                    (u.updater = $f),
                    (t.stateNode = u),
                    (u._reactInternals = t),
                    (u = t.stateNode),
                    (u.props = e),
                    (u.state = t.memoizedState),
                    (u.refs = {}),
                    $o(t),
                    (i = a.contextType),
                    (u.context =
                        typeof i == 'object' && i !== null ? zl(i) : qe),
                    (u.state = t.memoizedState),
                    (i = a.getDerivedStateFromProps),
                    typeof i == 'function' &&
                        (uf(t, a, i, e), (u.state = t.memoizedState)),
                    typeof a.getDerivedStateFromProps == 'function' ||
                        typeof u.getSnapshotBeforeUpdate == 'function' ||
                        (typeof u.UNSAFE_componentWillMount != 'function' &&
                            typeof u.componentWillMount != 'function') ||
                        ((i = u.state),
                        typeof u.componentWillMount == 'function' &&
                            u.componentWillMount(),
                        typeof u.UNSAFE_componentWillMount == 'function' &&
                            u.UNSAFE_componentWillMount(),
                        i !== u.state &&
                            $f.enqueueReplaceState(u, u.state, null),
                        Kn(t, e, u, n),
                        wn(),
                        (u.state = t.memoizedState)),
                    typeof u.componentDidMount == 'function' &&
                        (t.flags |= 4194308),
                    (e = !0));
            } else if (l === null) {
                u = t.stateNode;
                var f = t.memoizedProps,
                    o = fe(a, f);
                u.props = o;
                var d = u.context,
                    g = a.contextType;
                ((i = qe), typeof g == 'object' && g !== null && (i = zl(g)));
                var p = a.getDerivedStateFromProps;
                ((g =
                    typeof p == 'function' ||
                    typeof u.getSnapshotBeforeUpdate == 'function'),
                    (f = t.pendingProps !== f),
                    g ||
                        (typeof u.UNSAFE_componentWillReceiveProps !=
                            'function' &&
                            typeof u.componentWillReceiveProps != 'function') ||
                        ((f || d !== i) && vm(t, u, e, i)),
                    (ya = !1));
                var m = t.memoizedState;
                ((u.state = m),
                    Kn(t, e, u, n),
                    wn(),
                    (d = t.memoizedState),
                    f || m !== d || ya
                        ? (typeof p == 'function' &&
                              (uf(t, a, p, e), (d = t.memoizedState)),
                          (o = ya || rm(t, a, o, e, m, d, i))
                              ? (g ||
                                    (typeof u.UNSAFE_componentWillMount !=
                                        'function' &&
                                        typeof u.componentWillMount !=
                                            'function') ||
                                    (typeof u.componentWillMount ==
                                        'function' && u.componentWillMount(),
                                    typeof u.UNSAFE_componentWillMount ==
                                        'function' &&
                                        u.UNSAFE_componentWillMount()),
                                typeof u.componentDidMount == 'function' &&
                                    (t.flags |= 4194308))
                              : (typeof u.componentDidMount == 'function' &&
                                    (t.flags |= 4194308),
                                (t.memoizedProps = e),
                                (t.memoizedState = d)),
                          (u.props = e),
                          (u.state = d),
                          (u.context = i),
                          (e = o))
                        : (typeof u.componentDidMount == 'function' &&
                              (t.flags |= 4194308),
                          (e = !1)));
            } else {
                ((u = t.stateNode),
                    Zf(l, t),
                    (i = t.memoizedProps),
                    (g = fe(a, i)),
                    (u.props = g),
                    (p = t.pendingProps),
                    (m = u.context),
                    (d = a.contextType),
                    (o = qe),
                    typeof d == 'object' && d !== null && (o = zl(d)),
                    (f = a.getDerivedStateFromProps),
                    (d =
                        typeof f == 'function' ||
                        typeof u.getSnapshotBeforeUpdate == 'function') ||
                        (typeof u.UNSAFE_componentWillReceiveProps !=
                            'function' &&
                            typeof u.componentWillReceiveProps != 'function') ||
                        ((i !== p || m !== o) && vm(t, u, e, o)),
                    (ya = !1),
                    (m = t.memoizedState),
                    (u.state = m),
                    Kn(t, e, u, n),
                    wn());
                var h = t.memoizedState;
                i !== p ||
                m !== h ||
                ya ||
                (l !== null && l.dependencies !== null && Ri(l.dependencies))
                    ? (typeof f == 'function' &&
                          (uf(t, a, f, e), (h = t.memoizedState)),
                      (g =
                          ya ||
                          rm(t, a, g, e, m, h, o) ||
                          (l !== null &&
                              l.dependencies !== null &&
                              Ri(l.dependencies)))
                          ? (d ||
                                (typeof u.UNSAFE_componentWillUpdate !=
                                    'function' &&
                                    typeof u.componentWillUpdate !=
                                        'function') ||
                                (typeof u.componentWillUpdate == 'function' &&
                                    u.componentWillUpdate(e, h, o),
                                typeof u.UNSAFE_componentWillUpdate ==
                                    'function' &&
                                    u.UNSAFE_componentWillUpdate(e, h, o)),
                            typeof u.componentDidUpdate == 'function' &&
                                (t.flags |= 4),
                            typeof u.getSnapshotBeforeUpdate == 'function' &&
                                (t.flags |= 1024))
                          : (typeof u.componentDidUpdate != 'function' ||
                                (i === l.memoizedProps &&
                                    m === l.memoizedState) ||
                                (t.flags |= 4),
                            typeof u.getSnapshotBeforeUpdate != 'function' ||
                                (i === l.memoizedProps &&
                                    m === l.memoizedState) ||
                                (t.flags |= 1024),
                            (t.memoizedProps = e),
                            (t.memoizedState = h)),
                      (u.props = e),
                      (u.state = h),
                      (u.context = o),
                      (e = g))
                    : (typeof u.componentDidUpdate != 'function' ||
                          (i === l.memoizedProps && m === l.memoizedState) ||
                          (t.flags |= 4),
                      typeof u.getSnapshotBeforeUpdate != 'function' ||
                          (i === l.memoizedProps && m === l.memoizedState) ||
                          (t.flags |= 1024),
                      (e = !1));
            }
            return (
                (u = e),
                _e(l, t),
                (e = (t.flags & 128) !== 0),
                u || e
                    ? ((u = t.stateNode),
                      (a =
                          e && typeof a.getDerivedStateFromError != 'function'
                              ? null
                              : u.render()),
                      (t.flags |= 1),
                      l !== null && e
                          ? ((t.child = ie(t, l.child, null, n)),
                            (t.child = ie(t, null, a, n)))
                          : yl(l, t, a, n),
                      (t.memoizedState = u.state),
                      (l = t.child))
                    : (l = ea(l, t, n)),
                l
            );
        }
        function Tm(l, t, a, e) {
            return (ae(), (t.flags |= 256), yl(l, t, a, e), t.child);
        }
        var Pf = {
            dehydrated: null,
            treeContext: null,
            retryLane: 0,
            hydrationErrors: null,
        };
        function lo(l) {
            return { baseLanes: l, cachePool: n0() };
        }
        function to(l, t, a) {
            return (
                (l = l !== null ? l.childLanes & ~a : 0),
                t && (l |= Fl),
                l
            );
        }
        function $0(l, t, a) {
            var e = t.pendingProps,
                n = !1,
                u = (t.flags & 128) !== 0,
                i;
            if (
                ((i = u) ||
                    (i =
                        l !== null && l.memoizedState === null
                            ? !1
                            : (_l.current & 2) !== 0),
                i && ((n = !0), (t.flags &= -129)),
                (i = (t.flags & 32) !== 0),
                (t.flags &= -33),
                l === null)
            ) {
                if (Y) {
                    if (
                        (n ? Aa(t) : Ca(),
                        (l = tl)
                            ? ((l = Fv(l, vt)),
                              (l = l !== null && l.data !== '&' ? l : null),
                              l !== null &&
                                  ((t.memoizedState = {
                                      dehydrated: l,
                                      treeContext:
                                          Ha !== null
                                              ? { id: Yt, overflow: qt }
                                              : null,
                                      retryLane: 536870912,
                                      hydrationErrors: null,
                                  }),
                                  (a = l0(l)),
                                  (a.return = t),
                                  (t.child = a),
                                  (Nl = t),
                                  (tl = null)))
                            : (l = null),
                        l === null)
                    )
                        throw Ba(t);
                    return (
                        Os(l) ? (t.lanes = 32) : (t.lanes = 536870912),
                        null
                    );
                }
                return (
                    (u = e.children),
                    (e = e.fallback),
                    n
                        ? (Ca(),
                          (n = t.mode),
                          (u = dc({ mode: 'hidden', children: u }, n)),
                          (e = Ia(e, n, a, null)),
                          (u.return = t),
                          (e.return = t),
                          (u.sibling = e),
                          (t.child = u),
                          (e = t.child),
                          (e.memoizedState = lo(a)),
                          (e.childLanes = to(l, i, a)),
                          (t.memoizedState = Pf),
                          kn(null, e))
                        : (Aa(t), ms(t, u))
                );
            }
            var f = l.memoizedState;
            if (f !== null) {
                var o = f.dehydrated;
                if (o !== null) return Ih(l, t, u, i, e, o, f, a);
            }
            return n
                ? (Ca(),
                  (n = e.fallback),
                  (u = t.mode),
                  (f = l.child),
                  (o = f.sibling),
                  (e = Wt(f, { mode: 'hidden', children: e.children })),
                  (e.subtreeFlags = f.subtreeFlags & 1206910976),
                  o !== null
                      ? (n = Wt(o, n))
                      : ((n = Ia(n, u, a, null)), (n.flags |= 2)),
                  (n.return = t),
                  (e.return = t),
                  (e.sibling = n),
                  (t.child = e),
                  kn(null, e),
                  (e = t.child),
                  (n = l.child.memoizedState),
                  n === null
                      ? (n = lo(a))
                      : ((u = n.cachePool),
                        u !== null
                            ? ((f = ml._currentValue),
                              (u = u.parent !== f ? { parent: f, pool: f } : u))
                            : (u = n0()),
                        (n = { baseLanes: n.baseLanes | a, cachePool: u })),
                  (e.memoizedState = n),
                  (e.childLanes = to(l, i, a)),
                  (t.memoizedState = Pf),
                  kn(l.child, e))
                : (Aa(t),
                  (a = l.child),
                  (l = a.sibling),
                  (a = Wt(a, { mode: 'visible', children: e.children })),
                  (a.return = t),
                  (a.sibling = null),
                  l !== null &&
                      ((i = t.deletions),
                      i === null
                          ? ((t.deletions = [l]), (t.flags |= 16))
                          : i.push(l)),
                  (t.child = a),
                  (t.memoizedState = null),
                  a);
        }
        function ms(l, t) {
            return (
                (t = dc({ mode: 'visible', children: t }, l.mode)),
                (t.return = l),
                (l.child = t)
            );
        }
        function dc(l, t) {
            return ((l = Ql(22, l, null, t)), (l.lanes = 0), l);
        }
        function ku(l, t, a) {
            return (
                ie(t, l.child, null, a),
                (l = ms(t, t.pendingProps.children)),
                (l.flags |= 2),
                (t.memoizedState = null),
                l
            );
        }
        function Ih(l, t, a, e, n, u, i, f) {
            if (a)
                return t.flags & 256
                    ? (Aa(t), (t.flags &= -257), ku(l, t, f))
                    : t.memoizedState !== null
                      ? (Ca(), (t.child = l.child), (t.flags |= 128), null)
                      : (Ca(),
                        (u = n.fallback),
                        (i = t.mode),
                        (n = dc({ mode: 'visible', children: n.children }, i)),
                        (u = Ia(u, i, f, null)),
                        (u.flags |= 2),
                        (n.return = t),
                        (u.return = t),
                        (n.sibling = u),
                        (t.child = n),
                        ie(t, l.child, null, f),
                        (n = t.child),
                        (n.memoizedState = lo(f)),
                        (n.childLanes = to(l, e, f)),
                        (t.memoizedState = Pf),
                        kn(null, n));
            if ((Aa(t), Os(u))) {
                if (((e = u.nextSibling && u.nextSibling.dataset), e))
                    var o = e.dgst;
                return (
                    (e = o),
                    e !== '' &&
                        ((n = Error(S(419))),
                        (n.stack = ''),
                        (n.digest = e),
                        nu({ value: n, source: null, stack: null })),
                    ku(l, t, f)
                );
            }
            if (
                (rl || ee(l, t, f, !1), (e = (f & l.childLanes) !== 0), rl || e)
            ) {
                if (xa.current !== null) return ku(l, t, f);
                if (
                    ((e = W),
                    e !== null &&
                        ((n = Or(e, f)), n !== 0 && n !== i.retryLane))
                )
                    throw ((i.retryLane = n), re(l, n), Xl(e, l, n), ds);
                return (Ao(u) || Ji(), ku(l, t, f));
            }
            return Ao(u)
                ? ((t.flags |= 192), (t.child = l.child), null)
                : ((l = i.treeContext),
                  (tl = yt(u.nextSibling)),
                  (Nl = t),
                  (Y = !0),
                  (za = null),
                  (vt = !1),
                  l !== null && a0(t, l),
                  (t = ms(t, n.children)),
                  (t.flags |= 134221824),
                  t);
        }
        function Em(l, t, a) {
            l.lanes |= t;
            var e = l.alternate;
            (e !== null && (e.lanes |= t), oi(l.return, t, a));
        }
        function zm(l) {
            for (var t = null; l !== null; ) {
                var a = l.alternate;
                (a !== null && xi(a) === null && (t = l), (l = l.sibling));
            }
            return t;
        }
        function Fu(l, t, a, e, n, u) {
            var i = l.memoizedState;
            i === null
                ? (l.memoizedState = {
                      isBackwards: t,
                      rendering: null,
                      renderingStartTime: 0,
                      last: e,
                      tail: a,
                      tailMode: n,
                      treeForkCount: u,
                  })
                : ((i.isBackwards = t),
                  (i.rendering = null),
                  (i.renderingStartTime = 0),
                  (i.last = e),
                  (i.tail = a),
                  (i.tailMode = n),
                  (i.treeForkCount = u));
        }
        function cf(l) {
            var t = l.child;
            for (l.child = null; t !== null; ) {
                var a = t.sibling;
                ((t.sibling = l.child), (l.child = t), (t = a));
            }
        }
        function ao(l, t, a) {
            var e = t.pendingProps,
                n = e.revealOrder,
                u = e.tail;
            e = e.children;
            var i = _l.current;
            if (t.flags & 128) return (iu(t, i), null);
            var f = (i & 2) !== 0;
            if (
                (f ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
                iu(t, i),
                n === 'backwards' && l !== null
                    ? (cf(l), yl(l, t, e, a), cf(l))
                    : yl(l, t, e, a),
                (e = Y ? eu : 0),
                !f && l !== null && (l.flags & 128) !== 0)
            )
                l: for (l = t.child; l !== null; ) {
                    if (l.tag === 13) l.memoizedState !== null && Em(l, a, t);
                    else if (l.tag === 19) Em(l, a, t);
                    else if (l.child !== null) {
                        ((l.child.return = l), (l = l.child));
                        continue;
                    }
                    if (l === t) break l;
                    for (; l.sibling === null; ) {
                        if (l.return === null || l.return === t) break l;
                        l = l.return;
                    }
                    ((l.sibling.return = l.return), (l = l.sibling));
                }
            switch (n) {
                case 'backwards':
                    ((a = zm(t.child)),
                        a === null
                            ? ((n = t.child), (t.child = null))
                            : ((n = a.sibling), (a.sibling = null), cf(t)),
                        Fu(t, !0, n, null, u, e));
                    break;
                case 'unstable_legacy-backwards':
                    for (a = null, n = t.child, t.child = null; n !== null; ) {
                        if (((l = n.alternate), l !== null && xi(l) === null)) {
                            t.child = n;
                            break;
                        }
                        ((l = n.sibling), (n.sibling = a), (a = n), (n = l));
                    }
                    Fu(t, !0, a, null, u, e);
                    break;
                case 'together':
                    Fu(t, !1, null, null, void 0, e);
                    break;
                case 'independent':
                    t.memoizedState = null;
                    break;
                default:
                    ((a = zm(t.child)),
                        a === null
                            ? ((n = t.child), (t.child = null))
                            : ((n = a.sibling), (a.sibling = null)),
                        Fu(t, !1, n, a, u, e));
            }
            return t.child;
        }
        function Om(l, t, a) {
            var e = t.pendingProps;
            return (pa(t, t.type, e.value), yl(l, t, e.children, a), t.child);
        }
        function ea(l, t, a) {
            if (
                (l !== null && (t.dependencies = l.dependencies),
                (qa |= t.lanes),
                (a & t.childLanes) === 0)
            )
                if (l !== null) {
                    if ((ee(l, t, a, !1), (a & t.childLanes) === 0))
                        return null;
                } else return null;
            if (l !== null && t.child !== l.child) throw Error(S(153));
            if (t.child !== null) {
                for (
                    l = t.child,
                        a = Wt(l, l.pendingProps),
                        t.child = a,
                        a.return = t;
                    l.sibling !== null;
                )
                    ((l = l.sibling),
                        (a = a.sibling = Wt(l, l.pendingProps)),
                        (a.return = t));
                a.sibling = null;
            }
            return t.child;
        }
        function rs(l, t) {
            return (l.lanes & t) !== 0
                ? !0
                : ((l = l.dependencies), !!(l !== null && Ri(l)));
        }
        function Ph(l, t, a) {
            switch (t.tag) {
                case 3:
                    (zi(t, t.stateNode.containerInfo),
                        pa(t, ml, l.memoizedState.cache),
                        ae());
                    break;
                case 27:
                case 5:
                    Mf(t);
                    break;
                case 4:
                    zi(t, t.stateNode.containerInfo);
                    break;
                case 10:
                    pa(t, t.type, t.memoizedProps.value);
                    break;
                case 31:
                    if (t.memoizedState !== null)
                        return ((t.flags |= 128), Kf(t), null);
                    break;
                case 13:
                    var e = t.memoizedState;
                    if (e !== null) {
                        if (e.dehydrated !== null)
                            return (Aa(t), (t.flags |= 128), null);
                        e = ee(l, t, a, !1);
                        var n = t.child.childLanes;
                        return e || (a & n) !== 0
                            ? $0(l, t, a)
                            : (Aa(t),
                              (l = ea(l, t, a)),
                              l !== null ? l.sibling : null);
                    }
                    Aa(t);
                    break;
                case 19:
                    if (t.flags & 128) return ao(l, t, a);
                    if (
                        ((n = (l.flags & 128) !== 0),
                        (e = (a & t.childLanes) !== 0),
                        e || (ee(l, t, a, !1), (e = (a & t.childLanes) !== 0)),
                        n)
                    ) {
                        if (e) return ao(l, t, a);
                        t.flags |= 128;
                    }
                    if (
                        ((n = t.memoizedState),
                        n !== null &&
                            ((n.rendering = null),
                            (n.tail = null),
                            (n.lastEffect = null)),
                        iu(t, _l.current),
                        e)
                    )
                        break;
                    return null;
                case 22:
                    return ((t.lanes = 0), F0(l, t, a, t.pendingProps));
                case 24:
                    pa(t, ml, l.memoizedState.cache);
            }
            return ea(l, t, a);
        }
        function W0(l, t, a) {
            if (l !== null)
                if (l.memoizedProps !== t.pendingProps) rl = !0;
                else {
                    if (!rs(l, a) && (t.flags & 128) === 0)
                        return ((rl = !1), Ph(l, t, a));
                    rl = (l.flags & 131072) !== 0;
                }
            else
                ((rl = !1),
                    Y && (t.flags & 1048576) !== 0 && t0(t, eu, t.index));
            switch (((t.lanes = 0), t.tag)) {
                case 16:
                    l: {
                        var e = t.pendingProps;
                        if (
                            ((l = Ja(t.elementType)),
                            (t.type = l),
                            typeof l == 'function')
                        )
                            wo(l)
                                ? ((e = fe(l, e)),
                                  (t.tag = 1),
                                  (t = Nm(null, t, l, e, a)))
                                : ((t.tag = 0), (t = If(null, t, l, e, a)));
                        else {
                            if (l != null) {
                                var n = l.$$typeof;
                                if (n === Ro) {
                                    ((t.tag = 11), (t = hm(null, t, l, e, a)));
                                    break l;
                                } else if (n === Ho) {
                                    ((t.tag = 14), (t = gm(null, t, l, e, a)));
                                    break l;
                                } else if (n === Bt) {
                                    ((t.tag = 10),
                                        (t.type = l),
                                        (t = Om(null, t, a)));
                                    break l;
                                }
                            }
                            throw ((t = Af(l) || l), Error(S(306, t, '')));
                        }
                    }
                    return t;
                case 0:
                    return If(l, t, t.type, t.pendingProps, a);
                case 1:
                    return (
                        (e = t.type),
                        (n = fe(e, t.pendingProps)),
                        Nm(l, t, e, n, a)
                    );
                case 3:
                    l: {
                        if ((zi(t, t.stateNode.containerInfo), l === null))
                            throw Error(S(387));
                        e = t.pendingProps;
                        var u = t.memoizedState;
                        ((n = u.element), Zf(l, t), Kn(t, e, null, a));
                        var i = t.memoizedState;
                        if (
                            ((e = i.cache),
                            pa(t, ml, e),
                            e !== u.cache && Xf(t, [ml], a, !0),
                            wn(),
                            (e = i.element),
                            u.isDehydrated)
                        )
                            if (
                                ((u = {
                                    element: e,
                                    isDehydrated: !1,
                                    cache: i.cache,
                                }),
                                (t.updateQueue.baseState = u),
                                (t.memoizedState = u),
                                t.flags & 256)
                            ) {
                                t = Tm(l, t, e, a);
                                break l;
                            } else if (e !== n) {
                                ((n = rt(Error(S(424)), t)),
                                    nu(n),
                                    (t = Tm(l, t, e, a)));
                                break l;
                            } else
                                for (
                                    l = t.stateNode.containerInfo,
                                        l.nodeType === 9
                                            ? (l = l.body)
                                            : (l =
                                                  l.nodeName === 'HTML'
                                                      ? l.ownerDocument.body
                                                      : l),
                                        tl = yt(l.firstChild),
                                        Nl = t,
                                        Y = !0,
                                        za = null,
                                        vt = !0,
                                        a = c0(t, null, e, a),
                                        t.child = a;
                                    a;
                                )
                                    ((a.flags = (a.flags & -3) | 134221824),
                                        (a = a.sibling));
                        else {
                            if ((ae(), e === n)) {
                                t = ea(l, t, a);
                                break l;
                            }
                            yl(l, t, e, a);
                        }
                        t = t.child;
                    }
                    return t;
                case 26:
                    return (
                        _e(l, t),
                        l === null
                            ? (a = Im(t.type, null, t.pendingProps, null))
                                ? (t.memoizedState = a)
                                : Y ||
                                  (t.stateNode = Qv(
                                      t.type,
                                      t.pendingProps,
                                      Ea.current,
                                      t,
                                  ))
                            : (t.memoizedState = Im(
                                  t.type,
                                  l.memoizedProps,
                                  t.pendingProps,
                                  l.memoizedState,
                              )),
                        null
                    );
                case 27:
                    return (
                        Mf(t),
                        l === null &&
                            Y &&
                            ((e = t.stateNode =
                                $v(t.type, t.pendingProps, Ea.current)),
                            (Nl = t),
                            (vt = !0),
                            (n = tl),
                            ja(t.type)
                                ? ((Co = n), (tl = yt(e.firstChild)))
                                : (tl = n)),
                        yl(l, t, t.pendingProps.children, a),
                        _e(l, t),
                        l === null && (t.flags |= 4194304),
                        t.child
                    );
                case 5:
                    return (
                        l === null &&
                            Y &&
                            ((n = e = tl) &&
                                ((e = wg(e, t.type, t.pendingProps, vt)),
                                e !== null
                                    ? ((t.stateNode = e),
                                      (Nl = t),
                                      (tl = yt(e.firstChild)),
                                      (vt = !1),
                                      (n = !0))
                                    : (n = !1)),
                            n || Ba(t)),
                        Mf(t),
                        (n = t.type),
                        (u = t.pendingProps),
                        (i = l !== null ? l.memoizedProps : null),
                        (e = u.children),
                        zo(n, u)
                            ? (e = null)
                            : i !== null && zo(n, i) && (t.flags |= 32),
                        t.memoizedState !== null &&
                            ((n = ls(l, t, Vh, null, null, a)),
                            (fn._currentValue = n)),
                        _e(l, t),
                        yl(l, t, e, a),
                        t.child
                    );
                case 6:
                    return (
                        l === null &&
                            Y &&
                            ((l = a = tl) &&
                                ((a = Kg(a, t.pendingProps, vt)),
                                a !== null
                                    ? ((t.stateNode = a),
                                      (Nl = t),
                                      (tl = null),
                                      (l = !0))
                                    : (l = !1)),
                            l || Ba(t)),
                        null
                    );
                case 13:
                    return $0(l, t, a);
                case 4:
                    return (
                        zi(t, t.stateNode.containerInfo),
                        (e = t.pendingProps),
                        l === null
                            ? (t.child = ie(t, null, e, a))
                            : yl(l, t, e, a),
                        t.child
                    );
                case 11:
                    return hm(l, t, t.type, t.pendingProps, a);
                case 7:
                    return (
                        (e = t.pendingProps),
                        _e(l, t),
                        yl(l, t, e, a),
                        t.child
                    );
                case 8:
                    return (yl(l, t, t.pendingProps.children, a), t.child);
                case 12:
                    return (yl(l, t, t.pendingProps.children, a), t.child);
                case 10:
                    return Om(l, t, a);
                case 9:
                    return (
                        (n = t.type._context),
                        (e = t.pendingProps.children),
                        ne(t),
                        (n = zl(n)),
                        (e = e(n)),
                        (t.flags |= 1),
                        yl(l, t, e, a),
                        t.child
                    );
                case 14:
                    return gm(l, t, t.type, t.pendingProps, a);
                case 15:
                    return k0(l, t, t.type, t.pendingProps, a);
                case 19:
                    return ao(l, t, a);
                case 31:
                    return Wh(l, t, a);
                case 22:
                    return F0(l, t, a, t.pendingProps);
                case 24:
                    return (
                        ne(t),
                        (e = zl(ml)),
                        l === null
                            ? ((n = ko()),
                              n === null &&
                                  ((n = W),
                                  (u = Jo()),
                                  (n.pooledCache = u),
                                  u.refCount++,
                                  u !== null && (n.pooledCacheLanes |= a),
                                  (n = u)),
                              (t.memoizedState = { parent: e, cache: n }),
                              $o(t),
                              pa(t, ml, n))
                            : ((l.lanes & a) !== 0 &&
                                  (Zf(l, t), Kn(t, null, null, a), wn()),
                              (n = l.memoizedState),
                              (u = t.memoizedState),
                              n.parent !== e
                                  ? ((n = { parent: e, cache: e }),
                                    (t.memoizedState = n),
                                    t.lanes === 0 &&
                                        (t.memoizedState =
                                            t.updateQueue.baseState =
                                                n),
                                    pa(t, ml, e))
                                  : ((e = u.cache),
                                    pa(t, ml, e),
                                    e !== n.cache && Xf(t, [ml], a, !0))),
                        yl(l, t, t.pendingProps.children, a),
                        t.child
                    );
                case 30:
                    return (
                        t.stateNode === null &&
                            (t.stateNode = {
                                autoName: null,
                                paired: null,
                                clones: null,
                                ref: null,
                            }),
                        (e = t.pendingProps),
                        e.name != null && e.name !== 'auto'
                            ? (t.flags |= l === null ? 18882560 : 18874368)
                            : Y && uc(t),
                        l !== null && l.memoizedProps.name !== e.name
                            ? (t.flags |= 4194816)
                            : _e(l, t),
                        yl(l, t, e.children, a),
                        t.child
                    );
                case 29:
                    throw t.pendingProps;
            }
            throw Error(S(156, t.tag));
        }
        function kt(l) {
            l.flags |= 4;
        }
        function ff(l, t, a, e, n) {
            var u;
            if (
                ((u = (l.mode & 32) !== 0) &&
                    (u =
                        a === null
                            ? tr(t, e)
                            : tr(t, e) &&
                              (e.src !== a.src || e.srcSet !== a.srcSet)),
                u)
            ) {
                if (((l.flags |= 16777216), (n & 335544128) === n))
                    if (l.stateNode.complete) l.flags |= 8192;
                    else if (_v()) l.flags |= 8192;
                    else throw ((le = Hi), Fo);
            } else l.flags &= -16777217;
        }
        function _m(l, t) {
            if (t.type !== 'stylesheet' || (t.state.loading & 4) !== 0)
                l.flags &= -16777217;
            else if (((l.flags |= 16777216), !ly(t)))
                if (_v()) l.flags |= 8192;
                else throw ((le = Hi), Fo);
        }
        function $u(l, t) {
            (t !== null && (l.flags |= 4),
                l.flags & 16384 &&
                    ((t = l.tag !== 22 ? Tr() : 536870912),
                    (l.lanes |= t),
                    (tn |= t)));
        }
        function Un(l, t) {
            if (!Y)
                switch (l.tailMode) {
                    case 'visible':
                        break;
                    case 'collapsed':
                        for (var a = l.tail, e = null; a !== null; )
                            (a.alternate !== null && (e = a), (a = a.sibling));
                        e === null
                            ? t || l.tail === null
                                ? (l.tail = null)
                                : (l.tail.sibling = null)
                            : (e.sibling = null);
                        break;
                    default:
                        for (t = l.tail, a = null; t !== null; )
                            (t.alternate !== null && (a = t), (t = t.sibling));
                        a === null ? (l.tail = null) : (a.sibling = null);
                }
        }
        function ll(l) {
            var t = l.alternate !== null && l.alternate.child === l.child,
                a = 0,
                e = 0;
            if (t)
                for (var n = l.child; n !== null; )
                    ((a |= n.lanes | n.childLanes),
                        (e |= n.subtreeFlags & 1206910976),
                        (e |= n.flags & 1206910976),
                        (n.return = l),
                        (n = n.sibling));
            else
                for (n = l.child; n !== null; )
                    ((a |= n.lanes | n.childLanes),
                        (e |= n.subtreeFlags),
                        (e |= n.flags),
                        (n.return = l),
                        (n = n.sibling));
            return ((l.subtreeFlags |= e), (l.childLanes = a), t);
        }
        function lg(l, t, a) {
            var e = t.pendingProps;
            switch ((Ko(t), t.tag)) {
                case 16:
                case 15:
                case 0:
                case 11:
                case 7:
                case 8:
                case 12:
                case 9:
                case 14:
                    return (ll(t), null);
                case 1:
                    return (ll(t), null);
                case 3:
                    return (
                        (a = t.stateNode),
                        (e = null),
                        l !== null && (e = l.memoizedState.cache),
                        t.memoizedState.cache !== e && (t.flags |= 2048),
                        It(ml),
                        We(),
                        a.pendingContext &&
                            ((a.context = a.pendingContext),
                            (a.pendingContext = null)),
                        (l === null || l.child === null) &&
                            (ze(t)
                                ? kt(t)
                                : l === null ||
                                  (l.memoizedState.isDehydrated &&
                                      (t.flags & 256) === 0) ||
                                  ((t.flags |= 1024), af())),
                        ll(t),
                        null
                    );
                case 26:
                    var n = t.type,
                        u = t.memoizedState;
                    return (
                        l === null
                            ? (kt(t),
                              u !== null
                                  ? (ll(t), _m(t, u))
                                  : (ll(t), ff(t, n, null, e, a)))
                            : u
                              ? u !== l.memoizedState
                                  ? (kt(t), ll(t), _m(t, u))
                                  : (ll(t), (t.flags &= -16777217))
                              : ((l = l.memoizedProps),
                                l !== e && kt(t),
                                ll(t),
                                ff(t, n, l, e, a)),
                        null
                    );
                case 27:
                    if (
                        (Oi(t),
                        (a = Ea.current),
                        (n = t.type),
                        l !== null && t.stateNode != null)
                    )
                        l.memoizedProps !== e && kt(t);
                    else {
                        if (!e) {
                            if (t.stateNode === null) throw Error(S(166));
                            return (ll(t), (t.subtreeFlags &= -33554433), null);
                        }
                        ((l = Gt.current),
                            ze(t)
                                ? Pd(t, l)
                                : ((l = $v(n, e, a)),
                                  (t.stateNode = l),
                                  kt(t)));
                    }
                    return (ll(t), (t.subtreeFlags &= -33554433), null);
                case 5:
                    if (
                        (Oi(t), (n = t.type), l !== null && t.stateNode != null)
                    )
                        l.memoizedProps !== e && kt(t);
                    else {
                        if (!e) {
                            if (t.stateNode === null) throw Error(S(166));
                            return (ll(t), (t.subtreeFlags &= -33554433), null);
                        }
                        if (((u = Gt.current), ze(t))) Pd(t, u);
                        else {
                            var i = su(Ea.current);
                            switch (u) {
                                case 1:
                                    u = i.createElementNS(
                                        atob(
                                            'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                        ),
                                        n,
                                    );
                                    break;
                                case 2:
                                    u = i.createElementNS(
                                        atob(
                                            'aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA==',
                                        ),
                                        n,
                                    );
                                    break;
                                default:
                                    switch (n) {
                                        case 'svg':
                                            u = i.createElementNS(
                                                atob(
                                                    'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                                ),
                                                n,
                                            );
                                            break;
                                        case 'math':
                                            u = i.createElementNS(
                                                atob(
                                                    'aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA==',
                                                ),
                                                n,
                                            );
                                            break;
                                        case 'script':
                                            ((u = i.createElement('div')),
                                                (u.innerHTML =
                                                    '<script><\/script>'),
                                                (u = u.removeChild(
                                                    u.firstChild,
                                                )));
                                            break;
                                        case 'select':
                                            ((u =
                                                typeof e.is == 'string'
                                                    ? i.createElement(
                                                          'select',
                                                          { is: e.is },
                                                      )
                                                    : i.createElement(
                                                          'select',
                                                      )),
                                                e.multiple
                                                    ? (u.multiple = !0)
                                                    : e.size &&
                                                      (u.size = e.size));
                                            break;
                                        default:
                                            u =
                                                typeof e.is == 'string'
                                                    ? i.createElement(n, {
                                                          is: e.is,
                                                      })
                                                    : i.createElement(n);
                                    }
                            }
                            ((u[El] = t), (u[Zl] = e));
                            l: for (i = t.child; i !== null; ) {
                                if (i.tag === 5 || i.tag === 6)
                                    u.appendChild(i.stateNode);
                                else if (
                                    i.tag !== 4 &&
                                    i.tag !== 27 &&
                                    i.child !== null
                                ) {
                                    ((i.child.return = i), (i = i.child));
                                    continue;
                                }
                                if (i === t) break l;
                                for (; i.sibling === null; ) {
                                    if (i.return === null || i.return === t)
                                        break l;
                                    i = i.return;
                                }
                                ((i.sibling.return = i.return),
                                    (i = i.sibling));
                            }
                            t.stateNode = u;
                            l: switch ((Al(u, n, e), n)) {
                                case 'button':
                                case 'input':
                                case 'select':
                                case 'textarea':
                                    e = !!e.autoFocus;
                                    break l;
                                case 'img':
                                    e = !0;
                                    break l;
                                default:
                                    e = !1;
                            }
                            e && kt(t);
                        }
                    }
                    return (
                        ll(t),
                        (t.subtreeFlags &= -33554433),
                        ff(
                            t,
                            t.type,
                            l === null ? null : l.memoizedProps,
                            t.pendingProps,
                            a,
                        ),
                        null
                    );
                case 6:
                    if (l && t.stateNode != null)
                        l.memoizedProps !== e && kt(t);
                    else {
                        if (typeof e != 'string' && t.stateNode === null)
                            throw Error(S(166));
                        if (((l = Ea.current), ze(t))) {
                            if (
                                ((l = t.stateNode),
                                (a = t.memoizedProps),
                                (e = null),
                                (n = Nl),
                                n !== null)
                            )
                                switch (n.tag) {
                                    case 27:
                                    case 5:
                                        e = n.memoizedProps;
                                }
                            ((l[El] = t),
                                (l = !!(
                                    l.nodeValue === a ||
                                    (e !== null &&
                                        e.suppressHydrationWarning === !0) ||
                                    Gv(l.nodeValue, a)
                                )),
                                l || Ba(t, !0));
                        } else
                            ((l = su(l).createTextNode(e)),
                                (l[El] = t),
                                (t.stateNode = l));
                    }
                    return (ll(t), null);
                case 31:
                    if (
                        ((a = t.memoizedState),
                        l === null || l.memoizedState !== null)
                    ) {
                        if (((e = ze(t)), a !== null)) {
                            if (l === null) {
                                if (!e) throw Error(S(318));
                                if (
                                    ((l = t.memoizedState),
                                    (l = l !== null ? l.dehydrated : null),
                                    !l)
                                )
                                    throw Error(S(557));
                                l[El] = t;
                            } else
                                (ae(),
                                    (t.flags & 128) === 0 &&
                                        (t.memoizedState = null),
                                    (t.flags |= 4));
                            (ll(t), (l = !1));
                        } else
                            ((a = af()),
                                l !== null &&
                                    l.memoizedState !== null &&
                                    (l.memoizedState.hydrationErrors = a),
                                (l = !0));
                        if (!l)
                            return t.flags & 256 ? (Jl(t), t) : (Jl(t), null);
                        if ((t.flags & 128) !== 0) throw Error(S(558));
                    }
                    return (ll(t), null);
                case 13:
                    if (
                        ((e = t.memoizedState),
                        l === null ||
                            (l.memoizedState !== null &&
                                l.memoizedState.dehydrated !== null))
                    ) {
                        if (
                            ((n = ze(t)), e !== null && e.dehydrated !== null)
                        ) {
                            if (l === null) {
                                if (!n) throw Error(S(318));
                                if (
                                    ((n = t.memoizedState),
                                    (n = n !== null ? n.dehydrated : null),
                                    !n)
                                )
                                    throw Error(S(317));
                                n[El] = t;
                            } else
                                (ae(),
                                    (t.flags & 128) === 0 &&
                                        (t.memoizedState = null),
                                    (t.flags |= 4));
                            (ll(t), (n = !1));
                        } else
                            ((n = af()),
                                l !== null &&
                                    l.memoizedState !== null &&
                                    (l.memoizedState.hydrationErrors = n),
                                (n = !0));
                        if (!n)
                            return t.flags & 256 ? (Jl(t), t) : (Jl(t), null);
                    }
                    return (
                        Jl(t),
                        (t.flags & 128) !== 0
                            ? ((t.lanes = a), t)
                            : ((a = e !== null),
                              (l = l !== null && l.memoizedState !== null),
                              a &&
                                  ((e = t.child),
                                  (n = null),
                                  e.alternate !== null &&
                                      e.alternate.memoizedState !== null &&
                                      e.alternate.memoizedState.cachePool !==
                                          null &&
                                      (n =
                                          e.alternate.memoizedState.cachePool
                                              .pool),
                                  (u = null),
                                  e.memoizedState !== null &&
                                      e.memoizedState.cachePool !== null &&
                                      (u = e.memoizedState.cachePool.pool),
                                  u !== n && (e.flags |= 2048)),
                              a !== l && a && (t.child.flags |= 8192),
                              $u(t, t.updateQueue),
                              ll(t),
                              null)
                    );
                case 4:
                    return (
                        We(),
                        l === null && Ts(t.stateNode.containerInfo),
                        (t.flags |= 67108864),
                        ll(t),
                        null
                    );
                case 10:
                    return (It(t.type), ll(t), null);
                case 19:
                    if ((Io(t), (e = t.memoizedState), e === null))
                        return (ll(t), null);
                    if (
                        ((n = (t.flags & 128) !== 0),
                        (u = e.rendering),
                        u === null)
                    )
                        if (n) Un(e, !1);
                        else {
                            if (
                                ol !== 0 ||
                                (l !== null && (l.flags & 128) !== 0)
                            )
                                for (l = t.child; l !== null; ) {
                                    if (((u = xi(l)), u !== null)) {
                                        for (
                                            t.flags |= 128,
                                                Un(e, !1),
                                                l = u.updateQueue,
                                                t.updateQueue = l,
                                                $u(t, l),
                                                t.subtreeFlags = 0,
                                                l = a,
                                                a = t.child;
                                            a !== null;
                                        )
                                            (Pr(a, l), (a = a.sibling));
                                        return (
                                            iu(t, (_l.current & 1) | 2),
                                            Y && Ft(t, e.treeForkCount),
                                            t.child
                                        );
                                    }
                                    l = l.sibling;
                                }
                            e.tail !== null &&
                                $l() > wi &&
                                ((t.flags |= 128),
                                (n = !0),
                                Un(e, !1),
                                (t.lanes = 4194304));
                        }
                    else {
                        if (!n)
                            if (((l = xi(u)), l !== null)) {
                                if (
                                    ((t.flags |= 128),
                                    (n = !0),
                                    (l = l.updateQueue),
                                    (t.updateQueue = l),
                                    $u(t, l),
                                    Un(e, !0),
                                    e.tail === null &&
                                        e.tailMode !== 'collapsed' &&
                                        e.tailMode !== 'visible' &&
                                        !u.alternate &&
                                        !Y)
                                )
                                    return (ll(t), null);
                            } else
                                2 * $l() - e.renderingStartTime > wi &&
                                    a !== 536870912 &&
                                    ((t.flags |= 128),
                                    (n = !0),
                                    Un(e, !1),
                                    (t.lanes = 4194304));
                        e.isBackwards
                            ? ((u.sibling = t.child), (t.child = u))
                            : ((l = e.last),
                              l !== null ? (l.sibling = u) : (t.child = u),
                              (e.last = u));
                    }
                    if (e.tail !== null) {
                        l = e.tail;
                        l: {
                            for (a = l; a !== null; ) {
                                if (a.alternate !== null) {
                                    a = !1;
                                    break l;
                                }
                                a = a.sibling;
                            }
                            a = !0;
                        }
                        return (
                            (e.rendering = l),
                            (e.tail = l.sibling),
                            (e.renderingStartTime = $l()),
                            (l.sibling = null),
                            (u = _l.current),
                            (u = n ? (u & 1) | 2 : u & 1),
                            e.tailMode === 'visible' ||
                            e.tailMode === 'collapsed' ||
                            !a ||
                            Y
                                ? iu(t, u)
                                : ((a = u),
                                  al(Cl, t),
                                  al(_l, a),
                                  Ul === null && (Ul = t)),
                            Y && Ft(t, e.treeForkCount),
                            l
                        );
                    }
                    return (ll(t), null);
                case 22:
                case 23:
                    return (
                        Jl(t),
                        Wo(),
                        (e = t.memoizedState !== null),
                        l !== null
                            ? (l.memoizedState !== null) !== e &&
                              (t.flags |= 8192)
                            : e && (t.flags |= 8192),
                        e
                            ? (a & 536870912) !== 0 &&
                              (t.flags & 128) === 0 &&
                              (ll(t), t.subtreeFlags & 6 && (t.flags |= 8192))
                            : ll(t),
                        (a = t.updateQueue),
                        a !== null && $u(t, a.retryQueue),
                        (a = null),
                        l !== null &&
                            l.memoizedState !== null &&
                            l.memoizedState.cachePool !== null &&
                            (a = l.memoizedState.cachePool.pool),
                        (e = null),
                        t.memoizedState !== null &&
                            t.memoizedState.cachePool !== null &&
                            (e = t.memoizedState.cachePool.pool),
                        e !== a && (t.flags |= 2048),
                        l !== null && Ol(Pa),
                        null
                    );
                case 24:
                    return (
                        (a = null),
                        l !== null && (a = l.memoizedState.cache),
                        t.memoizedState.cache !== a && (t.flags |= 2048),
                        It(ml),
                        ll(t),
                        null
                    );
                case 25:
                    return null;
                case 30:
                    return ((t.flags |= 33554432), ll(t), null);
            }
            throw Error(S(156, t.tag));
        }
        function tg(l, t) {
            switch ((Ko(t), t.tag)) {
                case 1:
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 3:
                    return (
                        It(ml),
                        We(),
                        (l = t.flags),
                        (l & 65536) !== 0 && (l & 128) === 0
                            ? ((t.flags = (l & -65537) | 128), t)
                            : null
                    );
                case 26:
                case 27:
                case 5:
                    return (Oi(t), null);
                case 31:
                    if (t.memoizedState !== null) {
                        if ((Jl(t), t.alternate === null)) throw Error(S(340));
                        ae();
                    }
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 13:
                    if (
                        (Jl(t),
                        (l = t.memoizedState),
                        l !== null && l.dehydrated !== null)
                    ) {
                        if (t.alternate === null) throw Error(S(340));
                        ae();
                    }
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 19:
                    return (
                        Io(t),
                        (l = t.flags),
                        l & 65536
                            ? ((t.flags = (l & -65537) | 128),
                              (l = t.memoizedState),
                              l !== null &&
                                  ((l.rendering = null), (l.tail = null)),
                              (t.flags |= 4),
                              t)
                            : null
                    );
                case 4:
                    return (We(), null);
                case 10:
                    return (It(t.type), null);
                case 22:
                case 23:
                    return (
                        Jl(t),
                        Wo(),
                        l !== null && Ol(Pa),
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 24:
                    return (It(ml), null);
                case 25:
                    return null;
                default:
                    return null;
            }
        }
        function I0(l, t) {
            switch ((Ko(t), t.tag)) {
                case 3:
                    (It(ml), We());
                    break;
                case 26:
                case 27:
                case 5:
                    Oi(t);
                    break;
                case 4:
                    We();
                    break;
                case 31:
                    t.memoizedState !== null && Jl(t);
                    break;
                case 13:
                    Jl(t);
                    break;
                case 19:
                    Io(t);
                    break;
                case 10:
                    It(t.type);
                    break;
                case 22:
                case 23:
                    (Jl(t), Wo(), l !== null && Ol(Pa));
                    break;
                case 24:
                    It(ml);
            }
        }
        function Eu(l, t) {
            try {
                var a = t.updateQueue,
                    e = a !== null ? a.lastEffect : null;
                if (e !== null) {
                    var n = e.next;
                    a = n;
                    do {
                        if ((a.tag & l) === l) {
                            e = void 0;
                            var u = a.create,
                                i = a.inst;
                            ((e = u()), (i.destroy = e));
                        }
                        a = a.next;
                    } while (a !== n);
                }
            } catch (f) {
                k(t, t.return, f);
            }
        }
        function Ya(l, t, a) {
            try {
                var e = t.updateQueue,
                    n = e !== null ? e.lastEffect : null;
                if (n !== null) {
                    var u = n.next;
                    e = u;
                    do {
                        if ((e.tag & l) === l) {
                            var i = e.inst,
                                f = i.destroy;
                            if (f !== void 0) {
                                ((i.destroy = void 0), (n = t));
                                var o = a,
                                    d = f;
                                try {
                                    d();
                                } catch (g) {
                                    k(n, o, g);
                                }
                            }
                        }
                        e = e.next;
                    } while (e !== u);
                }
            } catch (g) {
                k(t, t.return, g);
            }
        }
        function P0(l) {
            var t = l.updateQueue;
            if (t !== null) {
                var a = l.stateNode;
                try {
                    o0(t, a);
                } catch (e) {
                    k(l, l.return, e);
                }
            }
        }
        function lv(l, t, a) {
            ((a.props = fe(l.type, l.memoizedProps)),
                (a.state = l.memoizedState));
            try {
                a.componentWillUnmount();
            } catch (e) {
                k(l, t, e);
            }
        }
        function Rt(l, t) {
            try {
                var a = l.ref;
                if (a !== null) {
                    switch (l.tag) {
                        case 26:
                        case 27:
                        case 5:
                            var e = l.stateNode;
                            break;
                        case 30:
                            var n = l.stateNode,
                                u = la(l.memoizedProps, n);
                            ((n.ref === null || n.ref.name !== u) &&
                                (n.ref = Lv(u)),
                                (e = n.ref));
                            break;
                        case 7:
                            if (l.stateNode === null) {
                                var i = new tt(l);
                                (Vl(l.child, !1, Zg, i, void 0, void 0),
                                    (l.stateNode = i));
                            }
                            e = l.stateNode;
                            break;
                        default:
                            e = l.stateNode;
                    }
                    typeof a == 'function'
                        ? (l.refCleanup = a(e))
                        : (a.current = e);
                }
            } catch (f) {
                k(l, t, f);
            }
        }
        function Tl(l, t) {
            var a = l.ref,
                e = l.refCleanup;
            if (a !== null)
                if (typeof e == 'function')
                    try {
                        e();
                    } catch (n) {
                        k(l, t, n);
                    } finally {
                        ((l.refCleanup = null),
                            (l = l.alternate),
                            l != null && (l.refCleanup = null));
                    }
                else if (typeof a == 'function')
                    try {
                        a(null);
                    } catch (n) {
                        k(l, t, n);
                    }
                else a.current = null;
        }
        function Qi(l, t) {
            if (
                (l.tag === 5 || l.tag === 27 || l.tag === 6) &&
                l.alternate === null &&
                t !== null
            )
                for (var a = 0; a < t.length; a++) kv(l.stateNode, t[a]);
        }
        function Am(l) {
            for (
                var t = l.return;
                t !== null && (ys(t) && kv(l.stateNode, t.stateNode), !vs(t));
            )
                t = t.return;
        }
        function Fn(l) {
            for (
                var t = l.return;
                t !== null && (ys(t) && Lg(l.stateNode, t.stateNode), !vs(t));
            )
                t = t.return;
        }
        function vs(l) {
            return l.tag === 5 || l.tag === 3 || l.tag === 27;
        }
        function ys(l) {
            return l && l.tag === 7 && l.stateNode !== null;
        }
        function eo(l) {
            var t = l.type,
                a = l.memoizedProps,
                e = l.stateNode;
            try {
                l: switch (t) {
                    case 'button':
                    case 'input':
                    case 'select':
                    case 'textarea':
                        a.autoFocus && e.focus();
                        break l;
                    case 'img':
                        a.src
                            ? (e.src = a.src)
                            : a.srcSet && (e.srcset = a.srcSet);
                }
            } catch (n) {
                k(l, l.return, n);
            }
        }
        function of(l, t, a) {
            try {
                var e = l.stateNode;
                (Og(e, l.type, a, t), (e[Zl] = t));
            } catch (n) {
                k(l, l.return, n);
            }
        }
        function tv(l) {
            return (
                l.tag === 5 ||
                l.tag === 3 ||
                l.tag === 26 ||
                (l.tag === 27 && ja(l.type)) ||
                l.tag === 4
            );
        }
        function sf(l) {
            l: for (;;) {
                for (; l.sibling === null; ) {
                    if (l.return === null || tv(l.return)) return null;
                    l = l.return;
                }
                for (
                    l.sibling.return = l.return, l = l.sibling;
                    l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
                ) {
                    if (
                        (l.tag === 27 && ja(l.type)) ||
                        l.flags & 2 ||
                        l.child === null ||
                        l.tag === 4
                    )
                        continue l;
                    ((l.child.return = l), (l = l.child));
                }
                if (!(l.flags & 2)) return l.stateNode;
            }
        }
        function no(l, t, a, e) {
            var n = l.tag;
            if (n === 5 || n === 6)
                ((n = l.stateNode),
                    t
                        ? (a.nodeType === 9
                              ? a.body
                              : a.nodeName === 'HTML'
                                ? a.ownerDocument.body
                                : a
                          ).insertBefore(n, t)
                        : ((t =
                              a.nodeType === 9
                                  ? a.body
                                  : a.nodeName === 'HTML'
                                    ? a.ownerDocument.body
                                    : a),
                          t.appendChild(n),
                          (a = a._reactRootContainer),
                          a != null || t.onclick !== null || (t.onclick = xt)),
                    Qi(l, e),
                    (V = !0));
            else if (
                n !== 4 &&
                (n === 27 &&
                    (Qi(l, e),
                    (e = null),
                    ja(l.type) && ((a = l.stateNode), (t = null))),
                (l = l.child),
                l !== null)
            )
                for (no(l, t, a, e), l = l.sibling; l !== null; )
                    (no(l, t, a, e), (l = l.sibling));
        }
        function Xi(l, t, a, e) {
            var n = l.tag;
            if (n === 5 || n === 6)
                ((n = l.stateNode),
                    t ? a.insertBefore(n, t) : a.appendChild(n),
                    Qi(l, e),
                    (V = !0));
            else if (
                n !== 4 &&
                (n === 27 &&
                    (Qi(l, e), (e = null), ja(l.type) && (a = l.stateNode)),
                (l = l.child),
                l !== null)
            )
                for (Xi(l, t, a, e), l = l.sibling; l !== null; )
                    (Xi(l, t, a, e), (l = l.sibling));
        }
        function av(l) {
            var t = l.stateNode,
                a = l.memoizedProps;
            try {
                for (var e = l.type, n = t.attributes; n.length; )
                    t.removeAttributeNode(n[0]);
                (Al(t, e, a), (t[El] = l), (t[Zl] = a));
            } catch (u) {
                k(l, l.return, u);
            }
        }
        var Vi = !1,
            kl = null;
        function Cm(l) {
            (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (Vi = !0);
        }
        var Ht = null;
        function Mm() {
            var l = Ht;
            return ((Ht = null), l);
        }
        var jl = 0;
        function vn(l, t, a, e, n) {
            return ((jl = 0), ev(l.child, t, a, e, n));
        }
        function ev(l, t, a, e, n) {
            for (var u = !1; l !== null; ) {
                if (l.tag === 5) {
                    var i = l.stateNode;
                    if (e !== null) {
                        var f = Oo(i);
                        (e.push(f), f.view && (u = !0));
                    } else u || (Oo(i).view && (u = !0));
                    ((Vi = !0), Xv(i, jl === 0 ? t : t + '_' + jl, a), jl++);
                } else
                    (l.tag !== 22 || l.memoizedState === null) &&
                        ((l.tag === 30 && n) ||
                            (ev(l.child, t, a, e, n) && (u = !0)));
                l = l.sibling;
            }
            return u;
        }
        function Qt(l, t) {
            for (; l !== null; )
                (l.tag === 5
                    ? Vv(l.stateNode, l.memoizedProps)
                    : (l.tag !== 22 || l.memoizedState === null) &&
                      ((l.tag === 30 && t) || Qt(l.child, t)),
                    (l = l.sibling));
        }
        function vi(l) {
            if ((l.subtreeFlags & 18874368) !== 0)
                for (l = l.child; l !== null; ) {
                    if (
                        (l.tag !== 22 || l.memoizedState === null) &&
                        (vi(l),
                        l.tag === 30 &&
                            (l.flags & 18874368) !== 0 &&
                            l.stateNode.paired)
                    ) {
                        var t = l.memoizedProps;
                        if (t.name == null || t.name === 'auto')
                            throw Error(S(544));
                        var a = t.name;
                        ((t = ia(t.default, t.share)),
                            t !== 'none' &&
                                (vn(l, a, t, null, !1) || Qt(l.child, !1)));
                    }
                    l = l.sibling;
                }
        }
        function uo(l, t) {
            if (l.tag === 30) {
                var a = l.stateNode,
                    e = l.memoizedProps,
                    n = la(e, a),
                    u = ia(e.default, a.paired ? e.share : e.enter);
                u !== 'none'
                    ? vn(l, n, u, null, !1)
                        ? (vi(l), a.paired || t || an(l, e.onEnter))
                        : Qt(l.child, !1)
                    : vi(l);
            } else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (uo(l, t), (l = l.sibling));
            else vi(l);
        }
        function io(l) {
            if (kl !== null && kl.size !== 0) {
                var t = kl;
                if ((l.subtreeFlags & 18874368) !== 0)
                    for (l = l.child; l !== null; ) {
                        if (l.tag !== 22 || l.memoizedState === null) {
                            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                                var a = l.memoizedProps,
                                    e = a.name;
                                if (e != null && e !== 'auto') {
                                    var n = t.get(e);
                                    if (n !== void 0) {
                                        var u = ia(a.default, a.share);
                                        if (
                                            (u !== 'none' &&
                                                (vn(l, e, u, null, !1)
                                                    ? ((u = l.stateNode),
                                                      (n.paired = u),
                                                      (u.paired = n),
                                                      an(l, a.onShare))
                                                    : Qt(l.child, !1)),
                                            t.delete(e),
                                            t.size === 0)
                                        )
                                            break;
                                    }
                                }
                            }
                            io(l);
                        }
                        l = l.sibling;
                    }
            }
        }
        function co(l) {
            if (l.tag === 30) {
                var t = l.memoizedProps,
                    a = la(t, l.stateNode),
                    e = kl !== null ? kl.get(a) : void 0,
                    n = ia(t.default, e !== void 0 ? t.share : t.exit);
                (n !== 'none' &&
                    (vn(l, a, n, null, !1)
                        ? e !== void 0
                            ? ((n = l.stateNode),
                              (e.paired = n),
                              (n.paired = e),
                              kl.delete(a),
                              an(l, t.onShare))
                            : an(l, t.onExit)
                        : Qt(l.child, !1)),
                    kl !== null && io(l));
            } else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (co(l), (l = l.sibling));
            else kl !== null && io(l);
        }
        function nv(l) {
            for (l = l.child; l !== null; ) {
                if (l.tag === 30) {
                    var t = l.memoizedProps,
                        a = la(t, l.stateNode);
                    ((t = ia(t.default, t.update)),
                        (l.flags &= -5),
                        t !== 'none' &&
                            vn(l, a, t, (l.memoizedState = []), !1));
                } else (l.subtreeFlags & 33554432) !== 0 && nv(l);
                l = l.sibling;
            }
        }
        function fo(l) {
            if ((l.subtreeFlags & 18874368) !== 0)
                for (l = l.child; l !== null; ) {
                    if (l.tag !== 22 || l.memoizedState === null) {
                        if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                            var t = l.stateNode;
                            t.paired !== null &&
                                ((t.paired = null), Qt(l.child, !1));
                        }
                        fo(l);
                    }
                    l = l.sibling;
                }
        }
        function yi(l) {
            if (l.tag === 30)
                ((l.stateNode.paired = null), Qt(l.child, !1), fo(l));
            else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (yi(l), (l = l.sibling));
            else fo(l);
        }
        function uv(l) {
            for (l = l.child; l !== null; )
                (l.tag === 30
                    ? Qt(l.child, !1)
                    : (l.subtreeFlags & 33554432) !== 0 && uv(l),
                    (l = l.sibling));
        }
        function hs(l, t, a, e, n, u, i) {
            for (var f = !1; t !== null; ) {
                if (t.tag === 5) {
                    var o = t.stateNode;
                    if (u !== null && jl < u.length) {
                        var d = u[jl],
                            g = Oo(o);
                        (d.view || g.view) && (f = !0);
                        var p;
                        if ((p = (l.flags & 4) === 0))
                            if (g.clip) p = !0;
                            else {
                                p = d.rect;
                                var m = g.rect;
                                p =
                                    p.y !== m.y ||
                                    p.x !== m.x ||
                                    p.height !== m.height ||
                                    p.width !== m.width;
                            }
                        (p && (l.flags |= 4),
                            g.abs
                                ? (g = !d.abs)
                                : ((d = d.rect),
                                  (g = g.rect),
                                  (g =
                                      d.height !== g.height ||
                                      d.width !== g.width)),
                            g && (l.flags |= 32));
                    } else l.flags |= 32;
                    ((l.flags & 4) !== 0 &&
                        Xv(o, jl === 0 ? a : a + '_' + jl, n),
                        (f && (l.flags & 4) !== 0) ||
                            (Ht === null && (Ht = []),
                            Ht.push(
                                o,
                                jl === 0 ? e : e + '_' + jl,
                                t.memoizedProps,
                            )),
                        jl++);
                } else
                    (t.tag !== 22 || t.memoizedState === null) &&
                        (t.tag === 30 && i
                            ? (l.flags |= t.flags & 32)
                            : hs(l, t.child, a, e, n, u, i) && (f = !0));
                t = t.sibling;
            }
            return f;
        }
        function iv(l, t) {
            for (l = l.child; l !== null; ) {
                if (l.tag === 30) {
                    var a = l.memoizedProps,
                        e = l.stateNode,
                        n = la(a, e),
                        u = ia(a.default, a.update);
                    if (t) {
                        e = e.clones;
                        var i = e === null ? null : e.map(Ug);
                    } else ((i = l.memoizedState), (l.memoizedState = null));
                    e = l;
                    var f = l.child;
                    ((jl = 0),
                        (n = hs(e, f, n, n, u, i, !1)),
                        (l.flags & 4) !== 0 && n && (t || an(l, a.onUpdate)));
                } else (l.subtreeFlags & 33554432) !== 0 && iv(l, t);
                l = l.sibling;
            }
        }
        var bl = !1,
            w = !1,
            Mt = !1,
            df = !1,
            Dm = typeof WeakSet == 'function' ? WeakSet : Set,
            pl = null,
            Dt = !1,
            jn = !1,
            Zi = !1,
            oo = !1;
        function ag(l, t, a) {
            if (((l = l.containerInfo), (To = on), (l = wr(l)), Vo(l))) {
                if ('selectionStart' in l)
                    var e = { start: l.selectionStart, end: l.selectionEnd };
                else
                    l: {
                        e = ((e = l.ownerDocument) && e.defaultView) || window;
                        var n = e.getSelection && e.getSelection();
                        if (n && n.rangeCount !== 0) {
                            e = n.anchorNode;
                            var u = n.anchorOffset,
                                i = n.focusNode;
                            n = n.focusOffset;
                            try {
                                (e.nodeType, i.nodeType);
                            } catch {
                                e = null;
                                break l;
                            }
                            var f = 0,
                                o = -1,
                                d = -1,
                                g = 0,
                                p = 0,
                                m = l,
                                h = null;
                            t: for (;;) {
                                for (
                                    var T;
                                    m !== e ||
                                        (u !== 0 && m.nodeType !== 3) ||
                                        (o = f + u),
                                        m !== i ||
                                            (n !== 0 && m.nodeType !== 3) ||
                                            (d = f + n),
                                        m.nodeType === 3 &&
                                            (f += m.nodeValue.length),
                                        (T = m.firstChild) !== null;
                                )
                                    ((h = m), (m = T));
                                for (;;) {
                                    if (m === l) break t;
                                    if (
                                        (h === e && ++g === u && (o = f),
                                        h === i && ++p === n && (d = f),
                                        (T = m.nextSibling) !== null)
                                    )
                                        break;
                                    ((m = h), (h = m.parentNode));
                                }
                                m = T;
                            }
                            e =
                                o === -1 || d === -1
                                    ? null
                                    : { start: o, end: d };
                        } else e = null;
                    }
                e = e || { start: 0, end: 0 };
            } else e = null;
            for (
                Eo = { focusedElem: l, selectionRange: e },
                    on = !1,
                    a = (a & 335544064) === a,
                    pl = t,
                    t = a ? 9270 : 1024;
                pl !== null;
            ) {
                if (((l = pl), a && ((e = l.deletions), e !== null)))
                    for (u = 0; u < e.length; u++) a && co(e[u]);
                if (l.alternate === null && (l.flags & 2) !== 0)
                    (a && Cm(l), Wu(a));
                else {
                    if (l.tag === 22) {
                        if (((e = l.alternate), l.memoizedState !== null)) {
                            (e !== null &&
                                e.memoizedState === null &&
                                a &&
                                co(e),
                                Wu(a));
                            continue;
                        } else if (e !== null && e.memoizedState !== null) {
                            (a && Cm(l), Wu(a));
                            continue;
                        }
                    }
                    ((e = l.child),
                        (l.subtreeFlags & t) !== 0 && e !== null
                            ? ((e.return = l), (pl = e))
                            : (a && nv(l), Wu(a)));
                }
            }
            kl = null;
        }
        function Wu(l) {
            for (; pl !== null; ) {
                var t = pl,
                    a = l,
                    e = t.alternate,
                    n = t.flags;
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((n & 1024) !== 0 && e !== null) {
                            ((a = void 0),
                                (n = e.memoizedProps),
                                (e = e.memoizedState));
                            var u = t.stateNode;
                            try {
                                var i = fe(t.type, n);
                                ((a = u.getSnapshotBeforeUpdate(i, e)),
                                    (u.__reactInternalSnapshotBeforeUpdate =
                                        a));
                            } catch (f) {
                                k(t, t.return, f);
                            }
                        }
                        break;
                    case 3:
                        if ((n & 1024) !== 0) {
                            if (
                                ((e = t.stateNode.containerInfo),
                                (a = e.nodeType),
                                a === 9)
                            )
                                _o(e);
                            else if (a === 1)
                                switch (e.nodeName) {
                                    case 'HEAD':
                                    case 'HTML':
                                    case 'BODY':
                                        _o(e);
                                        break;
                                    default:
                                        e.textContent = '';
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    case 30:
                        a &&
                            e !== null &&
                            ((a = la(e.memoizedProps, e.stateNode)),
                            (n = t.memoizedProps),
                            (n = ia(n.default, n.update)),
                            n !== 'none' &&
                                vn(e, a, n, (e.memoizedState = []), !0));
                        break;
                    default:
                        if ((n & 1024) !== 0) throw Error(S(163));
                }
                if (((e = t.sibling), e !== null)) {
                    ((e.return = t.return), (pl = e));
                    break;
                }
                pl = t.return;
            }
        }
        function cv(l, t, a) {
            var e = a.flags;
            switch (a.tag) {
                case 0:
                case 11:
                case 15:
                    (Ut(l, a), e & 4 && Eu(5, a));
                    break;
                case 1:
                    if ((Ut(l, a), e & 4))
                        if (((l = a.stateNode), t === null))
                            try {
                                l.componentDidMount();
                            } catch (i) {
                                k(a, a.return, i);
                            }
                        else {
                            var n = fe(a.type, t.memoizedProps);
                            t = t.memoizedState;
                            try {
                                l.componentDidUpdate(
                                    n,
                                    t,
                                    l.__reactInternalSnapshotBeforeUpdate,
                                );
                            } catch (i) {
                                k(a, a.return, i);
                            }
                        }
                    (e & 64 && P0(a), e & 512 && Rt(a, a.return));
                    break;
                case 3:
                    if (
                        (Ut(l, a), e & 64 && ((l = a.updateQueue), l !== null))
                    ) {
                        if (((t = null), a.child !== null))
                            switch (a.child.tag) {
                                case 27:
                                case 5:
                                    t = a.child.stateNode;
                                    break;
                                case 1:
                                    t = a.child.stateNode;
                            }
                        try {
                            o0(l, t);
                        } catch (i) {
                            k(a, a.return, i);
                        }
                    }
                    break;
                case 27:
                    t === null && e & 4 && av(a);
                case 26:
                case 5:
                    (Ut(l, a),
                        t === null && e & 4 && eo(a),
                        e & 512 && Rt(a, a.return));
                    break;
                case 12:
                    Ut(l, a);
                    break;
                case 31:
                    (Ut(l, a), e & 4 && dv(l, a));
                    break;
                case 13:
                    (Ut(l, a),
                        e & 4 && mv(l, a),
                        e & 64 &&
                            ((l = a.memoizedState),
                            l !== null &&
                                ((l = l.dehydrated),
                                l !== null &&
                                    ((a = vg.bind(null, a)), Jg(l, a)))));
                    break;
                case 22:
                    if (((e = a.memoizedState !== null || bl), !e)) {
                        var u = (t !== null && t.memoizedState !== null) || w;
                        ((t = bl),
                            (n = w),
                            (bl = e),
                            (w = u) && !n
                                ? ((e = 2),
                                  (a.subtreeFlags & 8772) !== 0 && (e |= 1),
                                  pt(l, a, e))
                                : Ut(l, a),
                            (bl = t),
                            (w = n));
                    }
                    break;
                case 30:
                    (Ut(l, a), e & 512 && Rt(a, a.return));
                    break;
                case 7:
                    e & 512 && Rt(a, a.return);
                default:
                    Ut(l, a);
            }
        }
        function so(l, t) {
            for (l = l.child; l !== null; ) (fv(l, t), (l = l.sibling));
        }
        function fv(l, t) {
            switch (l.tag) {
                case 5:
                case 26:
                    try {
                        var a = l.stateNode;
                        if (t) {
                            var e = a.style;
                            typeof e.setProperty == 'function'
                                ? e.setProperty('display', 'none', 'important')
                                : (e.display = 'none');
                        } else {
                            var n = l.stateNode,
                                u = l.memoizedProps.style,
                                i =
                                    u != null && u.hasOwnProperty('display')
                                        ? u.display
                                        : null;
                            n.style.display =
                                i == null || typeof i == 'boolean'
                                    ? ''
                                    : ('' + i).trim();
                        }
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    mo(l, t);
                    break;
                case 6:
                    try {
                        ((l.stateNode.nodeValue = t ? '' : l.memoizedProps),
                            (V = !0));
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    break;
                case 18:
                    try {
                        var f = l.stateNode;
                        t ? Km(f, !0) : Km(l.stateNode, !1);
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    break;
                case 22:
                case 23:
                    l.memoizedState === null && so(l, t);
                    break;
                default:
                    so(l, t);
            }
        }
        function mo(l, t) {
            if (l.subtreeFlags & 67108864)
                for (l = l.child; l !== null; ) {
                    l: {
                        var a = l,
                            e = t;
                        switch (a.tag) {
                            case 4:
                                fv(a, e);
                                break l;
                            case 22:
                                a.memoizedState === null && mo(a, e);
                                break l;
                            default:
                                mo(a, e);
                        }
                    }
                    l = l.sibling;
                }
        }
        function ov(l) {
            var t = l.alternate;
            (t !== null && ((l.alternate = null), ov(t)),
                (l.child = null),
                (l.deletions = null),
                (l.sibling = null),
                l.tag === 5 && ((t = l.stateNode), t !== null && Pi(t)),
                (l.stateNode = null),
                (l.return = null),
                (l.dependencies = null),
                (l.memoizedProps = null),
                (l.memoizedState = null),
                (l.pendingProps = null),
                (l.stateNode = null),
                (l.updateQueue = null));
        }
        var nl = null,
            ql = !1;
        function bt(l, t, a) {
            for (a = a.child; a !== null; ) (sv(l, t, a), (a = a.sibling));
        }
        function sv(l, t, a) {
            if (Wl && typeof Wl.onCommitFiberUnmount == 'function')
                try {
                    Wl.onCommitFiberUnmount(hu, a);
                } catch {}
            switch (a.tag) {
                case 26:
                    (w || Tl(a, t),
                        bt(l, t, a),
                        a.memoizedState
                            ? a.memoizedState.count--
                            : a.stateNode &&
                              !w &&
                              ((a = a.stateNode), a.parentNode.removeChild(a)));
                    break;
                case 27:
                    (w || Tl(a, t), Fn(a));
                    var e = nl,
                        n = ql;
                    (ja(a.type) && ((nl = a.stateNode), (ql = !1)),
                        bt(l, t, a),
                        Wv(a.stateNode, a.type, a.memoizedProps),
                        (nl = e),
                        (ql = n));
                    break;
                case 5:
                    (w || Tl(a, t), Fn(a));
                case 6:
                    if (
                        (a.tag === 6 && Fn(a),
                        (e = nl),
                        (n = ql),
                        (nl = null),
                        bt(l, t, a),
                        (nl = e),
                        (ql = n),
                        nl !== null)
                    )
                        if (ql)
                            try {
                                ((nl.nodeType === 9
                                    ? nl.body
                                    : nl.nodeName === 'HTML'
                                      ? nl.ownerDocument.body
                                      : nl
                                ).removeChild(a.stateNode),
                                    (V = !0));
                            } catch (u) {
                                k(a, t, u);
                            }
                        else
                            try {
                                (nl.removeChild(a.stateNode), (V = !0));
                            } catch (u) {
                                k(a, t, u);
                            }
                    break;
                case 18:
                    nl !== null &&
                        (ql
                            ? ((l = nl),
                              wm(
                                  l.nodeType === 9
                                      ? l.body
                                      : l.nodeName === 'HTML'
                                        ? l.ownerDocument.body
                                        : l,
                                  a.stateNode,
                              ),
                              sn(l))
                            : wm(nl, a.stateNode));
                    break;
                case 4:
                    ((e = nl),
                        (n = ql),
                        (nl = a.stateNode.containerInfo),
                        (ql = !0),
                        bt(l, t, a),
                        (nl = e),
                        (ql = n));
                    break;
                case 0:
                case 11:
                case 14:
                case 15:
                    (Ya(2, a, t), w || Ya(4, a, t), bt(l, t, a));
                    break;
                case 1:
                    (w ||
                        (Tl(a, t),
                        (e = a.stateNode),
                        typeof e.componentWillUnmount == 'function' &&
                            lv(a, t, e)),
                        bt(l, t, a));
                    break;
                case 21:
                    bt(l, t, a);
                    break;
                case 22:
                    ((w = (e = w) || a.memoizedState !== null),
                        bt(l, t, a),
                        (w = e));
                    break;
                case 30:
                    (Tl(a, t), bt(l, t, a));
                    break;
                case 7:
                    (w || Tl(a, t), bt(l, t, a));
                    break;
                default:
                    bt(l, t, a);
            }
        }
        function dv(l, t) {
            if (
                t.memoizedState === null &&
                ((l = t.alternate),
                l !== null && ((l = l.memoizedState), l !== null))
            ) {
                l = l.dehydrated;
                try {
                    sn(l);
                } catch (a) {
                    k(t, t.return, a);
                }
            }
        }
        function mv(l, t) {
            if (
                t.memoizedState === null &&
                ((l = t.alternate),
                l !== null &&
                    ((l = l.memoizedState),
                    l !== null && ((l = l.dehydrated), l !== null)))
            )
                try {
                    sn(l);
                } catch (a) {
                    k(t, t.return, a);
                }
        }
        function eg(l) {
            switch (l.tag) {
                case 31:
                case 13:
                case 19:
                    var t = l.stateNode;
                    return (t === null && (t = l.stateNode = new Dm()), t);
                case 22:
                    return (
                        (l = l.stateNode),
                        (t = l._retryCache),
                        t === null && (t = l._retryCache = new Dm()),
                        t
                    );
                default:
                    throw Error(S(435, l.tag));
            }
        }
        function Iu(l, t) {
            var a = eg(l);
            t.forEach(function (e) {
                if (!a.has(e)) {
                    a.add(e);
                    var n = yg.bind(null, l, e);
                    e.then(n, n);
                }
            });
        }
        function Hl(l, t, a) {
            var e = t.deletions;
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var u = e[n],
                        i = l,
                        f = t,
                        o = f;
                    l: for (; o !== null; ) {
                        switch (o.tag) {
                            case 27:
                                if (ja(o.type)) {
                                    ((nl = o.stateNode), (ql = !1));
                                    break l;
                                }
                                break;
                            case 5:
                                ((nl = o.stateNode), (ql = !1));
                                break l;
                            case 3:
                            case 4:
                                ((nl = o.stateNode.containerInfo), (ql = !0));
                                break l;
                        }
                        o = o.return;
                    }
                    if (nl === null) throw Error(S(160));
                    (sv(i, f, u),
                        (nl = null),
                        (ql = !1),
                        (i = u.alternate),
                        i !== null && (i.return = null),
                        (u.return = null));
                }
            if (t.subtreeFlags & 13886)
                for (t = t.child; t !== null; ) (rv(t, l, a), (t = t.sibling));
        }
        var St = null;
        function rv(l, t, a) {
            var e = l.alternate,
                n = l.flags;
            switch (l.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    if (
                        n & 4 &&
                        ((e = l.updateQueue),
                        (e = e !== null ? e.events : null),
                        e !== null)
                    )
                        for (var u = 0; u < e.length; u++) {
                            var i = e[u];
                            i.ref.impl = i.nextImpl;
                        }
                    (Hl(t, l, a),
                        Bl(l),
                        n & 4 &&
                            (Ya(3, l, l.return), Eu(3, l), Ya(5, l, l.return)));
                    break;
                case 1:
                    (Hl(t, l, a),
                        Bl(l),
                        n & 512 && (w || e === null || Tl(e, e.return)),
                        n & 64 &&
                            bl &&
                            ((l = l.updateQueue),
                            l !== null &&
                                ((t = l.callbacks),
                                t !== null &&
                                    ((a = l.shared.hiddenCallbacks),
                                    (l.shared.hiddenCallbacks =
                                        a === null ? t : a.concat(t))))));
                    break;
                case 26:
                    if (
                        ((u = St),
                        Hl(t, l, a),
                        Bl(l),
                        n & 512 && (w || e === null || Tl(e, e.return)),
                        n & 4)
                    )
                        if (
                            ((n = e !== null ? e.memoizedState : null),
                            (a = l.memoizedState),
                            e === null)
                        )
                            if (a === null)
                                if (l.stateNode === null)
                                    if (bl)
                                        l.stateNode = Qv(
                                            l.type,
                                            l.memoizedProps,
                                            t.containerInfo,
                                            l,
                                        );
                                    else {
                                        l: {
                                            ((t = l.type),
                                                (a = l.memoizedProps),
                                                (n = u.ownerDocument || u));
                                            t: switch (t) {
                                                case 'title':
                                                    ((e =
                                                        n.getElementsByTagName(
                                                            'title',
                                                        )[0]),
                                                        (!e ||
                                                            e[pu] ||
                                                            e[El] ||
                                                            e.namespaceURI ===
                                                                atob(
                                                                    'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                                                ) ||
                                                            e.hasAttribute(
                                                                'itemprop',
                                                            )) &&
                                                            ((e =
                                                                n.createElement(
                                                                    t,
                                                                )),
                                                            n.head.insertBefore(
                                                                e,
                                                                n.querySelector(
                                                                    'head > title',
                                                                ),
                                                            )),
                                                        Al(e, t, a),
                                                        (e[El] = l),
                                                        Sl(e),
                                                        (t = e));
                                                    break l;
                                                case 'link':
                                                    if (
                                                        (u = lr(
                                                            'link',
                                                            'href',
                                                            n,
                                                        ).get(
                                                            t + (a.href || ''),
                                                        ))
                                                    ) {
                                                        for (
                                                            i = 0;
                                                            i < u.length;
                                                            i++
                                                        )
                                                            if (
                                                                ((e = u[i]),
                                                                e.getAttribute(
                                                                    'href',
                                                                ) ===
                                                                    (a.href ==
                                                                        null ||
                                                                    a.href ===
                                                                        ''
                                                                        ? null
                                                                        : a.href) &&
                                                                    e.getAttribute(
                                                                        'rel',
                                                                    ) ===
                                                                        (a.rel ==
                                                                        null
                                                                            ? null
                                                                            : a.rel) &&
                                                                    e.getAttribute(
                                                                        'title',
                                                                    ) ===
                                                                        (a.title ==
                                                                        null
                                                                            ? null
                                                                            : a.title) &&
                                                                    e.getAttribute(
                                                                        'crossorigin',
                                                                    ) ===
                                                                        (a.crossOrigin ==
                                                                        null
                                                                            ? null
                                                                            : a.crossOrigin))
                                                            ) {
                                                                u.splice(i, 1);
                                                                break t;
                                                            }
                                                    }
                                                    ((e = n.createElement(t)),
                                                        Al(e, t, a),
                                                        n.head.appendChild(e));
                                                    break;
                                                case 'meta':
                                                    if (
                                                        (u = lr(
                                                            'meta',
                                                            'content',
                                                            n,
                                                        ).get(
                                                            t +
                                                                (a.content ||
                                                                    ''),
                                                        ))
                                                    ) {
                                                        for (
                                                            i = 0;
                                                            i < u.length;
                                                            i++
                                                        )
                                                            if (
                                                                ((e = u[i]),
                                                                e.getAttribute(
                                                                    'content',
                                                                ) ===
                                                                    (a.content ==
                                                                    null
                                                                        ? null
                                                                        : '' +
                                                                          a.content) &&
                                                                    e.getAttribute(
                                                                        'name',
                                                                    ) ===
                                                                        (a.name ==
                                                                        null
                                                                            ? null
                                                                            : a.name) &&
                                                                    e.getAttribute(
                                                                        'property',
                                                                    ) ===
                                                                        (a.property ==
                                                                        null
                                                                            ? null
                                                                            : a.property) &&
                                                                    e.getAttribute(
                                                                        'http-equiv',
                                                                    ) ===
                                                                        (a.httpEquiv ==
                                                                        null
                                                                            ? null
                                                                            : a.httpEquiv) &&
                                                                    e.getAttribute(
                                                                        'charset',
                                                                    ) ===
                                                                        (a.charSet ==
                                                                        null
                                                                            ? null
                                                                            : a.charSet))
                                                            ) {
                                                                u.splice(i, 1);
                                                                break t;
                                                            }
                                                    }
                                                    ((e = n.createElement(t)),
                                                        Al(e, t, a),
                                                        n.head.appendChild(e));
                                                    break;
                                                default:
                                                    throw Error(S(468, t));
                                            }
                                            ((e[El] = l), Sl(e), (t = e));
                                        }
                                        l.stateNode = t;
                                    }
                                else bl || Mo(u, l.type, l.stateNode);
                            else l.stateNode = Pm(u, a, l.memoizedProps);
                        else
                            n !== a
                                ? (n === null
                                      ? ((t = e.stateNode),
                                        t === null ||
                                            w ||
                                            t.parentNode.removeChild(t))
                                      : n.count--,
                                  a === null
                                      ? bl || Mo(u, l.type, l.stateNode)
                                      : Pm(u, a, l.memoizedProps))
                                : a === null &&
                                  l.stateNode !== null &&
                                  of(l, l.memoizedProps, e.memoizedProps);
                    break;
                case 27:
                    (Hl(t, l, a),
                        Bl(l),
                        n & 512 && (w || e === null || Tl(e, e.return)),
                        e !== null &&
                            n & 4 &&
                            of(l, l.memoizedProps, e.memoizedProps));
                    break;
                case 5:
                    if (
                        ((u = Mt),
                        (Mt = !1),
                        Hl(t, l, a),
                        (Mt = u),
                        Bl(l),
                        n & 512 && (w || e === null || Tl(e, e.return)),
                        l.flags & 32)
                    ) {
                        t = l.stateNode;
                        try {
                            (Pe(t, ''), (V = !0));
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    }
                    (n & 4 &&
                        l.stateNode != null &&
                        ((t = l.memoizedProps),
                        of(l, t, e !== null ? e.memoizedProps : t)),
                        n & 1024 && (df = !0));
                    break;
                case 6:
                    if ((Hl(t, l, a), Bl(l), n & 4)) {
                        if (l.stateNode === null) throw Error(S(162));
                        ((t = l.memoizedProps), (a = l.stateNode));
                        try {
                            ((a.nodeValue = t), (V = !0));
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    }
                    break;
                case 3:
                    if (
                        ((V = !1),
                        (pi = null),
                        (u = St),
                        (St = du(t.containerInfo)),
                        Hl(t, l, a),
                        (St = u),
                        Bl(l),
                        n & 4 && e !== null && e.memoizedState.isDehydrated)
                    )
                        try {
                            sn(t.containerInfo);
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    (df && ((df = !1), vv(l)), (V = !1));
                    break;
                case 4:
                    ((n = Mt),
                        (Mt = bl),
                        (e = Yd()),
                        (u = St),
                        (St = du(l.stateNode.containerInfo)),
                        Hl(t, l, a),
                        Bl(l),
                        (St = u),
                        V && jn && (Zi = !0),
                        (V = e),
                        (Mt = n));
                    break;
                case 12:
                    (Hl(t, l, a), Bl(l));
                    break;
                case 31:
                    (Hl(t, l, a),
                        Bl(l),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Iu(l, t))));
                    break;
                case 13:
                    (Hl(t, l, a),
                        Bl(l),
                        l.child.flags & 8192 &&
                            (l.memoizedState !== null) !=
                                (e !== null && e.memoizedState !== null) &&
                            (mc = $l()),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Iu(l, t))));
                    break;
                case 22:
                    ((u = l.memoizedState !== null),
                        (i = e !== null && e.memoizedState !== null));
                    var f = bl,
                        o = w,
                        d = Mt;
                    ((bl = f || u),
                        (Mt = d || u),
                        (w = o || i),
                        Hl(t, l, a),
                        (w = o),
                        (Mt = d),
                        (bl = f),
                        Bl(l),
                        n & 8192 &&
                            ((t = l.stateNode),
                            (t._visibility = u
                                ? t._visibility & -2
                                : t._visibility | 1),
                            !u ||
                                e === null ||
                                i ||
                                bl ||
                                w ||
                                ((t = i || w),
                                (a = bl),
                                (e = w),
                                (bl = u || bl),
                                (w = t),
                                ra(l, 2),
                                (bl = a),
                                (w = e)),
                            (!u && Mt) || so(l, u)),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null &&
                                ((a = t.retryQueue),
                                a !== null &&
                                    ((t.retryQueue = null), Iu(l, a)))));
                    break;
                case 19:
                    (Hl(t, l, a),
                        Bl(l),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Iu(l, t))));
                    break;
                case 30:
                    (n & 512 && (w || e === null || Tl(e, e.return)),
                        (n = Yd()),
                        (u = jn),
                        (i = (a & 335544064) === a),
                        (f = l.memoizedProps),
                        (jn = i && ia(f.default, f.update) !== 'none'),
                        Hl(t, l, a),
                        Bl(l),
                        i && e !== null && V && (l.flags |= 4),
                        (jn = u),
                        (V = n));
                    break;
                case 21:
                    break;
                case 7:
                    (n & 512 && (w || e === null || Tl(e, e.return)),
                        e &&
                            e.stateNode !== null &&
                            (e.stateNode._fragmentFiber = l));
                default:
                    (Hl(t, l, a), Bl(l));
            }
        }
        function Bl(l) {
            var t = l.flags;
            if (t & 2) {
                try {
                    for (var a, e = l.return; e !== null; ) {
                        if (tv(e)) {
                            a = e;
                            break;
                        }
                        e = e.return;
                    }
                    e = null;
                    for (var n = l.return; n !== null; ) {
                        if (ys(n)) {
                            var u = n.stateNode;
                            e === null ? (e = [u]) : e.push(u);
                        }
                        if (vs(n)) break;
                        n = n.return;
                    }
                    var i = e;
                    if (a == null) throw Error(S(160));
                    switch (a.tag) {
                        case 27:
                            var f = a.stateNode,
                                o = sf(l);
                            Xi(l, o, f, i);
                            break;
                        case 5:
                            var d = a.stateNode;
                            a.flags & 32 && (Pe(d, ''), (a.flags &= -33));
                            var g = sf(l);
                            Xi(l, g, d, i);
                            break;
                        case 3:
                        case 4:
                            var p = a.stateNode.containerInfo,
                                m = sf(l);
                            no(l, m, p, i);
                            break;
                        default:
                            throw Error(S(161));
                    }
                } catch (h) {
                    k(l, l.return, h);
                }
                l.flags &= -3;
            }
            t & 4096 && (l.flags &= -4097);
        }
        function vv(l) {
            if (l.subtreeFlags & 1024)
                for (l = l.child; l !== null; ) {
                    var t = l;
                    (vv(t),
                        t.tag === 5 &&
                            t.flags & 1024 &&
                            ((t = t.stateNode),
                            (on = !0),
                            t.reset(),
                            (on = !1)),
                        (l = l.sibling));
                }
        }
        function Oe(l, t) {
            if (t.subtreeFlags & 9270)
                for (t = t.child; t !== null; ) (yv(t, l), (t = t.sibling));
            else iv(t, !1);
        }
        function yv(l, t) {
            var a = l.alternate;
            if (a === null) uo(l, !1);
            else
                switch (l.tag) {
                    case 3:
                        if (((oo = Dt = !1), Mm(), Oe(t, l), !Dt && !Zi)) {
                            if (((l = Ht), l !== null))
                                for (var e = 0; e < l.length; e += 3) {
                                    a = l[e];
                                    var n = l[e + 1];
                                    (Vv(a, l[e + 2]),
                                        (a = a.ownerDocument.documentElement),
                                        a !== null &&
                                            a.animate(
                                                {
                                                    opacity: [0, 0],
                                                    pointerEvents: [
                                                        'none',
                                                        'none',
                                                    ],
                                                },
                                                {
                                                    duration: 0,
                                                    fill: 'forwards',
                                                    pseudoElement:
                                                        '::view-transition-group(' +
                                                        n +
                                                        ')',
                                                },
                                            ));
                                }
                            ((l = t.containerInfo),
                                (l =
                                    l.nodeType === 9
                                        ? l.documentElement
                                        : l.ownerDocument.documentElement),
                                l !== null &&
                                    l.style.viewTransitionName === '' &&
                                    ((l.style.viewTransitionName = 'none'),
                                    l.animate(
                                        {
                                            opacity: [0, 0],
                                            pointerEvents: ['none', 'none'],
                                        },
                                        {
                                            duration: 0,
                                            fill: 'forwards',
                                            pseudoElement:
                                                '::view-transition-group(root)',
                                        },
                                    ),
                                    l.animate(
                                        { width: [0, 0], height: [0, 0] },
                                        {
                                            duration: 0,
                                            fill: 'forwards',
                                            pseudoElement: '::view-transition',
                                        },
                                    )),
                                (oo = !0));
                        }
                        Ht = null;
                        break;
                    case 5:
                        Oe(t, l);
                        break;
                    case 4:
                        ((e = Dt),
                            (Dt = !1),
                            Oe(t, l),
                            Dt && (Zi = !0),
                            (Dt = e));
                        break;
                    case 22:
                        l.memoizedState === null &&
                            (a.memoizedState !== null ? uo(l, !1) : Oe(t, l));
                        break;
                    case 30:
                        ((e = Dt),
                            (n = Mm()),
                            (Dt = !1),
                            Oe(t, l),
                            Dt && (l.flags |= 4));
                        var u = l.memoizedProps,
                            i = l.stateNode;
                        ((t = la(u, i)), (i = la(a.memoizedProps, i)));
                        var f = ia(u.default, u.update);
                        (f === 'none'
                            ? (t = !1)
                            : ((u = a.memoizedState),
                              (a.memoizedState = null),
                              (a = l.child),
                              (jl = 0),
                              (t = hs(l, a, t, i, f, u, !0)),
                              jl !== (u === null ? 0 : u.length) &&
                                  (l.flags |= 32)),
                            (l.flags & 4) !== 0 && t
                                ? (an(l, l.memoizedProps.onUpdate), (Ht = n))
                                : n !== null && (n.push.apply(n, Ht), (Ht = n)),
                            (Dt = (l.flags & 32) !== 0 ? !0 : e));
                        break;
                    default:
                        Oe(t, l);
                }
        }
        function Ut(l, t) {
            if (t.subtreeFlags & 8772)
                for (t = t.child; t !== null; )
                    (cv(l, t.alternate, t), (t = t.sibling));
        }
        function ra(l, t) {
            for (l = l.child; l !== null; ) {
                var a = l,
                    e = t;
                switch (a.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                        (Ya(4, a, a.return), ra(a, e));
                        break;
                    case 1:
                        Tl(a, a.return);
                        var n = a.stateNode;
                        (typeof n.componentWillUnmount == 'function' &&
                            lv(a, a.return, n),
                            ra(a, e));
                        break;
                    case 27:
                        (e & 2) !== 0 &&
                            Wv(a.stateNode, a.type, a.memoizedProps);
                    case 5:
                        (Tl(a, a.return),
                            (a.tag !== 5 && a.tag !== 27) || Fn(a),
                            ra(a, e));
                        break;
                    case 6:
                        Fn(a);
                        break;
                    case 26:
                        (Tl(a, a.return),
                            (n = a.stateNode),
                            a.memoizedState !== null ||
                                n === null ||
                                w ||
                                n.parentNode.removeChild(n),
                            ra(a, e));
                        break;
                    case 22:
                        a.memoizedState === null && ra(a, e);
                        break;
                    case 30:
                        (Tl(a, a.return), ra(a, e));
                        break;
                    case 7:
                        Tl(a, a.return);
                    default:
                        ra(a, e);
                }
                l = l.sibling;
            }
        }
        function pt(l, t, a) {
            for (
                a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child;
                t !== null;
            ) {
                var e = t.alternate,
                    n = l,
                    u = t,
                    i = u.flags,
                    f = (a & 1) !== 0;
                switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                        (pt(n, u, a), Eu(4, u));
                        break;
                    case 1:
                        if (
                            (pt(n, u, a),
                            (e = u),
                            (n = e.stateNode),
                            typeof n.componentDidMount == 'function')
                        )
                            try {
                                n.componentDidMount();
                            } catch (g) {
                                k(e, e.return, g);
                            }
                        if (((e = u), (n = e.updateQueue), n !== null)) {
                            var o = e.stateNode;
                            try {
                                var d = n.shared.hiddenCallbacks;
                                if (d !== null)
                                    for (
                                        n.shared.hiddenCallbacks = null, n = 0;
                                        n < d.length;
                                        n++
                                    )
                                        f0(d[n], o);
                            } catch (g) {
                                k(e, e.return, g);
                            }
                        }
                        (f && i & 64 && P0(u), Rt(u, u.return));
                        break;
                    case 27:
                        (a & 2) !== 0 && av(u);
                    case 5:
                        ((u.tag !== 5 && u.tag !== 27) || Am(u),
                            pt(n, u, a),
                            f && e === null && i & 4 && eo(u),
                            Rt(u, u.return));
                        break;
                    case 6:
                        Am(u);
                        break;
                    case 26:
                        ((o = u.stateNode),
                            u.memoizedState !== null ||
                                o === null ||
                                bl ||
                                Mo(du(o.ownerDocument), u.type, o),
                            pt(n, u, a),
                            f && e === null && i & 4 && eo(u),
                            Rt(u, u.return));
                        break;
                    case 12:
                        pt(n, u, a);
                        break;
                    case 31:
                        (pt(n, u, a), f && i & 4 && dv(n, u));
                        break;
                    case 13:
                        (pt(n, u, a), f && i & 4 && mv(n, u));
                        break;
                    case 22:
                        (u.memoizedState === null && pt(n, u, a),
                            Rt(u, u.return));
                        break;
                    case 30:
                        (pt(n, u, a), Rt(u, u.return));
                        break;
                    case 7:
                        Rt(u, u.return);
                    default:
                        pt(n, u, a);
                }
                t = t.sibling;
            }
        }
        function gs(l, t) {
            var a = null;
            (l !== null &&
                l.memoizedState !== null &&
                l.memoizedState.cachePool !== null &&
                (a = l.memoizedState.cachePool.pool),
                (l = null),
                t.memoizedState !== null &&
                    t.memoizedState.cachePool !== null &&
                    (l = t.memoizedState.cachePool.pool),
                l !== a && (l != null && l.refCount++, a != null && Nu(a)));
        }
        function bs(l, t) {
            ((l = null),
                t.alternate !== null && (l = t.alternate.memoizedState.cache),
                (t = t.memoizedState.cache),
                t !== l && (t.refCount++, l != null && Nu(l)));
        }
        function ft(l, t, a, e) {
            var n = (a & 335544064) === a;
            if (t.subtreeFlags & (n ? 10262 : 10256))
                for (t = t.child; t !== null; )
                    (hv(l, t, a, e), (t = t.sibling));
            else n && uv(t);
        }
        function hv(l, t, a, e) {
            var n = (a & 335544064) === a;
            n &&
                t.alternate === null &&
                t.return !== null &&
                t.return.alternate !== null &&
                yi(t);
            var u = t.flags;
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    (ft(l, t, a, e), u & 2048 && Eu(9, t));
                    break;
                case 1:
                    ft(l, t, a, e);
                    break;
                case 3:
                    (ft(l, t, a, e),
                        n &&
                            oo &&
                            ((l = l.containerInfo),
                            (l =
                                l.nodeType === 9
                                    ? l.body
                                    : l.nodeName === 'HTML'
                                      ? l.ownerDocument.body
                                      : l),
                            l.style.viewTransitionName === 'root' &&
                                (l.style.viewTransitionName = ''),
                            (l = l.ownerDocument.documentElement),
                            l !== null &&
                                l.style.viewTransitionName === 'none' &&
                                (l.style.viewTransitionName = '')),
                        u & 2048 &&
                            ((u = null),
                            t.alternate !== null &&
                                (u = t.alternate.memoizedState.cache),
                            (t = t.memoizedState.cache),
                            t !== u && (t.refCount++, u != null && Nu(u))));
                    break;
                case 12:
                    if (u & 2048) {
                        (ft(l, t, a, e), (u = t.stateNode));
                        try {
                            var i = t.memoizedProps,
                                f = i.id,
                                o = i.onPostCommit;
                            typeof o == 'function' &&
                                o(
                                    f,
                                    t.alternate === null ? 'mount' : 'update',
                                    u.passiveEffectDuration,
                                    -0,
                                );
                        } catch (d) {
                            k(t, t.return, d);
                        }
                    } else ft(l, t, a, e);
                    break;
                case 31:
                    ft(l, t, a, e);
                    break;
                case 13:
                    ft(l, t, a, e);
                    break;
                case 23:
                    break;
                case 22:
                    ((i = t.stateNode),
                        (f = t.alternate),
                        t.memoizedState !== null
                            ? (n &&
                                  f !== null &&
                                  f.memoizedState === null &&
                                  yi(f),
                              i._visibility & 2 ? ft(l, t, a, e) : $n(l, t))
                            : (n &&
                                  f !== null &&
                                  f.memoizedState !== null &&
                                  yi(t),
                              i._visibility & 2
                                  ? ft(l, t, a, e)
                                  : ((i._visibility |= 2),
                                    Ae(
                                        l,
                                        t,
                                        a,
                                        e,
                                        (t.subtreeFlags & 10256) !== 0 || !1,
                                    ))),
                        u & 2048 && gs(f, t));
                    break;
                case 24:
                    (ft(l, t, a, e), u & 2048 && bs(t.alternate, t));
                    break;
                case 30:
                    (n &&
                        ((u = t.alternate),
                        u !== null && (Qt(u.child, !0), Qt(t.child, !0))),
                        ft(l, t, a, e));
                    break;
                default:
                    ft(l, t, a, e);
            }
        }
        function Ae(l, t, a, e, n) {
            for (
                n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
                t !== null;
            ) {
                var u = l,
                    i = t,
                    f = a,
                    o = e,
                    d = i.flags;
                switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                        (Ae(u, i, f, o, n), Eu(8, i));
                        break;
                    case 23:
                        break;
                    case 22:
                        var g = i.stateNode;
                        (i.memoizedState !== null
                            ? g._visibility & 2
                                ? Ae(u, i, f, o, n)
                                : $n(u, i)
                            : ((g._visibility |= 2), Ae(u, i, f, o, n)),
                            n && d & 2048 && gs(i.alternate, i));
                        break;
                    case 24:
                        (Ae(u, i, f, o, n),
                            n && d & 2048 && bs(i.alternate, i));
                        break;
                    default:
                        Ae(u, i, f, o, n);
                }
                t = t.sibling;
            }
        }
        function $n(l, t) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null; ) {
                    var a = l,
                        e = t,
                        n = e.flags;
                    switch (e.tag) {
                        case 22:
                            ($n(a, e), n & 2048 && gs(e.alternate, e));
                            break;
                        case 24:
                            ($n(a, e), n & 2048 && bs(e.alternate, e));
                            break;
                        default:
                            $n(a, e);
                    }
                    t = t.sibling;
                }
        }
        var ka = 8192;
        function wa(l, t, a) {
            if (l.subtreeFlags & ka)
                for (l = l.child; l !== null; ) (gv(l, t, a), (l = l.sibling));
        }
        function gv(l, t, a) {
            switch (l.tag) {
                case 26:
                    (wa(l, t, a),
                        l.flags & ka &&
                            (l.memoizedState !== null
                                ? cb(a, St, l.memoizedState, l.memoizedProps)
                                : ((l = l.stateNode),
                                  (t & 335544128) === t && ar(a, l))));
                    break;
                case 5:
                    (wa(l, t, a),
                        l.flags & ka &&
                            ((l = l.stateNode),
                            (t & 335544128) === t && ar(a, l)));
                    break;
                case 3:
                case 4:
                    var e = St;
                    ((St = du(l.stateNode.containerInfo)),
                        wa(l, t, a),
                        (St = e));
                    break;
                case 22:
                    l.memoizedState === null &&
                        ((e = l.alternate),
                        e !== null && e.memoizedState !== null
                            ? ((e = ka), (ka = 16777216), wa(l, t, a), (ka = e))
                            : wa(l, t, a));
                    break;
                case 30:
                    if (
                        (l.flags & ka) !== 0 &&
                        ((e = l.memoizedProps.name), e != null && e !== 'auto')
                    ) {
                        var n = l.stateNode;
                        ((n.paired = null),
                            kl === null && (kl = new Map()),
                            kl.set(e, n));
                    }
                    wa(l, t, a);
                    break;
                default:
                    wa(l, t, a);
            }
        }
        function bv(l) {
            var t = l.alternate;
            if (t !== null && ((l = t.child), l !== null)) {
                t.child = null;
                do ((t = l.sibling), (l.sibling = null), (l = t));
                while (l !== null);
            }
        }
        function Rn(l) {
            var t = l.deletions;
            if ((l.flags & 16) !== 0) {
                if (t !== null)
                    for (var a = 0; a < t.length; a++) {
                        var e = t[a];
                        ((pl = e), Sv(e, l));
                    }
                bv(l);
            }
            if (l.subtreeFlags & 10256)
                for (l = l.child; l !== null; ) (pv(l), (l = l.sibling));
        }
        function pv(l) {
            switch (l.tag) {
                case 0:
                case 11:
                case 15:
                    (Rn(l), l.flags & 2048 && Ya(9, l, l.return));
                    break;
                case 3:
                    Rn(l);
                    break;
                case 12:
                    Rn(l);
                    break;
                case 22:
                    var t = l.stateNode;
                    l.memoizedState !== null &&
                    t._visibility & 2 &&
                    (l.return === null || l.return.tag !== 13)
                        ? ((t._visibility &= -3), hi(l))
                        : Rn(l);
                    break;
                default:
                    Rn(l);
            }
        }
        function hi(l) {
            var t = l.deletions;
            if ((l.flags & 16) !== 0) {
                if (t !== null)
                    for (var a = 0; a < t.length; a++) {
                        var e = t[a];
                        ((pl = e), Sv(e, l));
                    }
                bv(l);
            }
            for (l = l.child; l !== null; ) {
                switch (((t = l), t.tag)) {
                    case 0:
                    case 11:
                    case 15:
                        (Ya(8, t, t.return), hi(t));
                        break;
                    case 22:
                        ((a = t.stateNode),
                            a._visibility & 2 &&
                                ((a._visibility &= -3), hi(t)));
                        break;
                    default:
                        hi(t);
                }
                l = l.sibling;
            }
        }
        function Sv(l, t) {
            for (; pl !== null; ) {
                var a = pl;
                switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ya(8, a, t);
                        break;
                    case 23:
                    case 22:
                        if (
                            a.memoizedState !== null &&
                            a.memoizedState.cachePool !== null
                        ) {
                            var e = a.memoizedState.cachePool.pool;
                            e != null && e.refCount++;
                        }
                        break;
                    case 24:
                        Nu(a.memoizedState.cache);
                }
                if (((e = a.child), e !== null)) ((e.return = a), (pl = e));
                else
                    l: for (a = l; pl !== null; ) {
                        e = pl;
                        var n = e.sibling,
                            u = e.return;
                        if ((ov(e), e === a)) {
                            pl = null;
                            break l;
                        }
                        if (n !== null) {
                            ((n.return = u), (pl = n));
                            break l;
                        }
                        pl = u;
                    }
            }
        }
        var ng = {
                getCacheForType: function (l) {
                    var t = zl(ml),
                        a = t.data.get(l);
                    return (a === void 0 && ((a = l()), t.data.set(l, a)), a);
                },
                cacheSignal: function () {
                    return zl(ml).controller.signal;
                },
            },
            ug = typeof WeakMap == 'function' ? WeakMap : Map,
            Z = 0,
            W = null,
            j = null,
            Q = 0,
            K = 0,
            wl = null,
            Sa = !1,
            yn = !1,
            ps = !1,
            na = 0,
            ol = 0,
            qa = 0,
            te = 0,
            Li = 0,
            Fl = 0,
            tn = 0,
            Wn = null,
            Gl = null,
            ro = !1,
            mc = 0,
            Nv = 0,
            wi = 1 / 0,
            Ki = null,
            Ma = null,
            cl = 0,
            Tt = null,
            oe = null,
            jt = 0,
            vo = 0,
            yo = null,
            Tv = null,
            ke = null,
            Fe = null,
            $e = null,
            In = 0,
            gi = null;
        function Pl() {
            return (Z & 2) !== 0 && Q !== 0
                ? Q & -Q
                : D.T !== null
                  ? Ns()
                  : _r();
        }
        function Ev() {
            if (Fl === 0)
                if ((Q & 536870912) === 0 || Y) {
                    var l = ju;
                    ((ju <<= 1),
                        (ju & 3932160) === 0 && (ju = 262144),
                        (Fl = l));
                } else Fl = 536870912;
            return ((l = Cl.current), l !== null && (l.flags |= 32), Fl);
        }
        function an(l, t) {
            if (t != null) {
                var a = l.stateNode,
                    e = a.ref;
                (e === null && (e = a.ref = Lv(la(l.memoizedProps, a))),
                    Fe === null && (Fe = []),
                    Fe.push(t.bind(null, e)));
            }
        }
        function Xl(l, t, a) {
            (((l === W && (K === 2 || K === 9)) ||
                l.cancelPendingCommit !== null) &&
                (en(l, 0), Na(l, Q, Fl, !1)),
                bu(l, a),
                ((Z & 2) === 0 || l !== W) &&
                    (l === W &&
                        ((Z & 2) === 0 && (te |= a),
                        ol === 4 && Na(l, Q, Fl, !1)),
                    Vt(l)));
        }
        function zv(l, t, a) {
            if ((Z & 6) !== 0) throw Error(S(327));
            var e =
                    (!a && (t & 127) === 0 && (t & l.expiredLanes) === 0) ||
                    gu(l, t),
                n = e ? fg(l, t) : mf(l, t, !0),
                u = e;
            do {
                if (n === 0) {
                    yn && !e && Na(l, t, 0, !1);
                    break;
                } else {
                    if (((a = l.current.alternate), u && !ig(a))) {
                        ((n = mf(l, t, !1)), (u = !1));
                        continue;
                    }
                    if (n === 2) {
                        if (((u = t), l.errorRecoveryDisabledLanes & u))
                            var i = 0;
                        else
                            ((i = l.pendingLanes & -536870913),
                                (i =
                                    i !== 0
                                        ? i
                                        : i & 536870912
                                          ? 536870912
                                          : 0));
                        if (i !== 0) {
                            t = i;
                            l: {
                                var f = l;
                                n = Wn;
                                var o = f.current.memoizedState.isDehydrated;
                                if (
                                    (o && (en(f, i).flags |= 256),
                                    (i = mf(f, i, !1)),
                                    i !== 2 && i !== 6)
                                ) {
                                    if (ps && !o) {
                                        ((f.errorRecoveryDisabledLanes |= u),
                                            (te |= u),
                                            (n = 4));
                                        break l;
                                    }
                                    ((u = Gl),
                                        (Gl = n),
                                        u !== null &&
                                            (Gl === null
                                                ? (Gl = u)
                                                : Gl.push.apply(Gl, u)));
                                }
                                n = i;
                            }
                            if (((u = !1), n !== 2)) continue;
                        }
                    }
                    if (n === 1) {
                        (en(l, 0), Na(l, t, 0, !0));
                        break;
                    }
                    l: {
                        switch (((e = l), (u = n), u)) {
                            case 0:
                            case 1:
                                throw Error(S(345));
                            case 4:
                                if ((t & 4194048) !== t && (t & 62914560) !== t)
                                    break;
                            case 6:
                                Na(e, t, Fl, !Sa);
                                break l;
                            case 2:
                                Gl = null;
                                break;
                            case 3:
                            case 5:
                                break;
                            default:
                                throw Error(S(329));
                        }
                        if (
                            (t & 62914560) === t &&
                            ((n = mc + 300 - $l()), 10 < n)
                        ) {
                            if ((Na(e, t, Fl, !Sa), Ii(e, 0, !0) !== 0))
                                break l;
                            ((jt = t),
                                (e.timeoutHandle = Es(
                                    Um.bind(
                                        null,
                                        e,
                                        a,
                                        Gl,
                                        Ki,
                                        ro,
                                        t,
                                        Fl,
                                        te,
                                        tn,
                                        Sa,
                                        u,
                                        'Throttled',
                                        -0,
                                        0,
                                    ),
                                    n,
                                )));
                            break l;
                        }
                        Um(e, a, Gl, Ki, ro, t, Fl, te, tn, Sa, u, null, -0, 0);
                    }
                }
                break;
            } while (!0);
            Vt(l);
        }
        function Um(l, t, a, e, n, u, i, f, o, d, g, p, m, h) {
            l.timeoutHandle = -1;
            var T = t.subtreeFlags,
                E = (u & 335544064) === u;
            if (
                ((p = null),
                (E || T & 8192 || (T & 16785408) === 16785408) &&
                    ((p = {
                        stylesheets: null,
                        count: 0,
                        imgCount: 0,
                        imgBytes: 0,
                        suspenseyImages: [],
                        waitingForImages: !0,
                        waitingForViewTransition: !1,
                        unsuspend: xt,
                    }),
                    (kl = null),
                    gv(t, u, p),
                    E &&
                        ((T = p),
                        (E = l.containerInfo),
                        (E = (E.nodeType === 9 ? E : E.ownerDocument)
                            .__reactViewTransition),
                        E != null &&
                            (T.count++,
                            (T.waitingForViewTransition = !0),
                            (T = mu.bind(T)),
                            E.finished.then(T, T))),
                    (T =
                        (u & 62914560) === u
                            ? mc - $l()
                            : (u & 4194048) === u
                              ? Nv - $l()
                              : 0),
                    (T = fb(p, T)),
                    T !== null))
            ) {
                ((jt = u),
                    (l.cancelPendingCommit = T(
                        Hm.bind(
                            null,
                            l,
                            t,
                            u,
                            a,
                            e,
                            n,
                            i,
                            f,
                            o,
                            d,
                            g,
                            p,
                            null,
                            m,
                            h,
                        ),
                    )),
                    Na(l, u, i, !d));
                return;
            }
            Hm(l, t, u, a, e, n, i, f, o, d, g, p);
        }
        function ig(l) {
            for (var t = l; ; ) {
                var a = t.tag;
                if (
                    (a === 0 || a === 11 || a === 15) &&
                    t.flags & 16384 &&
                    ((a = t.updateQueue),
                    a !== null && ((a = a.stores), a !== null))
                )
                    for (var e = 0; e < a.length; e++) {
                        var n = a[e],
                            u = n.getSnapshot;
                        n = n.value;
                        try {
                            if (!lt(u(), n)) return !1;
                        } catch {
                            return !1;
                        }
                    }
                if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
                    ((a.return = t), (t = a));
                else {
                    if (t === l) break;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === l) return !0;
                        t = t.return;
                    }
                    ((t.sibling.return = t.return), (t = t.sibling));
                }
            }
            return !0;
        }
        function Na(l, t, a, e) {
            ((t = Nr(l, t)),
                (t &= ~Li),
                (t &= ~te),
                (l.suspendedLanes |= t),
                (l.pingedLanes &= ~t),
                e && (l.warmLanes |= t),
                (e = l.expirationTimes));
            for (var n = t; 0 < n; ) {
                var u = 31 - Il(n),
                    i = 1 << u;
                ((e[u] = -1), (n &= ~i));
            }
            a !== 0 && Er(l, a, t);
        }
        function rc() {
            return (Z & 6) === 0 ? (zu(0, !1), !1) : !0;
        }
        function Ss() {
            if (j !== null) {
                if (K === 0) var l = j.return;
                else
                    ((l = j),
                        ($t = ve = null),
                        es(l),
                        (we = null),
                        (uu = 0),
                        (l = j));
                for (; l !== null; ) (I0(l.alternate, l), (l = l.return));
                j = null;
            }
        }
        function en(l, t) {
            var a = l.timeoutHandle;
            return (
                a !== -1 && ((l.timeoutHandle = -1), Cg(a)),
                (a = l.cancelPendingCommit),
                a !== null && ((l.cancelPendingCommit = null), a()),
                (jt = 0),
                Ss(),
                (W = l),
                (j = a = Wt(l.current, null)),
                (Q = t),
                (K = 0),
                (wl = null),
                (Sa = !1),
                (yn = gu(l, t)),
                (ps = !1),
                (tn = Fl = Li = te = qa = ol = 0),
                (Gl = Wn = null),
                (ro = !1),
                (na = Nr(l, t)),
                ec(),
                a
            );
        }
        function Ov(l, t) {
            ((B = null),
                (D.H = Gi),
                t === rn || t === ic
                    ? ((t = nm()), (K = 3))
                    : t === Fo
                      ? ((t = nm()), (K = 4))
                      : (K =
                            t === ds
                                ? 8
                                : t !== null &&
                                    typeof t == 'object' &&
                                    typeof t.then == 'function'
                                  ? 6
                                  : 1),
                (wl = t),
                j === null && ((ol = 1), ji(l, rt(t, l.current))));
        }
        function _v() {
            var l = Cl.current;
            return l === null
                ? !0
                : (Q & 4194048) === Q
                  ? Ul === null
                  : (Q & 62914560) === Q || (Q & 536870912) !== 0
                    ? l === Ul
                    : !1;
        }
        function Av() {
            var l = D.H;
            return ((D.H = Gi), l === null ? Gi : l);
        }
        function Cv() {
            var l = D.A;
            return ((D.A = ng), l);
        }
        function Ji() {
            ((ol = 4),
                Sa || ((Q & 4194048) !== Q && Cl.current !== null) || (yn = !0),
                ((qa & 134217727) === 0 && (te & 134217727) === 0) ||
                    W === null ||
                    Na(W, Q, Fl, !1));
        }
        function mf(l, t, a) {
            var e = Z;
            Z |= 2;
            var n = Av(),
                u = Cv();
            ((W !== l || Q !== t) && ((Ki = null), en(l, t)), (t = !1));
            var i = ol;
            l: do
                try {
                    if (K !== 0 && j !== null) {
                        var f = j,
                            o = wl;
                        switch (K) {
                            case 8:
                                (Ss(), (i = 6));
                                break l;
                            case 3:
                            case 2:
                            case 9:
                            case 6:
                                Cl.current === null && (t = !0);
                                var d = K;
                                if (
                                    ((K = 0),
                                    (wl = null),
                                    Qe(l, f, o, d),
                                    a && yn)
                                ) {
                                    i = 0;
                                    break l;
                                }
                                break;
                            default:
                                ((d = K), (K = 0), (wl = null), Qe(l, f, o, d));
                        }
                    }
                    (cg(), (i = ol));
                    break;
                } catch (g) {
                    Ov(l, g);
                }
            while (!0);
            return (
                t && l.shellSuspendCounter++,
                ($t = ve = null),
                (Z = e),
                (D.H = n),
                (D.A = u),
                j === null && ((W = null), (Q = 0), ec()),
                i
            );
        }
        function cg() {
            for (; j !== null; ) Mv(j);
        }
        function fg(l, t) {
            var a = Z;
            Z |= 2;
            var e = Av(),
                n = Cv();
            W !== l || Q !== t
                ? ((Ki = null), (wi = $l() + 500), en(l, t))
                : (yn = gu(l, t));
            l: do
                try {
                    if (K !== 0 && j !== null) {
                        t = j;
                        var u = wl;
                        t: switch (K) {
                            case 1:
                                ((K = 0), (wl = null), Qe(l, t, u, 1));
                                break;
                            case 2:
                            case 9:
                                if (em(u)) {
                                    ((K = 0), (wl = null), Rm(t));
                                    break;
                                }
                                ((t = function () {
                                    ((K !== 2 && K !== 9) || W !== l || (K = 7),
                                        Vt(l));
                                }),
                                    u.then(t, t));
                                break l;
                            case 3:
                                K = 7;
                                break l;
                            case 4:
                                K = 5;
                                break l;
                            case 7:
                                em(u)
                                    ? ((K = 0), (wl = null), Rm(t))
                                    : ((K = 0), (wl = null), Qe(l, t, u, 7));
                                break;
                            case 5:
                                var i = null;
                                switch (j.tag) {
                                    case 26:
                                        i = j.memoizedState;
                                    case 5:
                                    case 27:
                                        var f = j;
                                        if (i ? ly(i) : f.stateNode.complete) {
                                            ((K = 0), (wl = null));
                                            var o = f.sibling;
                                            if (o !== null) j = o;
                                            else {
                                                var d = f.return;
                                                d !== null
                                                    ? ((j = d), vc(d))
                                                    : (j = null);
                                            }
                                            break t;
                                        }
                                }
                                ((K = 0), (wl = null), Qe(l, t, u, 5));
                                break;
                            case 6:
                                ((K = 0), (wl = null), Qe(l, t, u, 6));
                                break;
                            case 8:
                                (Ss(), (ol = 6));
                                break l;
                            default:
                                throw Error(S(462));
                        }
                    }
                    og();
                    break;
                } catch (g) {
                    Ov(l, g);
                }
            while (!0);
            return (
                ($t = ve = null),
                (D.H = e),
                (D.A = n),
                (Z = a),
                j !== null ? 0 : ((W = null), (Q = 0), ec(), ol)
            );
        }
        function og() {
            for (; j !== null && !_1(); ) Mv(j);
        }
        function Mv(l) {
            var t = W0(l.alternate, l, na);
            ((l.memoizedProps = l.pendingProps), t === null ? vc(l) : (j = t));
        }
        function Rm(l) {
            var t = l,
                a = t.alternate;
            switch (t.tag) {
                case 15:
                case 0:
                    t = Sm(a, t, t.pendingProps, t.type, void 0, Q);
                    break;
                case 11:
                    t = Sm(a, t, t.pendingProps, t.type.render, t.ref, Q);
                    break;
                case 5:
                    es(t);
                    var e = t;
                    e === Nl &&
                        (Y
                            ? (Ui(e),
                              e.tag === 5 &&
                                  e.stateNode != null &&
                                  (tl = e.stateNode))
                            : (Ui(e), (Y = !0)));
                default:
                    (I0(a, t), (t = j = Pr(t, na)), (t = W0(a, t, na)));
            }
            ((l.memoizedProps = l.pendingProps), t === null ? vc(l) : (j = t));
        }
        function Qe(l, t, a, e) {
            (($t = ve = null), es(t), (we = null), (uu = 0));
            var n = t.return;
            try {
                if ($h(l, n, t, a, Q)) {
                    ((ol = 1), ji(l, rt(a, l.current)), (j = null));
                    return;
                }
            } catch (u) {
                if (n !== null) throw ((j = n), u);
                ((ol = 1), ji(l, rt(a, l.current)), (j = null));
                return;
            }
            t.flags & 32768
                ? (Y || e === 1
                      ? (l = !0)
                      : yn || (Q & 536870912) !== 0
                        ? (l = !1)
                        : ((Sa = l = !0),
                          (e === 2 || e === 9 || e === 3 || e === 6) &&
                              ((e = Cl.current),
                              e !== null &&
                                  e.tag === 13 &&
                                  (e.flags |= 16384))),
                  Dv(t, l))
                : vc(t);
        }
        function vc(l) {
            var t = l;
            do {
                if ((t.flags & 32768) !== 0) {
                    Dv(t, Sa);
                    return;
                }
                l = t.return;
                var a = lg(t.alternate, t, na);
                if (a !== null) {
                    j = a;
                    return;
                }
                if (((t = t.sibling), t !== null)) {
                    j = t;
                    return;
                }
                j = t = l;
            } while (t !== null);
            ol === 0 && (ol = 5);
        }
        function Dv(l, t) {
            do {
                var a = tg(l.alternate, l);
                if (a !== null) {
                    ((a.flags &= 32767), (j = a));
                    return;
                }
                if (
                    ((a = l.return),
                    a !== null &&
                        ((a.flags |= 32768),
                        (a.subtreeFlags = 0),
                        (a.deletions = null)),
                    !t && ((l = l.sibling), l !== null))
                ) {
                    j = l;
                    return;
                }
                j = l = a;
            } while (l !== null);
            ((ol = 6), (j = null));
        }
        function Hm(l, t, a, e, n, u, i, f, o, d, g, p) {
            l.cancelPendingCommit = null;
            do yc();
            while (cl !== 0);
            if ((Z & 6) !== 0) throw Error(S(327));
            if (t !== null) {
                if (t === l.current) throw Error(S(177));
                (l === W && ((j = W = null), (Q = 0)),
                    (oe = t),
                    (Tt = l),
                    (jt = a),
                    (yo = n),
                    (Tv = e),
                    sg(l, t, a, i, f, o, p));
            }
        }
        function sg(l, t, a, e, n, u, i) {
            var f = t.lanes | t.childLanes;
            if (
                ((vo = f),
                (f |= Zo),
                Y1(l, a, f, e, n, u),
                (Fe = null),
                (a & 335544064) === a
                    ? (($e = Gh(l)), (e = 10262))
                    : (($e = null), (e = 10256)),
                (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0
                    ? ((l.callbackNode = null),
                      (l.callbackPriority = 0),
                      hg(_i, function () {
                          return (po(), null);
                      }))
                    : ((l.callbackNode = null), (l.callbackPriority = 0)),
                (Vi = !1),
                (e = (t.flags & 13878) !== 0),
                (t.subtreeFlags & 13878) !== 0 || e)
            ) {
                ((e = D.T),
                    (D.T = null),
                    (n = L.p),
                    (L.p = 2),
                    (u = Z),
                    (Z |= 4));
                try {
                    ag(l, t, a);
                } finally {
                    ((Z = u), (L.p = n), (D.T = e));
                }
            }
            ((cl = 1),
                Vi
                    ? (ke = Bg(
                          i,
                          l.containerInfo,
                          $e,
                          ho,
                          go,
                          mg,
                          bo,
                          po,
                          dg,
                          null,
                          null,
                      ))
                    : (ho(), go(), bo()));
        }
        function dg(l) {
            if (cl !== 0) {
                var t = Tt.onRecoverableError;
                t(l, { componentStack: null });
            }
        }
        function mg() {
            cl === 3 && ((cl = 0), yv(oe, Tt), (cl = 4));
        }
        function ho() {
            if (cl === 1) {
                cl = 0;
                var l = Tt,
                    t = oe,
                    a = jt,
                    e = (t.flags & 13878) !== 0;
                if ((t.subtreeFlags & 13878) !== 0 || e) {
                    ((e = D.T), (D.T = null));
                    var n = L.p;
                    L.p = 2;
                    var u = Z;
                    Z |= 4;
                    try {
                        ((jn = Zi = !1), rv(t, l, a), (a = Eo));
                        var i = wr(l.containerInfo),
                            f = a.focusedElem,
                            o = a.selectionRange;
                        if (
                            i !== f &&
                            f &&
                            f.ownerDocument &&
                            Lr(f.ownerDocument.documentElement, f)
                        ) {
                            if (o !== null && Vo(f)) {
                                var d = o.start,
                                    g = o.end;
                                if (
                                    (g === void 0 && (g = d),
                                    'selectionStart' in f)
                                )
                                    ((f.selectionStart = d),
                                        (f.selectionEnd = Math.min(
                                            g,
                                            f.value.length,
                                        )));
                                else {
                                    var p = f.ownerDocument || document,
                                        m = (p && p.defaultView) || window;
                                    if (m.getSelection) {
                                        var h = m.getSelection(),
                                            T = f.textContent.length,
                                            E = Math.min(o.start, T),
                                            U =
                                                o.end === void 0
                                                    ? E
                                                    : Math.min(o.end, T);
                                        !h.extend &&
                                            E > U &&
                                            ((i = U), (U = E), (E = i));
                                        var r = Fd(f, E),
                                            s = Fd(f, U);
                                        if (
                                            r &&
                                            s &&
                                            (h.rangeCount !== 1 ||
                                                h.anchorNode !== r.node ||
                                                h.anchorOffset !== r.offset ||
                                                h.focusNode !== s.node ||
                                                h.focusOffset !== s.offset)
                                        ) {
                                            var y = p.createRange();
                                            (y.setStart(r.node, r.offset),
                                                h.removeAllRanges(),
                                                E > U
                                                    ? (h.addRange(y),
                                                      h.extend(
                                                          s.node,
                                                          s.offset,
                                                      ))
                                                    : (y.setEnd(
                                                          s.node,
                                                          s.offset,
                                                      ),
                                                      h.addRange(y)));
                                        }
                                    }
                                }
                            }
                            for (p = [], h = f; (h = h.parentNode); )
                                h.nodeType === 1 &&
                                    p.push({
                                        element: h,
                                        left: h.scrollLeft,
                                        top: h.scrollTop,
                                    });
                            for (
                                typeof f.focus == 'function' && f.focus(),
                                    f = 0;
                                f < p.length;
                                f++
                            ) {
                                var b = p[f];
                                ((b.element.scrollLeft = b.left),
                                    (b.element.scrollTop = b.top));
                            }
                        }
                        ((on = !!To), (Eo = To = null));
                    } finally {
                        ((Z = u), (L.p = n), (D.T = e));
                    }
                }
                ((l.current = t), (cl = 2));
            }
        }
        function go() {
            if (cl === 2) {
                cl = 0;
                var l = Tt,
                    t = oe,
                    a = (t.flags & 8772) !== 0;
                if ((t.subtreeFlags & 8772) !== 0 || a) {
                    ((a = D.T), (D.T = null));
                    var e = L.p;
                    L.p = 2;
                    var n = Z;
                    Z |= 4;
                    try {
                        cv(l, t.alternate, t);
                    } finally {
                        ((Z = n), (L.p = e), (D.T = a));
                    }
                }
                cl = 3;
            }
        }
        function bo() {
            if (cl === 4 || cl === 3) {
                cl = 0;
                var l = ke;
                ((ke = null), A1());
                var t = Tt,
                    a = oe,
                    e = jt,
                    n = Tv,
                    u = (e & 335544064) === e ? 10262 : 10256;
                if (
                    ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0
                        ? (cl = 5)
                        : ((cl = 0), (oe = Tt = null), Uv(t, t.pendingLanes)),
                    (u = t.pendingLanes),
                    u === 0 && (Ma = null),
                    Yo(e),
                    (a = a.stateNode),
                    Wl && typeof Wl.onCommitFiberRoot == 'function')
                )
                    try {
                        Wl.onCommitFiberRoot(
                            hu,
                            a,
                            void 0,
                            (a.current.flags & 128) === 128,
                        );
                    } catch {}
                if (n !== null) {
                    ((a = D.T), (u = L.p), (L.p = 2), (D.T = null));
                    try {
                        for (
                            var i = t.onRecoverableError, f = 0;
                            f < n.length;
                            f++
                        ) {
                            var o = n[f];
                            i(o.value, { componentStack: o.stack });
                        }
                    } finally {
                        ((D.T = a), (L.p = u));
                    }
                }
                if (
                    ((n = Fe),
                    (i = $e),
                    ($e = null),
                    n !== null &&
                        ((Fe = null), i === null && (i = []), l !== null))
                )
                    for (o = 0; o < n.length; o++)
                        ((a = (0, n[o])(i)),
                            a !== void 0 && l.finished.finally(a));
                ((jt & 3) !== 0 && yc(),
                    Vt(t),
                    (u = t.pendingLanes),
                    (e & 261930) !== 0 && (u & 42) !== 0
                        ? t === gi
                            ? In++
                            : ((In = 0), (gi = t))
                        : ((In = 0), (gi = null)),
                    zu(0, !1));
            }
        }
        function Uv(l, t) {
            (l.pooledCacheLanes &= t) === 0 &&
                ((t = l.pooledCache),
                t != null && ((l.pooledCache = null), Nu(t)));
        }
        function yc() {
            return (
                ke !== null && (ke.skipTransition(), (ke = null)),
                ho(),
                go(),
                bo(),
                po()
            );
        }
        function po() {
            if (cl !== 5) return !1;
            var l = Tt,
                t = vo;
            vo = 0;
            var a = Yo(jt),
                e = D.T,
                n = L.p;
            try {
                ((L.p = 32 > a ? 32 : a), (D.T = null), (a = yo), (yo = null));
                var u = Tt,
                    i = jt;
                if (((cl = 0), (oe = Tt = null), (jt = 0), (Z & 6) !== 0))
                    throw Error(S(331));
                var f = Z;
                if (
                    ((Z |= 4),
                    pv(u.current),
                    hv(u, u.current, i, a),
                    (Z = f),
                    zu(0, !1),
                    Wl && typeof Wl.onPostCommitFiberRoot == 'function')
                )
                    try {
                        Wl.onPostCommitFiberRoot(hu, u);
                    } catch {}
                return !0;
            } finally {
                ((L.p = n), (D.T = e), Uv(l, t));
            }
        }
        function Bm(l, t, a) {
            ((t = rt(a, t)),
                (t = Wf(l.stateNode, t, 2)),
                (l = _a(l, t, 2)),
                l !== null && (bu(l, 2), Vt(l)));
        }
        function k(l, t, a) {
            if (l.tag === 3) Bm(l, l, a);
            else
                for (; t !== null; ) {
                    if (t.tag === 3) {
                        Bm(t, l, a);
                        break;
                    } else if (t.tag === 1) {
                        var e = t.stateNode;
                        if (
                            typeof t.type.getDerivedStateFromError ==
                                'function' ||
                            (typeof e.componentDidCatch == 'function' &&
                                (Ma === null || !Ma.has(e)))
                        ) {
                            ((l = rt(a, l)),
                                (a = K0(2)),
                                (e = _a(t, a, 2)),
                                e !== null &&
                                    (J0(a, e, t, l), bu(e, 2), Vt(e)));
                            break;
                        }
                    }
                    t = t.return;
                }
        }
        function rf(l, t, a) {
            var e = l.pingCache;
            if (e === null) {
                e = l.pingCache = new ug();
                var n = new Set();
                e.set(t, n);
            } else
                ((n = e.get(t)),
                    n === void 0 && ((n = new Set()), e.set(t, n)));
            n.has(a) ||
                ((ps = !0),
                n.add(a),
                (l = rg.bind(null, l, t, a)),
                t.then(l, l));
        }
        function rg(l, t, a) {
            var e = l.pingCache;
            (e !== null && e.delete(t),
                (l.pingedLanes |= l.suspendedLanes & a),
                (l.warmLanes &= ~a),
                W === l &&
                    (Q & a) === a &&
                    ((ol === 4 ||
                        (ol === 3 &&
                            (Q & 62914560) === Q &&
                            300 > $l() - mc)) &&
                    (Z & 2) === 0
                        ? en(l, 0)
                        : (Li |= a),
                    tn === Q && (tn = 0)),
                Vt(l));
        }
        function Rv(l, t) {
            (t === 0 && (t = Tr()),
                (l = re(l, t)),
                l !== null && (bu(l, t), Vt(l)));
        }
        function vg(l) {
            var t = l.memoizedState,
                a = 0;
            (t !== null && (a = t.retryLane), Rv(l, a));
        }
        function yg(l, t) {
            var a = 0;
            switch (l.tag) {
                case 31:
                case 13:
                    var e = l.stateNode,
                        n = l.memoizedState;
                    n !== null && (a = n.retryLane);
                    break;
                case 19:
                    e = l.stateNode;
                    break;
                case 22:
                    e = l.stateNode._retryCache;
                    break;
                default:
                    throw Error(S(314));
            }
            (e !== null && e.delete(t), Rv(l, a));
        }
        function hg(l, t) {
            return Bo(l, t);
        }
        var nn = null,
            Ce = null,
            So = !1,
            ki = !1,
            vf = !1,
            Ta = 0;
        function Vt(l) {
            (l !== Ce &&
                l.next === null &&
                (Ce === null ? (nn = Ce = l) : (Ce = Ce.next = l)),
                (ki = !0),
                So || ((So = !0), bg()));
        }
        function zu(l, t) {
            if (!vf && ki) {
                vf = !0;
                do
                    for (var a = !1, e = nn; e !== null; ) {
                        if (!t)
                            if (l !== 0) {
                                var n = e.pendingLanes;
                                if (n === 0) var u = 0;
                                else {
                                    var i = e.suspendedLanes,
                                        f = e.pingedLanes;
                                    ((u = (1 << (31 - Il(42 | l) + 1)) - 1),
                                        (u &= n & ~(i & ~f)),
                                        (u =
                                            u & 201326741
                                                ? (u & 201326741) | 1
                                                : u
                                                  ? u | 2
                                                  : 0));
                                }
                                u !== 0 && ((a = !0), xm(e, u));
                            } else
                                ((u = Q),
                                    (u = Ii(
                                        e,
                                        e === W ? u : 0,
                                        e.cancelPendingCommit !== null ||
                                            e.timeoutHandle !== -1,
                                    )),
                                    (u & 3) === 0 ||
                                        gu(e, u) ||
                                        ((a = !0), xm(e, u)));
                        e = e.next;
                    }
                while (a);
                vf = !1;
            }
        }
        function gg() {
            Hv();
        }
        function Hv() {
            ki = So = !1;
            var l = 0;
            Ta !== 0 && Ag() && (l = Ta);
            for (var t = $l(), a = null, e = nn; e !== null; ) {
                var n = e.next,
                    u = Bv(e, t);
                (u === 0
                    ? ((e.next = null),
                      a === null ? (nn = n) : (a.next = n),
                      n === null && (Ce = a))
                    : ((a = e), (l !== 0 || (u & 3) !== 0) && (ki = !0)),
                    (e = n));
            }
            ((cl !== 0 && cl !== 5) || zu(l, !1), Ta !== 0 && (Ta = 0));
        }
        function Bv(l, t) {
            for (
                var a = l.suspendedLanes,
                    e = l.pingedLanes,
                    n = l.expirationTimes,
                    u = l.pendingLanes & -62914561;
                0 < u;
            ) {
                var i = 31 - Il(u),
                    f = 1 << i,
                    o = n[i];
                (o === -1
                    ? ((f & a) === 0 || (f & e) !== 0) && (n[i] = x1(f, t))
                    : o <= t && (l.expiredLanes |= f),
                    (u &= ~f));
            }
            if (
                ((t = W),
                (a = Q),
                (a = Ii(
                    l,
                    l === t ? a : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                )),
                (e = l.callbackNode),
                a === 0 ||
                    (l === t && (K === 2 || K === 9)) ||
                    l.cancelPendingCommit !== null)
            )
                return (
                    e !== null && e !== null && wc(e),
                    (l.callbackNode = null),
                    (l.callbackPriority = 0)
                );
            if ((a & 3) === 0 || gu(l, a)) {
                if (((t = a & -a), t === l.callbackPriority)) return t;
                switch ((e !== null && wc(e), Yo(a))) {
                    case 2:
                    case 8:
                        a = pr;
                        break;
                    case 32:
                        a = _i;
                        break;
                    case 268435456:
                        a = Sr;
                        break;
                    default:
                        a = _i;
                }
                return (
                    (e = xv.bind(null, l)),
                    (a = Bo(a, e)),
                    (l.callbackPriority = t),
                    (l.callbackNode = a),
                    t
                );
            }
            return (
                e !== null && e !== null && wc(e),
                (l.callbackPriority = 2),
                (l.callbackNode = null),
                2
            );
        }
        function xv(l, t) {
            if (cl !== 0 && cl !== 5)
                return (
                    (l.callbackNode = null),
                    (l.callbackPriority = 0),
                    null
                );
            var a = l.callbackNode;
            if (yc() && l.callbackNode !== a) return null;
            var e = Q;
            return (
                (e = Ii(
                    l,
                    l === W ? e : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                )),
                e === 0
                    ? null
                    : (zv(l, e, t),
                      Bv(l, $l()),
                      l.callbackNode != null && l.callbackNode === a
                          ? xv.bind(null, l)
                          : null)
            );
        }
        function xm(l, t) {
            if (yc()) return null;
            zv(l, t, !0);
        }
        function bg() {
            Mg(function () {
                (Z & 6) !== 0 ? Bo(br, gg) : Hv();
            });
        }
        function Ns() {
            if (Ta === 0) {
                var l = ue;
                (l === 0 &&
                    ((l = Gu), (Gu <<= 1), (Gu & 261888) === 0 && (Gu = 256)),
                    (Ta = l));
            }
            return Ta;
        }
        function Ym(l) {
            return l == null || typeof l == 'symbol' || typeof l == 'boolean'
                ? null
                : typeof l == 'function'
                  ? l
                  : ui(l);
        }
        function pg(l, t, a, e, n) {
            if (t === 'submit' && a && a.stateNode === n) {
                var u = Ym((n[Zl] || null).action),
                    i = e.submitter;
                i &&
                    ((t = (t = i[Zl] || null)
                        ? Ym(t.formAction)
                        : i.getAttribute('formAction')),
                    t !== null && ((u = t), (i = null)));
                var f = new lc('action', 'action', null, e, n);
                l.push({
                    event: f,
                    listeners: [
                        {
                            instance: null,
                            listener: function () {
                                if (e.defaultPrevented) {
                                    if (Ta !== 0) {
                                        var o = new FormData(n, i);
                                        Ff(
                                            a,
                                            {
                                                pending: !0,
                                                data: o,
                                                method: n.method,
                                                action: u,
                                            },
                                            null,
                                            o,
                                        );
                                    }
                                } else
                                    typeof u == 'function' &&
                                        (f.preventDefault(),
                                        (o = new FormData(n, i)),
                                        Ff(
                                            a,
                                            {
                                                pending: !0,
                                                data: o,
                                                method: n.method,
                                                action: u,
                                            },
                                            u,
                                            o,
                                        ));
                            },
                            currentTarget: n,
                        },
                    ],
                });
            }
        }
        for (Pu = 0; Pu < Gf.length; Pu++)
            ((li = Gf[Pu]),
                (qm = li.toLowerCase()),
                (Gm = li[0].toUpperCase() + li.slice(1)),
                Et(qm, 'on' + Gm));
        var li, qm, Gm, Pu;
        Et(Jr, 'onAnimationEnd');
        Et(kr, 'onAnimationIteration');
        Et(Fr, 'onAnimationStart');
        Et('dblclick', 'onDoubleClick');
        Et('focusin', 'onFocus');
        Et('focusout', 'onBlur');
        Et(Dh, 'onTransitionRun');
        Et(Uh, 'onTransitionStart');
        Et(Rh, 'onTransitionCancel');
        Et($r, 'onTransitionEnd');
        Ie('onMouseEnter', ['mouseout', 'mouseover']);
        Ie('onMouseLeave', ['mouseout', 'mouseover']);
        Ie('onPointerEnter', ['pointerout', 'pointerover']);
        Ie('onPointerLeave', ['pointerout', 'pointerover']);
        de(
            'onChange',
            'change click focusin focusout input keydown keyup selectionchange'.split(
                ' ',
            ),
        );
        de(
            'onSelect',
            'focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange'.split(
                ' ',
            ),
        );
        de('onBeforeInput', [
            'compositionend',
            'keypress',
            'textInput',
            'paste',
        ]);
        de(
            'onCompositionEnd',
            'compositionend focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        de(
            'onCompositionStart',
            'compositionstart focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        de(
            'onCompositionUpdate',
            'compositionupdate focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        var fu =
                'abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting'.split(
                    ' ',
                ),
            Sg = new Set(
                'beforetoggle cancel close invalid load scroll scrollend toggle'
                    .split(' ')
                    .concat(fu),
            );
        function Yv(l, t) {
            t = (t & 4) !== 0;
            for (var a = 0; a < l.length; a++) {
                var e = l[a],
                    n = e.event;
                e = e.listeners;
                l: {
                    var u = void 0;
                    if (t)
                        for (var i = e.length - 1; 0 <= i; i--) {
                            var f = e[i],
                                o = f.instance,
                                d = f.currentTarget;
                            if (
                                ((f = f.listener),
                                o !== u && n.isPropagationStopped())
                            )
                                break l;
                            ((u = f), (n.currentTarget = d));
                            try {
                                u(n);
                            } catch (g) {
                                Ci(g);
                            }
                            ((n.currentTarget = null), (u = o));
                        }
                    else
                        for (i = 0; i < e.length; i++) {
                            if (
                                ((f = e[i]),
                                (o = f.instance),
                                (d = f.currentTarget),
                                (f = f.listener),
                                o !== u && n.isPropagationStopped())
                            )
                                break l;
                            ((u = f), (n.currentTarget = d));
                            try {
                                u(n);
                            } catch (g) {
                                Ci(g);
                            }
                            ((n.currentTarget = null), (u = o));
                        }
                }
            }
        }
        function G(l, t) {
            var a = t[Rd];
            a === void 0 && (a = t[Rd] = new Set());
            var e = l + '__bubble';
            a.has(e) || (qv(t, l, 2, !1), a.add(e));
        }
        function yf(l, t, a) {
            var e = 0;
            (t && (e |= 4), qv(a, l, e, t));
        }
        var ti = '_reactListening' + Math.random().toString(36).slice(2);
        function Ts(l) {
            if (!l[ti]) {
                ((l[ti] = !0),
                    Cr.forEach(function (a) {
                        a !== 'selectionchange' &&
                            (Sg.has(a) || yf(a, !1, l), yf(a, !0, l));
                    }));
                var t = l.nodeType === 9 ? l : l.ownerDocument;
                t === null ||
                    t[ti] ||
                    ((t[ti] = !0), yf('selectionchange', !1, t));
            }
        }
        function qv(l, t, a, e) {
            switch (cy(t)) {
                case 2:
                    var n = mb;
                    break;
                case 8:
                    n = rb;
                    break;
                default:
                    n = Ms;
            }
            ((a = n.bind(null, t, a, l)),
                (n = void 0),
                !Bf ||
                    (t !== 'touchstart' &&
                        t !== 'touchmove' &&
                        t !== 'wheel') ||
                    (n = !0),
                e
                    ? n !== void 0
                        ? l.addEventListener(t, a, { capture: !0, passive: n })
                        : l.addEventListener(t, a, !0)
                    : n !== void 0
                      ? l.addEventListener(t, a, { passive: n })
                      : l.addEventListener(t, a, !1));
        }
        function hf(l, t, a, e, n) {
            var u = e;
            if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
                l: for (;;) {
                    if (e === null) return;
                    var i = e.tag;
                    if (i === 3 || i === 4) {
                        var f = e.stateNode.containerInfo;
                        if (f === n) break;
                        if (i === 4)
                            for (i = e.return; i !== null; ) {
                                var o = i.tag;
                                if (
                                    (o === 3 || o === 4) &&
                                    i.stateNode.containerInfo === n
                                )
                                    return;
                                i = i.return;
                            }
                        for (; f !== null; ) {
                            if (((i = Fa(f)), i === null)) return;
                            if (
                                ((o = i.tag),
                                o === 5 || o === 6 || o === 26 || o === 27)
                            ) {
                                e = u = i;
                                continue l;
                            }
                            f = f.parentNode;
                        }
                    }
                    e = e.return;
                }
            Yr(function () {
                var d = u,
                    g = Go(a),
                    p = [];
                l: {
                    var m = Wr.get(l);
                    if (m !== void 0) {
                        var h = lc,
                            T = l;
                        switch (l) {
                            case 'keypress':
                                if (ci(a) === 0) break l;
                            case 'keydown':
                            case 'keyup':
                                h = ih;
                                break;
                            case 'focusin':
                                ((T = 'focus'), (h = Wc));
                                break;
                            case 'focusout':
                                ((T = 'blur'), (h = Wc));
                                break;
                            case 'beforeblur':
                            case 'afterblur':
                                h = Wc;
                                break;
                            case 'click':
                                if (a.button === 2) break l;
                            case 'auxclick':
                            case 'dblclick':
                            case 'mousedown':
                            case 'mousemove':
                            case 'mouseup':
                            case 'mouseout':
                            case 'mouseover':
                            case 'contextmenu':
                                h = Qd;
                                break;
                            case 'drag':
                            case 'dragend':
                            case 'dragenter':
                            case 'dragexit':
                            case 'dragleave':
                            case 'dragover':
                            case 'dragstart':
                            case 'drop':
                                h = k1;
                                break;
                            case 'touchcancel':
                            case 'touchend':
                            case 'touchmove':
                            case 'touchstart':
                                h = dh;
                                break;
                            case Jr:
                            case kr:
                            case Fr:
                                h = W1;
                                break;
                            case $r:
                                h = rh;
                                break;
                            case 'scroll':
                            case 'scrollend':
                                h = K1;
                                break;
                            case 'wheel':
                                h = yh;
                                break;
                            case 'copy':
                            case 'cut':
                            case 'paste':
                                h = P1;
                                break;
                            case 'gotpointercapture':
                            case 'lostpointercapture':
                            case 'pointercancel':
                            case 'pointerdown':
                            case 'pointermove':
                            case 'pointerout':
                            case 'pointerover':
                            case 'pointerup':
                                h = Vd;
                                break;
                            case 'submit':
                                h = oh;
                                break;
                            case 'toggle':
                            case 'beforetoggle':
                                h = gh;
                        }
                        var E = (t & 4) !== 0,
                            U = !E && (l === 'scroll' || l === 'scrollend'),
                            r = E ? (m !== null ? m + 'Capture' : null) : m;
                        E = [];
                        for (var s = d, y; s !== null; ) {
                            var b = s;
                            if (
                                ((y = b.stateNode),
                                (b = b.tag),
                                (b !== 5 && b !== 26 && b !== 27) ||
                                    y === null ||
                                    r === null ||
                                    ((b = lu(s, r)),
                                    b != null && E.push(ou(s, b, y))),
                                U)
                            )
                                break;
                            s = s.return;
                        }
                        0 < E.length &&
                            ((m = new h(m, T, null, a, g)),
                            p.push({ event: m, listeners: E }));
                    }
                }
                if ((t & 7) === 0) {
                    l: {
                        if (
                            ((h = l === 'mouseover' || l === 'pointerover'),
                            (m = l === 'mouseout' || l === 'pointerout'),
                            h &&
                                a !== Hf &&
                                (T = a.relatedTarget || a.fromElement) &&
                                (Fa(T) || T[dn]))
                        )
                            break l;
                        (m || h) &&
                            ((T =
                                g.window === g
                                    ? g
                                    : (h = g.ownerDocument)
                                      ? h.defaultView || h.parentWindow
                                      : window),
                            m
                                ? ((h = a.relatedTarget || a.toElement),
                                  (m = d),
                                  (h = h ? Fa(h) : null),
                                  h !== null &&
                                      ((U = yu(h)),
                                      (E = h.tag),
                                      h !== U ||
                                          (E !== 5 && E !== 27 && E !== 6)) &&
                                      (h = null))
                                : ((m = null), (h = d)),
                            m !== h &&
                                ((E = Qd),
                                (b = 'onMouseLeave'),
                                (r = 'onMouseEnter'),
                                (s = 'mouse'),
                                (l === 'pointerout' || l === 'pointerover') &&
                                    ((E = Vd),
                                    (b = 'onPointerLeave'),
                                    (r = 'onPointerEnter'),
                                    (s = 'pointer')),
                                (U = m == null ? T : qn(m)),
                                (y = h == null ? T : qn(h)),
                                (T = new E(b, s + 'leave', m, a, g)),
                                (T.target = U),
                                (T.relatedTarget = y),
                                (b = null),
                                Fa(g) === d &&
                                    ((E = new E(r, s + 'enter', h, a, g)),
                                    (E.target = y),
                                    (E.relatedTarget = U),
                                    (b = E)),
                                (U = b),
                                (E = m && h ? Nf(m, h, Ng) : null),
                                m !== null && jm(p, T, m, E, !1),
                                h !== null &&
                                    U !== null &&
                                    jm(p, U, h, E, !0)));
                    }
                    l: {
                        if (
                            ((m = d ? qn(d) : window),
                            (h = m.nodeName && m.nodeName.toLowerCase()),
                            h === 'select' ||
                                (h === 'input' && m.type === 'file'))
                        )
                            var z = Kd;
                        else if (wd(m))
                            if (Vr) z = Ah;
                            else {
                                z = Oh;
                                var x = zh;
                            }
                        else
                            ((h = m.nodeName),
                                !h ||
                                h.toLowerCase() !== 'input' ||
                                (m.type !== 'checkbox' && m.type !== 'radio')
                                    ? d && qo(d.elementType) && (z = Kd)
                                    : (z = _h));
                        if (z && (z = z(l, d))) {
                            Xr(p, z, a, g);
                            break l;
                        }
                        x && x(l, m, d);
                    }
                    switch (((x = d ? qn(d) : window), l)) {
                        case 'focusin':
                            (wd(x) || x.contentEditable === 'true') &&
                                ((Be = x), (Yf = d), (Vn = null));
                            break;
                        case 'focusout':
                            Vn = Yf = Be = null;
                            break;
                        case 'mousedown':
                            qf = !0;
                            break;
                        case 'contextmenu':
                        case 'mouseup':
                        case 'dragend':
                            ((qf = !1), $d(p, a, g));
                            break;
                        case 'selectionchange':
                            if (Mh) break;
                        case 'keydown':
                        case 'keyup':
                            $d(p, a, g);
                    }
                    var A;
                    if (Xo)
                        l: {
                            switch (l) {
                                case 'compositionstart':
                                    var C = 'onCompositionStart';
                                    break l;
                                case 'compositionend':
                                    C = 'onCompositionEnd';
                                    break l;
                                case 'compositionupdate':
                                    C = 'onCompositionUpdate';
                                    break l;
                            }
                            C = void 0;
                        }
                    else
                        He
                            ? jr(l, a) && (C = 'onCompositionEnd')
                            : l === 'keydown' &&
                              a.keyCode === 229 &&
                              (C = 'onCompositionStart');
                    (C &&
                        (Gr &&
                            a.locale !== 'ko' &&
                            (He || C !== 'onCompositionStart'
                                ? C === 'onCompositionEnd' && He && (A = qr())
                                : ((ba = g),
                                  (jo =
                                      'value' in ba
                                          ? ba.value
                                          : ba.textContent),
                                  (He = !0))),
                        (x = Fi(d, C)),
                        0 < x.length &&
                            ((C = new Xd(C, l, null, a, g)),
                            p.push({ event: C, listeners: x }),
                            A
                                ? (C.data = A)
                                : ((A = Qr(a)), A !== null && (C.data = A)))),
                        (A = ph ? Sh(l, a) : Nh(l, a)) &&
                            ((C = Fi(d, 'onBeforeInput')),
                            0 < C.length &&
                                ((x = new Xd(
                                    'onBeforeInput',
                                    'beforeinput',
                                    null,
                                    a,
                                    g,
                                )),
                                p.push({ event: x, listeners: C }),
                                (x.data = A))),
                        pg(p, l, d, a, g));
                }
                Yv(p, t);
            });
        }
        function ou(l, t, a) {
            return { instance: l, listener: t, currentTarget: a };
        }
        function Fi(l, t) {
            for (var a = t + 'Capture', e = []; l !== null; ) {
                var n = l,
                    u = n.stateNode;
                if (
                    ((n = n.tag),
                    (n !== 5 && n !== 26 && n !== 27) ||
                        u === null ||
                        ((n = lu(l, a)),
                        n != null && e.unshift(ou(l, n, u)),
                        (n = lu(l, t)),
                        n != null && e.push(ou(l, n, u))),
                    l.tag === 3)
                )
                    return e;
                l = l.return;
            }
            return [];
        }
        function Ng(l) {
            if (l === null) return null;
            do l = l.return;
            while (l && l.tag !== 5 && l.tag !== 27);
            return l || null;
        }
        function jm(l, t, a, e, n) {
            for (var u = t._reactName, i = []; a !== null && a !== e; ) {
                var f = a,
                    o = f.alternate,
                    d = f.stateNode;
                if (((f = f.tag), o !== null && o === e)) break;
                ((f !== 5 && f !== 26 && f !== 27) ||
                    d === null ||
                    ((o = d),
                    n
                        ? ((d = lu(a, u)), d != null && i.unshift(ou(a, d, o)))
                        : n ||
                          ((d = lu(a, u)), d != null && i.push(ou(a, d, o)))),
                    (a = a.return));
            }
            i.length !== 0 && l.push({ event: t, listeners: i });
        }
        var Tg = /\r\n?/g,
            Eg = /\u0000|\uFFFD/g;
        function Qm(l) {
            return (typeof l == 'string' ? l : '' + l)
                .replace(
                    Tg,
                    `
`,
                )
                .replace(Eg, '');
        }
        function Gv(l, t) {
            return ((t = Qm(t)), Qm(l) === t);
        }
        function J(l, t, a, e, n, u) {
            switch (a) {
                case 'children':
                    if (typeof e == 'string')
                        t === 'body' ||
                            (t === 'textarea' && e === '') ||
                            Pe(l, e);
                    else if (typeof e == 'number' || typeof e == 'bigint')
                        t !== 'body' && Pe(l, '' + e);
                    else return;
                    break;
                case 'className':
                    Xu(l, 'class', e);
                    break;
                case 'tabIndex':
                    Xu(l, 'tabindex', e);
                    break;
                case 'dir':
                case 'role':
                case 'viewBox':
                case 'width':
                case 'height':
                    Xu(l, a, e);
                    break;
                case 'style':
                    xr(l, e, u);
                    return;
                case 'data':
                    if (t !== 'object') {
                        Xu(l, 'data', e);
                        break;
                    }
                case 'src':
                case 'href':
                    if (e === '' && (t !== 'a' || a !== 'href')) {
                        l.removeAttribute(a);
                        break;
                    }
                    if (
                        e == null ||
                        typeof e == 'function' ||
                        typeof e == 'symbol' ||
                        typeof e == 'boolean'
                    ) {
                        l.removeAttribute(a);
                        break;
                    }
                    ((e = ui(e)), l.setAttribute(a, e));
                    break;
                case 'action':
                case 'formAction':
                    if (typeof e == 'function') {
                        l.setAttribute(
                            a,
                            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
                        );
                        break;
                    } else
                        typeof u == 'function' &&
                            (a === 'formAction'
                                ? (t !== 'input' &&
                                      J(l, t, 'name', n.name, n, null),
                                  J(
                                      l,
                                      t,
                                      'formEncType',
                                      n.formEncType,
                                      n,
                                      null,
                                  ),
                                  J(l, t, 'formMethod', n.formMethod, n, null),
                                  J(l, t, 'formTarget', n.formTarget, n, null))
                                : (J(l, t, 'encType', n.encType, n, null),
                                  J(l, t, 'method', n.method, n, null),
                                  J(l, t, 'target', n.target, n, null)));
                    if (
                        e == null ||
                        typeof e == 'symbol' ||
                        typeof e == 'boolean'
                    ) {
                        l.removeAttribute(a);
                        break;
                    }
                    ((e = ui(e)), l.setAttribute(a, e));
                    break;
                case 'onClick':
                    e != null && (l.onclick = xt);
                    return;
                case 'onScroll':
                    e != null && G('scroll', l);
                    return;
                case 'onScrollEnd':
                    e != null && G('scrollend', l);
                    return;
                case 'dangerouslySetInnerHTML':
                    if (e != null) {
                        if (typeof e != 'object' || !('__html' in e))
                            throw Error(S(61));
                        if (((a = e.__html), a != null)) {
                            if (n.children != null) throw Error(S(60));
                            u?.__html !== a && (l.innerHTML = a);
                        }
                    }
                    break;
                case 'multiple':
                    l.multiple =
                        e && typeof e != 'function' && typeof e != 'symbol';
                    break;
                case 'muted':
                    l.muted =
                        e && typeof e != 'function' && typeof e != 'symbol';
                    break;
                case 'suppressContentEditableWarning':
                case 'suppressHydrationWarning':
                case 'defaultValue':
                case 'defaultChecked':
                case 'innerHTML':
                case 'ref':
                    break;
                case 'autoFocus':
                    break;
                case 'xlinkHref':
                    if (
                        e == null ||
                        typeof e == 'function' ||
                        typeof e == 'boolean' ||
                        typeof e == 'symbol'
                    ) {
                        l.removeAttribute('xlink:href');
                        break;
                    }
                    ((a = ui(e)),
                        l.setAttributeNS(
                            atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                            'xlink:href',
                            a,
                        ));
                    break;
                case 'contentEditable':
                case 'spellCheck':
                case 'draggable':
                case 'value':
                case 'autoReverse':
                case 'externalResourcesRequired':
                case 'focusable':
                case 'preserveAlpha':
                    e != null && typeof e != 'function' && typeof e != 'symbol'
                        ? l.setAttribute(a, e)
                        : l.removeAttribute(a);
                    break;
                case 'inert':
                case 'allowFullScreen':
                case 'async':
                case 'autoPlay':
                case 'controls':
                case 'credentialless':
                case 'default':
                case 'defer':
                case 'disabled':
                case 'disablePictureInPicture':
                case 'disableRemotePlayback':
                case 'formNoValidate':
                case 'hidden':
                case 'loop':
                case 'noModule':
                case 'noValidate':
                case 'open':
                case 'playsInline':
                case 'readOnly':
                case 'required':
                case 'reversed':
                case 'scoped':
                case 'seamless':
                case 'itemScope':
                    e && typeof e != 'function' && typeof e != 'symbol'
                        ? l.setAttribute(a, '')
                        : l.removeAttribute(a);
                    break;
                case 'capture':
                case 'download':
                    e === !0
                        ? l.setAttribute(a, '')
                        : e !== !1 &&
                            e != null &&
                            typeof e != 'function' &&
                            typeof e != 'symbol'
                          ? l.setAttribute(a, e)
                          : l.removeAttribute(a);
                    break;
                case 'cols':
                case 'rows':
                case 'size':
                case 'span':
                    e != null &&
                    typeof e != 'function' &&
                    typeof e != 'symbol' &&
                    !isNaN(e) &&
                    1 <= e
                        ? l.setAttribute(a, e)
                        : l.removeAttribute(a);
                    break;
                case 'rowSpan':
                case 'start':
                    e == null ||
                    typeof e == 'function' ||
                    typeof e == 'symbol' ||
                    isNaN(e)
                        ? l.removeAttribute(a)
                        : l.setAttribute(a, e);
                    break;
                case 'popover':
                    (G('beforetoggle', l), G('toggle', l), ni(l, 'popover', e));
                    break;
                case 'xlinkActuate':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:actuate',
                        e,
                    );
                    break;
                case 'xlinkArcrole':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:arcrole',
                        e,
                    );
                    break;
                case 'xlinkRole':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:role',
                        e,
                    );
                    break;
                case 'xlinkShow':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:show',
                        e,
                    );
                    break;
                case 'xlinkTitle':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:title',
                        e,
                    );
                    break;
                case 'xlinkType':
                    Jt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:type',
                        e,
                    );
                    break;
                case 'xmlBase':
                    Jt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:base',
                        e,
                    );
                    break;
                case 'xmlLang':
                    Jt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:lang',
                        e,
                    );
                    break;
                case 'xmlSpace':
                    Jt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:space',
                        e,
                    );
                    break;
                case 'is':
                    ni(l, 'is', e);
                    break;
                case 'innerText':
                case 'textContent':
                    return;
                default:
                    if (
                        !(2 < a.length) ||
                        (a[0] !== 'o' && a[0] !== 'O') ||
                        (a[1] !== 'n' && a[1] !== 'N')
                    )
                        ((a = L1.get(a) || a), ni(l, a, e));
                    else return;
            }
            V = !0;
        }
        function No(l, t, a, e, n, u) {
            switch (a) {
                case 'style':
                    xr(l, e, u);
                    return;
                case 'dangerouslySetInnerHTML':
                    if (e != null) {
                        if (typeof e != 'object' || !('__html' in e))
                            throw Error(S(61));
                        if (((a = e.__html), a != null)) {
                            if (n.children != null) throw Error(S(60));
                            u?.__html !== a && (l.innerHTML = a);
                        }
                    }
                    break;
                case 'children':
                    if (typeof e == 'string') Pe(l, e);
                    else if (typeof e == 'number' || typeof e == 'bigint')
                        Pe(l, '' + e);
                    else return;
                    break;
                case 'onScroll':
                    e != null && G('scroll', l);
                    return;
                case 'onScrollEnd':
                    e != null && G('scrollend', l);
                    return;
                case 'onClick':
                    e != null && (l.onclick = xt);
                    return;
                case 'suppressContentEditableWarning':
                case 'suppressHydrationWarning':
                case 'innerHTML':
                case 'ref':
                    return;
                case 'innerText':
                case 'textContent':
                    return;
                default:
                    if (!Mr.hasOwnProperty(a))
                        l: {
                            if (
                                a[0] === 'o' &&
                                a[1] === 'n' &&
                                ((n = a.endsWith('Capture')),
                                (u = a.slice(2, n ? a.length - 7 : void 0)),
                                (t = l[Zl] || null),
                                (t = t != null ? t[a] : null),
                                typeof t == 'function' &&
                                    l.removeEventListener(u, t, n),
                                typeof e == 'function')
                            ) {
                                (typeof t != 'function' &&
                                    t !== null &&
                                    (a in l
                                        ? (l[a] = null)
                                        : l.hasAttribute(a) &&
                                          l.removeAttribute(a)),
                                    l.addEventListener(u, e, n));
                                break l;
                            }
                            ((V = !0),
                                a in l
                                    ? (l[a] = e)
                                    : e === !0
                                      ? l.setAttribute(a, '')
                                      : ni(l, a, e));
                        }
                    return;
            }
            V = !0;
        }
        function Al(l, t, a) {
            switch (t) {
                case 'div':
                case 'span':
                case 'svg':
                case 'path':
                case 'a':
                case 'g':
                case 'p':
                case 'li':
                    break;
                case 'img':
                    (G('error', l), G('load', l));
                    var e = !1,
                        n = !1,
                        u;
                    for (u in a)
                        if (a.hasOwnProperty(u)) {
                            var i = a[u];
                            if (i != null)
                                switch (u) {
                                    case 'src':
                                        e = !0;
                                        break;
                                    case 'srcSet':
                                        n = !0;
                                        break;
                                    case 'children':
                                    case 'dangerouslySetInnerHTML':
                                        throw Error(S(137, t));
                                    default:
                                        J(l, t, u, i, a, null);
                                }
                        }
                    (n && J(l, t, 'srcSet', a.srcSet, a, null),
                        e && J(l, t, 'src', a.src, a, null));
                    return;
                case 'input':
                    G('invalid', l);
                    var f = (u = i = n = null),
                        o = null,
                        d = null;
                    for (e in a)
                        if (a.hasOwnProperty(e)) {
                            var g = a[e];
                            if (g != null)
                                switch (e) {
                                    case 'name':
                                        n = g;
                                        break;
                                    case 'type':
                                        i = g;
                                        break;
                                    case 'checked':
                                        o = g;
                                        break;
                                    case 'defaultChecked':
                                        d = g;
                                        break;
                                    case 'value':
                                        u = g;
                                        break;
                                    case 'defaultValue':
                                        f = g;
                                        break;
                                    case 'children':
                                    case 'dangerouslySetInnerHTML':
                                        if (g != null) throw Error(S(137, t));
                                        break;
                                    default:
                                        J(l, t, e, g, a, null);
                                }
                        }
                    Rr(l, u, f, o, d, i, n, !1);
                    return;
                case 'select':
                    (G('invalid', l), (e = i = u = null));
                    for (n in a)
                        if (a.hasOwnProperty(n) && ((f = a[n]), f != null))
                            switch (n) {
                                case 'value':
                                    u = f;
                                    break;
                                case 'defaultValue':
                                    i = f;
                                    break;
                                case 'multiple':
                                    e = f;
                                default:
                                    J(l, t, n, f, a, null);
                            }
                    ((t = u),
                        (a = i),
                        (l.multiple = !!e),
                        t != null
                            ? Ve(l, !!e, t, !1)
                            : a != null && Ve(l, !!e, a, !0));
                    return;
                case 'textarea':
                    (G('invalid', l), (u = n = e = null));
                    for (i in a)
                        if (a.hasOwnProperty(i) && ((f = a[i]), f != null))
                            switch (i) {
                                case 'value':
                                    e = f;
                                    break;
                                case 'defaultValue':
                                    n = f;
                                    break;
                                case 'children':
                                    u = f;
                                    break;
                                case 'dangerouslySetInnerHTML':
                                    if (f != null) throw Error(S(91));
                                    break;
                                default:
                                    J(l, t, i, f, a, null);
                            }
                    Br(l, e, n, u);
                    return;
                case 'option':
                    for (o in a)
                        a.hasOwnProperty(o) &&
                            ((e = a[o]), e != null) &&
                            (o === 'selected'
                                ? (l.selected =
                                      e &&
                                      typeof e != 'function' &&
                                      typeof e != 'symbol')
                                : J(l, t, o, e, a, null));
                    return;
                case 'dialog':
                    (G('beforetoggle', l),
                        G('toggle', l),
                        G('cancel', l),
                        G('close', l));
                    break;
                case 'iframe':
                case 'object':
                    G('load', l);
                    break;
                case 'video':
                case 'audio':
                    for (e = 0; e < fu.length; e++) G(fu[e], l);
                    break;
                case 'image':
                    (G('error', l), G('load', l));
                    break;
                case 'details':
                    G('toggle', l);
                    break;
                case 'embed':
                case 'source':
                case 'link':
                    (G('error', l), G('load', l));
                case 'area':
                case 'base':
                case 'br':
                case 'col':
                case 'hr':
                case 'keygen':
                case 'meta':
                case 'param':
                case 'track':
                case 'wbr':
                case 'menuitem':
                    for (d in a)
                        if (a.hasOwnProperty(d) && ((e = a[d]), e != null))
                            switch (d) {
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    throw Error(S(137, t));
                                default:
                                    J(l, t, d, e, a, null);
                            }
                    return;
                default:
                    if (qo(t)) {
                        for (g in a)
                            a.hasOwnProperty(g) &&
                                ((e = a[g]),
                                e !== void 0 && No(l, t, g, e, a, void 0));
                        return;
                    }
            }
            for (f in a)
                a.hasOwnProperty(f) &&
                    ((e = a[f]), e != null && J(l, t, f, e, a, null));
        }
        var zg = {};
        function Og(l, t, a, e) {
            switch (t) {
                case 'div':
                case 'span':
                case 'svg':
                case 'path':
                case 'a':
                case 'g':
                case 'p':
                case 'li':
                    break;
                case 'input':
                    var n = null,
                        u = null,
                        i = null,
                        f = null,
                        o = null,
                        d = null,
                        g = null;
                    for (h in a) {
                        var p = a[h];
                        if (a.hasOwnProperty(h) && p != null)
                            switch (h) {
                                case 'checked':
                                    break;
                                case 'value':
                                    break;
                                case 'defaultValue':
                                    o = p;
                                default:
                                    e.hasOwnProperty(h) ||
                                        J(l, t, h, null, e, p);
                            }
                    }
                    for (var m in e) {
                        var h = e[m];
                        if (
                            ((p = a[m]),
                            e.hasOwnProperty(m) && (h != null || p != null))
                        )
                            switch (m) {
                                case 'type':
                                    (h !== p && (V = !0), (u = h));
                                    break;
                                case 'name':
                                    (h !== p && (V = !0), (n = h));
                                    break;
                                case 'checked':
                                    (h !== p && (V = !0), (d = h));
                                    break;
                                case 'defaultChecked':
                                    (h !== p && (V = !0), (g = h));
                                    break;
                                case 'value':
                                    (h !== p && (V = !0), (i = h));
                                    break;
                                case 'defaultValue':
                                    (h !== p && (V = !0), (f = h));
                                    break;
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    if (h != null) throw Error(S(137, t));
                                    break;
                                default:
                                    h !== p && J(l, t, m, h, e, p);
                            }
                    }
                    Rf(l, i, f, o, d, g, u, n);
                    return;
                case 'select':
                    h = i = f = m = null;
                    for (u in a)
                        if (((o = a[u]), a.hasOwnProperty(u) && o != null))
                            switch (u) {
                                case 'value':
                                    break;
                                case 'multiple':
                                    h = o;
                                default:
                                    e.hasOwnProperty(u) ||
                                        J(l, t, u, null, e, o);
                            }
                    for (n in e)
                        if (
                            ((u = e[n]),
                            (o = a[n]),
                            e.hasOwnProperty(n) && (u != null || o != null))
                        )
                            switch (n) {
                                case 'value':
                                    (u !== o && (V = !0), (m = u));
                                    break;
                                case 'defaultValue':
                                    (u !== o && (V = !0), (f = u));
                                    break;
                                case 'multiple':
                                    (u !== o && (V = !0), (i = u));
                                default:
                                    u !== o && J(l, t, n, u, e, o);
                            }
                    ((t = f),
                        (a = i),
                        (e = h),
                        m != null
                            ? Ve(l, !!a, m, !1)
                            : !!e != !!a &&
                              (t != null
                                  ? Ve(l, !!a, t, !0)
                                  : Ve(l, !!a, a ? [] : '', !1)));
                    return;
                case 'textarea':
                    h = m = null;
                    for (f in a)
                        if (
                            ((n = a[f]),
                            a.hasOwnProperty(f) &&
                                n != null &&
                                !e.hasOwnProperty(f))
                        )
                            switch (f) {
                                case 'value':
                                    break;
                                case 'children':
                                    break;
                                default:
                                    J(l, t, f, null, e, n);
                            }
                    for (i in e)
                        if (
                            ((n = e[i]),
                            (u = a[i]),
                            e.hasOwnProperty(i) && (n != null || u != null))
                        )
                            switch (i) {
                                case 'value':
                                    (n !== u && (V = !0), (m = n));
                                    break;
                                case 'defaultValue':
                                    (n !== u && (V = !0), (h = n));
                                    break;
                                case 'children':
                                    break;
                                case 'dangerouslySetInnerHTML':
                                    if (n != null) throw Error(S(91));
                                    break;
                                default:
                                    n !== u && J(l, t, i, n, e, u);
                            }
                    Hr(l, m, h);
                    return;
                case 'option':
                    for (var T in a)
                        ((m = a[T]),
                            a.hasOwnProperty(T) &&
                                m != null &&
                                !e.hasOwnProperty(T) &&
                                (T === 'selected'
                                    ? (l.selected = !1)
                                    : J(l, t, T, null, e, m)));
                    for (o in e)
                        ((m = e[o]),
                            (h = a[o]),
                            e.hasOwnProperty(o) &&
                                m !== h &&
                                (m != null || h != null) &&
                                (o === 'selected'
                                    ? (m !== h && (V = !0),
                                      (l.selected =
                                          m &&
                                          typeof m != 'function' &&
                                          typeof m != 'symbol'))
                                    : J(l, t, o, m, e, h)));
                    return;
                case 'img':
                case 'link':
                case 'area':
                case 'base':
                case 'br':
                case 'col':
                case 'embed':
                case 'hr':
                case 'keygen':
                case 'meta':
                case 'param':
                case 'source':
                case 'track':
                case 'wbr':
                case 'menuitem':
                    for (var E in a)
                        ((m = a[E]),
                            a.hasOwnProperty(E) &&
                                m != null &&
                                !e.hasOwnProperty(E) &&
                                J(l, t, E, null, e, m));
                    for (d in e)
                        if (
                            ((m = e[d]),
                            (h = a[d]),
                            e.hasOwnProperty(d) &&
                                m !== h &&
                                (m != null || h != null))
                        )
                            switch (d) {
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    if (m != null) throw Error(S(137, t));
                                    break;
                                default:
                                    J(l, t, d, m, e, h);
                            }
                    return;
                default:
                    if (qo(t)) {
                        for (var U in a)
                            ((m = a[U]),
                                a.hasOwnProperty(U) &&
                                    m !== void 0 &&
                                    !e.hasOwnProperty(U) &&
                                    No(l, t, U, void 0, e, m));
                        for (g in e)
                            ((m = e[g]),
                                (h = a[g]),
                                !e.hasOwnProperty(g) ||
                                    m === h ||
                                    (m === void 0 && h === void 0) ||
                                    No(l, t, g, m, e, h));
                        return;
                    }
            }
            for (var r in a)
                ((m = a[r]),
                    a.hasOwnProperty(r) &&
                        m != null &&
                        !e.hasOwnProperty(r) &&
                        J(l, t, r, null, e, m));
            for (p in e)
                ((m = e[p]),
                    (h = a[p]),
                    !e.hasOwnProperty(p) ||
                        m === h ||
                        (m == null && h == null) ||
                        J(l, t, p, m, e, h));
        }
        function Xm(l) {
            switch (l) {
                case 'css':
                case 'script':
                case 'font':
                case 'img':
                case 'image':
                case 'input':
                case 'link':
                    return !0;
                default:
                    return !1;
            }
        }
        function _g() {
            if (typeof performance.getEntriesByType == 'function') {
                for (
                    var l = 0,
                        t = 0,
                        a = performance.getEntriesByType('resource'),
                        e = 0;
                    e < a.length;
                    e++
                ) {
                    var n = a[e],
                        u = n.transferSize,
                        i = n.initiatorType,
                        f = n.duration;
                    if (u && f && Xm(i)) {
                        for (
                            i = 0, f = n.responseEnd, e += 1;
                            e < a.length;
                            e++
                        ) {
                            var o = a[e],
                                d = o.startTime;
                            if (d > f) break;
                            var g = o.transferSize,
                                p = o.initiatorType;
                            g &&
                                Xm(p) &&
                                ((o = o.responseEnd),
                                (i += g * (o < f ? 1 : (f - d) / (o - d))));
                        }
                        if (
                            (--e,
                            (t += (8 * (u + i)) / (n.duration / 1e3)),
                            l++,
                            10 < l)
                        )
                            break;
                    }
                }
                if (0 < l) return t / l / 1e6;
            }
            return navigator.connection &&
                ((l = navigator.connection.downlink), typeof l == 'number')
                ? l
                : 5;
        }
        var To = null,
            Eo = null;
        function su(l) {
            return l.nodeType === 9 ? l : l.ownerDocument;
        }
        function Vm(l) {
            switch (l) {
                case atob('aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc='):
                    return 1;
                case atob('aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA=='):
                    return 2;
                default:
                    return 0;
            }
        }
        function jv(l, t) {
            if (l === 0)
                switch (t) {
                    case 'svg':
                        return 1;
                    case 'math':
                        return 2;
                    default:
                        return 0;
                }
            return l === 1 && t === 'foreignObject' ? 0 : l;
        }
        function Qv(l, t, a, e) {
            return (
                (a = su(a).createElement(l)),
                (a[El] = e),
                (a[Zl] = t),
                Al(a, l, t),
                Sl(a),
                a
            );
        }
        function zo(l, t) {
            return (
                l === 'textarea' ||
                l === 'noscript' ||
                typeof t.children == 'string' ||
                typeof t.children == 'number' ||
                typeof t.children == 'bigint' ||
                (typeof t.dangerouslySetInnerHTML == 'object' &&
                    t.dangerouslySetInnerHTML !== null &&
                    t.dangerouslySetInnerHTML.__html != null)
            );
        }
        var gf = null;
        function Ag() {
            var l = window.event;
            return l && l.type === 'popstate'
                ? l === gf
                    ? !1
                    : ((gf = l), !0)
                : ((gf = null), !1);
        }
        var Es = typeof setTimeout == 'function' ? setTimeout : void 0,
            Cg = typeof clearTimeout == 'function' ? clearTimeout : void 0,
            Zm = typeof Promise == 'function' ? Promise : void 0,
            Lm =
                typeof requestAnimationFrame == 'function'
                    ? requestAnimationFrame
                    : Es,
            Mg =
                typeof queueMicrotask == 'function'
                    ? queueMicrotask
                    : typeof Zm < 'u'
                      ? function (l) {
                            return Zm.resolve(null).then(l).catch(Dg);
                        }
                      : Es;
        function Dg(l) {
            setTimeout(function () {
                throw l;
            });
        }
        function ja(l) {
            return l === 'head';
        }
        function wm(l, t) {
            var a = t,
                e = 0;
            do {
                var n = a.nextSibling;
                if ((l.removeChild(a), n && n.nodeType === 8))
                    if (((a = n.data), a === '/$' || a === '/&')) {
                        if (e === 0) {
                            (l.removeChild(n), sn(t));
                            return;
                        }
                        e--;
                    } else if (
                        a === '$' ||
                        a === '$?' ||
                        a === '$~' ||
                        a === '$!' ||
                        a === '&'
                    )
                        e++;
                    else if (a === 'html') pf(l.ownerDocument.documentElement);
                    else if (a === 'head') {
                        ((a = l.ownerDocument.head), pf(a));
                        for (var u = a.firstChild; u; ) {
                            var i = u.nextSibling,
                                f = u.nodeName;
                            (u[pu] ||
                                f === 'SCRIPT' ||
                                f === 'STYLE' ||
                                (f === 'LINK' &&
                                    u.rel.toLowerCase() === 'stylesheet') ||
                                a.removeChild(u),
                                (u = i));
                        }
                    } else a === 'body' && pf(l.ownerDocument.body);
                a = n;
            } while (a);
            sn(t);
        }
        function Km(l, t) {
            var a = l;
            l = 0;
            do {
                var e = a.nextSibling;
                if (
                    (a.nodeType === 1
                        ? t
                            ? ((a._stashedDisplay = a.style.display),
                              (a.style.display = 'none'))
                            : ((a.style.display = a._stashedDisplay || ''),
                              a.getAttribute('style') === '' &&
                                  a.removeAttribute('style'))
                        : a.nodeType === 3 &&
                          (t
                              ? ((a._stashedText = a.nodeValue),
                                (a.nodeValue = ''))
                              : (a.nodeValue = a._stashedText || '')),
                    e && e.nodeType === 8)
                )
                    if (((a = e.data), a === '/$')) {
                        if (l === 0) break;
                        l--;
                    } else
                        (a !== '$' && a !== '$?' && a !== '$~' && a !== '$!') ||
                            l++;
                a = e;
            } while (a);
        }
        function Xv(l, t, a) {
            if (
                ((t =
                    CSS.escape(t) !== t ? 'r-' + btoa(t).replace(/=/g, '') : t),
                (l.style.viewTransitionName = t),
                a != null && (l.style.viewTransitionClass = a),
                (a = getComputedStyle(l)),
                a.display === 'inline')
            ) {
                if (((t = l.getClientRects()), t.length === 1)) var e = 1;
                else
                    for (var n = (e = 0); n < t.length; n++) {
                        var u = t[n];
                        0 < u.width && 0 < u.height && e++;
                    }
                e === 1 &&
                    ((l = l.style),
                    (l.display = t.length === 1 ? 'inline-block' : 'block'),
                    (l.marginTop = '-' + a.paddingTop),
                    (l.marginBottom = '-' + a.paddingBottom));
            }
        }
        function Vv(l, t) {
            ((l = l.style), (t = t.style));
            var a =
                t != null
                    ? t.hasOwnProperty('viewTransitionName')
                        ? t.viewTransitionName
                        : t.hasOwnProperty('view-transition-name')
                          ? t['view-transition-name']
                          : null
                    : null;
            ((l.viewTransitionName =
                a == null || typeof a == 'boolean' ? '' : ('' + a).trim()),
                (a =
                    t != null
                        ? t.hasOwnProperty('viewTransitionClass')
                            ? t.viewTransitionClass
                            : t.hasOwnProperty('view-transition-class')
                              ? t['view-transition-class']
                              : null
                        : null),
                (l.viewTransitionClass =
                    a == null || typeof a == 'boolean' ? '' : ('' + a).trim()),
                l.display === 'inline-block' &&
                    (t == null
                        ? (l.display = l.margin = '')
                        : ((a = t.display),
                          (l.display =
                              a == null || typeof a == 'boolean' ? '' : a),
                          (a = t.margin),
                          a != null
                              ? (l.margin = a)
                              : ((a = t.hasOwnProperty('marginTop')
                                    ? t.marginTop
                                    : t['margin-top']),
                                (l.marginTop =
                                    a == null || typeof a == 'boolean'
                                        ? ''
                                        : a),
                                (t = t.hasOwnProperty('marginBottom')
                                    ? t.marginBottom
                                    : t['margin-bottom']),
                                (l.marginBottom =
                                    t == null || typeof t == 'boolean'
                                        ? ''
                                        : t)))));
        }
        function Zv(l, t, a) {
            return (
                (a = a.ownerDocument.defaultView),
                {
                    rect: l,
                    abs: t.position === 'absolute' || t.position === 'fixed',
                    clip:
                        t.clipPath !== 'none' ||
                        t.overflow !== 'visible' ||
                        t.filter !== 'none' ||
                        t.mask !== 'none' ||
                        t.mask !== 'none' ||
                        t.borderRadius !== '0px',
                    view:
                        0 <= l.bottom &&
                        0 <= l.right &&
                        l.top <= a.innerHeight &&
                        l.left <= a.innerWidth,
                }
            );
        }
        function Oo(l) {
            var t = l.getBoundingClientRect(),
                a = getComputedStyle(l);
            return Zv(t, a, l);
        }
        function Ug(l) {
            var t = l.getBoundingClientRect();
            t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
            var a = getComputedStyle(l);
            return Zv(t, a, l);
        }
        function Rg(l) {
            return l.documentElement.clientHeight;
        }
        function Hg(l) {
            (this.addEventListener('load', l),
                this.addEventListener('error', l));
        }
        function Bg(l, t, a, e, n, u, i, f, o) {
            var d = t.nodeType === 9 ? t : t.ownerDocument;
            try {
                var g = d.startViewTransition({
                    update: function () {
                        var m = d.defaultView,
                            h = m.navigation && m.navigation.transition,
                            T = d.fonts.status;
                        e();
                        var E = [];
                        if (
                            (T === 'loaded' &&
                                (Rg(d),
                                d.fonts.status === 'loading' &&
                                    E.push(d.fonts.ready)),
                            (T = E.length),
                            l !== null)
                        )
                            for (
                                var U = l.suspenseyImages, r = 0, s = 0;
                                s < U.length;
                                s++
                            ) {
                                var y = U[s];
                                if (!y.complete) {
                                    var b = y.getBoundingClientRect();
                                    if (
                                        0 < b.bottom &&
                                        0 < b.right &&
                                        b.top < m.innerHeight &&
                                        b.left < m.innerWidth
                                    ) {
                                        if (((r += ty(y)), r > Si)) {
                                            E.length = T;
                                            break;
                                        }
                                        ((y = new Promise(Hg.bind(y))),
                                            E.push(y));
                                    }
                                }
                            }
                        if (0 < E.length)
                            return (
                                (m = Promise.race([
                                    Promise.all(E),
                                    new Promise(function (z) {
                                        return setTimeout(z, 500);
                                    }),
                                ]).then(n, n)),
                                (h
                                    ? Promise.allSettled([h.finished, m])
                                    : m
                                ).then(u, u)
                            );
                        if ((n(), h)) return h.finished.then(u, u);
                        u();
                    },
                    types: a,
                });
                d.__reactViewTransition = g;
                var p = [];
                return (
                    g.ready.then(
                        function () {
                            for (
                                var m = d.documentElement.getAnimations({
                                        subtree: !0,
                                    }),
                                    h = 0;
                                h < m.length;
                                h++
                            ) {
                                var T = m[h],
                                    E = T.effect,
                                    U = E.pseudoElement;
                                if (
                                    U != null &&
                                    U.startsWith('::view-transition')
                                ) {
                                    (p.push(T), (T = E.getKeyframes()));
                                    for (
                                        var r = (U = void 0), s = !0, y = 0;
                                        y < T.length;
                                        y++
                                    ) {
                                        var b = T[y],
                                            z = b.width;
                                        if (U === void 0) U = z;
                                        else if (U !== z) {
                                            s = !1;
                                            break;
                                        }
                                        if (((z = b.height), r === void 0))
                                            r = z;
                                        else if (r !== z) {
                                            s = !1;
                                            break;
                                        }
                                        (delete b.width,
                                            delete b.height,
                                            b.transform === 'none' &&
                                                delete b.transform);
                                    }
                                    s &&
                                        U !== void 0 &&
                                        r !== void 0 &&
                                        (E.setKeyframes(T),
                                        (s = getComputedStyle(
                                            E.target,
                                            E.pseudoElement,
                                        )),
                                        s.width !== U || s.height !== r) &&
                                        ((s = T[0]),
                                        (s.width = U),
                                        (s.height = r),
                                        (s = T[T.length - 1]),
                                        (s.width = U),
                                        (s.height = r),
                                        E.setKeyframes(T));
                                }
                            }
                            i();
                        },
                        function (m) {
                            d.__reactViewTransition === g &&
                                (d.__reactViewTransition = null);
                            try {
                                (typeof m == 'object' &&
                                    m !== null &&
                                    m.name === 'InvalidStateError' &&
                                    (m.message ===
                                        'View transition was skipped because document visibility state is hidden.' ||
                                        m.message ===
                                            'Skipping view transition because document visibility state has become hidden.' ||
                                        m.message ===
                                            'Skipping view transition because viewport size changed.' ||
                                        m.message ===
                                            'Transition was aborted because of invalid state') &&
                                    (m = null),
                                    m !== null && o(m));
                            } finally {
                                (e(), n(), i());
                            }
                        },
                    ),
                    g.finished.finally(function () {
                        for (var m = 0; m < p.length; m++) p[m].cancel();
                        (d.__reactViewTransition === g &&
                            (d.__reactViewTransition = null),
                            f());
                    }),
                    g
                );
            } catch {
                return (e(), n(), i(), null);
            }
        }
        function $a(l, t) {
            ((this._scope = document.documentElement),
                (this._selector = '::view-transition-' + l + '(' + t + ')'));
        }
        $a.prototype.animate = function (l, t) {
            return (
                (t = typeof t == 'number' ? { duration: t } : I({}, t)),
                (t.pseudoElement = this._selector),
                this._scope.animate(l, t)
            );
        };
        $a.prototype.getAnimations = function () {
            for (
                var l = this._scope,
                    t = this._selector,
                    a = l.getAnimations({ subtree: !0 }),
                    e = [],
                    n = 0;
                n < a.length;
                n++
            ) {
                var u = a[n].effect;
                u !== null &&
                    u.target === l &&
                    u.pseudoElement === t &&
                    e.push(a[n]);
            }
            return e;
        };
        $a.prototype.getComputedStyle = function () {
            return getComputedStyle(this._scope, this._selector);
        };
        function Lv(l) {
            return {
                name: l,
                group: new $a('group', l),
                imagePair: new $a('image-pair', l),
                old: new $a('old', l),
                new: new $a('new', l),
            };
        }
        function tt(l) {
            ((this._fragmentFiber = l),
                (this._observers = this._eventListeners = null));
        }
        tt.prototype.addEventListener = function (l, t, a) {
            var e = null,
                n = null;
            if (
                !(
                    a != null &&
                    typeof a != 'boolean' &&
                    ((e = a.signal || null), e !== null && e.aborted)
                )
            ) {
                this._eventListeners === null && (this._eventListeners = []);
                var u = this._eventListeners;
                if (wv(u, l, t, a) === -1) {
                    var i = this,
                        f = t;
                    (a != null &&
                        typeof a != 'boolean' &&
                        a.once === !0 &&
                        (f = function (o) {
                            (i.removeEventListener(l, t, a),
                                typeof t == 'function'
                                    ? t.call(this, o)
                                    : t.handleEvent(o));
                        }),
                        e !== null &&
                            ((n = i.removeEventListener.bind(i, l, t, a)),
                            e.addEventListener('abort', n, { once: !0 }),
                            (n = e.removeEventListener.bind(e, 'abort', n))),
                        (e = un(a)),
                        u.push({
                            type: l,
                            listener: t,
                            optionsOrUseCapture: a,
                            attachedListener: f,
                            cleanup: n,
                        }),
                        Vl(this._fragmentFiber.child, !1, xg, l, f, e));
                }
                this._eventListeners = u;
            }
        };
        function xg(l, t, a, e) {
            return (hl(l).addEventListener(t, a, e), !1);
        }
        tt.prototype.removeEventListener = function (l, t, a) {
            var e = this._eventListeners;
            if (e !== null && ((t = wv(e, l, t, a)), t !== -1)) {
                var n = e[t];
                a = n.attachedListener;
                var u = n.cleanup;
                ((n = un(n.optionsOrUseCapture)),
                    Vl(this._fragmentFiber.child, !1, Yg, l, a, n),
                    e.splice(t, 1),
                    u !== null && u());
            }
        };
        function Yg(l, t, a, e) {
            return (hl(l).removeEventListener(t, a, e), !1);
        }
        function un(l) {
            return l != null &&
                typeof l != 'boolean' &&
                (l.once === !0 || l.signal instanceof AbortSignal)
                ? { capture: l.capture, passive: l.passive }
                : l;
        }
        function Jm(l) {
            return l == null
                ? 'c=0'
                : typeof l == 'boolean'
                  ? 'c=' + (l ? '1' : '0')
                  : 'c=' + (l.capture ? '1' : '0');
        }
        function wv(l, t, a, e) {
            if (l.length === 0) return -1;
            e = Jm(e);
            for (var n = 0; n < l.length; n++) {
                var u = l[n];
                if (
                    u.type === t &&
                    u.listener === a &&
                    Jm(u.optionsOrUseCapture) === e
                )
                    return n;
            }
            return -1;
        }
        tt.prototype.dispatchEvent = function (l) {
            var t = se(this._fragmentFiber);
            if (t === null) return !0;
            t = hl(t);
            var a = this._eventListeners;
            if ((a !== null && 0 < a.length) || !l.bubbles) {
                var e =
                    t.nodeType === 9
                        ? t.createComment('')
                        : document.createTextNode('');
                if (a)
                    for (var n = 0; n < a.length; n++) {
                        var u = a[n];
                        e.addEventListener(
                            u.type,
                            u.attachedListener,
                            un(u.optionsOrUseCapture),
                        );
                    }
                if ((t.appendChild(e), (l = e.dispatchEvent(l)), a))
                    for (n = 0; n < a.length; n++)
                        ((u = a[n]),
                            e.removeEventListener(
                                u.type,
                                u.attachedListener,
                                un(u.optionsOrUseCapture),
                            ));
                return (t.removeChild(e), l);
            }
            return t.dispatchEvent(l);
        };
        tt.prototype.focus = function (l) {
            Vl(this._fragmentFiber.child, !0, Kv, l, void 0, void 0);
        };
        function Kv(l, t) {
            return l.tag === 6 ? !1 : ((l = hl(l)), kg(l, t));
        }
        tt.prototype.focusLast = function (l) {
            var t = [];
            Vl(this._fragmentFiber.child, !0, zs, t, void 0, void 0);
            for (var a = t.length - 1; 0 <= a && !Kv(t[a], l); a--);
        };
        function zs(l, t) {
            return (t.push(l), !1);
        }
        tt.prototype.blur = function () {
            var l = se(this._fragmentFiber);
            l !== null &&
                ((l = hl(l)),
                (l = su(l).activeElement),
                l !== null &&
                    Vl(this._fragmentFiber.child, !1, qg, l, void 0, void 0));
        };
        function qg(l, t) {
            return l.tag === 6
                ? !1
                : ((l = hl(l)), l === t || l.contains(t) ? (t.blur(), !0) : !1);
        }
        tt.prototype.observeUsing = function (l) {
            (this._observers === null && (this._observers = new Set()),
                this._observers.add(l),
                Vl(this._fragmentFiber.child, !1, Gg, l, void 0, void 0));
        };
        function Gg(l, t) {
            return (l.tag === 6 || ((l = hl(l)), t.observe(l)), !1);
        }
        tt.prototype.unobserveUsing = function (l) {
            var t = this._observers;
            if (t !== null && t.has(l)) {
                (t.delete(l),
                    Vl(this._fragmentFiber.child, !1, jg, l, void 0, void 0));
                for (var a = (t = 0); a < Nt.length; a++) {
                    var e = Nt[a];
                    e.fragmentInstance === this && e.observer === l
                        ? l.unobserve(e.instance)
                        : (Nt[t++] = e);
                }
                Nt.length = t;
            }
        };
        function jg(l, t) {
            return (l.tag === 6 || ((l = hl(l)), t.unobserve(l)), !1);
        }
        var Nt = [],
            bf = !1;
        function Qg(l, t, a) {
            (Nt.push({ fragmentInstance: l, observer: t, instance: a }),
                bf ||
                    ((bf = !0),
                    Fg(function () {
                        bf = !1;
                        var e = Nt;
                        Nt = [];
                        for (var n = 0; n < e.length; n++) {
                            var u = e[n];
                            u.observer.unobserve(u.instance);
                        }
                    })));
        }
        tt.prototype.getClientRects = function () {
            var l = [];
            return (
                Vl(this._fragmentFiber.child, !1, Xg, l, void 0, void 0),
                l
            );
        };
        function Xg(l, t) {
            if (l.tag === 6) {
                l = l.stateNode;
                var a = l.ownerDocument.createRange();
                (a.selectNodeContents(l), t.push.apply(t, a.getClientRects()));
            } else ((l = hl(l)), t.push.apply(t, l.getClientRects()));
            return !1;
        }
        tt.prototype.getRootNode = function (l) {
            var t = se(this._fragmentFiber);
            return t === null ? this : hl(t).getRootNode(l);
        };
        tt.prototype.compareDocumentPosition = function (l) {
            var t = se(this._fragmentFiber);
            if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
            var a = [];
            Vl(this._fragmentFiber.child, !1, zs, a, void 0, void 0);
            var e = hl(t);
            if (a.length === 0) {
                if (((a = e), _d(this._fragmentFiber))) {
                    l: {
                        for (t = this._fragmentFiber.return; t !== null; ) {
                            if (t.tag === 4) {
                                t = t.stateNode.containerInfo;
                                break l;
                            }
                            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
                                break;
                            t = t.return;
                        }
                        t = null;
                    }
                    t != null && (a = t);
                }
                t = this._fragmentFiber;
                var n = (e = a.compareDocumentPosition(l));
                return (
                    a === l
                        ? (n = Node.DOCUMENT_POSITION_CONTAINS)
                        : e & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                          ((a = vr(t)[1]),
                          a === null
                              ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                              : ((l = hl(a).compareDocumentPosition(l)),
                                (n =
                                    l === 0 ||
                                    l & Node.DOCUMENT_POSITION_FOLLOWING
                                        ? Node.DOCUMENT_POSITION_FOLLOWING
                                        : Node.DOCUMENT_POSITION_PRECEDING))),
                    (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
                );
            }
            ((t = hl(a[0])), (n = hl(a[a.length - 1])));
            var u = _d(this._fragmentFiber) ? t.parentElement : e;
            if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
            ((e =
                u.compareDocumentPosition(t) &
                Node.DOCUMENT_POSITION_CONTAINED_BY),
                (u =
                    u.compareDocumentPosition(n) &
                    Node.DOCUMENT_POSITION_CONTAINED_BY));
            var i = t.compareDocumentPosition(l),
                f = n.compareDocumentPosition(l),
                o =
                    i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
                    f & Node.DOCUMENT_POSITION_CONTAINED_BY;
            return (
                (f =
                    e &&
                    u &&
                    i & Node.DOCUMENT_POSITION_FOLLOWING &&
                    f & Node.DOCUMENT_POSITION_PRECEDING),
                (t =
                    (e && t === l) || (u && n === l) || o || f
                        ? Node.DOCUMENT_POSITION_CONTAINED_BY
                        : (!e && t === l) || (!u && n === l)
                          ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                          : i),
                t & Node.DOCUMENT_POSITION_DISCONNECTED ||
                t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
                Vg(t, this._fragmentFiber, a[0], a[a.length - 1], l)
                    ? t
                    : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
            );
        };
        function Vg(l, t, a, e, n) {
            var u = Fa(n);
            if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
                if ((a = !!u))
                    l: {
                        for (; u !== null; ) {
                            if (u.tag === 7 && (u === t || u.alternate === t)) {
                                a = !0;
                                break l;
                            }
                            u = u.return;
                        }
                        a = !1;
                    }
                return a;
            }
            if (l & Node.DOCUMENT_POSITION_CONTAINS) {
                if (u === null)
                    return (
                        (u = n.ownerDocument),
                        n === u || n === u.documentElement || n === u.body
                    );
                l: {
                    for (u = t, t = se(t); u !== null; ) {
                        if (
                            !(
                                (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
                                (u !== t && u.alternate !== t)
                            )
                        ) {
                            u = !0;
                            break l;
                        }
                        u = u.return;
                    }
                    u = !1;
                }
                return u;
            }
            return l & Node.DOCUMENT_POSITION_PRECEDING
                ? ((t = !!u) &&
                      !(t = u === a) &&
                      ((t = Nf(a, u, Ad)),
                      t === null
                          ? (t = !1)
                          : (Vl(t, !0, b1, u, a),
                            (u = Me),
                            (Me = null),
                            (t = u !== null))),
                  t)
                : l & Node.DOCUMENT_POSITION_FOLLOWING
                  ? ((t = !!u) &&
                        !(t = u === e) &&
                        ((t = Nf(e, u, Ad)),
                        t === null
                            ? (t = !1)
                            : (Vl(t, !0, p1, u, e),
                              (u = Me),
                              (Sf = Me = null),
                              (t = u !== null))),
                    t)
                  : !1;
        }
        function km(l, t) {
            var a = l.ownerDocument.createRange();
            (a.selectNodeContents(l),
                (l = a.getBoundingClientRect()),
                window.scrollTo(
                    window.scrollX + l.left,
                    t
                        ? window.scrollY + l.top
                        : window.scrollY + l.bottom - window.innerHeight,
                ));
        }
        tt.prototype.scrollIntoView = function (l) {
            if (typeof l == 'object') throw Error(S(566));
            var t = [];
            Vl(this._fragmentFiber.child, !1, zs, t, void 0, void 0);
            var a = l !== !1;
            if (t.length === 0) {
                var e = vr(this._fragmentFiber);
                if (
                    ((e = a
                        ? e[1] || e[0] || se(this._fragmentFiber)
                        : e[0] || e[1]),
                    e === null)
                )
                    return;
                if (e.tag === 6) {
                    ((l = hl(e)), km(l, a));
                    return;
                }
                if (((e = hl(e)), e.nodeType !== 9)) {
                    if (e.nodeType === 11) {
                        ((a = 'host' in e ? e.host : null),
                            a !== null && a.scrollIntoView(l));
                        return;
                    }
                    e.scrollIntoView(l);
                }
            }
            for (e = a ? t.length - 1 : 0; e !== (a ? -1 : t.length); ) {
                var n = t[e];
                (n.tag === 6
                    ? ((n = hl(n)), km(n, a))
                    : hl(n).scrollIntoView(l),
                    (e += a ? -1 : 1));
            }
        };
        function Zg(l, t) {
            return ((l = hl(l)), Jv(l, t), !1);
        }
        function Jv(l, t) {
            (l.reactFragments == null && (l.reactFragments = new Set()),
                l.reactFragments.add(t));
        }
        function kv(l, t) {
            var a = t._eventListeners;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = a[e];
                    l.addEventListener(
                        n.type,
                        n.attachedListener,
                        un(n.optionsOrUseCapture),
                    );
                }
            l.nodeType !== 3 &&
                ((a = t._observers),
                a !== null &&
                    a.forEach(function (u) {
                        for (var i = 0, f = 0; f < Nt.length; f++) {
                            var o = Nt[f];
                            (o.fragmentInstance !== t ||
                                o.observer !== u ||
                                o.instance !== l) &&
                                (Nt[i++] = o);
                        }
                        ((Nt.length = i), u.observe(l));
                    }),
                Jv(l, t));
        }
        function Lg(l, t) {
            var a = t._eventListeners;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = a[e];
                    l.removeEventListener(
                        n.type,
                        n.attachedListener,
                        un(n.optionsOrUseCapture),
                    );
                }
            l.nodeType !== 3 &&
                ((a = t._observers),
                a !== null &&
                    a.forEach(function (u) {
                        typeof u.rootMargin == 'string'
                            ? Qg(t, u, l)
                            : u.unobserve(l);
                    }),
                l.reactFragments != null && l.reactFragments.delete(t));
        }
        function _o(l) {
            var t = l.firstChild;
            for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
                var a = t;
                switch (((t = t.nextSibling), a.nodeName)) {
                    case 'HTML':
                    case 'HEAD':
                    case 'BODY':
                        (_o(a), Pi(a));
                        continue;
                    case 'SCRIPT':
                    case 'STYLE':
                        continue;
                    case 'LINK':
                        if (a.rel.toLowerCase() === 'stylesheet') continue;
                }
                l.removeChild(a);
            }
        }
        function wg(l, t, a, e) {
            for (; l.nodeType === 1; ) {
                var n = a;
                if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
                    if (!e && (l.nodeName !== 'INPUT' || l.type !== 'hidden'))
                        break;
                } else if (e) {
                    if (!l[pu])
                        switch (t) {
                            case 'meta':
                                if (!l.hasAttribute('itemprop')) break;
                                return l;
                            case 'link':
                                if (
                                    ((u = l.getAttribute('rel')),
                                    u === 'stylesheet' &&
                                        l.hasAttribute('data-precedence'))
                                )
                                    break;
                                if (
                                    u !== n.rel ||
                                    l.getAttribute('href') !==
                                        (n.href == null || n.href === ''
                                            ? null
                                            : n.href) ||
                                    l.getAttribute('crossorigin') !==
                                        (n.crossOrigin == null
                                            ? null
                                            : n.crossOrigin) ||
                                    l.getAttribute('title') !==
                                        (n.title == null ? null : n.title)
                                )
                                    break;
                                return l;
                            case 'style':
                                if (l.hasAttribute('data-precedence')) break;
                                return l;
                            case 'script':
                                if (
                                    ((u = l.getAttribute('src')),
                                    (u !== (n.src == null ? null : n.src) ||
                                        l.getAttribute('type') !==
                                            (n.type == null ? null : n.type) ||
                                        l.getAttribute('crossorigin') !==
                                            (n.crossOrigin == null
                                                ? null
                                                : n.crossOrigin)) &&
                                        u &&
                                        l.hasAttribute('async') &&
                                        !l.hasAttribute('itemprop'))
                                )
                                    break;
                                return l;
                            default:
                                return l;
                        }
                } else if (t === 'input' && l.type === 'hidden') {
                    var u = n.name == null ? null : '' + n.name;
                    if (n.type === 'hidden' && l.getAttribute('name') === u)
                        return l;
                } else return l;
                if (((l = yt(l.nextSibling)), l === null)) break;
            }
            return null;
        }
        function Kg(l, t, a) {
            if (t === '') return null;
            for (; l.nodeType !== 3; )
                if (
                    ((l.nodeType !== 1 ||
                        l.nodeName !== 'INPUT' ||
                        l.type !== 'hidden') &&
                        !a) ||
                    ((l = yt(l.nextSibling)), l === null)
                )
                    return null;
            return l;
        }
        function Fv(l, t) {
            for (; l.nodeType !== 8; )
                if (
                    ((l.nodeType !== 1 ||
                        l.nodeName !== 'INPUT' ||
                        l.type !== 'hidden') &&
                        !t) ||
                    ((l = yt(l.nextSibling)), l === null)
                )
                    return null;
            return l;
        }
        function Ao(l) {
            return l.data === '$?' || l.data === '$~';
        }
        function Os(l) {
            return (
                l.data === '$!' ||
                (l.data === '$?' && l.ownerDocument.readyState !== 'loading')
            );
        }
        function Jg(l, t) {
            var a = l.ownerDocument;
            if (l.data === '$~') l._reactRetry = t;
            else if (l.data !== '$?' || a.readyState !== 'loading') t();
            else {
                var e = function () {
                    (t(), a.removeEventListener('DOMContentLoaded', e));
                };
                (a.addEventListener('DOMContentLoaded', e),
                    (l._reactRetry = e));
            }
        }
        function yt(l) {
            for (; l != null; l = l.nextSibling) {
                var t = l.nodeType;
                if (t === 1 || t === 3) break;
                if (t === 8) {
                    if (
                        ((t = l.data),
                        t === '$' ||
                            t === '$!' ||
                            t === '$?' ||
                            t === '$~' ||
                            t === '&' ||
                            t === 'F!' ||
                            t === 'F')
                    )
                        break;
                    if (t === '/$' || t === '/&') return null;
                }
            }
            return l;
        }
        var Co = null;
        function Fm(l) {
            l = l.nextSibling;
            for (var t = 0; l; ) {
                if (l.nodeType === 8) {
                    var a = l.data;
                    if (a === '/$' || a === '/&') {
                        if (t === 0) return yt(l.nextSibling);
                        t--;
                    } else
                        (a !== '$' &&
                            a !== '$!' &&
                            a !== '$?' &&
                            a !== '$~' &&
                            a !== '&') ||
                            t++;
                }
                l = l.nextSibling;
            }
            return null;
        }
        function $m(l) {
            l = l.previousSibling;
            for (var t = 0; l; ) {
                if (l.nodeType === 8) {
                    var a = l.data;
                    if (
                        a === '$' ||
                        a === '$!' ||
                        a === '$?' ||
                        a === '$~' ||
                        a === '&'
                    ) {
                        if (t === 0) return l;
                        t--;
                    } else (a !== '/$' && a !== '/&') || t++;
                }
                l = l.previousSibling;
            }
            return null;
        }
        function kg(l, t) {
            function a() {
                e = !0;
            }
            if (l.ownerDocument.activeElement === l) return !0;
            var e = !1;
            try {
                (l.ownerDocument.addEventListener('focus', a, !0),
                    (l.focus || HTMLElement.prototype.focus).call(l, t));
            } finally {
                l.ownerDocument.removeEventListener('focus', a, !0);
            }
            return e;
        }
        function Fg(l) {
            Lm(function () {
                Lm(function (t) {
                    return l(t);
                });
            });
        }
        function $v(l, t, a) {
            switch (((t = su(a)), l)) {
                case 'html':
                    if (((l = t.documentElement), !l)) throw Error(S(452));
                    return l;
                case 'head':
                    if (((l = t.head), !l)) throw Error(S(453));
                    return l;
                case 'body':
                    if (((l = t.body), !l)) throw Error(S(454));
                    return l;
                default:
                    throw Error(S(451));
            }
        }
        function Wv(l, t, a) {
            for (var e in a) {
                var n = a[e];
                a.hasOwnProperty(e) && n != null && J(l, t, e, null, zg, n);
            }
            (a.dangerouslySetInnerHTML != null && (l.textContent = ''),
                l.onclick === xt && (l.onclick = null),
                Pi(l));
        }
        function pf(l) {
            for (var t = l.attributes; t.length; ) l.removeAttributeNode(t[0]);
            Pi(l);
        }
        var ht = new Map(),
            Wm = new Set();
        function du(l) {
            if (typeof l.getRootNode == 'function') {
                var t = l.getRootNode();
                if (t.nodeType === 9 || t.nodeType === 11) return t;
            }
            return l.nodeType === 9 ? l : l.ownerDocument;
        }
        var ca = L.d;
        L.d = { f: $g, r: Wg, D: Ig, C: Pg, L: lb, m: tb, X: eb, S: ab, M: nb };
        function $g() {
            var l = ca.f(),
                t = rc();
            return l || t;
        }
        function Wg(l) {
            var t = mn(l);
            t !== null && t.tag === 5 && t.type === 'form' ? x0(t) : ca.r(l);
        }
        var hn = typeof document > 'u' ? null : document;
        function Iv(l, t, a) {
            var e = hn;
            if (e && typeof t == 'string' && t) {
                var n = mt(t);
                ((n = 'link[rel="' + l + '"][href="' + n + '"]'),
                    typeof a == 'string' && (n += '[crossorigin="' + a + '"]'),
                    Wm.has(n) ||
                        (Wm.add(n),
                        (l = { rel: l, crossOrigin: a, href: t }),
                        e.querySelector(n) === null &&
                            ((t = e.createElement('link')),
                            Al(t, 'link', l),
                            Sl(t),
                            e.head.appendChild(t))));
            }
        }
        function Ig(l) {
            (ca.D(l), Iv('dns-prefetch', l, null));
        }
        function Pg(l, t) {
            (ca.C(l, t), Iv('preconnect', l, t));
        }
        function lb(l, t, a) {
            ca.L(l, t, a);
            var e = hn;
            if (e && l && t) {
                var n = 'link[rel="preload"][as="' + mt(t) + '"]';
                t === 'image' && a && a.imageSrcSet
                    ? ((n += '[imagesrcset="' + mt(a.imageSrcSet) + '"]'),
                      typeof a.imageSizes == 'string' &&
                          (n += '[imagesizes="' + mt(a.imageSizes) + '"]'))
                    : (n += '[href="' + mt(l) + '"]');
                var u = n;
                switch (t) {
                    case 'style':
                        u = cn(l);
                        break;
                    case 'script':
                        u = gn(l);
                }
                if (
                    !(
                        ht.has(u) ||
                        ((l = I(
                            {
                                rel: 'preload',
                                href:
                                    t === 'image' && a && a.imageSrcSet
                                        ? void 0
                                        : l,
                                as: t,
                            },
                            a,
                        )),
                        ht.set(u, l),
                        e.querySelector(n) !== null ||
                            (t === 'style' && e.querySelector(Ou(u))) ||
                            (t === 'script' && e.querySelector(_u(u))))
                    )
                ) {
                    var i = e.createElement('link');
                    (Al(i, 'link', l),
                        t === 'style' &&
                            ((i[Ai] = !0),
                            (i.onload = i.onerror =
                                function () {
                                    Ar(i);
                                })),
                        Sl(i),
                        e.head.appendChild(i));
                }
            }
        }
        function tb(l, t) {
            ca.m(l, t);
            var a = hn;
            if (a && l) {
                var e = t && typeof t.as == 'string' ? t.as : 'script',
                    n =
                        'link[rel="modulepreload"][as="' +
                        mt(e) +
                        '"][href="' +
                        mt(l) +
                        '"]',
                    u = n;
                switch (e) {
                    case 'audioworklet':
                    case 'paintworklet':
                    case 'serviceworker':
                    case 'sharedworker':
                    case 'worker':
                    case 'script':
                        u = gn(l);
                }
                if (
                    !ht.has(u) &&
                    ((l = I({ rel: 'modulepreload', href: l }, t)),
                    ht.set(u, l),
                    a.querySelector(n) === null)
                ) {
                    switch (e) {
                        case 'audioworklet':
                        case 'paintworklet':
                        case 'serviceworker':
                        case 'sharedworker':
                        case 'worker':
                        case 'script':
                            if (a.querySelector(_u(u))) return;
                    }
                    ((e = a.createElement('link')),
                        Al(e, 'link', l),
                        Sl(e),
                        a.head.appendChild(e));
                }
            }
        }
        function ab(l, t, a) {
            ca.S(l, t, a);
            var e = hn;
            if (e && l) {
                var n = Xe(e).hoistableStyles,
                    u = cn(l);
                t = t || 'default';
                var i = n.get(u);
                if (!i) {
                    var f = { loading: 0, preload: null };
                    if ((i = e.querySelector(Ou(u)))) f.loading = 5;
                    else {
                        ((l = I(
                            {
                                rel: 'stylesheet',
                                href: l,
                                'data-precedence': t,
                            },
                            a,
                        )),
                            (a = ht.get(u)) && _s(l, a));
                        var o = (i = e.createElement('link'));
                        (Sl(o),
                            Al(o, 'link', l),
                            (o._p = new Promise(function (d, g) {
                                ((o.onload = d), (o.onerror = g));
                            })),
                            o.addEventListener('load', function () {
                                f.loading |= 1;
                            }),
                            o.addEventListener('error', function () {
                                f.loading |= 2;
                            }),
                            (f.loading |= 4),
                            bi(i, t, e));
                    }
                    ((i = {
                        type: 'stylesheet',
                        instance: i,
                        count: 1,
                        state: f,
                    }),
                        n.set(u, i));
                }
            }
        }
        function eb(l, t) {
            ca.X(l, t);
            var a = hn;
            if (a && l) {
                var e = Xe(a).hoistableScripts,
                    n = gn(l),
                    u = e.get(n);
                u ||
                    ((u = a.querySelector(_u(n))),
                    u ||
                        ((l = I({ src: l, async: !0 }, t)),
                        (t = ht.get(n)) && As(l, t),
                        (u = a.createElement('script')),
                        Sl(u),
                        Al(u, 'link', l),
                        a.head.appendChild(u)),
                    (u = {
                        type: 'script',
                        instance: u,
                        count: 1,
                        state: null,
                    }),
                    e.set(n, u));
            }
        }
        function nb(l, t) {
            ca.M(l, t);
            var a = hn;
            if (a && l) {
                var e = Xe(a).hoistableScripts,
                    n = gn(l),
                    u = e.get(n);
                u ||
                    ((u = a.querySelector(_u(n))),
                    u ||
                        ((l = I({ src: l, async: !0, type: 'module' }, t)),
                        (t = ht.get(n)) && As(l, t),
                        (u = a.createElement('script')),
                        Sl(u),
                        Al(u, 'link', l),
                        a.head.appendChild(u)),
                    (u = {
                        type: 'script',
                        instance: u,
                        count: 1,
                        state: null,
                    }),
                    e.set(n, u));
            }
        }
        function Im(l, t, a, e) {
            var n = (n = Ea.current) ? du(n) : null;
            if (!n) throw Error(S(446));
            switch (l) {
                case 'meta':
                case 'title':
                    return null;
                case 'style':
                    return typeof a.precedence == 'string' &&
                        typeof a.href == 'string'
                        ? ((a = cn(a.href)),
                          (t = Xe(n).hoistableStyles),
                          (e = t.get(a)),
                          e ||
                              ((e = {
                                  type: 'style',
                                  instance: null,
                                  count: 0,
                                  state: null,
                              }),
                              t.set(a, e)),
                          e)
                        : {
                              type: 'void',
                              instance: null,
                              count: 0,
                              state: null,
                          };
                case 'link':
                    if (
                        a.rel === 'stylesheet' &&
                        typeof a.href == 'string' &&
                        typeof a.precedence == 'string'
                    ) {
                        l = cn(a.href);
                        var u = Xe(n).hoistableStyles,
                            i = u.get(l);
                        if (
                            (i ||
                                ((n = n.ownerDocument || n),
                                (i = {
                                    type: 'stylesheet',
                                    instance: null,
                                    count: 0,
                                    state: { loading: 0, preload: null },
                                }),
                                u.set(l, i),
                                (u = n.querySelector(Ou(l)))
                                    ? u._p ||
                                      ((i.instance = u), (i.state.loading = 5))
                                    : ((u = ht.get(l)),
                                      u ||
                                          ((u = {
                                              rel: 'preload',
                                              as: 'style',
                                              href: a.href,
                                              crossOrigin: a.crossOrigin,
                                              integrity: a.integrity,
                                              media: a.media,
                                              hrefLang: a.hrefLang,
                                              referrerPolicy: a.referrerPolicy,
                                          }),
                                          ht.set(l, u)),
                                      ub(n, l, u, i.state))),
                            t && e === null)
                        )
                            throw Error(S(528, ''));
                        return i;
                    }
                    if (t && e !== null) throw Error(S(529, ''));
                    return null;
                case 'script':
                    return (
                        (t = a.async),
                        (a = a.src),
                        typeof a == 'string' &&
                        t &&
                        typeof t != 'function' &&
                        typeof t != 'symbol'
                            ? ((a = gn(a)),
                              (t = Xe(n).hoistableScripts),
                              (e = t.get(a)),
                              e ||
                                  ((e = {
                                      type: 'script',
                                      instance: null,
                                      count: 0,
                                      state: null,
                                  }),
                                  t.set(a, e)),
                              e)
                            : {
                                  type: 'void',
                                  instance: null,
                                  count: 0,
                                  state: null,
                              }
                    );
                default:
                    throw Error(S(444, l));
            }
        }
        function cn(l) {
            return 'href="' + mt(l) + '"';
        }
        function Ou(l) {
            return 'link[rel="stylesheet"][' + l + ']';
        }
        function Pv(l) {
            return I({}, l, {
                'data-precedence': l.precedence,
                precedence: null,
            });
        }
        function ub(l, t, a, e) {
            if (
                (t = l.querySelector(
                    'link[rel="preload"][as="style"][' + t + ']',
                ))
            ) {
                if (t[Ai] !== !0) {
                    e.loading = 1;
                    return;
                }
            } else
                ((t = l.createElement('link')),
                    (t[Ai] = !0),
                    (t.onload = t.onerror = Ar.bind(null, t)),
                    Al(t, 'link', a),
                    Sl(t),
                    l.head.appendChild(t));
            ((e.preload = t),
                t.addEventListener('load', function () {
                    return (e.loading |= 1);
                }),
                t.addEventListener('error', function () {
                    return (e.loading |= 2);
                }));
        }
        function gn(l) {
            return '[src="' + mt(l) + '"]';
        }
        function _u(l) {
            return 'script[async]' + l;
        }
        function Pm(l, t, a) {
            if ((t.count++, t.instance === null))
                switch (t.type) {
                    case 'style':
                        var e = l.querySelector(
                            'style[data-href~="' + mt(a.href) + '"]',
                        );
                        if (e) return ((t.instance = e), Sl(e), e);
                        var n = I({}, a, {
                            'data-href': a.href,
                            'data-precedence': a.precedence,
                            href: null,
                            precedence: null,
                        });
                        return (
                            (e = (l.ownerDocument || l).createElement('style')),
                            Sl(e),
                            Al(e, 'style', n),
                            bi(e, a.precedence, l),
                            (t.instance = e)
                        );
                    case 'stylesheet':
                        n = cn(a.href);
                        var u = l.querySelector(Ou(n));
                        if (u)
                            return (
                                (t.state.loading |= 4),
                                (t.instance = u),
                                Sl(u),
                                u
                            );
                        ((e = Pv(a)),
                            (n = ht.get(n)) && _s(e, n),
                            (u = (l.ownerDocument || l).createElement('link')),
                            Sl(u));
                        var i = u;
                        return (
                            (i._p = new Promise(function (f, o) {
                                ((i.onload = f), (i.onerror = o));
                            })),
                            Al(u, 'link', e),
                            (t.state.loading |= 4),
                            bi(u, a.precedence, l),
                            (t.instance = u)
                        );
                    case 'script':
                        return (
                            (u = gn(a.src)),
                            (n = l.querySelector(_u(u)))
                                ? ((t.instance = n), Sl(n), n)
                                : ((e = a),
                                  (n = ht.get(u)) && ((e = I({}, a)), As(e, n)),
                                  (l = l.ownerDocument || l),
                                  (n = l.createElement('script')),
                                  Sl(n),
                                  Al(n, 'link', e),
                                  l.head.appendChild(n),
                                  (t.instance = n))
                        );
                    case 'void':
                        return null;
                    default:
                        throw Error(S(443, t.type));
                }
            else
                t.type === 'stylesheet' &&
                    (t.state.loading & 4) === 0 &&
                    ((e = t.instance),
                    (t.state.loading |= 4),
                    bi(e, a.precedence, l));
            return t.instance;
        }
        function bi(l, t, a) {
            for (
                var e = a.querySelectorAll(
                        'link[rel="stylesheet"][data-precedence],style[data-precedence]',
                    ),
                    n = e.length ? e[e.length - 1] : null,
                    u = n,
                    i = 0;
                i < e.length;
                i++
            ) {
                var f = e[i];
                if (f.dataset.precedence === t) u = f;
                else if (u !== n) break;
            }
            u
                ? u.parentNode.insertBefore(l, u.nextSibling)
                : ((t = a.nodeType === 9 ? a.head : a),
                  t.insertBefore(l, t.firstChild));
        }
        function _s(l, t) {
            (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
                l.referrerPolicy == null &&
                    (l.referrerPolicy = t.referrerPolicy),
                l.title == null && (l.title = t.title));
        }
        function As(l, t) {
            (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
                l.referrerPolicy == null &&
                    (l.referrerPolicy = t.referrerPolicy),
                l.integrity == null && (l.integrity = t.integrity));
        }
        var pi = null;
        function lr(l, t, a) {
            if (pi === null) {
                var e = new Map(),
                    n = (pi = new Map());
                n.set(a, e);
            } else
                ((n = pi), (e = n.get(a)), e || ((e = new Map()), n.set(a, e)));
            if (e.has(l)) return e;
            for (
                e.set(l, null), a = a.getElementsByTagName(l), n = 0;
                n < a.length;
                n++
            ) {
                var u = a[n];
                if (
                    !(
                        u[pu] ||
                        u[El] ||
                        (l === 'link' && u.getAttribute('rel') === 'stylesheet')
                    ) &&
                    u.namespaceURI !==
                        atob('aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=')
                ) {
                    var i = u.getAttribute(t) || '';
                    i = l + i;
                    var f = e.get(i);
                    f ? f.push(u) : e.set(i, [u]);
                }
            }
            return e;
        }
        function Mo(l, t, a) {
            ((l = l.ownerDocument || l),
                l.head.insertBefore(
                    a,
                    t === 'title' ? l.querySelector('head > title') : null,
                ));
        }
        function ib(l, t, a) {
            if (a === 1 || t.itemProp != null) return !1;
            switch (l) {
                case 'meta':
                case 'title':
                    return !0;
                case 'style':
                    if (
                        typeof t.precedence != 'string' ||
                        typeof t.href != 'string' ||
                        t.href === ''
                    )
                        break;
                    return !0;
                case 'link':
                    if (
                        typeof t.rel != 'string' ||
                        typeof t.href != 'string' ||
                        t.href === '' ||
                        t.onLoad ||
                        t.onError
                    )
                        break;
                    return t.rel === 'stylesheet'
                        ? ((l = t.disabled),
                          typeof t.precedence == 'string' && l == null)
                        : !0;
                case 'script':
                    if (
                        t.async &&
                        typeof t.async != 'function' &&
                        typeof t.async != 'symbol' &&
                        !t.onLoad &&
                        !t.onError &&
                        t.src &&
                        typeof t.src == 'string'
                    )
                        return !0;
            }
            return !1;
        }
        function tr(l, t) {
            return (
                l === 'img' &&
                t.src != null &&
                t.src !== '' &&
                t.onLoad == null &&
                t.loading !== 'lazy'
            );
        }
        function ly(l) {
            return !(l.type === 'stylesheet' && (l.state.loading & 3) === 0);
        }
        function ty(l) {
            return (
                (l.width || 100) *
                (l.height || 100) *
                (typeof devicePixelRatio == 'number' ? devicePixelRatio : 1) *
                0.25
            );
        }
        function ar(l, t) {
            typeof t.decode == 'function' &&
                (l.imgCount++,
                t.complete ||
                    ((l.imgBytes += ty(t)), l.suspenseyImages.push(t)),
                (l = ob.bind(l)),
                t.decode().then(l, l));
        }
        function cb(l, t, a, e) {
            if (
                a.type === 'stylesheet' &&
                (typeof e.media != 'string' ||
                    matchMedia(e.media).matches !== !1) &&
                (a.state.loading & 4) === 0
            ) {
                if (a.instance === null) {
                    var n = cn(e.href),
                        u = t.querySelector(Ou(n));
                    if (u) {
                        ((t = u._p),
                            t !== null &&
                                typeof t == 'object' &&
                                typeof t.then == 'function' &&
                                (l.count++, (l = mu.bind(l)), t.then(l, l)),
                            (a.state.loading |= 4),
                            (a.instance = u),
                            Sl(u));
                        return;
                    }
                    ((u = t.ownerDocument || t),
                        (e = Pv(e)),
                        (n = ht.get(n)) && _s(e, n),
                        (u = u.createElement('link')),
                        Sl(u));
                    var i = u;
                    ((i._p = new Promise(function (f, o) {
                        ((i.onload = f), (i.onerror = o));
                    })),
                        Al(u, 'link', e),
                        (a.instance = u));
                }
                (l.stylesheets === null && (l.stylesheets = new Map()),
                    l.stylesheets.set(a, t),
                    (t = a.state.preload) &&
                        (a.state.loading & 3) === 0 &&
                        (l.count++,
                        (a = mu.bind(l)),
                        t.addEventListener('load', a),
                        t.addEventListener('error', a)));
            }
        }
        var Si = 0;
        function fb(l, t) {
            return (
                l.stylesheets && l.count === 0 && Ni(l, l.stylesheets),
                0 < l.count || 0 < l.imgCount
                    ? function (a) {
                          var e = setTimeout(function () {
                              if (
                                  (l.stylesheets && Ni(l, l.stylesheets),
                                  l.unsuspend)
                              ) {
                                  var u = l.unsuspend;
                                  ((l.unsuspend = null), u());
                              }
                          }, 6e4 + t);
                          0 < l.imgBytes && Si === 0 && (Si = 62500 * _g());
                          var n = setTimeout(
                              function () {
                                  if (
                                      ((l.waitingForImages = !1),
                                      l.count === 0 &&
                                          (l.stylesheets &&
                                              Ni(l, l.stylesheets),
                                          l.unsuspend))
                                  ) {
                                      var u = l.unsuspend;
                                      ((l.unsuspend = null), u());
                                  }
                              },
                              (l.imgBytes > Si ? 50 : 800) + t,
                          );
                          return (
                              (l.unsuspend = a),
                              function () {
                                  ((l.unsuspend = null),
                                      clearTimeout(e),
                                      clearTimeout(n));
                              }
                          );
                      }
                    : null
            );
        }
        function ay(l) {
            if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
                if (l.stylesheets) Ni(l, l.stylesheets);
                else if (l.unsuspend) {
                    var t = l.unsuspend;
                    ((l.unsuspend = null), t());
                }
            }
        }
        function mu() {
            (this.count--, ay(this));
        }
        function ob() {
            (this.imgCount--, ay(this));
        }
        var $i = null;
        function Ni(l, t) {
            ((l.stylesheets = null),
                l.unsuspend !== null &&
                    (l.count++,
                    ($i = new Map()),
                    t.forEach(sb, l),
                    ($i = null),
                    mu.call(l)));
        }
        function sb(l, t) {
            if (!(t.state.loading & 4)) {
                var a = $i.get(l);
                if (a) var e = a.get(null);
                else {
                    ((a = new Map()), $i.set(l, a));
                    for (
                        var n = l.querySelectorAll(
                                'link[data-precedence],style[data-precedence]',
                            ),
                            u = 0;
                        u < n.length;
                        u++
                    ) {
                        var i = n[u];
                        (i.nodeName === 'LINK' ||
                            i.getAttribute('media') !== 'not all') &&
                            (a.set(i.dataset.precedence, i), (e = i));
                    }
                    e && a.set(null, e);
                }
                ((n = t.instance),
                    (i = n.getAttribute('data-precedence')),
                    (u = a.get(i) || e),
                    u === e && a.set(null, n),
                    a.set(i, n),
                    this.count++,
                    (e = mu.bind(this)),
                    n.addEventListener('load', e),
                    n.addEventListener('error', e),
                    u
                        ? u.parentNode.insertBefore(n, u.nextSibling)
                        : ((l = l.nodeType === 9 ? l.head : l),
                          l.insertBefore(n, l.firstChild)),
                    (t.state.loading |= 4));
            }
        }
        var fn = {
            $$typeof: Bt,
            Provider: null,
            Consumer: null,
            _currentValue: Wa,
            _currentValue2: Wa,
            _threadCount: 0,
        };
        function db(l, t, a, e, n, u, i, f, o) {
            ((this.tag = 1),
                (this.containerInfo = l),
                (this.pingCache = this.current = this.pendingChildren = null),
                (this.timeoutHandle = -1),
                (this.callbackNode =
                    this.next =
                    this.pendingContext =
                    this.context =
                    this.cancelPendingCommit =
                        null),
                (this.callbackPriority = 0),
                (this.expirationTimes = Kc(-1)),
                (this.entangledLanes =
                    this.shellSuspendCounter =
                    this.errorRecoveryDisabledLanes =
                    this.expiredLanes =
                    this.warmLanes =
                    this.pingedLanes =
                    this.suspendedLanes =
                    this.pendingLanes =
                        0),
                (this.entanglements = Kc(0)),
                (this.hiddenUpdates = Kc(null)),
                (this.identifierPrefix = e),
                (this.onUncaughtError = n),
                (this.onCaughtError = u),
                (this.onRecoverableError = i),
                (this.pooledCache = null),
                (this.pooledCacheLanes = 0),
                (this.formState = o),
                (this.transitionTypes = null),
                (this.incompleteTransitions = new Map()));
        }
        function ey(l, t, a, e, n, u, i, f, o, d, g, p) {
            return (
                (l = new db(l, t, a, i, o, d, g, p, f)),
                (t = 1),
                u === !0 && (t |= 24),
                (u = Ql(3, null, null, t)),
                (l.current = u),
                (u.stateNode = l),
                (t = Jo()),
                t.refCount++,
                (l.pooledCache = t),
                t.refCount++,
                (u.memoizedState = { element: e, isDehydrated: a, cache: t }),
                $o(u),
                l
            );
        }
        function ny(l) {
            return l ? ((l = qe), l) : qe;
        }
        function uy(l, t, a, e, n, u) {
            ((n = ny(n)),
                e.context === null ? (e.context = n) : (e.pendingContext = n),
                (e = Oa(t)),
                (e.payload = { element: a }),
                (u = u === void 0 ? null : u),
                u !== null && (e.callback = u),
                (a = _a(l, e, t)),
                a !== null && (Xl(a, l, t), Ln(a, l, t)));
        }
        function er(l, t) {
            if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
                var a = l.retryLane;
                l.retryLane = a !== 0 && a < t ? a : t;
            }
        }
        function Cs(l, t) {
            (er(l, t), (l = l.alternate) && er(l, t));
        }
        function iy(l) {
            if (l.tag === 13 || l.tag === 31) {
                var t = re(l, 67108864);
                (t !== null && Xl(t, l, 67108864), Cs(l, 67108864));
            }
        }
        function nr(l) {
            if (l.tag === 13 || l.tag === 31) {
                var t = Pl();
                t = xo(t);
                var a = re(l, t);
                (a !== null && Xl(a, l, t), Cs(l, t));
            }
        }
        var on = !0;
        function mb(l, t, a, e) {
            var n = D.T;
            D.T = null;
            var u = L.p;
            try {
                ((L.p = 2), Ms(l, t, a, e));
            } finally {
                ((L.p = u), (D.T = n));
            }
        }
        function rb(l, t, a, e) {
            var n = D.T;
            D.T = null;
            var u = L.p;
            try {
                ((L.p = 8), Ms(l, t, a, e));
            } finally {
                ((L.p = u), (D.T = n));
            }
        }
        function Ms(l, t, a, e) {
            if (on) {
                var n = Do(e);
                if (n === null) (hf(l, t, e, Wi, a), ur(l, e));
                else if (yb(n, l, t, a, e)) e.stopPropagation();
                else if ((ur(l, e), t & 4 && -1 < vb.indexOf(l))) {
                    for (; n !== null; ) {
                        var u = mn(n);
                        if (u !== null)
                            switch (u.tag) {
                                case 3:
                                    if (
                                        ((u = u.stateNode),
                                        u.current.memoizedState.isDehydrated)
                                    ) {
                                        var i = Ka(u.pendingLanes);
                                        if (i !== 0) {
                                            var f = u;
                                            for (
                                                f.pendingLanes |= 2,
                                                    f.entangledLanes |= 2;
                                                i;
                                            ) {
                                                var o = 1 << (31 - Il(i));
                                                ((f.entanglements[1] |= o),
                                                    (i &= ~o));
                                            }
                                            (Vt(u),
                                                (Z & 6) === 0 &&
                                                    ((wi = $l() + 500),
                                                    zu(0, !1)));
                                        }
                                    }
                                    break;
                                case 31:
                                case 13:
                                    ((f = re(u, 2)),
                                        f !== null && Xl(f, u, 2),
                                        rc(),
                                        Cs(u, 2));
                            }
                        if (
                            ((u = Do(e)),
                            u === null && hf(l, t, e, Wi, a),
                            u === n)
                        )
                            break;
                        n = u;
                    }
                    n !== null && e.stopPropagation();
                } else hf(l, t, e, null, a);
            }
        }
        function Do(l) {
            return ((l = Go(l)), Ds(l));
        }
        var Wi = null;
        function Ds(l) {
            if (((Wi = null), (l = Fa(l)), l !== null)) {
                var t = yu(l);
                if (t === null) l = null;
                else {
                    var a = t.tag;
                    if (a === 13) {
                        if (((l = dr(t)), l !== null)) return l;
                        l = null;
                    } else if (a === 31) {
                        if (((l = mr(t)), l !== null)) return l;
                        l = null;
                    } else if (a === 3) {
                        if (t.stateNode.current.memoizedState.isDehydrated)
                            return t.tag === 3
                                ? t.stateNode.containerInfo
                                : null;
                        l = null;
                    } else t !== l && (l = null);
                }
            }
            return ((Wi = l), null);
        }
        function cy(l) {
            switch (l) {
                case 'beforetoggle':
                case 'cancel':
                case 'click':
                case 'close':
                case 'contextmenu':
                case 'copy':
                case 'cut':
                case 'auxclick':
                case 'dblclick':
                case 'dragend':
                case 'dragstart':
                case 'drop':
                case 'focusin':
                case 'focusout':
                case 'input':
                case 'invalid':
                case 'keydown':
                case 'keypress':
                case 'keyup':
                case 'mousedown':
                case 'mouseup':
                case 'paste':
                case 'pause':
                case 'play':
                case 'pointercancel':
                case 'pointerdown':
                case 'pointerup':
                case 'ratechange':
                case 'reset':
                case 'seeked':
                case 'submit':
                case 'toggle':
                case 'touchcancel':
                case 'touchend':
                case 'touchstart':
                case 'volumechange':
                case 'change':
                case 'selectionchange':
                case 'textInput':
                case 'compositionstart':
                case 'compositionend':
                case 'compositionupdate':
                case 'beforeblur':
                case 'afterblur':
                case 'beforeinput':
                case 'blur':
                case 'fullscreenchange':
                case 'fullscreenerror':
                case 'focus':
                case 'hashchange':
                case 'popstate':
                case 'select':
                case 'selectstart':
                    return 2;
                case 'drag':
                case 'dragenter':
                case 'dragexit':
                case 'dragleave':
                case 'dragover':
                case 'mousemove':
                case 'mouseout':
                case 'mouseover':
                case 'pointermove':
                case 'pointerout':
                case 'pointerover':
                case 'resize':
                case 'scroll':
                case 'touchmove':
                case 'wheel':
                case 'mouseenter':
                case 'mouseleave':
                case 'pointerenter':
                case 'pointerleave':
                    return 8;
                case 'message':
                    switch (C1()) {
                        case br:
                            return 2;
                        case pr:
                            return 8;
                        case _i:
                        case M1:
                            return 32;
                        case Sr:
                            return 268435456;
                        default:
                            return 32;
                    }
                default:
                    return 32;
            }
        }
        var Uo = !1,
            Da = null,
            Ua = null,
            Ra = null,
            ru = new Map(),
            vu = new Map(),
            ha = [],
            vb =
                'mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset'.split(
                    ' ',
                );
        function ur(l, t) {
            switch (l) {
                case 'focusin':
                case 'focusout':
                    Da = null;
                    break;
                case 'dragenter':
                case 'dragleave':
                    Ua = null;
                    break;
                case 'mouseover':
                case 'mouseout':
                    Ra = null;
                    break;
                case 'pointerover':
                case 'pointerout':
                    ru.delete(t.pointerId);
                    break;
                case 'gotpointercapture':
                case 'lostpointercapture':
                    vu.delete(t.pointerId);
            }
        }
        function Hn(l, t, a, e, n, u) {
            return l === null || l.nativeEvent !== u
                ? ((l = {
                      blockedOn: t,
                      domEventName: a,
                      eventSystemFlags: e,
                      nativeEvent: u,
                      targetContainers: [n],
                  }),
                  t !== null && ((t = mn(t)), t !== null && iy(t)),
                  l)
                : ((l.eventSystemFlags |= e),
                  (t = l.targetContainers),
                  n !== null && t.indexOf(n) === -1 && t.push(n),
                  l);
        }
        function yb(l, t, a, e, n) {
            switch (t) {
                case 'focusin':
                    return ((Da = Hn(Da, l, t, a, e, n)), !0);
                case 'dragenter':
                    return ((Ua = Hn(Ua, l, t, a, e, n)), !0);
                case 'mouseover':
                    return ((Ra = Hn(Ra, l, t, a, e, n)), !0);
                case 'pointerover':
                    var u = n.pointerId;
                    return (
                        ru.set(u, Hn(ru.get(u) || null, l, t, a, e, n)),
                        !0
                    );
                case 'gotpointercapture':
                    return (
                        (u = n.pointerId),
                        vu.set(u, Hn(vu.get(u) || null, l, t, a, e, n)),
                        !0
                    );
            }
            return !1;
        }
        function fy(l) {
            var t = Fa(l.target);
            if (t !== null) {
                var a = yu(t);
                if (a !== null) {
                    if (((t = a.tag), t === 13)) {
                        if (((t = dr(a)), t !== null)) {
                            ((l.blockedOn = t),
                                Ud(l.priority, function () {
                                    nr(a);
                                }));
                            return;
                        }
                    } else if (t === 31) {
                        if (((t = mr(a)), t !== null)) {
                            ((l.blockedOn = t),
                                Ud(l.priority, function () {
                                    nr(a);
                                }));
                            return;
                        }
                    } else if (
                        t === 3 &&
                        a.stateNode.current.memoizedState.isDehydrated
                    ) {
                        l.blockedOn =
                            a.tag === 3 ? a.stateNode.containerInfo : null;
                        return;
                    }
                }
            }
            l.blockedOn = null;
        }
        function Ti(l) {
            if (l.blockedOn !== null) return !1;
            for (var t = l.targetContainers; 0 < t.length; ) {
                var a = Do(l.nativeEvent);
                if (a === null) {
                    a = l.nativeEvent;
                    var e = new a.constructor(a.type, a);
                    ((Hf = e), a.target.dispatchEvent(e), (Hf = null));
                } else
                    return (
                        (t = mn(a)),
                        t !== null && iy(t),
                        (l.blockedOn = a),
                        !1
                    );
                t.shift();
            }
            return !0;
        }
        function ir(l, t, a) {
            Ti(l) && a.delete(t);
        }
        function hb() {
            ((Uo = !1),
                Da !== null && Ti(Da) && (Da = null),
                Ua !== null && Ti(Ua) && (Ua = null),
                Ra !== null && Ti(Ra) && (Ra = null),
                ru.forEach(ir),
                vu.forEach(ir));
        }
        function ai(l, t) {
            l.blockedOn === t &&
                ((l.blockedOn = null),
                Uo ||
                    ((Uo = !0),
                    gl.unstable_scheduleCallback(
                        gl.unstable_NormalPriority,
                        hb,
                    )));
        }
        var ei = null;
        function cr(l) {
            ei !== l &&
                ((ei = l),
                gl.unstable_scheduleCallback(
                    gl.unstable_NormalPriority,
                    function () {
                        ei === l && (ei = null);
                        for (var t = 0; t < l.length; t += 3) {
                            var a = l[t],
                                e = l[t + 1],
                                n = l[t + 2];
                            if (typeof e != 'function') {
                                if (Ds(e || a) === null) continue;
                                break;
                            }
                            var u = mn(a);
                            u !== null &&
                                (l.splice(t, 3),
                                (t -= 3),
                                Ff(
                                    u,
                                    {
                                        pending: !0,
                                        data: n,
                                        method: a.method,
                                        action: e,
                                    },
                                    e,
                                    n,
                                ));
                        }
                    },
                ));
        }
        function sn(l) {
            function t(o) {
                return ai(o, l);
            }
            (Da !== null && ai(Da, l),
                Ua !== null && ai(Ua, l),
                Ra !== null && ai(Ra, l),
                ru.forEach(t),
                vu.forEach(t));
            for (var a = 0; a < ha.length; a++) {
                var e = ha[a];
                e.blockedOn === l && (e.blockedOn = null);
            }
            for (; 0 < ha.length && ((a = ha[0]), a.blockedOn === null); )
                (fy(a), a.blockedOn === null && ha.shift());
            if (((a = (l.ownerDocument || l).$$reactFormReplay), a != null))
                for (e = 0; e < a.length; e += 3) {
                    var n = a[e],
                        u = a[e + 1],
                        i = n[Zl] || null;
                    if (typeof u == 'function') i || cr(a);
                    else if (i) {
                        var f = null;
                        if (u && u.hasAttribute('formAction')) {
                            if (((n = u), (i = u[Zl] || null)))
                                f = i.formAction;
                            else if (Ds(n) !== null) continue;
                        } else f = i.action;
                        (typeof f == 'function'
                            ? (a[e + 1] = f)
                            : (a.splice(e, 3), (e -= 3)),
                            cr(a));
                    }
                }
        }
        function oy() {
            function l(u) {
                u.canIntercept &&
                    u.info === 'react-transition' &&
                    u.intercept({
                        handler: function () {
                            return new Promise(function (i) {
                                return (n = i);
                            });
                        },
                        focusReset: 'manual',
                        scroll: 'manual',
                    });
            }
            function t() {
                (n !== null && (n(), (n = null)), e || setTimeout(a, 20));
            }
            function a() {
                if (!e && !navigation.transition) {
                    var u = navigation.currentEntry;
                    u &&
                        u.url != null &&
                        navigation.navigate(u.url, {
                            state: u.getState(),
                            info: 'react-transition',
                            history: 'replace',
                        });
                }
            }
            if (typeof navigation == 'object') {
                var e = !1,
                    n = null;
                return (
                    navigation.addEventListener('navigate', l),
                    navigation.addEventListener('navigatesuccess', t),
                    navigation.addEventListener('navigateerror', t),
                    setTimeout(a, 100),
                    function () {
                        ((e = !0),
                            navigation.removeEventListener('navigate', l),
                            navigation.removeEventListener(
                                'navigatesuccess',
                                t,
                            ),
                            navigation.removeEventListener('navigateerror', t),
                            n !== null && (n(), (n = null)));
                    }
                );
            }
        }
        function Us(l) {
            this._internalRoot = l;
        }
        hc.prototype.render = Us.prototype.render = function (l) {
            var t = this._internalRoot;
            if (t === null) throw Error(S(409));
            var a = t.current,
                e = Pl();
            uy(a, e, l, t, null, null);
        };
        hc.prototype.unmount = Us.prototype.unmount = function () {
            var l = this._internalRoot;
            if (l !== null) {
                this._internalRoot = null;
                var t = l.containerInfo;
                (uy(l.current, 2, null, l, null, null), rc(), (t[dn] = null));
            }
        };
        function hc(l) {
            this._internalRoot = l;
        }
        hc.prototype.unstable_scheduleHydration = function (l) {
            if (l) {
                var t = _r();
                l = { blockedOn: null, target: l, priority: t };
                for (
                    var a = 0;
                    a < ha.length && t !== 0 && t < ha[a].priority;
                    a++
                );
                (ha.splice(a, 0, l), a === 0 && fy(l));
            }
        };
        var fr = or.version;
        if (fr !== '19.3.1') throw Error(S(527, fr, '19.3.1'));
        L.findDOMNode = function (l) {
            var t = l._reactInternals;
            if (t === void 0)
                throw typeof l.render == 'function'
                    ? Error(S(188))
                    : ((l = Object.keys(l).join(',')), Error(S(268, l)));
            return (
                (l = g1(t)),
                (l = l !== null ? rr(l) : null),
                (l = l === null ? null : l.stateNode),
                l
            );
        };
        var gb = {
            bundleType: 0,
            version: '19.3.1',
            rendererPackageName: 'react-dom',
            currentDispatcherRef: D,
            reconcilerVersion: '19.3.1',
        };
        if (
            typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < 'u' &&
            ((Bn = __REACT_DEVTOOLS_GLOBAL_HOOK__),
            !Bn.isDisabled && Bn.supportsFiber)
        )
            try {
                ((hu = Bn.inject(gb)), (Wl = Bn));
            } catch {}
        var Bn;
        gc.createRoot = function (l, t) {
            if (!sr(l)) throw Error(S(299));
            var a = !1,
                e = '',
                n = Z0,
                u = L0,
                i = w0;
            return (
                t != null &&
                    (t.unstable_strictMode === !0 && (a = !0),
                    t.identifierPrefix !== void 0 && (e = t.identifierPrefix),
                    t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
                    t.onCaughtError !== void 0 && (u = t.onCaughtError),
                    t.onRecoverableError !== void 0 &&
                        (i = t.onRecoverableError)),
                (t = ey(l, 1, !1, null, null, a, e, null, n, u, i, oy)),
                (l[dn] = t.current),
                Ts(l),
                new Us(t)
            );
        };
        gc.hydrateRoot = function (l, t, a) {
            if (!sr(l)) throw Error(S(299));
            var e = !1,
                n = '',
                u = Z0,
                i = L0,
                f = w0,
                o = null;
            return (
                a != null &&
                    (a.unstable_strictMode === !0 && (e = !0),
                    a.identifierPrefix !== void 0 && (n = a.identifierPrefix),
                    a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
                    a.onCaughtError !== void 0 && (i = a.onCaughtError),
                    a.onRecoverableError !== void 0 &&
                        (f = a.onRecoverableError),
                    a.formState !== void 0 && (o = a.formState)),
                (t = ey(l, 1, !0, t, a ?? null, e, n, o, u, i, f, oy)),
                (t.context = ny(null)),
                (a = t.current),
                (e = Pl()),
                (e = xo(e)),
                (n = Oa(e)),
                (n.callback = null),
                _a(a, n, e),
                (a = e),
                (t.current.lanes = a),
                bu(t, a),
                Vt(t),
                (l[dn] = t.current),
                Ts(l),
                new hc(t)
            );
        };
        gc.version = '19.3.1';
    });
    var ry = _t((jb, my) => {
        'use strict';
        function dy() {
            if (
                !(
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
                )
            )
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dy);
                } catch (l) {
                    console.error(l);
                }
        }
        (dy(), (my.exports = sy()));
    });
    var yy = _t((bc) => {
        'use strict';
        var bb = Symbol.for('react.transitional.element'),
            pb = Symbol.for('react.fragment');
        function vy(l, t, a) {
            var e = null;
            if (
                (a !== void 0 && (e = '' + a),
                t.key !== void 0 && (e = '' + t.key),
                'key' in t)
            ) {
                a = {};
                for (var n in t) n !== 'key' && (a[n] = t[n]);
            } else a = t;
            return (
                (t = a.ref),
                {
                    $$typeof: bb,
                    type: l,
                    key: e,
                    ref: t !== void 0 ? t : null,
                    props: a,
                }
            );
        }
        bc.Fragment = pb;
        bc.jsx = vy;
        bc.jsxs = vy;
    });
    var ye = _t((Xb, hy) => {
        'use strict';
        hy.exports = yy();
    });
    var wb = At(Se()),
        Cy = At(ry());
    var by = At(Se()),
        F = At(ye()),
        Sb = 'gyanpath.admin.v1';
    function Nb() {
        let l = window.GP_DATA || {};
        try {
            let t = localStorage.getItem(Sb);
            if (t) {
                let a = JSON.parse(t);
                (Array.isArray(a.books) && (l.books = a.books),
                    a.articles && (l.articles = a.articles),
                    a.bookContent &&
                        (l.bookContent = Object.assign(
                            {},
                            l.bookContent,
                            a.bookContent,
                        )));
            }
        } catch {}
        return l;
    }
    var at = {};
    async function py() {
        if (!window.GP_DATA)
            try {
                let t = await fetch('assets/data.json');
                window.GP_DATA = await t.json();
            } catch {
                window.GP_DATA = {
                    meta: {},
                    books: [],
                    articles: {},
                    bookContent: {},
                };
            }
        let l = Nb();
        return (
            Object.keys(at).forEach((t) => {
                delete at[t];
            }),
            Object.assign(at, l),
            at
        );
    }
    function bn(l) {
        let t = (at.bookContent && at.bookContent[l]) || null;
        return (
            t ||
            (typeof window < 'u' &&
                window.GP_CONTENT &&
                window.GP_CONTENT[l]) ||
            null
        );
    }
    function Rs(l) {
        if (bn(l)) return !0;
        let t = (at.books || []).find((a) => a.id === l);
        return !!(t && t.hasContent);
    }
    function Sy(l) {
        if (!l) return Promise.resolve(null);
        let t = bn(l);
        if (t) return Promise.resolve(t);
        let a = (at.books || []).find((n) => n.id === l);
        return !(
            typeof window < 'u' &&
            window.GP_CONTENT &&
            Object.prototype.hasOwnProperty.call(window.GP_CONTENT, l)
        ) &&
            (!a || !a.hasContent)
            ? Promise.resolve(null)
            : fetch('assets/content/' + l + '.json')
                  .then((n) => (n.ok ? n.json() : null))
                  .then((n) =>
                      n
                          ? (typeof window < 'u' &&
                                (window.GP_CONTENT || (window.GP_CONTENT = {}),
                                window.GP_CONTENT[l] ||
                                    (window.GP_CONTENT[l] = n)),
                            bn(l))
                          : null,
                  )
                  .catch(() => null);
    }
    var Ll = (l) =>
            String(l).replace(
                /[0-9]/g,
                (t) =>
                    '\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF'[
                        Number(t)
                    ],
            ),
        Hs = (l) =>
            `${l.title} ${l.english} ${l.author} ${l.categoryLabel} ${l.coverTop} ${l.excerpt} ${l.summary}`.toLocaleLowerCase(
                'bn',
            );
    function Zt({ text: l }) {
        let t = String(l || '').split(/\*\*(.+?)\*\*/g);
        return (0, F.jsx)(F.Fragment, {
            children: t.map((a, e) =>
                e % 2 === 1
                    ? (0, F.jsx)('strong', { children: a }, e)
                    : (0, F.jsx)(by.default.Fragment, { children: a }, e),
            ),
        });
    }
    function gy({ block: l }) {
        if (l.type === 'ul' || l.type === 'check')
            return (0, F.jsx)('ul', {
                className: l.type === 'check' ? 'check' : void 0,
                children: (l.items || []).map((a, e) =>
                    (0, F.jsx)(
                        'li',
                        { children: (0, F.jsx)(Zt, { text: a }) },
                        e,
                    ),
                ),
            });
        if (l.type === 'ol')
            return (0, F.jsx)('ol', {
                className: 'bn-list',
                children: (l.items || []).map((a, e) =>
                    (0, F.jsxs)(
                        'li',
                        {
                            children: [
                                (0, F.jsxs)('span', {
                                    className: 'n',
                                    children: [Ll(e + 1), '.'],
                                }),
                                ' ',
                                (0, F.jsx)(Zt, { text: a }),
                            ],
                        },
                        e,
                    ),
                ),
            });
        let t = l.type === 'para' ? void 0 : l.type;
        return (0, F.jsx)('p', {
            className: t,
            children: (0, F.jsx)(Zt, { text: l.text || '' }),
        });
    }
    function Ny({ entry: l }) {
        return l
            ? (0, F.jsx)(F.Fragment, {
                  children: (l.parts || []).map((t, a) =>
                      (0, F.jsxs)(
                          'section',
                          {
                              className: 'br-part',
                              id: `brp-${a + 1}`,
                              children: [
                                  (0, F.jsxs)('span', {
                                      className: 'part-kicker',
                                      children: [
                                          '\u0985\u0982\u09B6 ',
                                          Ll(a + 1),
                                      ],
                                  }),
                                  (0, F.jsx)('h2', {
                                      id: `brh-${a + 1}`,
                                      children: (0, F.jsx)(Zt, {
                                          text: t.title,
                                      }),
                                  }),
                                  (t.intro || []).map((e, n) =>
                                      (0, F.jsx)(gy, { block: e }, n),
                                  ),
                                  (t.sections || []).map((e, n) =>
                                      (0, F.jsxs)(
                                          'section',
                                          {
                                              className: 'br-sec',
                                              children: [
                                                  (0, F.jsx)('h3', {
                                                      id: `brs-${a + 1}-${n + 1}`,
                                                      children: (0, F.jsx)(Zt, {
                                                          text: e.title,
                                                      }),
                                                  }),
                                                  (e.blocks || []).map((u, i) =>
                                                      (0, F.jsx)(
                                                          gy,
                                                          { block: u },
                                                          i,
                                                      ),
                                                  ),
                                              ],
                                          },
                                          n,
                                      ),
                                  ),
                              ],
                          },
                          a,
                      ),
                  ),
              })
            : null;
    }
    function Ty(l) {
        let t = [];
        return (
            ((l && l.parts) || []).forEach((a, e) => {
                (t.push({ id: `brh-${e + 1}`, text: a.title, cls: 'toc-h2' }),
                    (a.sections || []).forEach((n, u) => {
                        t.push({
                            id: `brs-${e + 1}-${u + 1}`,
                            text: n.title,
                            cls: 'toc-h3',
                        });
                    }));
            }),
            t
        );
    }
    function _({ name: l, style: t, className: a }) {
        return (0, F.jsx)('svg', {
            className: a ? `icon ${a}` : 'icon',
            style: t,
            'aria-hidden': 'true',
            children: (0, F.jsx)('use', { href: `#i-${l}` }),
        });
    }
    var O = At(Se());
    var c = At(ye());
    function pc({ text: l }) {
        return String(l)
            .split('\uFDFA')
            .map((t, a, e) =>
                (0, c.jsxs)(
                    'span',
                    {
                        children: [
                            t,
                            a < e.length - 1
                                ? (0, c.jsx)('span', {
                                      className: 'saw',
                                      children: '\uFDFA',
                                  })
                                : null,
                        ],
                    },
                    a,
                ),
            );
    }
    function Ey() {
        return (0, c.jsxs)('svg', {
            viewBox: '0 0 24 24',
            width: '20',
            height: '20',
            'aria-hidden': 'true',
            focusable: 'false',
            style: { display: 'block' },
            children: [
                (0, c.jsx)('path', {
                    d: 'M10.4 7.4C8.5 5.7 6 4.8 3 4.8v12.6c3 0 5.5.9 7.4 2.6z',
                    fill: '#f3f1e4',
                }),
                (0, c.jsx)('path', {
                    d: 'M13.6 7.4c1.9-1.7 4.4-2.6 7.4-2.6v12.6c-3 0-5.5.9-7.4 2.6z',
                    fill: '#e6cd86',
                }),
            ],
        });
    }
    var zy = 'gyanpath.theme',
        Tb = [
            ['light', '\u09B2\u09BE\u0987\u099F', 'sun'],
            ['sepia', '\u09B8\u09C7\u09AA\u09BF\u09AF\u09BC\u09BE', 'drop'],
            [
                'darkgreen',
                '\u09A1\u09BE\u09B0\u09CD\u0995 \u0997\u09CD\u09B0\u09BF\u09A8',
                'leaf',
            ],
            ['dark', '\u09A1\u09BE\u09B0\u09CD\u0995', 'moon'],
            ['system', '\u09B8\u09BF\u09B8\u09CD\u099F\u09C7\u09AE', 'monitor'],
        ],
        Eb = {
            light: 'sun',
            sepia: 'drop',
            darkgreen: 'leaf',
            dark: 'moon',
            system: 'monitor',
        };
    function Oy({ theme: l, setTheme: t, bar: a }) {
        let [e, n] = (0, O.useState)(!1),
            u = Eb[l] || 'sun';
        return (0, c.jsxs)('div', {
            className: `theme-picker${a ? ' theme-picker-bar' : ''}`,
            children: [
                (0, c.jsxs)('button', {
                    className: a ? 'book-read-btn' : 'theme-pill',
                    type: 'button',
                    'aria-label':
                        '\u09A5\u09BF\u09AE \u09AC\u09A6\u09B2\u09BE\u09A8',
                    title: '\u09A5\u09BF\u09AE \u09AC\u09A6\u09B2\u09BE\u09A8',
                    'aria-haspopup': 'true',
                    'aria-expanded': e,
                    onClick: () => n((i) => !i),
                    children: [
                        (0, c.jsx)(_, { name: u }),
                        ' ',
                        a
                            ? '\u09A5\u09BF\u09AE'
                            : (0, c.jsx)('span', {
                                  children: '\u09A5\u09BF\u09AE',
                              }),
                    ],
                }),
                e &&
                    (0, c.jsx)('div', {
                        className: 'theme-menu',
                        role: 'menu',
                        'aria-label':
                            '\u09A5\u09BF\u09AE \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8',
                        children: Tb.map(([i, f, o]) =>
                            (0, c.jsxs)(
                                'button',
                                {
                                    type: 'button',
                                    role: 'menuitemradio',
                                    'aria-checked': l === i,
                                    className: l === i ? 'is-active' : '',
                                    onClick: () => {
                                        (t(i), n(!1));
                                    },
                                    children: [
                                        (0, c.jsx)(_, { name: o }),
                                        ' ',
                                        f,
                                        ' ',
                                        l === i
                                            ? (0, c.jsx)(_, { name: 'check' })
                                            : null,
                                    ],
                                },
                                i,
                            ),
                        ),
                    }),
                e &&
                    (0, c.jsx)('button', {
                        className: 'theme-menu-scrim',
                        type: 'button',
                        'aria-label':
                            '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                        onClick: () => n(!1),
                    }),
            ],
        });
    }
    var zb = 'gyanpath.reader.ff',
        Ob = [
            [
                'hind',
                '\u09B9\u09BF\u09A8\u09CD\u09A6 \u09B6\u09BF\u09B2\u09BF\u0997\u09C1\u09A1\u09BC\u09BF',
            ],
            ['kalpurush', '\u0995\u09BE\u09B2\u09AA\u09C1\u09B0\u09C1\u09B7'],
            ['tiro', '\u09A4\u09BF\u09B0\u09CB \u09AC\u09BE\u0982\u09B2\u09BE'],
            ['anek', '\u0985\u09A8\u09C7\u0995 \u09AC\u09BE\u0982\u09B2\u09BE'],
            [
                'noto',
                '\u09A8\u09CB\u099F\u09CB \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09B8',
            ],
        ],
        _b = {
            hind: 'reader-ff-hind',
            kalpurush: 'reader-ff-kalpurush',
            tiro: 'reader-ff-tiro',
            anek: 'reader-ff-anek',
            noto: 'reader-ff-noto',
        };
    function Ab({ ff: l, setFf: t }) {
        let [a, e] = (0, O.useState)(!1);
        return (0, c.jsxs)('div', {
            className: 'theme-picker font-picker',
            children: [
                (0, c.jsxs)('button', {
                    className: 'book-read-btn',
                    type: 'button',
                    'aria-label':
                        '\u09AB\u09A8\u09CD\u099F \u09AC\u09A6\u09B2\u09BE\u09A8',
                    title: '\u09AB\u09A8\u09CD\u099F \u09AC\u09A6\u09B2\u09BE\u09A8',
                    'aria-haspopup': 'true',
                    'aria-expanded': a,
                    onClick: () => e((n) => !n),
                    children: [
                        (0, c.jsx)(_, { name: 'pen' }),
                        ' \u09AB\u09A8\u09CD\u099F',
                    ],
                }),
                a &&
                    (0, c.jsx)('div', {
                        className: 'theme-menu',
                        role: 'menu',
                        'aria-label':
                            '\u09AB\u09A8\u09CD\u099F \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8',
                        children: Ob.map(([n, u]) =>
                            (0, c.jsxs)(
                                'button',
                                {
                                    type: 'button',
                                    role: 'menuitemradio',
                                    'aria-checked': l === n,
                                    className: l === n ? 'is-active' : '',
                                    onClick: () => {
                                        (t(n), e(!1));
                                    },
                                    children: [
                                        u,
                                        ' ',
                                        l === n
                                            ? (0, c.jsx)(_, { name: 'check' })
                                            : null,
                                    ],
                                },
                                n,
                            ),
                        ),
                    }),
                a &&
                    (0, c.jsx)('button', {
                        className: 'theme-menu-scrim',
                        type: 'button',
                        'aria-label':
                            '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                        onClick: () => e(!1),
                    }),
            ],
        });
    }
    var Cb = [
            {
                id: 'library',
                label: '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                hint: '\u09B8\u09AC \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                icon: 'i-book-open',
            },
            {
                id: 'atik',
                label: '\u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09B2\u09C7\u0996\u09BE',
                hint: '\u09B6\u09BE\u09AF\u09BC\u09C7\u0996 \u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09B8\u09AC \u09B2\u09C7\u0996\u09BE \u0993 \u09B8\u09BF\u09B0\u09BF\u099C',
                icon: 'i-pen',
            },
            {
                id: 'explore',
                label: '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                hint: '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u09A5\u09C7\u0995\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8',
                icon: 'i-compass',
            },
            {
                id: 'islamic',
                label: '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u09B8\u0982\u0997\u09CD\u09B0\u09B9',
                hint: '\u09AC\u09BF\u09B6\u09C7\u09B7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9',
                icon: 'i-moon',
            },
            {
                id: 'open-library',
                label: '\u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                hint: '\u09B8\u09AC \u09AC\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                icon: 'i-award',
            },
            {
                id: 'journal',
                label: '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                hint: '\u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AA\u09CD\u09B0\u09AC\u09A8\u09CD\u09A7',
                icon: 'i-pen',
            },
            {
                id: 'newsletter',
                label: '\u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF',
                hint: '\u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09BE\u09A0',
                icon: 'i-mail',
            },
        ],
        Mb = [
            ['all', '\u09B8\u09AC \u09AC\u0987'],
            [
                'habits',
                '\u09B8\u09CD\u09AC\u0989\u09A8\u09CD\u09A8\u09AF\u09BC\u09A8',
            ],
            [
                'finance',
                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
            ],
            ['mindset', '\u09AE\u09A8 \u0993 \u09AE\u09A8\u09A8'],
            [
                'islam',
                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
            ],
            ['literature', '\u09B8\u09BE\u09B9\u09BF\u09A4\u09CD\u09AF'],
            [
                'work',
                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
            ],
            ['saved', null],
        ];
    function _y({ book: l }) {
        return (0, c.jsxs)('div', {
            className: `book-cover ${l.cover}`,
            'aria-hidden': 'true',
            children: [
                (0, c.jsx)('span', {
                    className: 'cover-kicker',
                    children: l.coverTop,
                }),
                (0, c.jsx)('strong', {
                    className: 'cover-headline',
                    dangerouslySetInnerHTML: { __html: l.coverHeadline },
                }),
                (0, c.jsx)('span', {
                    className: 'cover-subtitle',
                    children: l.coverSubtitle,
                }),
                (0, c.jsx)('span', {
                    className: 'cover-byline',
                    children: l.coverByline,
                }),
            ],
        });
    }
    function Ay({
        book: l,
        saved: t,
        onOpenDetail: a,
        onReader: e,
        onSave: n,
    }) {
        return (0, c.jsxs)('article', {
            className: 'book-card',
            'data-book-card': l.id,
            children: [
                (0, c.jsxs)('div', {
                    className: 'book-visual',
                    style: { '--cover-tint': l.tint },
                    children: [
                        (0, c.jsx)('span', {
                            className: 'book-badge',
                            children: l.badge,
                        }),
                        (0, c.jsx)('button', {
                            className: `save-book${t ? ' is-saved' : ''}`,
                            type: 'button',
                            'data-save': l.id,
                            onClick: () => n(l.id),
                            'aria-label': `${t ? '\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4' : '\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09C1\u09A8'}: ${l.title}`,
                            'aria-pressed': t,
                            children: (0, c.jsx)(_, { name: 'heart' }),
                        }),
                        (0, c.jsx)(_y, { book: l }),
                    ],
                }),
                (0, c.jsxs)('div', {
                    className: 'book-card-body',
                    children: [
                        (0, c.jsxs)('div', {
                            className: 'book-meta-top',
                            children: [
                                (0, c.jsxs)('span', {
                                    className: 'book-format',
                                    children: [
                                        (0, c.jsx)(_, { name: 'clock' }),
                                        l.format,
                                        ' \xB7 ',
                                        l.minutes,
                                    ],
                                }),
                                (0, c.jsxs)('span', {
                                    className: 'book-rating',
                                    children: [
                                        (0, c.jsx)(_, { name: 'star' }),
                                        l.rating,
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('h3', {
                            className: 'book-title',
                            children: (0, c.jsx)(pc, { text: l.title }),
                        }),
                        (0, c.jsx)('p', {
                            className: 'book-author',
                            children: l.author,
                        }),
                        (0, c.jsxs)('div', {
                            className: 'book-card-bottom',
                            children: [
                                (0, c.jsxs)('button', {
                                    className: 'read-button',
                                    type: 'button',
                                    'data-open-book': l.id,
                                    onClick: () => a(l.id),
                                    children: [
                                        '\u098F\u0995 \u09A8\u099C\u09B0\u09C7 ',
                                        (0, c.jsx)(_, { name: 'arrow-right' }),
                                    ],
                                }),
                                (0, c.jsxs)('button', {
                                    className: 'read-now',
                                    type: 'button',
                                    'data-reader-book': l.id,
                                    onClick: () => e(l.id),
                                    children: [
                                        Rs(l.id)
                                            ? '\u09AA\u09C1\u09B0\u09CB \u09AC\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8'
                                            : '\u09AA\u09A1\u09BC\u09C1\u09A8',
                                        ' ',
                                        (0, c.jsx)(_, { name: 'arrow-right' }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }
    function Db({
        books: l,
        saved: t,
        onOpenDetail: a,
        onReader: e,
        onSave: n,
    }) {
        let [u, i] = (0, O.useState)(!1),
            f = l.filter((d) => d.shelf === 'atik'),
            o = u ? f : f.slice(0, 12);
        return (0, c.jsx)('section', {
            className: 'section atik-section',
            id: 'atik',
            children: (0, c.jsxs)('div', {
                className: 'container',
                children: [
                    (0, c.jsxs)('div', {
                        className: 'section-heading',
                        children: [
                            (0, c.jsxs)('div', {
                                children: [
                                    (0, c.jsx)('p', {
                                        className: 'section-eyebrow',
                                        children:
                                            '\u09B2\u09C7\u0996\u0995\u09C7\u09B0 \u09A4\u09BE\u0995',
                                    }),
                                    (0, c.jsx)('h2', {
                                        className: 'section-title',
                                        children:
                                            '\u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09B2\u09C7\u0996\u09BE',
                                    }),
                                    (0, c.jsx)('p', {
                                        className: 'section-subtitle',
                                        children:
                                            '\u09B6\u09BE\u09AF\u09BC\u09C7\u0996 \u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B9\u09BE\u09AB\u09BF.\u09B0 \u09B8\u09BF\u09B0\u09BF\u099C \u0993 \u09B8\u09CD\u09AC\u09A4\u09A8\u09CD\u09A4\u09CD\u09B0 \u09B2\u09C7\u0996\u09BE\u09B8\u09AE\u09C2\u09B9, \u09A0\u09BF\u0995 \u09AF\u09C7\u09AE\u09A8\u09AD\u09BE\u09AC\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u099B\u09BF\u09B2 \u09A4\u09C7\u09AE\u09A8\u0987 \u09AA\u09B0\u09CD\u09AC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB\u0964',
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('span', {
                                className: 'text-link',
                                children: [
                                    '\u09AE\u09CB\u099F ',
                                    Ll(f.length),
                                    ' \u099F\u09BF \u09B8\u09BF\u09B0\u09BF\u099C \u0993 \u09B2\u09C7\u0996\u09BE',
                                ],
                            }),
                        ],
                    }),
                    (0, c.jsx)('div', {
                        className:
                            'book-grid grid grid-cols-3 gap-[19px] max-[860px]:gap-[14px] max-[680px]:grid-cols-2 max-[680px]:gap-[11px]',
                        id: 'atikGrid',
                        children: o.map((d) =>
                            (0, c.jsx)(
                                Ay,
                                {
                                    book: d,
                                    saved: t.has(d.id),
                                    onOpenDetail: a,
                                    onReader: e,
                                    onSave: n,
                                },
                                d.id,
                            ),
                        ),
                    }),
                    f.length > 12 &&
                        (0, c.jsx)('div', {
                            style: { textAlign: 'center', marginTop: '20px' },
                            children: (0, c.jsx)('button', {
                                className: 'button button-green',
                                type: 'button',
                                id: 'atikToggle',
                                'aria-expanded': u,
                                onClick: () => i((d) => !d),
                                children: u
                                    ? '\u0995\u09AE \u09A6\u09C7\u0996\u09C1\u09A8'
                                    : `\u09B8\u09AC \u09A6\u09C7\u0996\u09C1\u09A8 (${Ll(f.length)})`,
                            }),
                        }),
                ],
            }),
        });
    }
    function Bs() {
        let l = (at.books || []).filter((v) => !v.hidden),
            t = l.filter((v) => v.shelf !== 'atik'),
            a = at.articles || {},
            [e, n] = (0, O.useState)(() => {
                try {
                    let v = JSON.parse(
                            localStorage.getItem(at.meta.storeKey) || '{}',
                        ),
                        N = (M) => l.some((R) => R.id === M);
                    return new Set(
                        (Array.isArray(v.saved) ? v.saved : []).filter(N),
                    );
                } catch {
                    return new Set();
                }
            }),
            [u, i] = (0, O.useState)(() => {
                try {
                    return localStorage.getItem(zy) || 'light';
                } catch {
                    return 'light';
                }
            });
        (0, O.useEffect)(() => {
            let v = () => {
                if (
                    u === 'sepia' ||
                    u === 'darkgreen' ||
                    u === 'dark' ||
                    u === 'light'
                )
                    document.documentElement.dataset.theme = u;
                else {
                    let M = window.matchMedia(
                        '(prefers-color-scheme: dark)',
                    ).matches;
                    document.documentElement.dataset.theme = M
                        ? 'dark'
                        : 'light';
                }
            };
            v();
            try {
                localStorage.setItem(zy, u);
            } catch {}
            let N = window.matchMedia('(prefers-color-scheme: dark)');
            return (
                N.addEventListener('change', v),
                () => N.removeEventListener('change', v)
            );
        }, [u]);
        let [f, o] = (0, O.useState)('all'),
            [d, g] = (0, O.useState)(''),
            [p, m] = (0, O.useState)(''),
            [h, T] = (0, O.useState)(null),
            [E, U] = (0, O.useState)(null),
            [r, s] = (0, O.useState)(!1),
            [y, b] = (0, O.useState)(!1),
            [z, x] = (0, O.useState)(''),
            [A, C] = (0, O.useState)(0),
            [ul, q] = (0, O.useState)(''),
            [et, gt] = (0, O.useState)(!1),
            [Lt, xs] = (0, O.useState)(!1),
            [Dy, pn] = (0, O.useState)(!1),
            [Sn, Sc] = (0, O.useState)(() => {
                try {
                    return (
                        localStorage.getItem('gyanpath.reader.toc') === 'hidden'
                    );
                } catch {
                    return !1;
                }
            }),
            [nt, Uy] = (0, O.useState)('money'),
            [il, Ys] = (0, O.useState)(null),
            [Qa, qs] = (0, O.useState)(!1);
        (0, O.useEffect)(() => {
            if (!Lt) return;
            let v = !0;
            return (
                qs(!1),
                Ys(bn(nt)),
                Sy(nt).then((N) => {
                    v && (Ys(N || bn(nt) || null), qs(!0));
                }),
                () => {
                    v = !1;
                }
            );
        }, [Lt, nt]);
        let [he, Gs] = (0, O.useState)(() => {
                try {
                    let v = localStorage.getItem('gyanpath.reader.font');
                    return ['xs', 's', 'm', 'l', 'xl'].includes(v) ? v : 'm';
                } catch {
                    return 'm';
                }
            }),
            [Au, Ry] = (0, O.useState)(() => {
                try {
                    let v = localStorage.getItem('gyanpath.reader.ff');
                    return [
                        'hind',
                        'kalpurush',
                        'tiro',
                        'anek',
                        'noto',
                    ].includes(v)
                        ? v
                        : 'hind';
                } catch {
                    return 'hind';
                }
            }),
            [js, Qs] = (0, O.useState)(null),
            [Hy, By] = (0, O.useState)(
                '\u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u09AE \u09A8\u09AF\u09BC, \u09B6\u09C1\u09A7\u09C1 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09AE\u09A4\u09CB \u0995\u09BF\u099B\u09C1\u0964 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09B8\u09AE\u09AF\u09BC \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09AC\u09C7\u09A8\u0964',
            ),
            Xs = (0, O.useRef)(null),
            Nc = (0, O.useRef)(null),
            wt = (0, O.useCallback)((v) => {
                (q(v),
                    clearTimeout(Xs.current),
                    (Xs.current = setTimeout(() => q(''), 2800)));
            }, []),
            Vs = (0, O.useCallback)((v) => {
                try {
                    localStorage.setItem(
                        at.meta.storeKey,
                        JSON.stringify({ saved: [...v] }),
                    );
                } catch {}
            }, []),
            Tc = (0, O.useCallback)(
                (v) => {
                    n((N) => {
                        let M = new Set(N),
                            R = !M.has(v);
                        return (
                            R ? M.add(v) : M.delete(v),
                            Vs(M),
                            wt(
                                R
                                    ? '\u09AC\u0987\u099F\u09BF \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964'
                                    : '\u09AC\u0987\u099F\u09BF \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u09A5\u09C7\u0995\u09C7 \u09B8\u09B0\u09BE\u09A8\u09CB \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964',
                            ),
                            M
                        );
                    });
                },
                [Vs, wt],
            ),
            zt = (0, O.useCallback)(() => {
                ('speechSynthesis' in window && window.speechSynthesis.cancel(),
                    Qs(null));
            }, []),
            xy = (0, O.useCallback)(
                (v) => {
                    if (!('speechSynthesis' in window)) {
                        wt(
                            '\u098F\u0987 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7 \u0985\u09A1\u09BF\u0993 \u09AA\u09BE\u09A0 \u09B8\u09AE\u09B0\u09CD\u09A5\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964',
                        );
                        return;
                    }
                    if (window.speechSynthesis.speaking) {
                        zt();
                        return;
                    }
                    let N = l.find((vl) => vl.id === v);
                    if (!N) return;
                    let M = new SpeechSynthesisUtterance(
                        `${N.title}\u0964 ${N.excerpt} ${N.summary}`,
                    );
                    ((M.lang = 'bn-BD'), (M.rate = 0.88));
                    let R = window.speechSynthesis
                        .getVoices()
                        .find(
                            (vl) =>
                                vl.lang &&
                                vl.lang.toLowerCase().startsWith('bn'),
                        );
                    (R && (M.voice = R),
                        (M.onend = zt),
                        (M.onerror = zt),
                        Qs(v),
                        window.speechSynthesis.speak(M),
                        wt(
                            R
                                ? '\u09AA\u09BE\u09A0\u099F\u09BF \u09B6\u09CB\u09A8\u09BE \u09B6\u09C1\u09B0\u09C1 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964'
                                : '\u09AC\u09BE\u0982\u09B2\u09BE \u09AD\u09AF\u09BC\u09C7\u09B8 \u09A8\u09BE \u09A5\u09BE\u0995\u09B2\u09C7 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7\u09B0 \u09A1\u09BF\u09AB\u09B2\u09CD\u099F \u0989\u099A\u09CD\u099A\u09BE\u09B0\u09A3\u09C7 \u09AA\u09A1\u09BC\u09BE \u09B9\u09AC\u09C7\u0964',
                        ));
                },
                [wt, zt],
            ),
            ut = (0, O.useCallback)(() => {
                (zt(), T(null), U(null), s(!1));
            }, [zt]),
            fa = (0, O.useCallback)(
                (v, N = 'detail') => {
                    if (N === 'reader' && Rs(v)) {
                        (Uy(v), ut(), xs(!0));
                        return;
                    }
                    (zt(), T({ id: v, mode: N }));
                },
                [ut, zt],
            ),
            Nn = (0, O.useCallback)(() => b(!1), []),
            Zs = (0, O.useCallback)(() => {
                (x(''), C(0), b(!0));
            }, []),
            ge = (0, O.useCallback)((v) => {
                let N = document.getElementById(v);
                N && N.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, []),
            Cu = (0, O.useCallback)(
                (v) => {
                    (g(v), o('all'), ge('library'));
                },
                [ge],
            ),
            Tn = (0, O.useCallback)(
                (v) => {
                    (o(v || 'all'), ge('library'), gt(!1));
                },
                [ge],
            ),
            Xa = 'gyanpath.readpos',
            Ls = (0, O.useRef)(null),
            Ec = (0, O.useCallback)(() => {
                let v = document.getElementById('bookReadScroll');
                if (!v) return;
                let N = v.scrollHeight - v.clientHeight,
                    M = N > 0 ? (v.scrollTop / N) * 100 : 0;
                if (v.scrollTop < 200) {
                    try {
                        let R = JSON.parse(localStorage.getItem(Xa) || '{}');
                        (delete R[nt],
                            localStorage.setItem(Xa, JSON.stringify(R)));
                    } catch {}
                    return;
                }
                if (M >= 98) {
                    try {
                        let R = JSON.parse(localStorage.getItem(Xa) || '{}');
                        (delete R[nt],
                            localStorage.setItem(Xa, JSON.stringify(R)));
                    } catch {}
                    return;
                }
                try {
                    let R = JSON.parse(localStorage.getItem(Xa) || '{}');
                    ((R[nt] = {
                        scrollTop: v.scrollTop,
                        percent: M,
                        at: Date.now(),
                    }),
                        localStorage.setItem(Xa, JSON.stringify(R)));
                } catch {}
            }, [nt]),
            Mu = (0, O.useCallback)(() => {
                (Ec(), pn(!1), xs(!1));
            }, [Ec]),
            zc = !!(h || E || r),
            Du = (0, O.useRef)(!1);
        (0, O.useEffect)(() => {
            document.body.classList.toggle('modal-open', zc || y);
            let v = zc || y || Lt;
            if (v && !Du.current) {
                Du.current = !0;
                let N = window.scrollY;
                ((document.body.dataset.scrollY = String(N)),
                    (document.body.style.position = 'fixed'),
                    (document.body.style.top = `-${N}px`),
                    (document.body.style.left = '0'),
                    (document.body.style.right = '0'),
                    (document.body.style.overflow = 'hidden'));
            } else if (!v && Du.current) {
                Du.current = !1;
                let N = Number(document.body.dataset.scrollY || 0);
                (delete document.body.dataset.scrollY,
                    (document.body.style.position = ''),
                    (document.body.style.top = ''),
                    (document.body.style.left = ''),
                    (document.body.style.right = ''),
                    (document.body.style.overflow = ''),
                    N && window.scrollTo(0, N));
            }
        }, [zc, y, Lt]);
        let it = (0, O.useMemo)(() => {
                let v = z.trim().toLocaleLowerCase('bn'),
                    N = l
                        .filter((R) => !v || Hs(R).includes(v))
                        .slice(0, 6)
                        .map((R) => ({
                            type: 'book',
                            id: R.id,
                            label: R.title,
                            hint: `${R.author} \xB7 ${R.categoryLabel}`,
                        })),
                    M = Cb.filter(
                        (R) =>
                            !v ||
                            `${R.label} ${R.hint}`
                                .toLocaleLowerCase('bn')
                                .includes(v),
                    ).map((R) => ({ type: 'section', ...R }));
                return {
                    matchedBooks: N,
                    matchedSections: M,
                    all: [...N, ...M],
                };
            }, [z]),
            Uu = (0, O.useCallback)(
                (v) => {
                    let N = it.all[v];
                    N && (Nn(), N.type === 'book' ? fa(N.id) : ge(N.id));
                },
                [it, Nn, fa, ge],
            );
        (0, O.useEffect)(() => {
            let v = (N) => {
                if ((N.ctrlKey || N.metaKey) && N.key.toLowerCase() === 'k') {
                    (N.preventDefault(), b((M) => !M), x(''), C(0));
                    return;
                }
                if (y)
                    if (N.key === 'ArrowDown' || N.key === 'ArrowUp') {
                        N.preventDefault();
                        let M = it.all.length;
                        if (M) {
                            let R = N.key === 'ArrowDown' ? 1 : -1,
                                vl = (A + R + M) % M;
                            (C(vl),
                                setTimeout(() => {
                                    let Ot = document.querySelector(
                                        '.command-item.is-active',
                                    );
                                    Ot &&
                                        Ot.scrollIntoView({ block: 'nearest' });
                                }, 0));
                        }
                    } else N.key === 'Enter' && (N.preventDefault(), Uu(A));
                if (N.key === 'Escape') {
                    if (y) {
                        Nn();
                        return;
                    }
                    if (Lt) {
                        Mu();
                        return;
                    }
                    (zt(), ut(), gt(!1));
                }
            };
            return (
                window.addEventListener('keydown', v),
                () => window.removeEventListener('keydown', v)
            );
        }, [y, A, it, Uu, Nn, Lt, Mu, zt, ut]);
        let En = (0, O.useMemo)(() => {
                let v = d.trim().toLocaleLowerCase('bn');
                return t.filter(
                    (N) =>
                        (f === 'saved'
                            ? e.has(N.id)
                            : f === 'all' || N.category === f) &&
                        (!v || Hs(N).includes(v)),
                );
            }, [f, d, e]),
            ws =
                f === 'saved' && e.size === 0
                    ? [
                          '\u098F\u0996\u09A8\u0993 \u0995\u09CB\u09A8\u09CB \u09AC\u0987 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09AF\u09BC\u09A8\u09BF',
                          '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0993\u09AA\u09B0\u09C7\u09B0 \u09B9\u09BE\u09B0\u09CD\u099F \u099A\u09BF\u09B9\u09CD\u09A8\u09C7 \u099F\u09BF\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u099C\u09C7\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8\u0964',
                      ]
                    : [
                          '\u098F\u0987 \u0996\u09CB\u0981\u099C\u09C7 \u09AC\u0987 \u09AE\u09C7\u09B2\u09C7\u09A8\u09BF',
                          '\u0985\u09A8\u09CD\u09AF \u0995\u09CB\u09A8\u09CB \u09B6\u09AC\u09CD\u09A6 \u09AC\u09BE \u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09BF\u09AF\u09BC\u09C7 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964',
                      ],
            Yy =
                f === 'saved'
                    ? `\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC ${Ll(En.length)}\u099F\u09BF \u09AC\u0987`
                    : d.trim() || f !== 'all'
                      ? `${Ll(En.length)}\u099F\u09BF \u09AC\u0987 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0997\u09C7\u099B\u09C7`
                      : `\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE ${Ll(En.length)}\u099F\u09BF \u09AA\u09BE\u09A0`,
            qy = (0, O.useMemo)(() => Ty(il), [il]),
            Va = (0, O.useRef)(null),
            Za = (0, O.useRef)(null),
            Oc = (0, O.useRef)(null),
            _c = (0, O.useRef)({ heads: [], buttons: [], raf: 0 }),
            Gy = (0, O.useMemo)(() => O.default.memo(Ny), []);
        ((0, O.useEffect)(() => {
            if (!Lt || !Qa) return;
            let v = null;
            try {
                v =
                    (JSON.parse(localStorage.getItem(Xa) || '{}') || {})[nt] ||
                    null;
            } catch {}
            let N = setTimeout(() => {
                ((_c.current.heads = [
                    ...document.querySelectorAll(
                        '#bookReadContent h2, #bookReadContent h3',
                    ),
                ]),
                    (_c.current.buttons = [
                        ...document.querySelectorAll(
                            '#bookReadTocList [data-toc-target]',
                        ),
                    ]));
                let M = document.getElementById('bookReadScroll');
                if (M)
                    if (v && v.scrollTop > 200) {
                        let R = M.style.scrollBehavior;
                        ((M.style.scrollBehavior = 'auto'),
                            (M.scrollTop = v.scrollTop),
                            (M.style.scrollBehavior = R));
                        let vl = v.percent || 0;
                        (Va.current && (Va.current.style.width = vl + '%'),
                            Za.current &&
                                (Za.current.textContent =
                                    Ll(Math.round(vl)) + '%'),
                            wt(
                                '\u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09A5\u09C7\u09AE\u09C7\u099B\u09BF\u09B2\u09C7\u09A8 \u09B8\u09C7\u0996\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09AC\u09BE\u09B0 \u09B6\u09C1\u09B0\u09C1 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964',
                            ));
                    } else
                        ((M.scrollTop = 0),
                            Va.current && (Va.current.style.width = '0%'),
                            Za.current && (Za.current.textContent = '\u09E6%'));
            }, 80);
            return () => clearTimeout(N);
        }, [Lt, nt, Qa, wt]),
            (0, O.useEffect)(() => {
                try {
                    localStorage.setItem('gyanpath.reader.font', he);
                } catch {}
            }, [he]),
            (0, O.useEffect)(() => {
                try {
                    localStorage.setItem(zb, Au);
                } catch {}
            }, [Au]),
            (0, O.useEffect)(() => {
                try {
                    localStorage.setItem(
                        'gyanpath.reader.toc',
                        Sn ? 'hidden' : 'shown',
                    );
                } catch {}
            }, [Sn]));
        let jy = (0, O.useCallback)((v) => {
                pn(!1);
                let N = document.getElementById(v),
                    M = document.getElementById('bookReadScroll');
                if (N && M) {
                    let R =
                        N.getBoundingClientRect().top -
                        M.getBoundingClientRect().top +
                        M.scrollTop -
                        72;
                    M.scrollTo({ top: Math.max(R, 0), behavior: 'smooth' });
                }
            }, []),
            Qy = (v) => {
                let N = v.currentTarget,
                    M = _c.current;
                M.raf ||
                    (M.raf = requestAnimationFrame(() => {
                        M.raf = 0;
                        let R = N.scrollHeight - N.clientHeight,
                            vl = R > 0 ? (N.scrollTop / R) * 100 : 0;
                        (Va.current &&
                            (Va.current.style.width = vl.toFixed(2) + '%'),
                            Za.current &&
                                (Za.current.textContent =
                                    Ll(Math.round(vl)) + '%'),
                            Oc.current &&
                                Oc.current.classList.toggle(
                                    'is-visible',
                                    N.scrollTop > 700,
                                ),
                            clearTimeout(Ls.current),
                            (Ls.current = setTimeout(Ec, 400)));
                        let Ot = null;
                        for (let zn of M.heads)
                            if (
                                zn.getBoundingClientRect().top -
                                    N.getBoundingClientRect().top <=
                                90
                            )
                                Ot = zn.id;
                            else break;
                        for (let zn of M.buttons)
                            zn.classList.toggle(
                                'is-active',
                                zn.dataset.tocTarget === Ot,
                            );
                    }));
            },
            Xy = () => {
                Nc.current && Nc.current.focus({ preventScroll: !0 });
                let v = document.querySelector('.hero-search');
                v && v.scrollIntoView({ behavior: 'smooth', block: 'center' });
            },
            X = h ? l.find((v) => v.id === h.id) : null;
        return (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)('header', {
                    className: 'site-header',
                    children: (0, c.jsxs)('div', {
                        className: 'container nav-container',
                        children: [
                            (0, c.jsxs)('a', {
                                className: 'brand',
                                href: '#top',
                                'aria-label':
                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0 \u09B9\u09CB\u09AE',
                                children: [
                                    (0, c.jsx)('span', {
                                        className: 'brand-mark',
                                        children: (0, c.jsx)(Ey, {}),
                                    }),
                                    (0, c.jsxs)('span', {
                                        children: [
                                            (0, c.jsx)('span', {
                                                className: 'brand-name',
                                                children:
                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                            }),
                                            (0, c.jsx)('span', {
                                                className: 'brand-caption',
                                                children:
                                                    'READ \xB7 GROW \xB7 SHARE',
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('nav', {
                                className: `main-nav${et ? ' is-open' : ''}`,
                                id: 'mainNav',
                                'aria-label':
                                    '\u09AA\u09CD\u09B0\u09A7\u09BE\u09A8 \u09A8\u09C7\u09AD\u09BF\u0997\u09C7\u09B6\u09A8',
                                children: [
                                    (0, c.jsx)('a', {
                                        href: '#library',
                                        onClick: () => gt(!1),
                                        children:
                                            '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#atik',
                                        onClick: () => gt(!1),
                                        children:
                                            '\u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09B2\u09C7\u0996\u09BE',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#explore',
                                        onClick: () => gt(!1),
                                        children:
                                            '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#islamic',
                                        onClick: () => gt(!1),
                                        children:
                                            '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#journal',
                                        onClick: () => gt(!1),
                                        children:
                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'mobile-nav-action',
                                        type: 'button',
                                        onClick: () => {
                                            (gt(!1), Zs());
                                        },
                                        children: [
                                            (0, c.jsx)(_, { name: 'search' }),
                                            ' \u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                                        ],
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'mobile-nav-action',
                                        type: 'button',
                                        onClick: () => Tn('saved'),
                                        children: [
                                            (0, c.jsx)(_, { name: 'bookmark' }),
                                            ' \u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'header-actions',
                                children: [
                                    (0, c.jsx)(Oy, { theme: u, setTheme: i }),
                                    (0, c.jsx)('button', {
                                        className: 'icon-btn',
                                        id: 'focusSearch',
                                        'aria-label':
                                            '\u09AC\u0987 \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                        onClick: Xy,
                                        children: (0, c.jsx)(_, {
                                            name: 'search',
                                        }),
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'icon-btn',
                                        id: 'savedOpen',
                                        'aria-label':
                                            '\u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        title: '\u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        onClick: () => Tn('saved'),
                                        children: [
                                            (0, c.jsx)(_, { name: 'bookmark' }),
                                            (0, c.jsx)('span', {
                                                className: 'count-badge',
                                                id: 'savedCountBadge',
                                                hidden: e.size === 0,
                                                children: Ll(e.size),
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('a', {
                                        className: 'login-link',
                                        id: 'loginOpen',
                                        href: 'admin.html',
                                        children: '\u09B2\u0997\u0987\u09A8',
                                    }),
                                    (0, c.jsx)('a', {
                                        className:
                                            'button button-green header-join',
                                        href: '#library',
                                        children:
                                            '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('button', {
                                        className: 'menu-toggle',
                                        id: 'menuToggle',
                                        'aria-label': et
                                            ? '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8'
                                            : '\u09AE\u09C7\u09A8\u09C1 \u0996\u09C1\u09B2\u09C1\u09A8',
                                        'aria-expanded': et,
                                        onClick: () => gt((v) => !v),
                                        children: (0, c.jsx)(_, {
                                            name: 'menu',
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsxs)('main', {
                    id: 'top',
                    children: [
                        (0, c.jsxs)('section', {
                            className: 'hero-section',
                            children: [
                                (0, c.jsxs)('div', {
                                    className: 'container hero-layout',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'hero-copy',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'eyebrow-pill',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'tiny-dot',
                                                        }),
                                                        ' \u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u099C\u09CD\u099E\u09BE\u09A8\u099A\u09B0\u09CD\u099A\u09BE\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                    ],
                                                }),
                                                (0, c.jsxs)('h1', {
                                                    className: 'hero-title',
                                                    children: [
                                                        '\u099C\u09CD\u099E\u09BE\u09A8 \u09B9\u09CB\u0995',
                                                        (0, c.jsx)('br', {}),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0985\u09AD\u09CD\u09AF\u09BE\u09B8\u0964',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'hero-description',
                                                    children:
                                                        '\u09AC\u0987, \u09AD\u09BE\u09AC\u09A8\u09BE\u09B0 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6, \u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u0993 \u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AA\u09CD\u09B0\u09AC\u09A8\u09CD\u09A7, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7, \u09A8\u09BF\u099C\u09C7\u09B0 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u099B\u09CB\u099F\u09CD\u099F \u09AA\u09BE\u09A0\u09C7\u0987 \u0996\u09C1\u09B2\u09C7 \u09AF\u09BE\u0995 \u09A8\u09A4\u09C1\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE\u0964',
                                                }),
                                                (0, c.jsxs)('form', {
                                                    className: 'hero-search',
                                                    id: 'heroSearchForm',
                                                    role: 'search',
                                                    onSubmit: (v) => {
                                                        (v.preventDefault(),
                                                            Cu(p));
                                                    },
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'search',
                                                        }),
                                                        (0, c.jsx)('input', {
                                                            id: 'heroSearchInput',
                                                            type: 'search',
                                                            placeholder:
                                                                '\u0995\u09C0 \u099C\u09BE\u09A8\u09A4\u09C7 \u09AC\u09BE \u09AA\u09A1\u09BC\u09A4\u09C7 \u099A\u09BE\u09A8?',
                                                            'aria-label':
                                                                '\u09AC\u0987 \u0993 \u09AC\u09BF\u09B7\u09AF\u09BC \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                            value: p,
                                                            ref: Nc,
                                                            onChange: (v) =>
                                                                m(
                                                                    v.target
                                                                        .value,
                                                                ),
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'search-hint',
                                                            type: 'button',
                                                            id: 'commandOpen',
                                                            'aria-label':
                                                                '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C \u0996\u09C1\u09B2\u09C1\u09A8',
                                                            onClick: Zs,
                                                            children: 'Ctrl K',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'submit',
                                                            children:
                                                                '\u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className:
                                                        'popular-searches',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u099C\u09A8\u09AA\u09CD\u09B0\u09BF\u09AF\u09BC:',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                            onClick: () => {
                                                                (m(
                                                                    '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                                ),
                                                                    Cu(
                                                                        '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: '\xB7',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                            onClick: () => {
                                                                (m(
                                                                    '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                                ),
                                                                    Cu(
                                                                        '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: '\xB7',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u099F\u09BE\u0995\u09BE',
                                                            onClick: () => {
                                                                (m(
                                                                    '\u099F\u09BE\u0995\u09BE',
                                                                ),
                                                                    Cu(
                                                                        '\u099F\u09BE\u0995\u09BE',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'hero-readers',
                                                    children: [
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'avatar-stack',
                                                            'aria-hidden':
                                                                'true',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09B0',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09B8',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09AE',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u0986',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('span', {
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'strong',
                                                                    {
                                                                        children:
                                                                            '\u09E7\u09E8,\u09E6\u09E6\u09E6+ \u09AA\u09BE\u09A0\u0995',
                                                                    },
                                                                ),
                                                                ' \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8 \u09B6\u09C7\u0996\u09BE\u09B0 \u09AA\u09A5\u09C7',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'hero-art',
                                            'aria-label':
                                                '\u09B8\u09AA\u09CD\u09A4\u09BE\u09B9\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0985\u09B2\u0982\u0995\u09B0\u09A3',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'art-topline',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'sparkles',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u098F \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9\u09C7\u09B0 \u09AC\u09BE\u099B\u09BE\u0987',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'art-edition',
                                                    children:
                                                        'WEEKLY READ \xB7 \u09E6\u09E7',
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'hero-books',
                                                    'aria-hidden': 'true',
                                                    children: [
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-left',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'A PRACTICAL GUIDE',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u09B8\u09BE\u09B9\u09B8\u09C0',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09B6\u09C1\u09B0\u09C1',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u098F\u0995\u099F\u09BF \u099B\u09CB\u099F \u09AA\u09A6\u0995\u09CD\u09B7\u09C7\u09AA\u0987',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09AC\u09A6\u09B2\u09C7 \u09A6\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7 \u09A6\u09BF\u0995',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'THE NEW BEGINNING',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-right',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'A BOOK ABOUT FOCUS',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u0997\u09AD\u09C0\u09B0',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u0995\u09BE\u099C',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997\u09C7\u09B0 \u09B6\u0995\u09CD\u09A4\u09BF',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09AB\u09BF\u09B0\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u0989\u09AA\u09BE\u09AF\u09BC',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'CAL NEWPORT',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-main',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'JAMES CLEAR \xB7 \u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \u09B8\u09BF\u09B0\u09BF\u099C',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u0985\u09CD\u09AF\u09BE\u099F\u09AE\u09BF\u0995',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09B9\u09CD\u09AF\u09BE\u09AC\u09BF\u099F\u09B8',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u099B\u09CB\u099F \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8,',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AB\u09B2',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'ATOMIC HABITS',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'art-callout',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'callout-icon',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'clock',
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('span', {
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'strong',
                                                                    {
                                                                        children:
                                                                            '\u09EE \u09AE\u09BF\u09A8\u09BF\u099F\u09C7 \u098F\u0995 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'small',
                                                                    {
                                                                        children:
                                                                            '\u0986\u099C \u098F\u0995\u099F\u09C1 \u09AA\u09A1\u09BC\u09C1\u09A8, \u0985\u09A8\u09C7\u0995\u099F\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'art-rating',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'star',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AA\u09BE\u09A0\u0995\u09C7\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'container proof-strip',
                                    'aria-label':
                                        '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u09C7\u09B0 \u09AC\u09C8\u09B6\u09BF\u09B7\u09CD\u099F\u09CD\u09AF',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'book-open',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                        }),
                                                        '\u098F\u0995\u099F\u09BF \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'clock',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09B8\u09AE\u09AF\u09BC \u0986\u09AA\u09A8\u09BE\u09B0 \u09B9\u09BE\u09A4\u09C7',
                                                        }),
                                                        '\u09AA\u09A1\u09BC\u09C1\u09A8 \u09A8\u09BF\u099C\u09C7\u09B0 \u0997\u09A4\u09BF\u09A4\u09C7',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'globe',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AC\u09BE\u0982\u09B2\u09BE \u0993 \u0987\u0982\u09B0\u09C7\u099C\u09BF',
                                                        }),
                                                        '\u09A6\u09C1\u0987 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC \u099C\u09CD\u099E\u09BE\u09A8',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'headphones',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8, \u09B6\u09C1\u09A8\u09C1\u09A8, \u09B6\u09BF\u0996\u09C1\u09A8',
                                                        }),
                                                        '\u09AC\u09BF\u09AD\u09BF\u09A8\u09CD\u09A8\u09AD\u09BE\u09AC\u09C7 \u0989\u09AA\u09AD\u09CB\u0997',
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('section', {
                            className: 'section category-section',
                            id: 'explore',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u0986\u0997\u09CD\u09B0\u09B9\u09C7\u09B0 \u09AA\u09A5',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u0986\u099C \u0995\u09C0 \u0986\u09AC\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09AC\u09C7\u09A8?',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u098F\u0995\u099F\u09BF \u09AC\u09BF\u09B7\u09AF\u09BC \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8, \u09B6\u09C1\u09B0\u09C1 \u09B9\u09CB\u0995 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09A1\u09BC\u09BE\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#library',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09C7\u0996\u09C1\u09A8 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('div', {
                                        className: 'category-grid',
                                        children: [
                                            [
                                                'habits',
                                                '\u09B8\u09CD\u09AC\u0989\u09A8\u09CD\u09A8\u09AF\u09BC\u09A8',
                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \xB7 \u09B2\u0995\u09CD\u09B7\u09CD\u09AF \xB7 \u09AA\u09CD\u09B0\u09C7\u09B0\u09A3\u09BE',
                                                'sparkles',
                                                '#edf1db',
                                                '#82954b',
                                            ],
                                            [
                                                'finance',
                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                '\u099F\u09BE\u0995\u09BE \xB7 \u0995\u09BE\u099C \xB7 \u09AC\u09CD\u09AF\u09AC\u09B8\u09BE',
                                                'wallet',
                                                '#f3ead5',
                                                '#a37b34',
                                            ],
                                            [
                                                'mindset',
                                                '\u09AE\u09A8 \u0993 \u09AE\u09A8\u09A8',
                                                '\u09AE\u09A8\u09CB\u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \xB7 \u09AD\u09BE\u09AC\u09A8\u09BE',
                                                'brain',
                                                '#e7e5f1',
                                                '#736d9a',
                                            ],
                                            [
                                                'islam',
                                                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                '\u09B8\u09BF\u09B0\u09BE\u09A4 \xB7 \u0995\u09C1\u09B0\u0986\u09A8 \xB7 \u09B9\u09BE\u09A6\u09BF\u09B8',
                                                'moon',
                                                '#e1eee5',
                                                '#4d8060',
                                            ],
                                            [
                                                'literature',
                                                '\u09B8\u09BE\u09B9\u09BF\u09A4\u09CD\u09AF',
                                                '\u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8 \xB7 \u0997\u09B2\u09CD\u09AA \xB7 \u0995\u09AC\u09BF\u09A4\u09BE',
                                                'book-open',
                                                '#f4e4da',
                                                '#b66c50',
                                            ],
                                            [
                                                'work',
                                                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997 \xB7 \u09A8\u09C7\u09A4\u09C3\u09A4\u09CD\u09AC \xB7 \u09B6\u09C7\u0996\u09BE',
                                                'briefcase',
                                                '#dfe9ed',
                                                '#567990',
                                            ],
                                        ].map(([v, N, M, R, vl, Ot]) =>
                                            (0, c.jsxs)(
                                                'button',
                                                {
                                                    className: 'category-card',
                                                    type: 'button',
                                                    'data-filter-jump': v,
                                                    onClick: () => Tn(v),
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'category-arrow',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'arrow-up-right',
                                                            }),
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'category-icon',
                                                            style: {
                                                                '--cat-bg': vl,
                                                                '--cat-color':
                                                                    Ot,
                                                            },
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: R,
                                                            }),
                                                        }),
                                                        (0, c.jsx)('strong', {
                                                            children: N,
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: M,
                                                        }),
                                                    ],
                                                },
                                                v,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'section library-section',
                            id: 'library',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u09AA\u09BE\u09A4\u09BE \u0989\u09B2\u09CD\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u09AA\u09BE\u09A0\u0995\u09A6\u09C7\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09AC\u0987',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u09AC\u09C7\u099B\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09AC\u0987, \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u09AC\u09A8\u09BE, \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09B0\u09C7\u09B0 \u09AA\u09BE\u09A0 \u098F\u0996\u09BE\u09A8\u09C7\u0987\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#open-library',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09AC\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'library-tools',
                                        children: [
                                            (0, c.jsx)('div', {
                                                className: 'filter-tabs',
                                                role: 'group',
                                                'aria-label':
                                                    '\u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AC\u0987 \u099B\u09BE\u0981\u0995\u09C1\u09A8',
                                                children: Mb.map(([v, N]) =>
                                                    (0, c.jsx)(
                                                        'button',
                                                        {
                                                            className: `filter-tab${f === v ? ' is-active' : ''}`,
                                                            'data-filter': v,
                                                            type: 'button',
                                                            'aria-pressed':
                                                                f === v,
                                                            onClick: () => o(v),
                                                            children:
                                                                v === 'saved'
                                                                    ? (0,
                                                                      c.jsxs)(
                                                                          c.Fragment,
                                                                          {
                                                                              children:
                                                                                  [
                                                                                      (0,
                                                                                      c.jsx)(
                                                                                          _,
                                                                                          {
                                                                                              name: 'heart',
                                                                                              style: {
                                                                                                  width: '13px',
                                                                                                  height: '13px',
                                                                                                  display:
                                                                                                      'inline-block',
                                                                                                  verticalAlign:
                                                                                                      '-2px',
                                                                                              },
                                                                                          },
                                                                                      ),
                                                                                      ' \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE ',
                                                                                      (0,
                                                                                      c.jsx)(
                                                                                          'span',
                                                                                          {
                                                                                              className:
                                                                                                  'tab-count',
                                                                                              id: 'savedTabCount',
                                                                                              children:
                                                                                                  Ll(
                                                                                                      e.size,
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      )
                                                                    : N,
                                                        },
                                                        v,
                                                    ),
                                                ),
                                            }),
                                            (0, c.jsxs)('label', {
                                                className: 'catalog-search',
                                                children: [
                                                    (0, c.jsx)(_, {
                                                        name: 'search',
                                                    }),
                                                    (0, c.jsx)('input', {
                                                        id: 'catalogSearch',
                                                        type: 'search',
                                                        placeholder:
                                                            '\u09AC\u0987 \u09AC\u09BE \u09B2\u09C7\u0996\u0995 \u0996\u09C1\u0981\u099C\u09C1\u09A8\u2026',
                                                        'aria-label':
                                                            '\u09AC\u0987 \u09AC\u09BE \u09B2\u09C7\u0996\u0995 \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                        value: d,
                                                        onChange: (v) =>
                                                            g(v.target.value),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('p', {
                                        className: 'catalog-count',
                                        id: 'catalogCount',
                                        'aria-live': 'polite',
                                        children: Yy,
                                    }),
                                    (0, c.jsx)('div', {
                                        className:
                                            'book-grid grid grid-cols-3 gap-[19px] max-[860px]:gap-[14px] max-[680px]:grid-cols-2 max-[680px]:gap-[11px]',
                                        id: 'bookGrid',
                                        children: En.map((v) =>
                                            (0, c.jsx)(
                                                Ay,
                                                {
                                                    book: v,
                                                    saved: e.has(v.id),
                                                    onOpenDetail: (N) =>
                                                        fa(N, 'detail'),
                                                    onReader: (N) =>
                                                        fa(N, 'reader'),
                                                    onSave: Tc,
                                                },
                                                v.id,
                                            ),
                                        ),
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'no-results',
                                        id: 'noResults',
                                        hidden: En.length > 0,
                                        children: [
                                            (0, c.jsx)(_, { name: 'search' }),
                                            (0, c.jsx)('strong', {
                                                children: ws[0],
                                            }),
                                            (0, c.jsx)('p', {
                                                children: ws[1],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)(Db, {
                            books: l,
                            saved: e,
                            onOpenDetail: (v) => fa(v, 'detail'),
                            onReader: (v) => fa(v, 'reader'),
                            onSave: Tc,
                        }),
                        (0, c.jsx)('section', {
                            className: 'section islamic-section',
                            id: 'islamic',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'islamic-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'islamic-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u09AC\u09BF\u09B6\u09C7\u09B7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9 \xB7 \u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u099C\u09C0\u09AC\u09A8\u0995\u09C7 \u099C\u09BE\u09A8\u09C1\u09A8, \u099C\u09CD\u099E\u09BE\u09A8\u0995\u09C7 \u0986\u09AA\u09A8 \u0995\u09B0\u09C7 \u09A8\u09BF\u09A8\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u0993 \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AC\u0987, \u09AC\u09BF\u09B6\u09CD\u09AC\u0995\u09CB\u09B7 \u098F\u09AC\u0982 \u09AC\u09BF\u09B7\u09AF\u09BC\u09AD\u09BF\u09A4\u09CD\u09A4\u09BF\u0995 \u09AA\u09BE\u09A0, \u09B8\u09B9\u099C\u09C7 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AE\u09A8 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7 \u09B6\u09BF\u0996\u09C1\u09A8\u0964',
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className:
                                                        'islamic-actions',
                                                    children: [
                                                        (0, c.jsxs)('button', {
                                                            className:
                                                                'button button-gold',
                                                            type: 'button',
                                                            'data-filter-jump':
                                                                'islam',
                                                            onClick: () =>
                                                                Tn('islam'),
                                                            children: [
                                                                '\u09B8\u0982\u0997\u09CD\u09B0\u09B9\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8 ',
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        }),
                                                        (0, c.jsx)('a', {
                                                            href: '#journal',
                                                            className:
                                                                'button button-outline',
                                                            children:
                                                                '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2 \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'islamic-note',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'check',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AC\u09BF\u09B7\u09AF\u09BC\u09AD\u09BF\u09A4\u09CD\u09A4\u09BF\u0995 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \xB7 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09BE\u09A0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09BF\u09A4 \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AF\u09BC',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'islamic-visual',
                                            'aria-hidden': 'true',
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className: 'islamic-orbit',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'islamic-medallion',
                                                    children: '\u06DE',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'knowledge-stack',
                                                    children: [
                                                        [
                                                            'book-open',
                                                            '\u0995\u09C1\u09B0\u0986\u09A8 \u0993 \u09A4\u09BE\u09AB\u09B8\u09BF\u09B0',
                                                            '\u0986\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u0985\u09B0\u09CD\u09A5 \u0993 \u09AA\u09CD\u09B0\u09C7\u0995\u09CD\u09B7\u09BE\u09AA\u099F',
                                                        ],
                                                        [
                                                            'compass',
                                                            '\u09B8\u09BF\u09B0\u09BE\u09A4 \u0993 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8',
                                                            '\u099C\u09C0\u09AC\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09B2\u09CB \u09A8\u09C7\u0993\u09AF\u09BC\u09BE',
                                                        ],
                                                        [
                                                            'award',
                                                            '\u09B9\u09BE\u09A6\u09BF\u09B8 \u0993 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0',
                                                            '\u099C\u09CD\u099E\u09BE\u09A8, \u0986\u09A6\u09AC \u0993 \u0986\u09AE\u09B2',
                                                        ],
                                                    ].map(([v, N, M]) =>
                                                        (0, c.jsxs)(
                                                            'div',
                                                            {
                                                                className:
                                                                    'knowledge-tile',
                                                                children: [
                                                                    (0, c.jsx)(
                                                                        'span',
                                                                        {
                                                                            className:
                                                                                'knowledge-icon',
                                                                            children:
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: v,
                                                                                    },
                                                                                ),
                                                                        },
                                                                    ),
                                                                    (0, c.jsxs)(
                                                                        'span',
                                                                        {
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'strong',
                                                                                        {
                                                                                            children:
                                                                                                N,
                                                                                        },
                                                                                    ),
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'small',
                                                                                        {
                                                                                            children:
                                                                                                M,
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        _,
                                                                        {
                                                                            name: 'chevron-right',
                                                                            className:
                                                                                'icon-arrow',
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                            N,
                                                        ),
                                                    ),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'membership-section',
                            id: 'open-library',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'membership-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'membership-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u09B8\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u09A6\u09B0\u099C\u09BE \u09B8\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09CB\u09B2\u09BE\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u098F\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB \u09AE\u09C2\u09B2\u09CD\u09AF, \u0995\u09BE\u09B0\u09CD\u099F \u09AC\u09BE \u09B8\u09A6\u09B8\u09CD\u09AF\u09A4\u09BE \u09A8\u09C7\u0987\u0964 \u09AC\u0987, \u09B8\u09BE\u09B0\u09BE\u0982\u09B6 \u0993 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AA\u09BE\u09A0 \u09B8\u09AC\u09BE\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09A1\u09BC\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7\u0964',
                                                }),
                                                (0, c.jsxs)('ul', {
                                                    className: 'benefit-list',
                                                    children: [
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09B8\u09BE\u0987\u09A8-\u0986\u09AA \u099B\u09BE\u09A1\u09BC\u09BE\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8, \u09B6\u09C1\u09A8\u09C1\u09A8, \u09B6\u09BF\u0996\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09A8\u09BF\u099C\u09C7\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C1\u09A8',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('span', {
                                                    className:
                                                        'membership-illustration',
                                                    'aria-hidden': 'true',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'membership-plan',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-header',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0986\u099C\u0995\u09C7\u09B0 \u099B\u09CB\u099F \u09AA\u09BE\u09A0',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'plan-saving',
                                                            children:
                                                                '\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-price-row',
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            className:
                                                                'plan-price',
                                                            children:
                                                                '\u09E7\u09E6',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'plan-period',
                                                            children:
                                                                '\u09AE\u09BF\u09A8\u09BF\u099F \u09A8\u09BF\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className: 'plan-note',
                                                    children:
                                                        '\u098F\u0995\u099F\u09BF \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE, \u098F\u0995 \u0995\u09BE\u09AA \u099A\u09BE\u09AF\u09BC\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7\u0964',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'plan-rule',
                                                }),
                                                (0, c.jsxs)('ul', {
                                                    className: 'plan-features',
                                                    children: [
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AC\u0987 \u098F\u0996\u09A8\u0987 \u0996\u09C1\u09B2\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8 \u09AC\u09BE \u09B6\u09C1\u09A8\u09C1\u09A8, \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09AC\u0987 \u09A8\u09BF\u099C\u09C7\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('button', {
                                                    className:
                                                        'button button-green plan-join',
                                                    id: 'openLibraryButton',
                                                    type: 'button',
                                                    onClick: () => Tn('all'),
                                                    children: [
                                                        '\u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF \u0996\u09C1\u09B2\u09C1\u09A8 ',
                                                        (0, c.jsx)(_, {
                                                            name: 'arrow-right',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-footnote',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'check',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0995\u09CB\u09A8\u09CB \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u09AC\u09BE \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F\u09C7\u09B0 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09A8\u09C7\u0987',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'section journal-section',
                            id: 'journal',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u09B6\u09C7\u0996\u09BE\u09B0 \u099B\u09CB\u099F \u099C\u09BE\u09A8\u09BE\u09B2\u09BE',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7\u0993 \u09A5\u09BE\u0995\u09C1\u0995 \u0995\u09CC\u09A4\u09C2\u09B9\u09B2\u09C7\u09B0 \u0995\u09BF\u099B\u09C1 \u09AE\u09C1\u09B9\u09C2\u09B0\u09CD\u09A4\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#newsletter',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09B2\u09C7\u0996\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u099A\u09BE\u09A8? ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('div', {
                                        className: 'journal-grid',
                                        children: [
                                            [
                                                'journal-art-1',
                                                '\u099B\u09CB\u099F \u0985\u09AD\u09CD\u09AF\u09BE\u09B8\u09C7 \u09AC\u09A1\u09BC \u09AC\u09A6\u09B2',
                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \u0993 \u09AE\u09A8\u09A8',
                                                '\u09EB \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'habits',
                                            ],
                                            [
                                                'journal-art-2',
                                                '\u0985\u09B0\u09CD\u09A5\u09C7\u09B0 \u099A\u09C7\u09AF\u09BC\u09C7 \u099C\u09B0\u09C1\u09B0\u09BF \u0986\u099A\u09B0\u09A3',
                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                '\u09EC \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'money',
                                            ],
                                            [
                                                'journal-art-3',
                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997\u0987 \u09A8\u09A4\u09C1\u09A8 \u09B8\u09AE\u09CD\u09AA\u09A6',
                                                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
                                                '\u09EA \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'focus',
                                            ],
                                        ].map(([v, N, M, R, vl]) => {
                                            let Ot = a[vl] || {};
                                            return (0, c.jsxs)(
                                                'article',
                                                {
                                                    className: 'journal-card',
                                                    children: [
                                                        (0, c.jsx)('div', {
                                                            className: `journal-art ${v}`,
                                                            children: (0,
                                                            c.jsx)('span', {
                                                                className:
                                                                    'journal-art-copy',
                                                                children: N,
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'journal-body',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'div',
                                                                    {
                                                                        className:
                                                                            'journal-meta',
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        children:
                                                                                            M,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        children:
                                                                                            R,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'h3',
                                                                    {
                                                                        children:
                                                                            Ot.title,
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'p',
                                                                    {
                                                                        children:
                                                                            Ot.lead,
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className:
                                                                            'journal-read',
                                                                        type: 'button',
                                                                        'data-open-article':
                                                                            vl,
                                                                        onClick:
                                                                            () =>
                                                                                U(
                                                                                    vl,
                                                                                ),
                                                                        children:
                                                                            [
                                                                                '\u09B2\u09C7\u0996\u09BE\u099F\u09BF \u09AA\u09A1\u09BC\u09C1\u09A8 ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'arrow-right',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                },
                                                vl,
                                            );
                                        }),
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'newsletter-section',
                            id: 'newsletter',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'newsletter-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'newsletter-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u099A\u09BF\u09A0\u09BF \u0986\u09B8\u09C1\u0995 \u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u09AD\u09BE\u09B2\u09CB \u09AA\u09A1\u09BC\u09BE\u09B0 \u0996\u09AC\u09B0, \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u09A8\u09A4\u09C1\u09A8 \u09AC\u0987, \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6 \u0986\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u0985\u09A8\u09C1\u09AA\u09CD\u09B0\u09C7\u09B0\u09A3\u09BE, \u09AE\u09BE\u09B8\u09C7 \u09A6\u09C1-\u098F\u0995\u099F\u09BF \u099A\u09BF\u09A0\u09BF\u0964',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'newsletter-form-wrap',
                                            children: [
                                                (0, c.jsxs)('form', {
                                                    className:
                                                        'newsletter-form',
                                                    id: 'newsletterForm',
                                                    onSubmit: (v) => {
                                                        (v.preventDefault(),
                                                            v.target.reset(),
                                                            By(
                                                                '\u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6! \u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7 \u09AA\u09B0\u09C7\u09B0 \u09AA\u09BE\u09A0\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF \u09AA\u09CC\u0981\u099B\u09BE\u09AC\u09C7\u0964',
                                                            ),
                                                            wt(
                                                                '\u0986\u09AA\u09A8\u09BF \u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u09A8\u0964',
                                                            ));
                                                    },
                                                    children: [
                                                        (0, c.jsx)('input', {
                                                            type: 'email',
                                                            required: !0,
                                                            placeholder:
                                                                '\u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                            'aria-label':
                                                                '\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'submit',
                                                            children:
                                                                '\u09B8\u09BE\u09AC\u09B8\u09CD\u0995\u09CD\u09B0\u09BE\u0987\u09AC',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'newsletter-note',
                                                    id: 'newsletterNote',
                                                    children: Hy,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                    ],
                }),
                (0, c.jsx)('footer', {
                    className: 'site-footer',
                    children: (0, c.jsxs)('div', {
                        className: 'container',
                        children: [
                            (0, c.jsxs)('div', {
                                className: 'footer-top',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'footer-brand',
                                        children: [
                                            (0, c.jsxs)('a', {
                                                className: 'brand',
                                                href: '#top',
                                                children: [
                                                    (0, c.jsx)('span', {
                                                        className: 'brand-mark',
                                                        children: (0, c.jsx)(
                                                            Ey,
                                                            {},
                                                        ),
                                                    }),
                                                    (0, c.jsxs)('span', {
                                                        children: [
                                                            (0, c.jsx)('span', {
                                                                className:
                                                                    'brand-name',
                                                                children:
                                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                                            }),
                                                            (0, c.jsx)('span', {
                                                                className:
                                                                    'brand-caption',
                                                                children:
                                                                    'READ \xB7 GROW \xB7 SHARE',
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsx)('p', {
                                                className: 'footer-description',
                                                children:
                                                    '\u09AA\u09A1\u09BC\u09BE \u0993 \u099C\u09BE\u09A8\u09BE\u09B0 \u0986\u09A8\u09A8\u09CD\u09A6\u0995\u09C7 \u09B8\u09AC\u09BE\u09B0 \u0995\u09BE\u099B\u09C7 \u09AA\u09CC\u0981\u099B\u09C7 \u09A6\u09BF\u09A4\u09C7, \u09AC\u0987, \u09AD\u09BE\u09AC\u09A8\u09BE \u0986\u09B0 \u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u098F\u0995 \u0996\u09CB\u09B2\u09BE \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964',
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u09AA\u09A1\u09BC\u09C1\u09A8',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#library',
                                                        children:
                                                            '\u09B8\u09AC \u09AC\u0987',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#atik',
                                                        children:
                                                            '\u0986\u09A4\u09BF\u0995 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09B2\u09C7\u0996\u09BE',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#explore',
                                                        children:
                                                            '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#islamic',
                                                        children:
                                                            '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#journal',
                                                        children:
                                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#open-library',
                                                        children:
                                                            '\u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#newsletter',
                                                        children:
                                                            '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#library',
                                                        children:
                                                            '\u09AA\u09A1\u09BC\u09BE \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AA\u09BE\u09A0\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09BF\u0995\u09BE',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u0997\u09CB\u09AA\u09A8\u09C0\u09AF\u09BC\u09A4\u09BE',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className:
                                    'footer-bottom flex items-center justify-between gap-[18px] pt-[17px] border-t border-[rgba(255,255,255,.12)] text-[rgba(242,241,228,.48)] text-[11px] max-[680px]:items-start max-[680px]:flex-col max-[680px]:gap-[9px]',
                                children: [
                                    (0, c.jsx)('span', {
                                        children:
                                            '\xA9 \u09E8\u09E6\u09E8\u09EC \u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u0964 \u09AA\u09A1\u09BC\u09BE \u09B9\u09CB\u0995 \u0986\u09A8\u09A8\u09CD\u09A6\u09C7\u09B0\u0964',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: 'admin.html',
                                        style: {
                                            color: 'inherit',
                                            marginInlineStart: '14px',
                                        },
                                        children:
                                            '\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8',
                                    }),
                                    (0, c.jsxs)('span', {
                                        className:
                                            'footer-bottom-links flex gap-[18px]',
                                        children: [
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u0997\u09CB\u09AA\u09A8\u09C0\u09AF\u09BC\u09A4\u09BE',
                                            }),
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u09B6\u09B0\u09CD\u09A4\u09BE\u09AC\u09B2\u09BF',
                                            }),
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u09AC\u09BE\u0982\u09B2\u09BE \xB7 \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6',
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'bookModal',
                    hidden: !h,
                    onClick: (v) => {
                        v.target === v.currentTarget && ut();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'bookModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: ut,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsxs)('div', {
                                id: 'bookModalContent',
                                children: [
                                    X &&
                                        h.mode === 'reader' &&
                                        (0, c.jsxs)('div', {
                                            className: 'reader-view',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'reader-topline',
                                                    children: [
                                                        (0, c.jsxs)('span', {
                                                            className:
                                                                'reader-label',
                                                            children: [
                                                                '\u0986\u099C\u0995\u09C7\u09B0 \u09AA\u09BE\u09A0 \xB7 ',
                                                                X.format,
                                                            ],
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: X.minutes,
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('h2', {
                                                    id: 'bookModalTitle',
                                                    children: (0, c.jsx)(pc, {
                                                        text: X.title,
                                                    }),
                                                }),
                                                (0, c.jsxs)('p', {
                                                    className: 'reader-byline',
                                                    children: [
                                                        X.author,
                                                        ' \xB7 ',
                                                        X.english,
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className: 'reader-lead',
                                                    children: X.excerpt,
                                                }),
                                                (0, c.jsx)('p', {
                                                    children: X.summary,
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'reader-quote',
                                                    children:
                                                        '\u201C\u099C\u09CD\u099E\u09BE\u09A8 \u09A4\u0996\u09A8\u0987 \u0995\u09BE\u099C\u09C7 \u0986\u09B8\u09C7, \u09AF\u0996\u09A8 \u09AA\u09A1\u09BC\u09BE \u09AD\u09BE\u09AC\u09A8\u09BE\u09AF\u09BC, \u0986\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE \u099B\u09CB\u099F\u09CD\u099F \u0995\u09BE\u099C\u09C7 \u09B0\u09C2\u09AA \u09A8\u09C7\u09AF\u09BC\u0964\u201D',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u0986\u099C\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BF \u099B\u09CB\u099F \u0985\u09A8\u09C1\u09B6\u09C0\u09B2\u09A8: \u098F\u0987 \u09AA\u09BE\u09A0 \u09A5\u09C7\u0995\u09C7 \u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09AD\u09BE\u09AC\u09A8\u09BE \u0986\u09AA\u09A8\u09BE\u09B0 \u0995\u09BE\u099C\u09C7 \u09B2\u09BE\u0997\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09B8\u09C7\u099F\u09BF \u09A8\u09BF\u099C\u09C7\u09B0 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC \u09B2\u09BF\u0996\u09C7 \u09B0\u09BE\u0996\u09C1\u09A8\u0964 \u09A4\u09BE\u09B0\u09AA\u09B0 \u0986\u0997\u09BE\u09AE\u09C0\u0995\u09BE\u09B2 \u09B8\u09C7\u0987 \u09AD\u09BE\u09AC\u09A8\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7 \u0986\u09AC\u09BE\u09B0 \u09AB\u09BF\u09B0\u09C7 \u0986\u09B8\u09C1\u09A8\u0964',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'reader-progress',
                                                    children: (0, c.jsx)(
                                                        'span',
                                                        {},
                                                    ),
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'reader-foot',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09BE\u09A0',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09E7\u09EB% \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'modal-actions',
                                                    children: [
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'button button-quiet',
                                                            type: 'button',
                                                            'data-back-book':
                                                                X.id,
                                                            onClick: () =>
                                                                fa(
                                                                    X.id,
                                                                    'detail',
                                                                ),
                                                            children:
                                                                '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AA\u09B0\u09BF\u099A\u09BF\u09A4\u09BF\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                                        }),
                                                        (0, c.jsxs)('button', {
                                                            className: `button button-quiet reader-audio${js === X.id ? ' is-playing' : ''}`,
                                                            type: 'button',
                                                            'data-speak-book':
                                                                X.id,
                                                            onClick: () =>
                                                                xy(X.id),
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'headphones',
                                                                }),
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        'data-speak-text':
                                                                            !0,
                                                                        children:
                                                                            js ===
                                                                            X.id
                                                                                ? '\u09B6\u09CB\u09A8\u09BE \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8'
                                                                                : '\u09AA\u09BE\u09A0 \u09B6\u09C1\u09A8\u09C1\u09A8',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    X &&
                                        h.mode === 'detail' &&
                                        (0, c.jsxs)('div', {
                                            className: 'modal-book-layout',
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'modal-cover-stage',
                                                    children: (0, c.jsx)(_y, {
                                                        book: X,
                                                    }),
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'modal-copy',
                                                    children: [
                                                        (0, c.jsxs)('p', {
                                                            className:
                                                                'section-eyebrow',
                                                            children: [
                                                                X.categoryLabel,
                                                                ' \xB7 ',
                                                                X.format,
                                                            ],
                                                        }),
                                                        (0, c.jsx)('h2', {
                                                            id: 'bookModalTitle',
                                                            children: (0,
                                                            c.jsx)(pc, {
                                                                text: X.title,
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('p', {
                                                            className:
                                                                'modal-author',
                                                            children: [
                                                                X.author,
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        'aria-hidden':
                                                                            'true',
                                                                        children:
                                                                            '\xB7',
                                                                    },
                                                                ),
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        style: {
                                                                            fontFamily:
                                                                                'var(--latin)',
                                                                        },
                                                                        children:
                                                                            X.english,
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsx)('p', {
                                                            children: X.summary,
                                                        }),
                                                        X.intro &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'modal-intro',
                                                                children: [
                                                                    (0, c.jsx)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'modal-intro-label',
                                                                            children:
                                                                                '\u09AD\u09C2\u09AE\u09BF\u0995\u09BE',
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'modal-intro-text',
                                                                            children:
                                                                                X.intro,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'modal-facts',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'clock',
                                                                                        style: {
                                                                                            display:
                                                                                                'inline',
                                                                                            width: '12px',
                                                                                            height: '12px',
                                                                                            verticalAlign:
                                                                                                '-2px',
                                                                                        },
                                                                                    },
                                                                                ),
                                                                                ' ',
                                                                                X.minutes,
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                '\u09AA\u09BE\u09A0\u0995\u09C7\u09B0 \u09B0\u09C7\u099F\u09BF\u0982 ',
                                                                                X.rating,
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'modal-actions',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className:
                                                                            'button button-green',
                                                                        type: 'button',
                                                                        'data-reader-book':
                                                                            X.id,
                                                                        onClick:
                                                                            () =>
                                                                                fa(
                                                                                    X.id,
                                                                                    'reader',
                                                                                ),
                                                                        children:
                                                                            [
                                                                                '\u098F\u0996\u09A8\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8 ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'arrow-right',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className: `button button-quiet${e.has(X.id) ? ' is-saved' : ''}`,
                                                                        type: 'button',
                                                                        'data-save':
                                                                            X.id,
                                                                        'aria-pressed':
                                                                            e.has(
                                                                                X.id,
                                                                            ),
                                                                        onClick:
                                                                            () =>
                                                                                Tc(
                                                                                    X.id,
                                                                                ),
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'heart',
                                                                                    },
                                                                                ),
                                                                                ' ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        'data-save-text':
                                                                                            !0,
                                                                                        children:
                                                                                            e.has(
                                                                                                X.id,
                                                                                            )
                                                                                                ? '\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7'
                                                                                                : '\u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'accountModal',
                    hidden: !r,
                    onClick: (v) => {
                        v.target === v.currentTarget && ut();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell modal-narrow',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'accountModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: ut,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsxs)('div', {
                                className: 'form-modal',
                                children: [
                                    (0, c.jsx)('span', {
                                        className: 'form-icon',
                                        children: (0, c.jsx)(_, {
                                            name: 'user',
                                        }),
                                    }),
                                    (0, c.jsx)('h2', {
                                        id: 'accountModalTitle',
                                        children:
                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09A0-\u099C\u0997\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('p', {
                                        children:
                                            '\u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C7 \u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09C1\u0995\u09B6\u09C7\u09B2\u09AB \u0993 \u09AA\u09A1\u09BC\u09BE\u09B0 \u0985\u0997\u09CD\u09B0\u0997\u09A4\u09BF \u098F\u0995 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8\u0964',
                                    }),
                                    (0, c.jsxs)('form', {
                                        className: 'modal-form',
                                        id: 'loginForm',
                                        onSubmit: (v) => {
                                            (v.preventDefault(),
                                                ut(),
                                                v.target.reset(),
                                                wt(
                                                    '\u09A1\u09C7\u09AE\u09CB \u09B2\u0997\u0987\u09A8: \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09A0-\u099C\u0997\u09A4\u09C7 \u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE!',
                                                ));
                                        },
                                        children: [
                                            (0, c.jsxs)('label', {
                                                children: [
                                                    '\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                    (0, c.jsx)('input', {
                                                        type: 'email',
                                                        required: !0,
                                                        placeholder:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09AE\u09C7\u0987\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8',
                                                        autoComplete: 'email',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('label', {
                                                children: [
                                                    '\u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1',
                                                    (0, c.jsx)('input', {
                                                        type: 'password',
                                                        required: !0,
                                                        minLength: '4',
                                                        placeholder:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1',
                                                        autoComplete:
                                                            'current-password',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('button', {
                                                className:
                                                    'button button-green',
                                                type: 'submit',
                                                children: [
                                                    '\u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('p', {
                                        className: 'form-fineprint',
                                        children:
                                            '\u098F\u099F\u09BF \u098F\u0995\u099F\u09BF \u0987\u09A8\u09CD\u099F\u09BE\u09B0\u200C\u09CD\u09AF\u09BE\u0995\u099F\u09BF\u09AD \u09A1\u09C7\u09AE\u09CB\u0964 \u0986\u09AA\u09A8\u09BE\u09B0 \u09A4\u09A5\u09CD\u09AF \u0995\u09CB\u09A5\u09BE\u0993 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09AC\u09BE \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09AF\u09BC \u09A8\u09BE\u0964',
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'articleModal',
                    hidden: !E,
                    onClick: (v) => {
                        v.target === v.currentTarget && ut();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'articleModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: ut,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsx)('div', {
                                id: 'articleModalContent',
                                children:
                                    E &&
                                    a[E] &&
                                    (0, c.jsxs)(c.Fragment, {
                                        children: [
                                            (0, c.jsx)('div', {
                                                className: 'article-modal-art',
                                                children: (0, c.jsxs)('span', {
                                                    children: [
                                                        a[E].category,
                                                        ' \xB7 \u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    ],
                                                }),
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'article-modal-copy',
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u098F\u0995\u099F\u09C1 \u09A5\u09BE\u09AE\u09C1\u09A8, \u098F\u0995\u099F\u09C1 \u09AD\u09BE\u09AC\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        id: 'articleModalTitle',
                                                        children: a[E].title,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'article-lead',
                                                        children: a[E].lead,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        children: a[E].p1,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        children: a[E].p2,
                                                    }),
                                                    (0, c.jsx)('button', {
                                                        className:
                                                            'button button-quiet',
                                                        type: 'button',
                                                        'data-close-modal': !0,
                                                        onClick: ut,
                                                        children:
                                                            '\u0986\u09B0\u0993 \u09AA\u09A1\u09BC\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'command-overlay',
                    id: 'commandOverlay',
                    hidden: !y,
                    onClick: (v) => {
                        v.target === v.currentTarget && Nn();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'command-panel',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-label':
                            '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                        children: [
                            (0, c.jsxs)('div', {
                                className: 'command-input-row',
                                children: [
                                    (0, c.jsx)(_, { name: 'search' }),
                                    (0, c.jsx)('input', {
                                        id: 'commandInput',
                                        type: 'search',
                                        placeholder:
                                            '\u09AC\u0987, \u09B2\u09C7\u0996\u0995, \u09AC\u09BF\u09B7\u09AF\u09BC \u09AC\u09BE \u09AA\u09BE\u09A4\u09BE \u0996\u09C1\u0981\u099C\u09C1\u09A8\u2026',
                                        'aria-label':
                                            '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                                        autoComplete: 'off',
                                        value: z,
                                        autoFocus: !0,
                                        onChange: (v) => {
                                            (x(v.target.value), C(0));
                                        },
                                    }),
                                    (0, c.jsx)('kbd', { children: 'Esc' }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'command-results',
                                id: 'commandResults',
                                children: [
                                    it.all.length === 0 &&
                                        (0, c.jsxs)('div', {
                                            className: 'command-empty',
                                            children: [
                                                '\u201C',
                                                z,
                                                '\u201D: \u0995\u09BF\u099B\u09C1 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF\u0964 \u0985\u09A8\u09CD\u09AF \u09B6\u09AC\u09CD\u09A6 \u09A6\u09BF\u09AF\u09BC\u09C7 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8\u0964',
                                            ],
                                        }),
                                    it.matchedBooks.length > 0 &&
                                        (0, c.jsxs)(c.Fragment, {
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'command-group-label',
                                                    children:
                                                        '\u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                }),
                                                it.matchedBooks.map((v, N) =>
                                                    (0, c.jsxs)(
                                                        'button',
                                                        {
                                                            className: `command-item${N === A ? ' is-active' : ''}`,
                                                            type: 'button',
                                                            'data-command-book':
                                                                v.id,
                                                            onClick: () =>
                                                                Uu(N),
                                                            onMouseEnter: () =>
                                                                C(N),
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'command-item-icon',
                                                                        children:
                                                                            (0,
                                                                            c.jsx)(
                                                                                _,
                                                                                {
                                                                                    name: 'book-open',
                                                                                },
                                                                            ),
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'strong',
                                                                                    {
                                                                                        children:
                                                                                            v.label,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'small',
                                                                                    {
                                                                                        children:
                                                                                            v.hint,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        },
                                                        `b-${v.id}`,
                                                    ),
                                                ),
                                            ],
                                        }),
                                    it.matchedSections.length > 0 &&
                                        (0, c.jsxs)(c.Fragment, {
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'command-group-label',
                                                    children:
                                                        '\u09AA\u09BE\u09A4\u09BE \u0993 \u09AC\u09BF\u09AD\u09BE\u0997',
                                                }),
                                                it.matchedSections.map((v, N) =>
                                                    (0, c.jsxs)(
                                                        'button',
                                                        {
                                                            className: `command-item${it.matchedBooks.length + N === A ? ' is-active' : ''}`,
                                                            type: 'button',
                                                            'data-command-section':
                                                                v.id,
                                                            onClick: () =>
                                                                Uu(
                                                                    it
                                                                        .matchedBooks
                                                                        .length +
                                                                        N,
                                                                ),
                                                            onMouseEnter: () =>
                                                                C(
                                                                    it
                                                                        .matchedBooks
                                                                        .length +
                                                                        N,
                                                                ),
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'command-item-icon',
                                                                        children:
                                                                            (0,
                                                                            c.jsx)(
                                                                                _,
                                                                                {
                                                                                    name: v.icon.replace(
                                                                                        'i-',
                                                                                        '',
                                                                                    ),
                                                                                },
                                                                            ),
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'strong',
                                                                                    {
                                                                                        children:
                                                                                            v.label,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'small',
                                                                                    {
                                                                                        children:
                                                                                            v.hint,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        },
                                                        `s-${v.id}`,
                                                    ),
                                                ),
                                            ],
                                        }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'command-foot',
                                children: [
                                    (0, c.jsx)('span', {
                                        children:
                                            '\u2191 \u2193 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8 \xB7 Enter \u09A6\u09BF\u09AF\u09BC\u09C7 \u0996\u09C1\u09B2\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('span', {
                                        children: 'Ctrl / \u2318 + K',
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: `toast${ul ? ' visible' : ''}`,
                    id: 'toast',
                    role: 'status',
                    'aria-live': 'polite',
                    children: ul,
                }),
                (0, c.jsxs)('div', {
                    className: 'book-read',
                    id: 'bookReadView',
                    hidden: !Lt,
                    children: [
                        (0, c.jsxs)('div', {
                            className: 'book-read-top',
                            children: [
                                (0, c.jsxs)('button', {
                                    className: 'book-read-btn',
                                    type: 'button',
                                    id: 'bookReadClose',
                                    onClick: Mu,
                                    children: [
                                        (0, c.jsx)(_, { name: 'arrow-left' }),
                                        ' \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'book-read-top-title',
                                    children: [
                                        (0, c.jsx)('strong', {
                                            children: (0, c.jsx)(pc, {
                                                text: il
                                                    ? il.title
                                                    : (
                                                          l.find(
                                                              (v) =>
                                                                  v.id === nt,
                                                          ) || {}
                                                      ).title || '',
                                            }),
                                        }),
                                        (0, c.jsx)('small', {
                                            children: il
                                                ? `${il.author} \xB7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3`
                                                : `${(l.find((v) => v.id === nt) || {}).author || ''} \xB7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09BE\u09B0\u09BE\u0982\u09B6`,
                                        }),
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'read-top-tools',
                                    children: [
                                        (0, c.jsx)('span', {
                                            className: 'read-percent',
                                            id: 'bookReadPercent',
                                            ref: Za,
                                            children: '\u09E6%',
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'font-size-group',
                                            role: 'group',
                                            'aria-label':
                                                '\u09B2\u09C7\u0996\u09BE\u09B0 \u0986\u0995\u09BE\u09B0',
                                            children: [
                                                (0, c.jsx)('button', {
                                                    type: 'button',
                                                    'data-font-step': '-1',
                                                    'aria-label':
                                                        '\u09B2\u09C7\u0996\u09BE \u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        let v = [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ],
                                                            N = v.indexOf(he);
                                                        N > 0 && Gs(v[N - 1]);
                                                    },
                                                    children: '\u2212',
                                                }),
                                                (0, c.jsxs)('span', {
                                                    className:
                                                        'font-size-label',
                                                    children: [
                                                        '\u0986\u0995\u09BE\u09B0 ',
                                                        Ll(
                                                            [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ].indexOf(he) + 1,
                                                        ),
                                                        '/\u09EB',
                                                    ],
                                                }),
                                                (0, c.jsx)('button', {
                                                    type: 'button',
                                                    'data-font-step': '1',
                                                    'aria-label':
                                                        '\u09B2\u09C7\u0996\u09BE \u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        let v = [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ],
                                                            N = v.indexOf(he);
                                                        N >= 0 &&
                                                            N < v.length - 1 &&
                                                            Gs(v[N + 1]);
                                                    },
                                                    children: '+',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsx)(Ab, { ff: Au, setFf: Ry }),
                                        (0, c.jsx)(Oy, {
                                            theme: u,
                                            setTheme: i,
                                            bar: !0,
                                        }),
                                        (0, c.jsxs)('button', {
                                            className: 'book-read-btn',
                                            type: 'button',
                                            id: 'bookReadTocBtn',
                                            'aria-pressed': !Sn,
                                            onClick: () => {
                                                if (Sn) {
                                                    (Sc(!1), pn(!0));
                                                    return;
                                                }
                                                window.matchMedia(
                                                    '(max-width: 900px)',
                                                ).matches
                                                    ? pn((v) => !v)
                                                    : Sc(!0);
                                            },
                                            children: [
                                                (0, c.jsx)(_, { name: 'menu' }),
                                                ' \u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0',
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('div', {
                            className: 'book-read-progress',
                            children: (0, c.jsx)('span', {
                                id: 'bookReadProgress',
                                ref: Va,
                            }),
                        }),
                        (0, c.jsxs)('div', {
                            className: 'book-read-body',
                            children: [
                                (0, c.jsxs)('aside', {
                                    className: `book-read-toc${Dy ? ' is-open' : ''}${Sn ? ' is-hidden' : ''}`,
                                    id: 'bookReadToc',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'book-read-toc-head',
                                            children: [
                                                (0, c.jsx)('h3', {
                                                    className:
                                                        'book-read-toc-title',
                                                    children:
                                                        '\u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0',
                                                }),
                                                (0, c.jsxs)('button', {
                                                    className: 'toc-hide-btn',
                                                    type: 'button',
                                                    'aria-label':
                                                        '\u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0 \u09B2\u09C1\u0995\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        (Sc(!0), pn(!1));
                                                    },
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'eye-off',
                                                        }),
                                                        ' \u09B2\u09C1\u0995\u09BE\u09A8',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsx)('div', {
                                            id: 'bookReadTocList',
                                            children: qy.map((v) =>
                                                (0, c.jsx)(
                                                    'button',
                                                    {
                                                        className: `toc-item ${v.cls}`,
                                                        type: 'button',
                                                        'data-toc-target': v.id,
                                                        onClick: () => jy(v.id),
                                                        children: v.text,
                                                    },
                                                    v.id,
                                                ),
                                            ),
                                        }),
                                    ],
                                }),
                                (0, c.jsx)('div', {
                                    className: 'book-read-scroll',
                                    id: 'bookReadScroll',
                                    onScroll: Qy,
                                    children: (0, c.jsxs)('article', {
                                        className: `book-read-article reader-font-${he} ${_b[Au] || ''}`,
                                        id: 'bookReadContent',
                                        children: [
                                            Qa &&
                                                il &&
                                                il.overview &&
                                                (0, c.jsxs)('div', {
                                                    className: 'read-overview',
                                                    children: [
                                                        il.overview.about &&
                                                            il.overview.about
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E7',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u099F\u09BF \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    il.overview.about.map(
                                                                        (
                                                                            v,
                                                                            N,
                                                                        ) =>
                                                                            (0,
                                                                            c.jsx)(
                                                                                'p',
                                                                                {
                                                                                    children:
                                                                                        (0,
                                                                                        c.jsx)(
                                                                                            Zt,
                                                                                            {
                                                                                                text: v.text,
                                                                                            },
                                                                                        ),
                                                                                },
                                                                                N,
                                                                            ),
                                                                    ),
                                                                ],
                                                            }),
                                                        il.overview.lessons &&
                                                            il.overview.lessons
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E8',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AE\u09C2\u09B2 \u09B6\u09BF\u0995\u09CD\u09B7\u09BE',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'ol',
                                                                        {
                                                                            className:
                                                                                'bn-list',
                                                                            children:
                                                                                il.overview.lessons.map(
                                                                                    (
                                                                                        v,
                                                                                        N,
                                                                                    ) =>
                                                                                        (0,
                                                                                        c.jsxs)(
                                                                                            'li',
                                                                                            {
                                                                                                children:
                                                                                                    [
                                                                                                        (0,
                                                                                                        c.jsxs)(
                                                                                                            'span',
                                                                                                            {
                                                                                                                className:
                                                                                                                    'n',
                                                                                                                children:
                                                                                                                    [
                                                                                                                        Ll(
                                                                                                                            N +
                                                                                                                                1,
                                                                                                                        ),
                                                                                                                        '.',
                                                                                                                    ],
                                                                                                            },
                                                                                                        ),
                                                                                                        ' ',
                                                                                                        (0,
                                                                                                        c.jsx)(
                                                                                                            Zt,
                                                                                                            {
                                                                                                                text: v,
                                                                                                            },
                                                                                                        ),
                                                                                                    ],
                                                                                            },
                                                                                            N,
                                                                                        ),
                                                                                ),
                                                                        },
                                                                    ),
                                                                    il.overview
                                                                        .checks &&
                                                                        il
                                                                            .overview
                                                                            .checks
                                                                            .length >
                                                                            0 &&
                                                                        (0,
                                                                        c.jsx)(
                                                                            'ul',
                                                                            {
                                                                                className:
                                                                                    'check ov-grid',
                                                                                children:
                                                                                    il.overview.checks.map(
                                                                                        (
                                                                                            v,
                                                                                            N,
                                                                                        ) =>
                                                                                            (0,
                                                                                            c.jsx)(
                                                                                                'li',
                                                                                                {
                                                                                                    children:
                                                                                                        (0,
                                                                                                        c.jsx)(
                                                                                                            Zt,
                                                                                                            {
                                                                                                                text: v,
                                                                                                            },
                                                                                                        ),
                                                                                                },
                                                                                                N,
                                                                                            ),
                                                                                    ),
                                                                            },
                                                                        ),
                                                                ],
                                                            }),
                                                        il.overview.forWhom &&
                                                            il.overview.forWhom
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E9',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u099F\u09BF \u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'ul',
                                                                        {
                                                                            children:
                                                                                il.overview.forWhom.map(
                                                                                    (
                                                                                        v,
                                                                                        N,
                                                                                    ) =>
                                                                                        (0,
                                                                                        c.jsx)(
                                                                                            'li',
                                                                                            {
                                                                                                children:
                                                                                                    (0,
                                                                                                    c.jsx)(
                                                                                                        Zt,
                                                                                                        {
                                                                                                            text: v,
                                                                                                        },
                                                                                                    ),
                                                                                            },
                                                                                            N,
                                                                                        ),
                                                                                ),
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                    ],
                                                }),
                                            !Qa &&
                                                (0, c.jsx)('p', {
                                                    className: 'reader-loading',
                                                    role: 'status',
                                                    children:
                                                        '\u09AC\u0987\u099F\u09BF \u09B2\u09CB\u09A1 \u09B9\u099A\u09CD\u099B\u09C7\u2026',
                                                }),
                                            Qa &&
                                                !il &&
                                                (0, c.jsx)('p', {
                                                    className: 'reader-loading',
                                                    role: 'status',
                                                    children:
                                                        '\u098F\u0987 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0995\u09A8\u099F\u09C7\u09A8\u09CD\u099F \u098F\u0996\u09A8 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE\u0964',
                                                }),
                                            Qa &&
                                                il &&
                                                (0, c.jsx)(Gy, { entry: il }),
                                            Qa &&
                                                (0, c.jsxs)('div', {
                                                    className: 'read-done-card',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'read-done-icon',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'check',
                                                            }),
                                                        }),
                                                        (0, c.jsx)('h4', {
                                                            children:
                                                                '\u09AA\u09BE\u09A0 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
                                                        }),
                                                        (0, c.jsx)('p', {
                                                            children:
                                                                '\u09AA\u09C1\u09B0\u09CB \u09AC\u0987\u099F\u09BF \u09AA\u09A1\u09BC\u09BE \u09B6\u09C7\u09B7 \u0995\u09B0\u09C7\u099B\u09C7\u09A8\u0964 \u099A\u09BE\u0987\u09B2\u09C7 \u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0985\u0982\u09B6\u09C7 \u0986\u09AC\u09BE\u09B0 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8\u0964',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'button button-green',
                                                            type: 'button',
                                                            onClick: Mu,
                                                            children:
                                                                '\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
                                                        }),
                                                    ],
                                                }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                        (0, c.jsx)('button', {
                            className: 'read-to-top',
                            type: 'button',
                            ref: Oc,
                            'aria-label':
                                '\u0989\u09AA\u09B0\u09C7 \u09AF\u09BE\u09A8',
                            onClick: () => {
                                let v =
                                    document.getElementById('bookReadScroll');
                                v && v.scrollTo({ top: 0, behavior: 'smooth' });
                            },
                            children: (0, c.jsx)(_, { name: 'arrow-up-right' }),
                        }),
                    ],
                }),
            ],
        });
    }
    var My = At(ye());
    py().then(() => {
        (0, Cy.createRoot)(document.getElementById('root')).render(
            (0, My.jsx)(Bs, {}),
        );
    });
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
