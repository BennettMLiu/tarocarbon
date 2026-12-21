let n;
var s = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: i = "currentColor", size: e = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("line", {x1: "8", y1: "15", x2: "16", y2: "15"}), r.createElement("line", {x1: "9", y1: "9", x2: "9.01", y2: "9"}), r.createElement("line", {x1: "15", y1: "9", x2: "15.01", y2: "9"}));
        });
        o.displayName = "Meh",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };