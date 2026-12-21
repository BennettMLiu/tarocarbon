let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("circle", {cx: "12", cy: "8", r: "7"}), r.createElement("polyline", {points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88"}));
        });
        n.displayName = "Award",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };