let t;
var d = (r) => {
    if (!t) {
        const e = r.forwardRef(({color: n = "currentColor", size: o = 24, ...i}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: o, height: o, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "1", y: "6", width: "18", height: "12", rx: "2", ry: "2"}), r.createElement("line", {x1: "23", y1: "13", x2: "23", y2: "11"}));
        });
        e.displayName = "Battery",t = e;
    }
    return t;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };