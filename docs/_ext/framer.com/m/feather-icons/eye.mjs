let o;
var d = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: t = "currentColor", size: n = 24, ...i}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}), r.createElement("circle", {cx: "12", cy: "12", r: "3"}));
        });
        e.displayName = "Eye",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };