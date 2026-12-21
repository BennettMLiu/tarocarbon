let r;
var l = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, w) => {
            return o.createElement("svg", {ref: w, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("line", {x1: "7", y1: "7", x2: "17", y2: "17"}), o.createElement("polyline", {points: "17 7 17 17 7 17"}));
        });
        n.displayName = "ArrowDownRight",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };