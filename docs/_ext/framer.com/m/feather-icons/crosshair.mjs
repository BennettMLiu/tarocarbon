let o;
var e = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: s = "currentColor", size: i = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("line", {x1: "22", y1: "12", x2: "18", y2: "12"}), r.createElement("line", {x1: "6", y1: "12", x2: "2", y2: "12"}), r.createElement("line", {x1: "12", y1: "6", x2: "12", y2: "2"}), r.createElement("line", {x1: "12", y1: "22", x2: "12", y2: "18"}));
        });
        n.displayName = "Crosshair",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, e as default };