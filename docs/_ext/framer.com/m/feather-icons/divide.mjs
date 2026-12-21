let o;
var s = (r) => {
    if (!o) {
        const i = r.forwardRef(({color: n = "currentColor", size: e = 24, ...l}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "6", r: "2"}), r.createElement("line", {x1: "5", y1: "12", x2: "19", y2: "12"}), r.createElement("circle", {cx: "12", cy: "18", r: "2"}));
        });
        i.displayName = "Divide",o = i;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };