let o;
var i = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: d = "currentColor", size: l = 24, ...f}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: l, height: l, viewBox: "0 0 24 24", fill: "none", stroke: d, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...f}, r.createElement("path", {d: "M13.73 21a2 2 0 0 1-3.46 0"}), r.createElement("path", {d: "M18.63 13A17.89 17.89 0 0 1 18 8"}), r.createElement("path", {d: "M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"}), r.createElement("path", {d: "M18 8a6 6 0 0 0-9.33-5"}), r.createElement("line", {x1: "1", y1: "1", x2: "23", y2: "23"}));
        });
        n.displayName = "BellOff",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, i as default };