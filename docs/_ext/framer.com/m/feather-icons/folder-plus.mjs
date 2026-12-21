let o;
var d = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: l = "currentColor", size: e = 24, ...i}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"}), r.createElement("line", {x1: "12", y1: "11", x2: "12", y2: "17"}), r.createElement("line", {x1: "9", y1: "14", x2: "15", y2: "14"}));
        });
        n.displayName = "FolderPlus",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };