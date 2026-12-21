let n;
var s = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("path", {d: "M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"}), r.createElement("line", {x1: "8", y1: "12", x2: "16", y2: "12"}));
        });
        o.displayName = "Link2",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };