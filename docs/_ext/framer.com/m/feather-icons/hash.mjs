let r;
var x = (n) => {
    if (!r) {
        const o = n.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, s) => {
            return n.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, n.createElement("line", {x1: "4", y1: "9", x2: "20", y2: "9"}), n.createElement("line", {x1: "4", y1: "15", x2: "20", y2: "15"}), n.createElement("line", {x1: "10", y1: "3", x2: "8", y2: "21"}), n.createElement("line", {x1: "16", y1: "3", x2: "14", y2: "21"}));
        });
        o.displayName = "Hash",r = o;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, x as default };