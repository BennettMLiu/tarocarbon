let r;
var s = (n) => {
    if (!r) {
        const i = n.forwardRef(({color: x = "currentColor", size: o = 24, ...l}, y) => {
            return n.createElement("svg", {ref: y, xmlns: "http://www.w3.org/2000/svg", width: o, height: o, viewBox: "0 0 24 24", fill: "none", stroke: x, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, n.createElement("line", {x1: "8", y1: "6", x2: "21", y2: "6"}), n.createElement("line", {x1: "8", y1: "12", x2: "21", y2: "12"}), n.createElement("line", {x1: "8", y1: "18", x2: "21", y2: "18"}), n.createElement("line", {x1: "3", y1: "6", x2: "3.01", y2: "6"}), n.createElement("line", {x1: "3", y1: "12", x2: "3.01", y2: "12"}), n.createElement("line", {x1: "3", y1: "18", x2: "3.01", y2: "18"}));
        });
        i.displayName = "List",r = i;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };