let n;
var t = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: i = "currentColor", size: e = 24, ...l}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, o.createElement("polygon", {points: "1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"}), o.createElement("line", {x1: "8", y1: "2", x2: "8", y2: "18"}), o.createElement("line", {x1: "16", y1: "6", x2: "16", y2: "22"}));
        });
        r.displayName = "Map",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };