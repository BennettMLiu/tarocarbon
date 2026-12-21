let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("rect", {x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2"}), r.createElement("circle", {cx: "8.5", cy: "8.5", r: "1.5"}), r.createElement("polyline", {points: "21 15 16 10 5 21"}));
        });
        e.displayName = "Image",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };