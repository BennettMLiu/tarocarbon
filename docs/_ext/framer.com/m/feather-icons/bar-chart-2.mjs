let n;
var s = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("line", {x1: "18", y1: "20", x2: "18", y2: "10"}), r.createElement("line", {x1: "12", y1: "20", x2: "12", y2: "4"}), r.createElement("line", {x1: "6", y1: "20", x2: "6", y2: "14"}));
        });
        o.displayName = "BarChart2",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };