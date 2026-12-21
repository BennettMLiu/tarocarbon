let o;
var s = (r) => {
    if (!o) {
        const i = r.forwardRef(({color: e = "currentColor", size: n = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("circle", {cx: "12", cy: "12", r: "4"}), r.createElement("line", {x1: "1.05", y1: "12", x2: "7", y2: "12"}), r.createElement("line", {x1: "17.01", y1: "12", x2: "22.96", y2: "12"}));
        });
        i.displayName = "GitCommit",o = i;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };