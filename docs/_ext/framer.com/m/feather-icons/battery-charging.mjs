let n;
var l = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: e = "currentColor", size: t = 24, ...i}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M5 18H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.19M15 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.19"}), r.createElement("line", {x1: "23", y1: "13", x2: "23", y2: "11"}), r.createElement("polyline", {points: "11 6 7 12 13 12 9 18"}));
        });
        o.displayName = "BatteryCharging",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };