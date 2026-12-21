let i;
var p = (n) => {
    if (!i) {
        const o = n.forwardRef(({color: e = "currentColor", size: r = 24, ...l}, s) => {
            return n.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: r, height: r, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, n.createElement("polyline", {points: "4 14 10 14 10 20"}), n.createElement("polyline", {points: "20 10 14 10 14 4"}), n.createElement("line", {x1: "14", y1: "10", x2: "21", y2: "3"}), n.createElement("line", {x1: "3", y1: "21", x2: "10", y2: "14"}));
        });
        o.displayName = "Minimize2",i = o;
    }
    return i;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, p as default };