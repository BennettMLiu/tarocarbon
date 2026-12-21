let e;
var s = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: n = "currentColor", size: t = 24, ...i}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "6", y: "4", width: "4", height: "16"}), r.createElement("rect", {x: "14", y: "4", width: "4", height: "16"}));
        });
        o.displayName = "Pause",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };