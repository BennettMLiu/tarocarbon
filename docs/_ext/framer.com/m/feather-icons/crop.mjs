let o;
var p = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: t = 24, ...d}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...d}, r.createElement("path", {d: "M6.13 1L6 16a2 2 0 0 0 2 2h15"}), r.createElement("path", {d: "M1 6.13L16 6a2 2 0 0 1 2 2v15"}));
        });
        n.displayName = "Crop",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, p as default };