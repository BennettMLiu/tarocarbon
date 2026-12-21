let r;
var s = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("circle", {cx: "11", cy: "11", r: "8"}), o.createElement("line", {x1: "21", y1: "21", x2: "16.65", y2: "16.65"}), o.createElement("line", {x1: "8", y1: "11", x2: "14", y2: "11"}));
        });
        n.displayName = "ZoomOut",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };