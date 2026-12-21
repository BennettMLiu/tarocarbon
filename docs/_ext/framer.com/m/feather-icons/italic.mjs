let n;
var s = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("line", {x1: "19", y1: "4", x2: "10", y2: "4"}), r.createElement("line", {x1: "14", y1: "20", x2: "5", y2: "20"}), r.createElement("line", {x1: "15", y1: "4", x2: "9", y2: "20"}));
        });
        o.displayName = "Italic",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };