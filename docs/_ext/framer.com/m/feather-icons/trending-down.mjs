let o;
var s = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return n.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, n.createElement("polyline", {points: "23 18 13.5 8.5 8.5 13.5 1 6"}), n.createElement("polyline", {points: "17 18 23 18 23 12"}));
        });
        r.displayName = "TrendingDown",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };