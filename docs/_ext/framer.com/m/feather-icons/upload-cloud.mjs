let n;
var e = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: i = "currentColor", size: l = 24, ...d}, p) => {
            return o.createElement("svg", {ref: p, xmlns: "http://www.w3.org/2000/svg", width: l, height: l, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...d}, o.createElement("polyline", {points: "16 16 12 12 8 16"}), o.createElement("line", {x1: "12", y1: "12", x2: "12", y2: "21"}), o.createElement("path", {d: "M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"}), o.createElement("polyline", {points: "16 16 12 12 8 16"}));
        });
        r.displayName = "UploadCloud",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, e as default };