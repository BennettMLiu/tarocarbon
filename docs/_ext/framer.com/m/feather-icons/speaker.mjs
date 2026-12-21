let e;
var s = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: i = "currentColor", size: n = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("rect", {x: "4", y: "2", width: "16", height: "20", rx: "2", ry: "2"}), r.createElement("circle", {cx: "12", cy: "14", r: "4"}), r.createElement("line", {x1: "12", y1: "6", x2: "12.01", y2: "6"}));
        });
        o.displayName = "Speaker",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };