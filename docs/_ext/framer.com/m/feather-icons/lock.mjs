let o;
var h = (r) => {
    if (!o) {
        const t = r.forwardRef(({color: n = "currentColor", size: e = 24, ...i}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2"}), r.createElement("path", {d: "M7 11V7a5 5 0 0 1 10 0v4"}));
        });
        t.displayName = "Lock",o = t;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };