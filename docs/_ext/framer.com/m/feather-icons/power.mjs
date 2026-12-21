let o;
var w = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: t = "currentColor", size: n = 24, ...i}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M18.36 6.64a9 9 0 1 1-12.73 0"}), r.createElement("line", {x1: "12", y1: "2", x2: "12", y2: "12"}));
        });
        e.displayName = "Power",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, w as default };