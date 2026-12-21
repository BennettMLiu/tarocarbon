let o;
var d = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: s = "currentColor", size: e = 24, ...i}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), r.createElement("circle", {cx: "8.5", cy: "7", r: "4"}), r.createElement("line", {x1: "20", y1: "8", x2: "20", y2: "14"}), r.createElement("line", {x1: "23", y1: "11", x2: "17", y2: "11"}));
        });
        n.displayName = "UserPlus",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };