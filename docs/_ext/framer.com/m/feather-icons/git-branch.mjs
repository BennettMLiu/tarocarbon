let n;
var s = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("line", {x1: "6", y1: "3", x2: "6", y2: "15"}), r.createElement("circle", {cx: "18", cy: "6", r: "3"}), r.createElement("circle", {cx: "6", cy: "18", r: "3"}), r.createElement("path", {d: "M18 9a9 9 0 0 1-9 9"}));
        });
        o.displayName = "GitBranch",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };