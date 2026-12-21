let o;
var f = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: l = "currentColor", size: i = 24, ...e}, s) => {
            return n.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, n.createElement("polyline", {points: "16 3 21 3 21 8"}), n.createElement("line", {x1: "4", y1: "20", x2: "21", y2: "3"}), n.createElement("polyline", {points: "21 16 21 21 16 21"}), n.createElement("line", {x1: "15", y1: "15", x2: "21", y2: "21"}), n.createElement("line", {x1: "4", y1: "4", x2: "9", y2: "9"}));
        });
        r.displayName = "Shuffle",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, f as default };