let e;
var s = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: n = "currentColor", size: t = 24, ...i}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "1", y: "4", width: "22", height: "16", rx: "2", ry: "2"}), r.createElement("line", {x1: "1", y1: "10", x2: "23", y2: "10"}));
        });
        o.displayName = "CreditCard",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };