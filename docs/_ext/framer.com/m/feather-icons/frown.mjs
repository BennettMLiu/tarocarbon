let o;
var w = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("path", {d: "M16 16s-1.5-2-4-2-4 2-4 2"}), r.createElement("line", {x1: "9", y1: "9", x2: "9.01", y2: "9"}), r.createElement("line", {x1: "15", y1: "9", x2: "15.01", y2: "9"}));
        });
        n.displayName = "Frown",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, w as default };