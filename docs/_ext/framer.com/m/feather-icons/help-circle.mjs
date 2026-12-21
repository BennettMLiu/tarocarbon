let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("path", {d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}), r.createElement("line", {x1: "12", y1: "17", x2: "12.01", y2: "17"}));
        });
        e.displayName = "HelpCircle",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };