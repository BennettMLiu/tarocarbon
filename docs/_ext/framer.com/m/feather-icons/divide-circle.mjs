let i;
var d = (r) => {
    if (!i) {
        const n = r.forwardRef(({color: e = "currentColor", size: o = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: o, height: o, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("line", {x1: "8", y1: "12", x2: "16", y2: "12"}), r.createElement("line", {x1: "12", y1: "16", x2: "12", y2: "16"}), r.createElement("line", {x1: "12", y1: "8", x2: "12", y2: "8"}), r.createElement("circle", {cx: "12", cy: "12", r: "10"}));
        });
        n.displayName = "DivideCircle",i = n;
    }
    return i;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };