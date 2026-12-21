let o;
var l = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("polyline", {points: "21 8 21 21 3 21 3 8"}), r.createElement("rect", {x: "1", y: "3", width: "22", height: "5"}), r.createElement("line", {x1: "10", y1: "12", x2: "14", y2: "12"}));
        });
        n.displayName = "Archive",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };