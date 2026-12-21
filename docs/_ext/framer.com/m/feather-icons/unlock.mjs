let o;
var h = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: t = 24, ...i}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2"}), r.createElement("path", {d: "M7 11V7a5 5 0 0 1 9.9-1"}));
        });
        n.displayName = "Unlock",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };