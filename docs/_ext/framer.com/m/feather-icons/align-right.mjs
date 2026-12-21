let r;
var g = (n) => {
    if (!r) {
        const i = n.forwardRef(({color: l = "currentColor", size: o = 24, ...e}, x) => {
            return n.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: o, height: o, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, n.createElement("line", {x1: "21", y1: "10", x2: "7", y2: "10"}), n.createElement("line", {x1: "21", y1: "6", x2: "3", y2: "6"}), n.createElement("line", {x1: "21", y1: "14", x2: "3", y2: "14"}), n.createElement("line", {x1: "21", y1: "18", x2: "7", y2: "18"}));
        });
        i.displayName = "AlignRight",r = i;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, g as default };