let i;
var l = (r) => {
    if (!i) {
        const e = r.forwardRef(({color: o = "currentColor", size: n = 24, ...x}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: o, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...x}, r.createElement("rect", {x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2"}), r.createElement("line", {x1: "8", y1: "12", x2: "16", y2: "12"}), r.createElement("line", {x1: "12", y1: "16", x2: "12", y2: "16"}), r.createElement("line", {x1: "12", y1: "8", x2: "12", y2: "8"}));
        });
        e.displayName = "DivideSquare",i = e;
    }
    return i;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };