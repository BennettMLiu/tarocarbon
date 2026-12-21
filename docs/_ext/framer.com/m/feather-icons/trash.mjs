let o;
var h = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: t = "currentColor", size: e = 24, ...s}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...s}, r.createElement("polyline", {points: "3 6 5 6 21 6"}), r.createElement("path", {d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}));
        });
        n.displayName = "Trash",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };