let r;
var l = (o) => {
    if (!r) {
        const t = o.forwardRef(({color: e = "currentColor", size: n = 24, ...i}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("polyline", {points: "1 4 1 10 7 10"}), o.createElement("path", {d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"}));
        });
        t.displayName = "RotateCcw",r = t;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };