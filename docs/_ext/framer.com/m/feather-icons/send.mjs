let n;
var d = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: t = "currentColor", size: e = 24, ...i}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("line", {x1: "22", y1: "2", x2: "11", y2: "13"}), o.createElement("polygon", {points: "22 2 15 22 11 13 2 9 22 2"}));
        });
        r.displayName = "Send",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };