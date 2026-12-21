let o;
var l = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("circle", {cx: "12", cy: "5", r: "3"}), r.createElement("line", {x1: "12", y1: "22", x2: "12", y2: "8"}), r.createElement("path", {d: "M5 12H2a10 10 0 0 0 20 0h-3"}));
        });
        n.displayName = "Anchor",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };