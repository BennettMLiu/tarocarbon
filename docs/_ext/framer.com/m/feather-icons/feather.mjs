let o;
var l = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: t = "currentColor", size: n = 24, ...i}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"}), r.createElement("line", {x1: "16", y1: "8", x2: "2", y2: "22"}), r.createElement("line", {x1: "17.5", y1: "15", x2: "9", y2: "15"}));
        });
        e.displayName = "Feather",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };