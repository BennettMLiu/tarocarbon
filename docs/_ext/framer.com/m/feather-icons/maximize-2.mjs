let n;
var p = (o) => {
    if (!n) {
        const i = o.forwardRef(({color: e = "currentColor", size: r = 24, ...l}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: r, height: r, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, o.createElement("polyline", {points: "15 3 21 3 21 9"}), o.createElement("polyline", {points: "9 21 3 21 3 15"}), o.createElement("line", {x1: "21", y1: "3", x2: "14", y2: "10"}), o.createElement("line", {x1: "3", y1: "21", x2: "10", y2: "14"}));
        });
        i.displayName = "Maximize2",n = i;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, p as default };