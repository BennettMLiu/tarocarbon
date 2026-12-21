let r;
var l = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("polygon", {points: "19 20 9 12 19 4 19 20"}), o.createElement("line", {x1: "5", y1: "19", x2: "5", y2: "5"}));
        });
        n.displayName = "SkipBack",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };