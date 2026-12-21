let o;
var t = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, s) => {
            return n.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, n.createElement("path", {d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}), n.createElement("polyline", {points: "14 2 14 8 20 8"}), n.createElement("line", {x1: "9", y1: "15", x2: "15", y2: "15"}));
        });
        r.displayName = "FileMinus",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };