let o;
var t = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: i = "currentColor", size: e = 24, ...l}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("line", {x1: "12", y1: "8", x2: "12", y2: "16"}), r.createElement("line", {x1: "8", y1: "12", x2: "16", y2: "12"}));
        });
        n.displayName = "PlusCircle",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };