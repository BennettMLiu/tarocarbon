let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: d = "currentColor", size: i = 24, ...t}, e) => {
            return r.createElement("svg", {ref: e, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: d, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("path", {d: "M5 12.55a11 11 0 0 1 14.08 0"}), r.createElement("path", {d: "M1.42 9a16 16 0 0 1 21.16 0"}), r.createElement("path", {d: "M8.53 16.11a6 6 0 0 1 6.95 0"}), r.createElement("line", {x1: "12", y1: "20", x2: "12.01", y2: "20"}));
        });
        n.displayName = "Wifi",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };