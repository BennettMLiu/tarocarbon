let e;
var s = (r) => {
    if (!e) {
        const n = r.forwardRef(({color: i = "currentColor", size: o = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: o, height: o, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("line", {x1: "19", y1: "5", x2: "5", y2: "19"}), r.createElement("circle", {cx: "6.5", cy: "6.5", r: "2.5"}), r.createElement("circle", {cx: "17.5", cy: "17.5", r: "2.5"}));
        });
        n.displayName = "Percent",e = n;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };