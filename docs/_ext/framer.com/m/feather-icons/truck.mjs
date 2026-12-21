let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("rect", {x: "1", y: "3", width: "15", height: "13"}), r.createElement("polygon", {points: "16 8 20 8 23 11 23 16 16 16 16 8"}), r.createElement("circle", {cx: "5.5", cy: "18.5", r: "2.5"}), r.createElement("circle", {cx: "18.5", cy: "18.5", r: "2.5"}));
        });
        n.displayName = "Truck",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };