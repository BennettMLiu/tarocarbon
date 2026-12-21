let o;
var h = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: s = "currentColor", size: i = 24, ...e}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, r.createElement("polyline", {points: "3 6 5 6 21 6"}), r.createElement("path", {d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}), r.createElement("line", {x1: "10", y1: "11", x2: "10", y2: "17"}), r.createElement("line", {x1: "14", y1: "11", x2: "14", y2: "17"}));
        });
        n.displayName = "Trash2",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };