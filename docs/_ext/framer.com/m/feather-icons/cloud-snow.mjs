let o;
var d = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: l = "currentColor", size: i = 24, ...x}, y) => {
            return n.createElement("svg", {ref: y, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...x}, n.createElement("path", {d: "M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"}), n.createElement("line", {x1: "8", y1: "16", x2: "8.01", y2: "16"}), n.createElement("line", {x1: "8", y1: "20", x2: "8.01", y2: "20"}), n.createElement("line", {x1: "12", y1: "18", x2: "12.01", y2: "18"}), n.createElement("line", {x1: "12", y1: "22", x2: "12.01", y2: "22"}), n.createElement("line", {x1: "16", y1: "16", x2: "16.01", y2: "16"}), n.createElement("line", {x1: "16", y1: "20", x2: "16.01", y2: "20"}));
        });
        r.displayName = "CloudSnow",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };