let i;
var d = (r) => {
    if (!i) {
        const t = r.forwardRef(({color: o = "currentColor", size: h = 24, ...e}, n) => {
            return r.createElement("svg", {ref: n, xmlns: "http://www.w3.org/2000/svg", width: h, height: h, viewBox: "0 0 24 24", fill: "none", stroke: o, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, r.createElement("rect", {x: "3", y: "3", width: "7", height: "7"}), r.createElement("rect", {x: "14", y: "3", width: "7", height: "7"}), r.createElement("rect", {x: "14", y: "14", width: "7", height: "7"}), r.createElement("rect", {x: "3", y: "14", width: "7", height: "7"}));
        });
        t.displayName = "Grid",i = t;
    }
    return i;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };