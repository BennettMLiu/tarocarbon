let n;
var p = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: l = "currentColor", size: i = 24, ...e}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, o.createElement("path", {d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}), o.createElement("polyline", {points: "14 2 14 8 20 8"}), o.createElement("line", {x1: "16", y1: "13", x2: "8", y2: "13"}), o.createElement("line", {x1: "16", y1: "17", x2: "8", y2: "17"}), o.createElement("polyline", {points: "10 9 9 9 8 9"}));
        });
        r.displayName = "FileText",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, p as default };