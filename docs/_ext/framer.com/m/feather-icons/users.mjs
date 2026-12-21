let o;
var t = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: s = 24, ...d}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...d}, r.createElement("path", {d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), r.createElement("circle", {cx: "9", cy: "7", r: "4"}), r.createElement("path", {d: "M23 21v-2a4 4 0 0 0-3-3.87"}), r.createElement("path", {d: "M16 3.13a4 4 0 0 1 0 7.75"}));
        });
        n.displayName = "Users",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };