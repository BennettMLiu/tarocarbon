let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: t = "currentColor", size: e = 24, ...i}, p) => {
            return r.createElement("svg", {ref: p, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("polyline", {points: "10 9 15 4 20 9"}), r.createElement("path", {d: "M4 20h7a4 4 0 0 0 4-4V4"}));
        });
        n.displayName = "CornerRightUp",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };