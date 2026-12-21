let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("rect", {x: "2", y: "3", width: "20", height: "14", rx: "2", ry: "2"}), r.createElement("line", {x1: "8", y1: "21", x2: "16", y2: "21"}), r.createElement("line", {x1: "12", y1: "17", x2: "12", y2: "21"}));
        });
        n.displayName = "Monitor",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };