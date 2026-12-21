let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("circle", {cx: "12", cy: "12", r: "4"}), r.createElement("line", {x1: "21.17", y1: "8", x2: "12", y2: "8"}), r.createElement("line", {x1: "3.95", y1: "6.06", x2: "8.54", y2: "14"}), r.createElement("line", {x1: "10.88", y1: "21.94", x2: "15.46", y2: "14"}));
        });
        n.displayName = "Chrome",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };