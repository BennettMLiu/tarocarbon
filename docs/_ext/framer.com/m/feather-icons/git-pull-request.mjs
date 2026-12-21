let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "18", cy: "18", r: "3"}), r.createElement("circle", {cx: "6", cy: "6", r: "3"}), r.createElement("path", {d: "M13 6h3a2 2 0 0 1 2 2v7"}), r.createElement("line", {x1: "6", y1: "9", x2: "6", y2: "21"}));
        });
        e.displayName = "GitPullRequest",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };