let o;
var d = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: s = "currentColor", size: n = 24, ...t}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("ellipse", {cx: "12", cy: "5", rx: "9", ry: "3"}), r.createElement("path", {d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"}), r.createElement("path", {d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"}));
        });
        e.displayName = "Database",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };