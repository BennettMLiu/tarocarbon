let o;
var d = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: s = 24, ...t}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("path", {d: "M4 11a9 9 0 0 1 9 9"}), r.createElement("path", {d: "M4 4a16 16 0 0 1 16 16"}), r.createElement("circle", {cx: "5", cy: "19", r: "1"}));
        });
        n.displayName = "Rss",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };