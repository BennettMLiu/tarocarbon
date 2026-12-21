let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("path", {d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}), r.createElement("polyline", {points: "16 6 12 2 8 6"}), r.createElement("line", {x1: "12", y1: "2", x2: "12", y2: "15"}));
        });
        n.displayName = "Share",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };