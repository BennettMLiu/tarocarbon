let r;
var s = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, x) => {
            return o.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, o.createElement("circle", {cx: "11", cy: "11", r: "8"}), o.createElement("line", {x1: "21", y1: "21", x2: "16.65", y2: "16.65"}), o.createElement("line", {x1: "11", y1: "8", x2: "11", y2: "14"}), o.createElement("line", {x1: "8", y1: "11", x2: "14", y2: "11"}));
        });
        n.displayName = "ZoomIn",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };