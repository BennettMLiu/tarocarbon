let r;
var l = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: i = "currentColor", size: e = 24, ...f}, h) => {
            return o.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...f}, o.createElement("path", {d: "M18 8h1a4 4 0 0 1 0 8h-1"}), o.createElement("path", {d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"}), o.createElement("line", {x1: "6", y1: "1", x2: "6", y2: "4"}), o.createElement("line", {x1: "10", y1: "1", x2: "10", y2: "4"}), o.createElement("line", {x1: "14", y1: "1", x2: "14", y2: "4"}));
        });
        n.displayName = "Coffee",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };