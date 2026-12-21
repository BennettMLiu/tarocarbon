let o;
var h = (r) => {
    if (!o) {
        const t = r.forwardRef(({color: n = "currentColor", size: e = 24, ...i}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M21.21 15.89A10 10 0 1 1 8 2.83"}), r.createElement("path", {d: "M22 12A10 10 0 0 0 12 2v10z"}));
        });
        t.displayName = "PieChart",o = t;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };