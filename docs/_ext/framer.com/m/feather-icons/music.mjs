let o;
var t = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...s}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...s}, r.createElement("path", {d: "M9 18V5l12-2v13"}), r.createElement("circle", {cx: "6", cy: "18", r: "3"}), r.createElement("circle", {cx: "18", cy: "16", r: "3"}));
        });
        n.displayName = "Music",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };