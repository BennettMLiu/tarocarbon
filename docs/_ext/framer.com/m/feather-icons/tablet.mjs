let e;
var s = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: n = "currentColor", size: t = 24, ...i}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "4", y: "2", width: "16", height: "20", rx: "2", ry: "2"}), r.createElement("line", {x1: "12", y1: "18", x2: "12.01", y2: "18"}));
        });
        o.displayName = "Tablet",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };