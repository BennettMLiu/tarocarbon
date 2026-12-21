let e;
var x = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: i = "currentColor", size: n = 24, ...t}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("rect", {x: "2", y: "2", width: "20", height: "8", rx: "2", ry: "2"}), r.createElement("rect", {x: "2", y: "14", width: "20", height: "8", rx: "2", ry: "2"}), r.createElement("line", {x1: "6", y1: "6", x2: "6.01", y2: "6"}), r.createElement("line", {x1: "6", y1: "18", x2: "6.01", y2: "18"}));
        });
        o.displayName = "Server",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, x as default };